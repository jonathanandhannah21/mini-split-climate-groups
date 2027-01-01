"""A room sensor that stops reporting is set aside for the unit's own reading."""

from __future__ import annotations

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

from .conftest import members, refresh, setup_group

LIVING = "climate.living_room_unit"
SENSOR = "sensor.living_room_temp"
HUMIDITY = "sensor.living_room_humidity"


@pytest.fixture
def sensor_device(hass: HomeAssistant) -> None:
    """Put the living room's sensors on one device."""
    owner = MockConfigEntry(domain="fake_radio")
    owner.add_to_hass(hass)
    device = dr.async_get(hass).async_get_or_create(
        config_entry_id=owner.entry_id, identifiers={("fake_radio", "1")}
    )
    for kind in ("temp", "humidity"):
        er.async_get(hass).async_get_or_create(
            "sensor",
            "fake_radio",
            kind,
            suggested_object_id=f"living_room_{kind}",
            device_id=device.id,
            config_entry=owner,
        )


def living(hass: HomeAssistant) -> dict:
    return members(hass)["living_room"]


def unit_reads(hass: HomeAssistant, temp: float) -> None:
    state = hass.states.get(LIVING)
    hass.states.async_set(
        LIVING, state.state, {**state.attributes, "current_temperature": temp}
    )


async def test_silent_sensor_is_set_aside_until_it_reports(
    hass: HomeAssistant, units, freezer, sensor_device
) -> None:
    entry = await setup_group(hass, units, living=65.0, bedroom=72.0)
    unit_reads(hass, 71.0)
    await refresh(hass, entry)
    assert living(hass)["current_temp"] == 65.0
    assert living(hass)["sensor_problem"] is None
    assert living(hass)["sensor_last_seen"] is None

    freezer.tick(2 * 3600 - 60)
    await refresh(hass, entry)
    assert living(hass)["current_temp"] == 65.0

    freezer.tick(120)
    await refresh(hass, entry)
    room = living(hass)
    assert room["current_temp"] == 71.0
    assert room["temp_source"] == "unit"
    assert room["sensor_problem"] == "quiet"
    assert room["sensor_last_seen"]

    units.room(SENSOR, 66.0)
    await refresh(hass, entry)
    room = living(hass)
    assert (room["current_temp"], room["temp_source"]) == (66.0, "sensor")
    assert room["sensor_problem"] is None


async def test_steady_room_is_not_a_silent_sensor(
    hass: HomeAssistant, units, freezer, sensor_device
) -> None:
    """Humidity still coming in shows the sensor is alive."""
    entry = await setup_group(hass, units, living=65.0, bedroom=72.0)
    unit_reads(hass, 71.0)
    for hour in range(5):
        freezer.tick(3600)
        hass.states.async_set(HUMIDITY, str(40 + hour))
        await refresh(hass, entry)
        assert living(hass)["current_temp"] == 65.0
        assert living(hass)["sensor_problem"] is None


async def test_helper_sensor_may_stay_the_same(
    hass: HomeAssistant, units, freezer
) -> None:
    entry = await setup_group(hass, units, living=65.0, bedroom=72.0)
    unit_reads(hass, 71.0)
    freezer.tick(24 * 3600)
    await refresh(hass, entry)
    assert living(hass)["current_temp"] == 65.0
    assert living(hass)["sensor_problem"] is None


@pytest.mark.parametrize("gone", ["unavailable", "unknown", "nan", "removed"])
async def test_offline_sensor_is_set_aside_after_a_grace_period(
    hass: HomeAssistant, units, freezer, gone: str
) -> None:
    entry = await setup_group(hass, units, living=65.0, bedroom=72.0)
    unit_reads(hass, 71.0)
    if gone == "removed":
        hass.states.async_remove(SENSOR)
    else:
        units.room(SENSOR, gone)
    freezer.tick(14 * 60)
    await refresh(hass, entry)
    assert living(hass)["current_temp"] == 65.0
    assert living(hass)["sensor_problem"] is None

    freezer.tick(2 * 60)
    await refresh(hass, entry)
    assert living(hass)["current_temp"] == 71.0
    assert living(hass)["sensor_problem"] == "offline"

    units.room(SENSOR, 66.0)
    await refresh(hass, entry)
    assert living(hass)["current_temp"] == 66.0
    assert living(hass)["sensor_problem"] is None


async def test_sensor_offline_since_startup_falls_back(
    hass: HomeAssistant, units, freezer
) -> None:
    entry = await setup_group(hass, units, living="unavailable", bedroom=72.0)
    unit_reads(hass, 71.0)
    await refresh(hass, entry)
    assert living(hass)["current_temp"] is None
    freezer.tick(16 * 60)
    await refresh(hass, entry)
    assert living(hass)["current_temp"] == 71.0
    assert living(hass)["sensor_problem"] == "offline"
