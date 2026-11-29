"""First start: no unit is commanded until the user takes control."""

from __future__ import annotations

from homeassistant.core import HomeAssistant, State
from pytest_homeassistant_custom_component.common import mock_restore_cache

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


async def fresh_mixed(hass: HomeAssistant, units):
    """First start with mixed units: living room heating, bedroom cooling.

    Both rooms are far enough off target that automation would act at once
    (living room 80° wants cool, bedroom 65° wants heat).
    """
    return await setup_group(
        hass,
        units,
        living=80.0,
        bedroom=65.0,
        living_state="heat",
        bedroom_state="cool",
        fresh=True,
    )


def stored(hass_storage, entry) -> dict:
    return hass_storage[f"{DOMAIN}_store.{entry.entry_id}"]["data"]


async def test_first_start_reports_but_does_not_command(
    hass: HomeAssistant, units, hass_storage
) -> None:
    """Units are left exactly as they are; the group shows their real state."""
    entry = await fresh_mixed(hass, units)
    await refresh(hass, entry)
    await refresh(hass, entry)

    assert units.calls == []
    assert units.mode(LIVING) == "heat"
    assert units.mode(BEDROOM) == "cool"

    attrs = hass.states.get(GROUP).attributes
    assert attrs["standby"] is True
    assert attrs["automation"] is False
    assert hass.states.get(SWITCH).state == "off"
    m = members(hass)
    assert (m["living_room"]["status"], m["living_room"]["mode"]) == ("on", "heat")
    assert (m["bedroom"]["status"], m["bedroom"]["mode"]) == ("on", "cool")
    # Shows the highest-priority running unit's mode.
    assert hass.states.get(GROUP).state == "heat"
    assert stored(hass_storage, entry)["standby"] is True


async def test_unrelated_actions_do_not_take_control(
    hass: HomeAssistant, units
) -> None:
    """Targets, priority, schedules, tolerance, options: still no commands."""
    entry = await fresh_mixed(hass, units)

    await call(hass, "set_target_temperature", member_id="bedroom", temperature=70)
    await call(hass, "set_priority_order", priority_order=["bedroom", "living_room"])
    await call(
        hass,
        "set_schedules",
        schedules=[{"name": "All day", "start": "00:00", "end": "00:00"}],
    )
    await call(hass, "set_tolerance", tolerance=1.0)
    await call(hass, "set_hysteresis", hysteresis=0.3)
    await call(hass, "reset_to_default", member_id="bedroom")
    await call(hass, "set_automation", enabled=False)  # already off: no-op

    flow = await hass.config_entries.options.async_init(entry.entry_id)
    flow = await hass.config_entries.options.async_configure(
        flow["flow_id"], {"next_step_id": "comfort"}
    )
    await hass.config_entries.options.async_configure(
        flow["flow_id"], {"tolerance": 2.0, "hysteresis": 0.1}
    )
    await hass.async_block_till_done()
    await refresh(hass, entry)

    assert units.calls == []
    assert hass.states.get(GROUP).attributes["standby"] is True


async def test_waiting_survives_restart(
    hass: HomeAssistant, units, hass_storage
) -> None:
    """Restarting before the user acts keeps waiting."""
    entry = await fresh_mixed(hass, units)
    await call(hass, "set_target_temperature", member_id="living_room", temperature=70)

    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    await refresh(hass, entry)

    assert units.calls == []
    attrs = hass.states.get(GROUP).attributes
    assert attrs["standby"] is True
    assert members(hass)["living_room"]["target_temp"] == 70
    assert stored(hass_storage, entry)["standby"] is True


async def test_unavailable_unit_becoming_available(hass: HomeAssistant, units) -> None:
    """A unit that comes back while waiting is reported, not commanded."""
    units.add(BEDROOM, "unavailable")
    entry = make_entry()
    units.add(LIVING, "heat")
    units.room("sensor.living_room_temp", 80.0)
    units.room("sensor.bedroom_temp", 65.0)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert members(hass)["bedroom"]["status"] == "unavailable"

    units.add(BEDROOM, "cool")
    await refresh(hass, entry)
    assert units.calls == []
    assert members(hass)["bedroom"]["status"] == "on"
    assert units.mode(BEDROOM) == "cool"


async def test_old_state_migration_does_not_take_control(
    hass: HomeAssistant, units
) -> None:
    """Migrating targets/priority from the previous version stays hands-off."""
    mock_restore_cache(
        hass,
        [
            State(
                GROUP,
                "cool",
                {
                    "members": [
                        {"id": "living_room", "target_temp": 76},
                        {"id": "bedroom", "target_temp": 69},
                    ],
                    "current_priority": ["bedroom", "living_room"],
                },
            )
        ],
    )
    entry = await fresh_mixed(hass, units)
    await hass.async_block_till_done()
    await refresh(hass, entry)

    m = members(hass)
    assert m["living_room"]["target_temp"] == 76
    assert m["bedroom"]["target_temp"] == 69
    assert hass.states.get(GROUP).attributes["default_priority"] == [
        "bedroom",
        "living_room",
    ]
    assert hass.states.get(GROUP).attributes["standby"] is True
    assert units.calls == []


async def test_room_power_commands_only_that_unit(hass: HomeAssistant, units) -> None:
    """A room's power button affects that unit only and keeps waiting."""
    entry = await fresh_mixed(hass, units)

    await call(hass, "set_member_power", member_id="bedroom", on=False)
    assert units.calls == [
        ("set_hvac_mode", {"entity_id": BEDROOM, "hvac_mode": "off"})
    ]
    assert units.mode(LIVING) == "heat"

    units.calls.clear()
    await call(hass, "set_member_power", member_id="bedroom", on=True)
    # Turned on in the mode the group shows (living room is heating).
    assert units.calls == [
        ("set_hvac_mode", {"entity_id": BEDROOM, "hvac_mode": "heat"})
    ]

    units.calls.clear()
    units.add(BEDROOM, "cool")  # someone switches it back to cool
    await refresh(hass, entry)
    assert units.calls == []
    assert hass.states.get(GROUP).attributes["standby"] is True


async def test_group_off_turns_units_off_and_keeps_waiting(
    hass: HomeAssistant, units
) -> None:
    """Group off commands every unit off once, then stays hands-off."""
    entry = await fresh_mixed(hass, units)
    await hass.services.async_call(
        "climate", "turn_off", {"entity_id": GROUP}, blocking=True
    )
    await hass.async_block_till_done()
    assert sorted(c[1]["entity_id"] for c in units.calls) == [BEDROOM, LIVING]
    assert {c[1]["hvac_mode"] for c in units.calls} == {"off"}

    units.calls.clear()
    await refresh(hass, entry)
    assert units.calls == []
    assert hass.states.get(GROUP).state == "off"
    assert hass.states.get(GROUP).attributes["standby"] is True


async def test_turning_auto_on_takes_control(
    hass: HomeAssistant, units, hass_storage
) -> None:
    """Auto on ends the wait; after that, normal control, also after restart."""
    entry = await fresh_mixed(hass, units)
    await hass.services.async_call(
        "switch", "turn_on", {"entity_id": SWITCH}, blocking=True
    )
    await hass.async_block_till_done()

    attrs = hass.states.get(GROUP).attributes
    assert attrs["standby"] is False
    assert attrs["automation"] is True
    # Living room (#1, 80° vs 74°) drives cooling; bedroom wants heat, waits.
    assert units.mode(LIVING) == "cool"
    assert units.mode(BEDROOM) == "off"
    assert stored(hass_storage, entry)["standby"] is False

    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(GROUP).attributes["standby"] is False
    assert hass.states.get(GROUP).attributes["automation"] is True


async def test_choosing_mode_takes_control(hass: HomeAssistant, units) -> None:
    """Choosing a mode ends the wait and syncs running units to it."""
    await fresh_mixed(hass, units)
    await call(hass, "set_mode", mode="heat")

    attrs = hass.states.get(GROUP).attributes
    assert attrs["standby"] is False
    assert attrs["automation"] is False
    assert units.mode(LIVING) == "heat"
    assert units.mode(BEDROOM) == "heat"  # running cool unit synced
    # No setpoints pushed: the stored targets were never chosen by the user.
    assert all(name == "set_hvac_mode" for name, _ in units.calls)
