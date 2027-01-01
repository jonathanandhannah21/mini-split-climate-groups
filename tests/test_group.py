"""Behaviour of a two-room group against fake mini split units."""

from __future__ import annotations

from datetime import datetime

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError

from custom_components.mini_split_climate_groups.coordinator import (
    schedule_is_active,
)

from .conftest import (
    DOMAIN,
    GROUP,
    SWITCH,
    call,
    make_entry,
    members,
    refresh,
    setup_group,
)

LIVING = "climate.living_room_unit"
BEDROOM = "climate.bedroom_unit"


# --- Automation on -------------------------------------------------------


async def test_outranked_room_stays_off(hass: HomeAssistant, units) -> None:
    """#1 needs cooling, #2 wants heat: group cools, #2 waits."""
    await setup_group(hass, units, living=75.6, bedroom=70.1)

    state = hass.states.get(GROUP)
    assert state.state == "cool"
    assert state.attributes["automation"] is True
    assert units.mode(LIVING) == "cool"
    assert units.mode(BEDROOM) == "off"
    m = members(hass)
    assert m["living_room"]["status"] == "driving"
    assert m["bedroom"]["status"] == "wants_heat"
    assert state.attributes["driving_member"] == "living_room"


async def test_higher_priority_flips_mode_and_running_unit_switches(
    hass: HomeAssistant, units
) -> None:
    """When #1 wants heat the group heats, and a unit still cooling stops."""
    entry = await setup_group(
        hass, units, living=70.0, bedroom=75.0, bedroom_state="cool"
    )
    # Living room (#1) is 4° below target -> heat. Bedroom is fine in heat.
    assert hass.states.get(GROUP).state == "heat"
    assert units.mode(LIVING) == "heat"
    assert units.mode(BEDROOM) == "off"

    # Bedroom gets cold too: it runs, in heat, never in cool.
    units.room("sensor.bedroom_temp", 70.0)
    await refresh(hass, entry)
    assert units.mode(BEDROOM) == "heat"


async def test_handoff_when_first_room_reaches_target(
    hass: HomeAssistant, units
) -> None:
    """#1 at target turns off, #2 keeps running and becomes the driver."""
    entry = await setup_group(
        hass, units, living=71.0, bedroom=70.0, living_state="heat"
    )
    assert units.mode(LIVING) == "heat"
    assert units.mode(BEDROOM) == "heat"

    units.room("sensor.living_room_temp", 74.0)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "off"
    assert units.mode(BEDROOM) == "heat"
    m = members(hass)
    assert m["living_room"]["status"] == "at_target"
    assert m["bedroom"]["status"] == "driving"


@pytest.mark.parametrize(("mode", "sign"), [("heat", -1), ("cool", 1)])
async def test_unit_waits_for_the_gap_before_restarting(
    hass: HomeAssistant, units, mode: str, sign: int
) -> None:
    """Runs all the way to target, then stays off until 1° away again."""
    entry = await setup_group(
        hass, units, living=74 + sign * 4, bedroom=72.0, living_state=mode
    )
    for off_by, expected in (
        (0.5, mode),
        (0.2, mode),
        (0.0, "off"),
        (0.2, "off"),
        (0.9, "off"),
        (1.0, mode),
        (0.5, mode),
        (0.0, "off"),
        (-0.5, "off"),
    ):
        units.room("sensor.living_room_temp", 74 + sign * off_by)
        await refresh(hass, entry)
        assert units.mode(LIVING) == expected, off_by


async def test_raising_target_one_degree_starts_heat(
    hass: HomeAssistant, units
) -> None:
    """The gap does not swallow a one degree change by the user."""
    entry = await setup_group(
        hass, units, living=70.0, bedroom=72.0, living_state="heat"
    )
    units.room("sensor.living_room_temp", 74.0)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "off"
    await call(
        hass, "set_target_temperature", member_id="living_room", temperature=75
    )
    assert units.mode(LIVING) == "heat"


async def test_gap_never_exceeds_tolerance(hass: HomeAssistant, units) -> None:
    """A tight tolerance still brings the unit back at the tolerance."""
    await setup_group(
        hass,
        units,
        living=73.4,
        bedroom=72.0,
        entry=make_entry(tolerance=0.5),
    )
    assert hass.states.get(GROUP).state == "heat"
    assert units.mode(LIVING) == "heat"


async def test_higher_room_finishes_before_lower_can_flip(
    hass: HomeAssistant, units
) -> None:
    """#1 is inside tolerance but still heating: #2 cannot take over."""
    entry = await setup_group(
        hass,
        units,
        living=72.0,
        bedroom=76.0,
        living_state="heat",
    )
    units.room("sensor.living_room_temp", 73.0)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "heat"
    assert members(hass)["bedroom"]["status"] == "wants_cool"

    units.room("sensor.living_room_temp", 74.0)
    await refresh(hass, entry)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "cool"
    assert units.mode(LIVING) == "off"
    assert units.mode(BEDROOM) == "cool"


async def test_stuck_room_loses_its_turn(hass: HomeAssistant, units, freezer) -> None:
    """A reading stuck just short of target blocks the others only so long."""
    entry = await setup_group(
        hass, units, living=73.0, bedroom=76.0, living_state="heat"
    )
    for minutes in range(0, 29, 7):
        # Leaving tolerance and coming back does not start the time again.
        units.room("sensor.living_room_temp", 72.0 if minutes == 14 else 73.0)
        await refresh(hass, entry)
        assert hass.states.get(GROUP).state == "heat", minutes
        freezer.tick(7 * 60)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "cool"
    assert units.mode(LIVING) == "off"
    assert units.mode(BEDROOM) == "cool"


async def test_slow_room_keeps_running_when_nobody_waits(
    hass: HomeAssistant, units, freezer
) -> None:
    """Running out of time only gives way; it does not stop the unit."""
    entry = await setup_group(
        hass, units, living=73.0, bedroom=72.0, living_state="heat"
    )
    freezer.tick(3 * 3600)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "heat"
    assert units.mode(LIVING) == "heat"


async def test_room_stuck_far_from_target_lets_others_in(
    hass: HomeAssistant, units, freezer
) -> None:
    """After 3 hours #2 gets a turn, then #1 leads again."""
    entry = await setup_group(
        hass, units, living=65.0, bedroom=76.0, living_state="heat"
    )
    freezer.tick(179 * 60)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "heat"

    freezer.tick(61)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "cool"
    assert units.mode(LIVING) == "off"
    assert units.mode(BEDROOM) == "cool"

    freezer.tick(29 * 60)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "cool"
    freezer.tick(61)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "heat"
    assert units.mode(LIVING) == "heat"
    freezer.tick(179 * 60)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "heat"


async def test_stuck_room_keeps_heating_when_nobody_waits(
    hass: HomeAssistant, units, freezer
) -> None:
    """The 3 hour limit never turns a cold room's unit off by itself."""
    entry = await setup_group(
        hass, units, living=65.0, bedroom=71.5, living_state="heat"
    )
    freezer.tick(10 * 3600)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "heat"
    assert units.mode(LIVING) == "heat"


async def test_unit_is_left_alone_until_its_sensor_reports(
    hass: HomeAssistant, units
) -> None:
    """Sensors can lag after a restart; a running unit must not stop for that."""
    entry = await setup_group(
        hass, units, living="unavailable", bedroom=72.0, living_state="heat"
    )
    assert units.mode(LIVING) == "heat"
    units.room("sensor.living_room_temp", 65.0)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "heat"
    units.room("sensor.living_room_temp", 74.0)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "off"


async def test_group_stays_in_mode_for_the_hold(
    hass: HomeAssistant, units, freezer
) -> None:
    """After a switch even #1 waits; the time can be changed and is kept."""
    entry = await setup_group(
        hass, units, living=74.0, bedroom=69.0, living_state="cool"
    )
    assert hass.states.get(GROUP).state == "heat"
    assert hass.states.get(GROUP).attributes["mode_hold"] == 30

    units.room("sensor.living_room_temp", 77.0)
    freezer.tick(29 * 60)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "heat"
    assert units.mode(LIVING) == "off"

    # A restart does not forget the time of the last switch.
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(GROUP).state == "heat"

    freezer.tick(61)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "cool"
    assert units.mode(LIVING) == "cool"
    assert units.mode(BEDROOM) == "off"

    # Shortening the time applies at once.
    units.room("sensor.living_room_temp", 70.0)
    freezer.tick(11 * 60)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "cool"
    await call(hass, "set_mode_hold", mode_hold=10)
    state = hass.states.get(GROUP)
    assert state.state == "heat"
    assert state.attributes["mode_hold"] == 10

    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(GROUP).attributes["mode_hold"] == 10


async def test_changing_a_target_ends_the_wait(hass: HomeAssistant, units) -> None:
    """The group answers a new target at once, then a new wait starts."""
    await setup_group(hass, units, living=74.0, bedroom=69.0, living_state="cool")
    assert hass.states.get(GROUP).state == "heat"
    assert hass.states.get(GROUP).attributes["mode_hold_until"]

    # Setting the same target again changes nothing.
    await call(hass, "set_target_temperature", member_id="living_room", temperature=74)
    assert hass.states.get(GROUP).attributes["mode_hold_until"]

    await call(hass, "set_target_temperature", member_id="living_room", temperature=70)
    state = hass.states.get(GROUP)
    assert state.state == "cool"
    assert units.mode(LIVING) == "cool"
    assert units.mode(BEDROOM) == "off"
    assert state.attributes["mode_hold_until"]


async def test_skipping_the_wait(hass: HomeAssistant, units) -> None:
    """The user can let the group choose again right away."""
    entry = await setup_group(
        hass, units, living=74.0, bedroom=69.0, living_state="cool"
    )
    units.room("sensor.living_room_temp", 77.0)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "heat"

    await call(hass, "skip_mode_hold")
    assert hass.states.get(GROUP).state == "cool"
    assert units.mode(LIVING) == "cool"


async def test_new_target_does_not_jump_the_priority_order(
    hass: HomeAssistant, units
) -> None:
    """#2 changing its target cannot interrupt #1 on its way to target."""
    await setup_group(hass, units, living=70.0, bedroom=72.0, living_state="heat")
    await call(hass, "set_target_temperature", member_id="bedroom", temperature=66)
    assert hass.states.get(GROUP).state == "heat"
    assert units.mode(LIVING) == "heat"


async def test_turning_automation_on_does_not_wait(hass: HomeAssistant, units) -> None:
    """The hold never delays the first choice after the user asks."""
    await setup_group(hass, units, living=70.0, bedroom=72.0)
    await call(hass, "set_mode", mode="cool")
    await call(hass, "set_automation", enabled=True)
    assert hass.states.get(GROUP).state == "heat"
    assert units.mode(LIVING) == "heat"


async def test_mode_lock(hass: HomeAssistant, units) -> None:
    """Locked to heat, no room can start cooling; Auto still runs the rooms."""
    entry = await setup_group(hass, units, living=75.6, bedroom=70.1)
    assert hass.states.get(GROUP).state == "cool"
    assert hass.states.get(GROUP).attributes["mode_lock"] is None

    await call(hass, "set_mode_lock", mode="heat")
    state = hass.states.get(GROUP)
    assert state.state == "heat"
    assert state.attributes["mode_lock"] == "heat"
    assert state.attributes["automation"] is True
    assert units.mode(LIVING) == "off"
    assert units.mode(BEDROOM) == "heat"
    assert members(hass)["living_room"]["status"] == "idle"

    # The lock outlasts a restart, a new target and the usual wait.
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    units.room("sensor.living_room_temp", 85.0)
    await call(hass, "set_target_temperature", member_id="living_room", temperature=65)
    await call(hass, "skip_mode_hold")
    assert hass.states.get(GROUP).state == "heat"
    assert units.mode(LIVING) == "off"

    # Rooms still stop at their target.
    units.room("sensor.bedroom_temp", 72.0)
    await refresh(hass, entry)
    assert units.mode(BEDROOM) == "off"

    # Unlocked, the group chooses again right away.
    await call(hass, "set_mode_lock", mode="none")
    assert hass.states.get(GROUP).attributes["mode_lock"] is None
    assert hass.states.get(GROUP).state == "cool"
    assert units.mode(LIVING) == "cool"


async def test_choosing_a_mode_by_hand_moves_the_lock(
    hass: HomeAssistant, units
) -> None:
    """A lock never undoes what the user picks afterwards."""
    await setup_group(hass, units, living=74.0, bedroom=72.0)
    await call(hass, "set_mode_lock", mode="heat")
    await call(hass, "set_mode", mode="cool")
    await call(hass, "set_automation", enabled=True)
    state = hass.states.get(GROUP)
    assert state.state == "cool"
    assert state.attributes["mode_lock"] == "cool"


async def test_minimum_run(hass: HomeAssistant, units, freezer) -> None:
    """A unit that just started stays on for a while, then stops at target."""
    entry = await setup_group(
        hass, units, living=71.0, bedroom=72.0, living_state="heat"
    )
    await call(hass, "set_min_run", min_run=10)
    assert units.mode(LIVING) == "heat"
    units.room("sensor.living_room_temp", 74.0)
    freezer.tick(3 * 60)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "off"  # already on at start: no minimum

    units.room("sensor.living_room_temp", 72.0)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "heat"
    units.room("sensor.living_room_temp", 75.0)
    freezer.tick(9 * 60)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "heat"
    assert members(hass)["living_room"]["status"] == "running"

    # An outage in between does not start the time again.
    hass.states.async_set(LIVING, "unavailable")
    await refresh(hass, entry)
    units.add(LIVING, "heat")
    freezer.tick(61)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "off"

    # Far past the target, or after a new target, it stops at once.
    units.room("sensor.living_room_temp", 72.0)
    await refresh(hass, entry)
    units.room("sensor.living_room_temp", 75.6)
    await refresh(hass, entry)
    assert units.mode(LIVING) != "heat"
    await call(hass, "set_mode_lock", mode="heat")
    units.room("sensor.living_room_temp", 72.0)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "heat"
    await call(hass, "set_target_temperature", member_id="living_room", temperature=71)
    assert units.mode(LIVING) == "off"

    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(GROUP).attributes["min_run"] == 10


async def test_restart_gap_per_room(hass: HomeAssistant, units) -> None:
    """One room can wait longer before starting again; set in the options."""
    entry = await setup_group(
        hass, units, living=74.0, bedroom=72.0, entry=make_entry(tolerance=3)
    )
    await call(hass, "set_mode_lock", mode="heat")
    flow = await hass.config_entries.options.async_init(entry.entry_id)
    flow = await hass.config_entries.options.async_configure(
        flow["flow_id"], {"next_step_id": "room_sensor"}
    )
    flow = await hass.config_entries.options.async_configure(
        flow["flow_id"], {"member": "living_room"}
    )
    await hass.config_entries.options.async_configure(
        flow["flow_id"], {"temp_sensor": "sensor.living_room_temp", "restart_gap": 2}
    )
    await hass.async_block_till_done()
    m = members(hass)
    assert m["living_room"]["restart_gap"] == 2
    assert m["living_room"]["temp_sensor"] == "sensor.living_room_temp"
    assert m["bedroom"]["restart_gap"] == 1

    units.room("sensor.living_room_temp", 72.5)
    units.room("sensor.bedroom_temp", 70.5)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "off"
    assert units.mode(BEDROOM) == "heat"
    units.room("sensor.living_room_temp", 72.0)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "heat"


async def test_everyone_at_target_holds(hass: HomeAssistant, units) -> None:
    """All rooms satisfied: nothing runs but automation stays on."""
    await setup_group(hass, units, living=74.0, bedroom=72.0)
    state = hass.states.get(GROUP)
    assert state.state == "cool"
    assert state.attributes["hvac_action"] == "idle"
    assert {m["status"] for m in members(hass).values()} == {"at_target"}


async def test_paused_room_stays_off(hass: HomeAssistant, units) -> None:
    """Power off in Auto pauses the room until it is resumed."""
    entry = await setup_group(hass, units, living=74.0, bedroom=75.0)
    assert units.mode(BEDROOM) == "cool"

    await call(hass, "set_member_power", member_id="bedroom", on=False)
    assert units.mode(BEDROOM) == "off"
    await refresh(hass, entry)
    assert units.mode(BEDROOM) == "off"
    assert members(hass)["bedroom"]["status"] == "paused"

    await call(hass, "set_member_power", member_id="bedroom", on=True)
    assert units.mode(BEDROOM) == "cool"


async def test_paused_room_does_not_decide_mode(hass: HomeAssistant, units) -> None:
    """A paused #1 that wants heat does not flip the group."""
    entry = await setup_group(hass, units, living=74.0, bedroom=75.0)
    await call(hass, "set_member_power", member_id="living_room", on=False)
    units.room("sensor.living_room_temp", 70.0)
    await refresh(hass, entry)
    assert hass.states.get(GROUP).state == "cool"
    assert units.mode(LIVING) == "off"


async def test_unavailable_room_is_skipped(hass: HomeAssistant, units) -> None:
    """An unavailable unit does not stop the rest of the group."""
    entry = await setup_group(hass, units, living=75.6, bedroom=70.0)
    hass.states.async_set(BEDROOM, "unavailable")
    await refresh(hass, entry)
    assert members(hass)["bedroom"]["status"] == "unavailable"
    assert units.mode(LIVING) == "cool"


# --- Automation off --------------------------------------------------------


async def test_choosing_mode_turns_automation_off(hass: HomeAssistant, units) -> None:
    """Tapping heat locks the mode, syncs running units, starts nothing."""
    entry = await setup_group(hass, units, living=75.6, bedroom=72.0)
    assert units.mode(LIVING) == "cool"

    await call(hass, "set_mode", mode="heat")
    state = hass.states.get(GROUP)
    assert state.attributes["automation"] is False
    assert hass.states.get(SWITCH).state == "off"
    assert units.mode(LIVING) == "heat"  # running unit follows the group
    assert units.mode(BEDROOM) == "off"  # idle unit is left alone

    # Nothing is switched on or off automatically any more.
    units.room("sensor.bedroom_temp", 60.0)
    await refresh(hass, entry)
    assert units.mode(BEDROOM) == "off"
    assert members(hass)["bedroom"]["status"] == "off"


async def test_manual_power_and_setpoints(hass: HomeAssistant, units) -> None:
    """With automation off, power buttons and targets go straight to units."""
    entry = await setup_group(hass, units, living=74.0, bedroom=72.0)
    await call(hass, "set_automation", enabled=False)
    # Units take over with their own thermostats at the room targets.
    assert units.setpoint(LIVING) == 74
    assert units.setpoint(BEDROOM) == 72

    await call(hass, "set_member_power", member_id="bedroom", on=True)
    assert units.mode(BEDROOM) == "cool"
    await call(hass, "set_target_temperature", member_id="bedroom", temperature=70)
    assert units.setpoint(BEDROOM) == 70

    await call(hass, "set_member_power", member_id="bedroom", on=False)
    await refresh(hass, entry)
    assert units.mode(BEDROOM) == "off"


async def test_unit_turned_on_elsewhere_is_synced(hass: HomeAssistant, units) -> None:
    """A unit switched on in the other mode is brought into the group mode."""
    entry = await setup_group(hass, units, living=74.0, bedroom=72.0)
    await call(hass, "set_mode", mode="heat")
    units.add(BEDROOM, "cool")
    await refresh(hass, entry)
    assert units.mode(BEDROOM) == "heat"


async def test_group_off_stays_off(hass: HomeAssistant, units) -> None:
    """Off from the thermostat turns everything off and keeps it off."""
    entry = await setup_group(hass, units, living=76.0, bedroom=75.0)
    assert units.mode(LIVING) == "cool"

    # (climate.set_hvac_mode is faked for the units; turn_off takes the same
    # path in the group entity as hvac_mode "off".)
    await hass.services.async_call(
        "climate", "turn_off", {"entity_id": GROUP}, blocking=True
    )
    await hass.async_block_till_done()
    assert units.mode(LIVING) == "off"
    assert units.mode(BEDROOM) == "off"
    await refresh(hass, entry)
    assert units.mode(LIVING) == "off"
    assert hass.states.get(GROUP).state == "off"

    # Turning the switch back on hands control back to automation.
    await hass.services.async_call(
        "switch", "turn_on", {"entity_id": SWITCH}, blocking=True
    )
    await hass.async_block_till_done()
    assert units.mode(LIVING) == "cool"


# --- Targets, settings, schedules -----------------------------------------


async def test_room_targets_are_independent(hass: HomeAssistant, units) -> None:
    """Changing one room's target leaves the other alone."""
    await setup_group(hass, units, living=74.0, bedroom=72.0)
    await call(hass, "set_target_temperature", member_id="bedroom", temperature=69)
    m = members(hass)
    assert m["bedroom"]["target_temp"] == 69
    assert m["living_room"]["target_temp"] == 74
    # The unit now runs for the new target, so its own setpoint follows.
    assert units.mode(BEDROOM) == "cool"
    assert units.setpoint(BEDROOM) == 69
    assert units.setpoint(LIVING) == 72


async def test_group_has_no_shared_target(hass: HomeAssistant, units) -> None:
    """The group entity does not offer a single target temperature."""
    await setup_group(hass, units, living=74.0, bedroom=72.0)
    assert "temperature" not in hass.states.get(GROUP).attributes or (
        hass.states.get(GROUP).attributes["temperature"] is None
    )


async def test_priority_and_schedule(hass: HomeAssistant, units) -> None:
    """An active schedule replaces the default priority order."""
    await setup_group(hass, units, living=74.0, bedroom=72.0)
    await call(hass, "set_priority_order", priority_order=["bedroom", "living_room"])
    attrs = hass.states.get(GROUP).attributes
    assert attrs["default_priority"] == ["bedroom", "living_room"]

    await call(
        hass,
        "set_schedules",
        schedules=[
            {
                "name": "All day",
                "start": "00:00",
                "end": "00:00",
                "priority_order": ["living_room"],
            }
        ],
    )
    attrs = hass.states.get(GROUP).attributes
    assert attrs["active_schedule"]["name"] == "All day"
    assert attrs["current_priority"] == ["living_room", "bedroom"]
    assert attrs["schedules"][0]["days"] == [
        "mon",
        "tue",
        "wed",
        "thu",
        "fri",
        "sat",
        "sun",
    ]


async def test_invalid_input_is_rejected(hass: HomeAssistant, units) -> None:
    """Bad member ids and times raise a validation error."""
    await setup_group(hass, units, living=74.0, bedroom=72.0)
    with pytest.raises(ServiceValidationError):
        await call(hass, "set_member_power", member_id="garage", on=True)
    with pytest.raises(ServiceValidationError):
        await call(
            hass,
            "set_schedules",
            schedules=[{"name": "Bad", "start": "25:00", "end": "07:00"}],
        )


async def test_settings_survive_restart(hass: HomeAssistant, units) -> None:
    """Automation, targets, pauses and schedules are saved and restored."""
    entry = await setup_group(hass, units, living=74.0, bedroom=72.0)
    await call(hass, "set_target_temperature", member_id="bedroom", temperature=68)
    await call(hass, "set_member_power", member_id="living_room", on=False)
    await call(hass, "set_tolerance", tolerance=2.0)
    await call(
        hass,
        "set_schedules",
        schedules=[{"name": "Night", "start": "22:00", "end": "07:00"}],
    )
    await call(hass, "set_automation", enabled=False)

    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()

    attrs = hass.states.get(GROUP).attributes
    assert attrs["automation"] is False
    assert attrs["tolerance"] == 2.0
    assert attrs["schedules"][0]["name"] == "Night"
    m = members(hass)
    assert m["bedroom"]["target_temp"] == 68
    assert m["living_room"]["paused"] is True


# --- Schedule windows -------------------------------------------------------


@pytest.mark.parametrize(
    ("when", "expected"),
    [
        (datetime(2026, 11, 20, 23, 0), True),  # Friday night
        (datetime(2026, 11, 21, 6, 59), True),  # Saturday early: Friday's window
        (datetime(2026, 11, 21, 7, 0), False),
        (datetime(2026, 11, 21, 23, 0), False),  # Saturday not listed
        (datetime(2026, 11, 16, 6, 0), False),  # Monday early: Sunday not listed
    ],
)
def test_overnight_schedule_window(when: datetime, expected: bool) -> None:
    """Overnight windows belong to the day they start."""
    schedule = {"start": "22:00", "end": "07:00", "days": ["mon", "tue", "fri"]}
    assert schedule_is_active(schedule, when) is expected


async def test_service_descriptions_match(hass: HomeAssistant, units) -> None:
    """services.yaml and translations describe every registered service."""
    import json
    from pathlib import Path

    from homeassistant.util.yaml import load_yaml

    await setup_group(hass, units, living=74.0, bedroom=72.0)
    base = Path(__file__).parent.parent / "custom_components" / DOMAIN
    described = set(load_yaml(str(base / "services.yaml")))
    translated = json.loads((base / "translations" / "en.json").read_text())
    registered = set(hass.services.async_services()[DOMAIN])
    assert described == registered
    assert set(translated["services"]) == registered
    for name, service in translated["services"].items():
        fields = set(load_yaml(str(base / "services.yaml"))[name]["fields"])
        assert set(service["fields"]) == fields, name


# --- Temperature source ------------------------------------------------------


async def test_unit_reading_is_the_default(hass: HomeAssistant, units) -> None:
    """A room without a separate sensor uses the unit's own reading."""
    entry = make_entry(no_sensor=("living_room",))
    units.add(LIVING, current=75.6)
    entry = await setup_group(hass, units, living=60.0, bedroom=72.0, entry=entry)
    # The (ignored) living room sensor says 60°, the unit says 75.6°: cool.
    m = members(hass)
    assert m["living_room"]["temp_source"] == "unit"
    assert m["living_room"]["current_temp"] == 75.6
    assert m["bedroom"]["temp_source"] == "sensor"
    assert units.mode(LIVING) == "cool"

    units.unit_reading(LIVING, 73.0)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "off"


async def test_change_room_sensor_in_options(hass: HomeAssistant, units) -> None:
    """Options can add a sensor to a room, then clear it again."""
    entry = make_entry(no_sensor=("living_room",))
    units.add(LIVING, current=74.0)
    entry = await setup_group(hass, units, living=78.0, bedroom=72.0, entry=entry)
    assert units.mode(LIVING) == "off"  # unit reads 74°, on target

    async def set_sensor(value: str | None) -> None:
        flow = await hass.config_entries.options.async_init(entry.entry_id)
        flow = await hass.config_entries.options.async_configure(
            flow["flow_id"], {"next_step_id": "room_sensor"}
        )
        flow = await hass.config_entries.options.async_configure(
            flow["flow_id"], {"member": "living_room"}
        )
        assert flow["step_id"] == "room_sensor_edit"
        flow = await hass.config_entries.options.async_configure(
            flow["flow_id"], {"temp_sensor": value} if value else {}
        )
        assert flow["type"] == "create_entry"
        await hass.async_block_till_done()

    await set_sensor("sensor.living_room_temp")
    m = members(hass)
    assert m["living_room"]["temp_source"] == "sensor"
    assert units.mode(LIVING) == "cool"  # sensor reads 78°

    await set_sensor(None)
    m = members(hass)
    assert m["living_room"]["temp_source"] == "unit"
    assert m["living_room"]["current_temp"] == 74.0


async def test_comfort_options_apply(hass: HomeAssistant, units) -> None:
    """Tolerance from the options dialog reaches the running group."""
    entry = await setup_group(hass, units, living=74.0, bedroom=72.0)
    flow = await hass.config_entries.options.async_init(entry.entry_id)
    flow = await hass.config_entries.options.async_configure(
        flow["flow_id"], {"next_step_id": "comfort"}
    )
    await hass.config_entries.options.async_configure(
        flow["flow_id"], {"tolerance": 2.5, "hysteresis": 0.2}
    )
    await hass.async_block_till_done()
    attrs = hass.states.get(GROUP).attributes
    assert attrs["tolerance"] == 2.5
    assert attrs["hysteresis"] == 0.2
