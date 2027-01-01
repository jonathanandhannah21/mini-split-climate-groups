"""Automation keeps a unit working until the room's sensor is at target."""

from __future__ import annotations

from homeassistant.core import HomeAssistant

from .conftest import SWITCH, call, make_entry, refresh, setup_group

LIVING = "climate.living_room_unit"
SENSOR = "sensor.living_room_temp"


def sent(units) -> list[float]:
    return [
        data["temperature"]
        for name, data in units.calls
        if name == "set_temperature" and LIVING in str(data["entity_id"])
    ]


def limits(hass: HomeAssistant, low: float, high: float) -> None:
    state = hass.states.get(LIVING)
    hass.states.async_set(
        LIVING, state.state, {**state.attributes, "min_temp": low, "max_temp": high}
    )


async def test_heating_setpoint_makes_up_for_a_warm_unit(
    hass: HomeAssistant, units
) -> None:
    """Target 74, sensor 68, unit 73: it would stop long before the room is warm."""
    units.add(LIVING, "off", current=73)
    entry = await setup_group(hass, units, living=68.0, bedroom=72.0)
    assert units.mode(LIVING) == "heat"
    assert units.setpoint(LIVING) == 80  # 74 + 5 + 1

    # Unchanged readings send nothing new.
    count = len(sent(units))
    await refresh(hass, entry)
    assert len(sent(units)) == count

    # The real target is back once the room gets there.
    units.room(SENSOR, 74.0)
    await refresh(hass, entry)
    assert units.mode(LIVING) == "off"
    assert units.setpoint(LIVING) == 74


async def test_setpoint_stays_within_the_units_limits(
    hass: HomeAssistant, units
) -> None:
    units.add(LIVING, "off", current=73)
    entry = await setup_group(hass, units, living=68.0, bedroom=72.0)
    limits(hass, 61, 79)
    await refresh(hass, entry)
    assert units.setpoint(LIVING) == 79


async def test_cooling_setpoint_makes_up_for_a_cold_unit(
    hass: HomeAssistant, units
) -> None:
    units.add(LIVING, "off", current=75)
    await setup_group(hass, units, living=80.0, bedroom=72.0)
    assert units.mode(LIVING) == "cool"
    assert units.setpoint(LIVING) == 68  # 74 - 5 - 1


async def test_unit_reading_rooms_use_the_plain_target(
    hass: HomeAssistant, units
) -> None:
    units.add(LIVING, "off", current=68)
    await setup_group(
        hass, units, living=60.0, bedroom=72.0, entry=make_entry(("living_room",))
    )
    assert units.mode(LIVING) == "heat"
    assert units.setpoint(LIVING) == 74


async def test_unit_reading_below_the_sensor_never_lowers_heat(
    hass: HomeAssistant, units
) -> None:
    units.add(LIVING, "off", current=60)
    await setup_group(hass, units, living=68.0, bedroom=72.0)
    assert units.setpoint(LIVING) == 75


async def test_new_target_and_manual_control(hass: HomeAssistant, units) -> None:
    units.add(LIVING, "off", current=73)
    await setup_group(hass, units, living=68.0, bedroom=72.0)
    await call(hass, "set_target_temperature", member_id="living_room", temperature=76)
    assert units.setpoint(LIVING) == 82
    await hass.services.async_call(
        "switch", "turn_off", {"entity_id": SWITCH}, blocking=True
    )
    await hass.async_block_till_done()
    assert units.setpoint(LIVING) == 76


async def test_slow_unit_is_not_sent_the_same_setpoint_over_and_over(
    hass: HomeAssistant, units, freezer
) -> None:
    async def ignore(call) -> None:
        units.calls.append(("set_temperature", dict(call.data)))

    hass.services.async_register("climate", "set_temperature", ignore)
    units.add(LIVING, "off", current=73)
    entry = await setup_group(hass, units, living=68.0, bedroom=72.0)
    for _ in range(4):
        freezer.tick(60)
        await refresh(hass, entry)
    assert sent(units) == [80]
    freezer.tick(120)
    await refresh(hass, entry)
    assert sent(units) == [80, 80]
