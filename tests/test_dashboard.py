"""The home dashboard page: setup, layout checks and removal."""

from __future__ import annotations

from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.components.frontend import DATA_PANELS, async_system_store
from homeassistant.components.frontend.storage import async_user_store
from homeassistant.config_entries import SOURCE_USER, ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType

DOMAIN = "mini_split_climate_groups"
MODULE = f"custom_components.{DOMAIN}.dashboard"
LAYOUT = {"title": "Home", "floors": ["Main"], "rooms": [{"name": "Den", "floor": 0}]}


@pytest.fixture
def panel(hass: HomeAssistant):
    """Stand-ins for the web server and the sidebar."""
    hass.http = MagicMock(async_register_static_paths=AsyncMock())
    with (
        patch(f"{MODULE}.panel_custom.async_register_panel", AsyncMock()) as add,
        patch(f"{MODULE}.frontend.async_remove_panel") as remove,
    ):
        yield MagicMock(add=add, remove=remove)


async def start(hass: HomeAssistant, choice: str):
    flow = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    assert flow["type"] is FlowResultType.MENU
    return await hass.config_entries.flow.async_configure(
        flow["flow_id"], {"next_step_id": choice}
    )


async def add_dashboard(hass: HomeAssistant, layout=LAYOUT):
    flow = await start(hass, "dashboard")
    result = await hass.config_entries.flow.async_configure(
        flow["flow_id"], {"layout": layout}
    )
    await hass.async_block_till_done()
    return result


async def test_adds_its_own_page(hass: HomeAssistant, panel) -> None:
    result = await add_dashboard(hass)
    assert result["type"] is FlowResultType.CREATE_ENTRY
    args = panel.add.call_args.kwargs
    assert args["frontend_url_path"] == "home-view"
    assert args["config"] == LAYOUT
    assert "home-dashboard.js?v=" in args["module_url"]


async def test_layout_needs_named_rooms(hass: HomeAssistant, panel) -> None:
    result = await add_dashboard(hass, {"rooms": [{"floor": 0}]})
    assert result["errors"] == {"base": "invalid_layout"}
    panel.add.assert_not_called()


async def test_only_one_dashboard(hass: HomeAssistant, panel) -> None:
    await add_dashboard(hass)
    assert (await start(hass, "dashboard"))["reason"] == "already_configured"


async def test_edit_layout_and_remove(hass: HomeAssistant, panel) -> None:
    entry = (await add_dashboard(hass))["result"]
    new = {**LAYOUT, "rooms": [{"name": "Attic", "floor": 0}]}
    flow = await hass.config_entries.options.async_init(entry.entry_id)
    assert flow["step_id"] == "layout"
    await hass.config_entries.options.async_configure(flow["flow_id"], {"layout": new})
    await hass.async_block_till_done()
    assert panel.add.call_args.kwargs["config"] == new
    assert entry.state is ConfigEntryState.LOADED
    # Static files are served once per start, however often the page reloads.
    assert hass.http.async_register_static_paths.await_count == 1

    await hass.config_entries.async_remove(entry.entry_id)
    assert panel.remove.called


async def set_layout(hass: HomeAssistant, entry, layout) -> None:
    flow = await hass.config_entries.options.async_init(entry.entry_id)
    await hass.config_entries.options.async_configure(
        flow["flow_id"], {"layout": layout}
    )
    await hass.async_block_till_done()


async def test_main_page(hass: HomeAssistant, panel) -> None:
    """`main` opens this page first and gives the place back when removed."""
    store = await async_system_store(hass)
    await store.async_set_item("core", {"default_panel": "old", "onboarded": "x"})
    entry = (await add_dashboard(hass))["result"]
    assert store.data["core"]["default_panel"] == "old"

    main = {**LAYOUT, "main": True}
    await set_layout(hass, entry, main)
    assert store.data["core"] == {"default_panel": "home-view", "onboarded": "x"}
    assert entry.state is ConfigEntryState.LOADED

    # Another page picked later in Home Assistant is respected.
    await store.async_set_item("core", {"default_panel": "other"})
    await hass.config_entries.async_reload(entry.entry_id)
    assert store.data["core"]["default_panel"] == "other"
    await set_layout(hass, entry, LAYOUT)
    assert store.data["core"]["default_panel"] == "other"

    await set_layout(hass, entry, main)
    assert store.data["core"]["default_panel"] == "home-view"
    await hass.config_entries.async_remove(entry.entry_id)
    assert store.data["core"]["default_panel"] == "other"


async def test_main_page_for_everyone(hass: HomeAssistant, panel) -> None:
    """Personal start pages are cleared once and come back when undone."""
    one = await hass.auth.async_create_user("One")
    two = await hass.auth.async_create_user("Two")
    first = await async_user_store(hass, one.id)
    second = await async_user_store(hass, two.id)
    await first.async_set_item("core", {"default_panel": "mine", "keep": 1})
    entry = (await add_dashboard(hass))["result"]
    assert first.data["core"]["default_panel"] == "mine"

    await set_layout(hass, entry, {**LAYOUT, "main": True})
    assert first.data["core"] == {"keep": 1}

    # A choice made afterwards is left alone.
    await second.async_set_item("core", {"default_panel": "later"})
    await hass.config_entries.async_reload(entry.entry_id)
    assert second.data["core"]["default_panel"] == "later"

    await set_layout(hass, entry, LAYOUT)
    assert first.data["core"] == {"keep": 1, "default_panel": "mine"}
    assert second.data["core"]["default_panel"] == "later"


async def test_main_page_is_the_overview(hass: HomeAssistant, panel) -> None:
    """The old Overview leaves the sidebar but is not removed."""
    old = MagicMock(sidebar_title="Overview", show_in_sidebar=True)
    hass.data[DATA_PANELS] = {"lovelace": old}
    entry = (await add_dashboard(hass))["result"]
    assert old.show_in_sidebar is True
    assert panel.add.call_args.kwargs["sidebar_title"] == "Home"

    await set_layout(hass, entry, {**LAYOUT, "main": True})
    assert panel.add.call_args.kwargs["sidebar_title"] == "Overview"
    assert old.show_in_sidebar is False

    await set_layout(hass, entry, LAYOUT)
    assert panel.add.call_args.kwargs["sidebar_title"] == "Home"
    assert old.show_in_sidebar is True


async def test_other_dashboards_stay_in_the_sidebar(hass: HomeAssistant, panel) -> None:
    """Only a dashboard called Overview makes room."""
    old = MagicMock(sidebar_title="Family", show_in_sidebar=True)
    hass.data[DATA_PANELS] = {"lovelace": old}
    await add_dashboard(hass, {**LAYOUT, "main": True})
    assert old.show_in_sidebar is True


async def test_group_form_is_still_there(hass: HomeAssistant) -> None:
    assert (await start(hass, "group"))["step_id"] == "group"
