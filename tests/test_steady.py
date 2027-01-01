"""A steady room's unit stays on at target and eases down."""

from __future__ import annotations

from homeassistant.core import HomeAssistant

from .conftest import call, make_entry, members, refresh, setup_group

LIVING = "climate.living_room_unit"
SENSOR = "sensor.living_room_temp"


def steady_entry(**extra):
    entry = make_entry(tolerance=3, **extra)
    entry.data["members"][0]["steady"] = True
    return entry


async def step(hass, entry, units, freezer, room, unit) -> None:
    freezer.tick(130)
    units.room(SENSOR, room)
    units.unit_reading(LIVING, unit)
    await refresh(hass, entry)


async def test_holds_at_target_and_stops_well_past_it(
    hass: HomeAssistant, units, freezer
) -> None:
    units.add(LIVING, "off", current=69)
    entry = await setup_group(
        hass, units, living=70.0, bedroom=72.0, entry=steady_entry()
    )
    # 4 short in the room: the unit, which reads 1 lower, sees 4 short too.
    assert units.mode(LIVING) == "heat"
    assert units.setpoint(LIVING) == 73

    await step(hass, entry, units, freezer, 74.0, 72)
    assert units.mode(LIVING) == "heat"
    assert units.setpoint(LIVING) == 72
    assert members(hass)["living_room"]["status"] == "running"

    await step(hass, entry, units, freezer, 74.9, 73)
    assert units.mode(LIVING) == "heat"
    assert units.setpoint(LIVING) == 72  # below its own reading: eases off

    await step(hass, entry, units, freezer, 75.2, 73)
    assert units.mode(LIVING) == "off"
    assert units.setpoint(LIVING) == 74

    # Off stays off until the restart gap.
    await step(hass, entry, units, freezer, 73.5, 71)
    assert units.mode(LIVING) == "off"
    await step(hass, entry, units, freezer, 73.0, 71)
    assert units.mode(LIVING) == "heat"


async def test_dipping_below_target_does_not_restart(
    hass: HomeAssistant, units, freezer
) -> None:
    units.add(LIVING, "off", current=69)
    entry = await setup_group(
        hass, units, living=70.0, bedroom=72.0, entry=steady_entry()
    )
    for room in (74.0, 73.6, 74.3, 73.4, 74.0):
        await step(hass, entry, units, freezer, room, 71)
    modes = [
        d["hvac_mode"]
        for n, d in units.calls
        if n == "set_hvac_mode" and LIVING in str(d["entity_id"])
    ]
    assert modes == ["heat"]


async def test_cooling_is_mirrored(hass: HomeAssistant, units, freezer) -> None:
    units.add(LIVING, "off", current=79)
    entry = await setup_group(
        hass, units, living=78.0, bedroom=72.0, entry=steady_entry()
    )
    assert units.mode(LIVING) == "cool"
    assert units.setpoint(LIVING) == 75
    await step(hass, entry, units, freezer, 73.5, 74)
    assert units.mode(LIVING) == "cool"
    assert units.setpoint(LIVING) == 75
    await step(hass, entry, units, freezer, 72.8, 74)
    assert units.mode(LIVING) == "off"


async def test_setpoint_moves_at_most_every_two_minutes(
    hass: HomeAssistant, units, freezer
) -> None:
    units.add(LIVING, "off", current=71)
    entry = await setup_group(
        hass, units, living=70.0, bedroom=72.0, entry=steady_entry()
    )
    assert units.setpoint(LIVING) == 75
    freezer.tick(30)
    units.unit_reading(LIVING, 68)
    await refresh(hass, entry)
    assert units.setpoint(LIVING) == 75
    freezer.tick(100)
    await refresh(hass, entry)
    assert units.setpoint(LIVING) == 72
    # A new target from the user does not wait.
    await call(hass, "set_target_temperature", member_id="living_room", temperature=76)
    assert units.setpoint(LIVING) == 74


async def test_gives_way_when_the_group_switches(
    hass: HomeAssistant, units, freezer
) -> None:
    units.add(LIVING, "off", current=72)
    entry = await setup_group(
        hass, units, living=70.0, bedroom=72.0, entry=steady_entry(mode_hold=0)
    )
    await step(hass, entry, units, freezer, 74.0, 72)
    assert units.mode(LIVING) == "heat"
    units.room("sensor.bedroom_temp", 76.0)
    await refresh(hass, entry)
    assert units.mode("climate.bedroom_unit") == "cool"
    assert units.mode(LIVING) == "off"


async def test_set_in_options(hass: HomeAssistant, units) -> None:
    entry = await setup_group(hass, units, living=74.0, bedroom=72.0)
    assert members(hass)["living_room"]["steady"] is False
    options = hass.config_entries.options
    flow = await options.async_init(entry.entry_id)
    flow = await options.async_configure(
        flow["flow_id"], {"next_step_id": "room_sensor"}
    )
    flow = await options.async_configure(flow["flow_id"], {"member": "living_room"})
    await options.async_configure(
        flow["flow_id"], {"temp_sensor": SENSOR, "steady": True}
    )
    await hass.async_block_till_done()
    m = members(hass)
    assert m["living_room"]["steady"] is True
    assert m["living_room"]["restart_gap"] == 1
    assert m["bedroom"]["steady"] is False


async def test_just_past_target_keeps_working(
    hass: HomeAssistant, units, freezer
) -> None:
    """A hair past target is no reason to stop; half a degree eases once."""
    units.add(LIVING, "off", current=69)
    entry = await setup_group(
        hass, units, living=70.0, bedroom=72.0, entry=steady_entry()
    )
    await step(hass, entry, units, freezer, 74.1, 73)
    assert units.setpoint(LIVING) == 73
    await step(hass, entry, units, freezer, 74.6, 73)
    assert units.setpoint(LIVING) == 72
    # Its reading drops while it eases: the setpoint does not chase it.
    for reading in (72, 71, 70):
        await step(hass, entry, units, freezer, 74.6, reading)
        assert units.setpoint(LIVING) == 72
    # Back near target it follows the room again.
    await step(hass, entry, units, freezer, 74.1, 71)
    assert units.setpoint(LIVING) == 71
    assert units.mode(LIVING) == "heat"
