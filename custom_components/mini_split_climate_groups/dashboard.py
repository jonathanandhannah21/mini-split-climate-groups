"""The home dashboard: its own sidebar page, separate from other dashboards."""

from __future__ import annotations

from hashlib import sha256
from pathlib import Path
from typing import Any

from homeassistant.components import frontend, panel_custom
from homeassistant.components.frontend.storage import async_user_store
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import DOMAIN

CONF_KIND = "kind"
CONF_LAYOUT = "layout"
KIND_DASHBOARD = "dashboard"

PANEL_PATH = "home-view"
PANEL_ELEMENT = "msc-home-dashboard"
FRONTEND_DIR = Path(__file__).parent / "frontend"
STATIC_URL = f"/{DOMAIN}_frontend"
STATIC_READY = f"{DOMAIN}_static_ready"

# Remembered on the entry: the main page before this one took its place.
CONF_REPLACED_PANEL = "replaced_panel"
# And the start pages people had picked for themselves, by user id.
CONF_REPLACED_USER_PANELS = "replaced_user_panels"

# As the main page, this one is the sidebar's Overview.
OVERVIEW_TITLE = "Overview"
OLD_OVERVIEW_PATH = "lovelace"
HIDDEN_OVERVIEW = f"{DOMAIN}_hidden_overview"


def valid_layout(layout: Any) -> bool:
    """Check the parts the page cannot do without."""
    return (
        isinstance(layout, dict)
        and isinstance(layout.get("rooms"), list)
        and all(isinstance(r, dict) and r.get("name") for r in layout["rooms"])
    )


def _file_version() -> str:
    data = (FRONTEND_DIR / "home-dashboard.js").read_bytes()
    return sha256(data).hexdigest()[:10]


async def _async_set_main_page(hass: HomeAssistant, path: str | None) -> None:
    store = await frontend.async_system_store(hass)
    core = store.data.get("core") or {}
    await store.async_set_item("core", {**core, "default_panel": path})


async def _async_apply_main_page(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Follow the layout's `main` key: open this page first, or stop doing so.

    Only acts when the key changes, so another page picked later in Home
    Assistant's own settings stays picked.
    """
    wanted = bool(entry.options.get(CONF_LAYOUT, {}).get("main"))
    if wanted and CONF_REPLACED_PANEL not in entry.data:
        store = await frontend.async_system_store(hass)
        before = (store.data.get("core") or {}).get("default_panel")
        await _async_set_main_page(hass, PANEL_PATH)
        hass.config_entries.async_update_entry(
            entry, data={**entry.data, CONF_REPLACED_PANEL: before}
        )
    if wanted and CONF_REPLACED_USER_PANELS not in entry.data:
        hass.config_entries.async_update_entry(
            entry,
            data={
                **entry.data,
                CONF_REPLACED_USER_PANELS: await _async_clear_user_pages(hass),
            },
        )
    if not wanted and CONF_REPLACED_PANEL in entry.data:
        await async_restore_main_page(hass, entry)
        gone = (CONF_REPLACED_PANEL, CONF_REPLACED_USER_PANELS)
        data = {k: v for k, v in entry.data.items() if k not in gone}
        hass.config_entries.async_update_entry(entry, data=data)


async def _async_clear_user_pages(hass: HomeAssistant) -> dict[str, str]:
    """Let everyone start on the main page; return what they had picked."""
    before: dict[str, str] = {}
    for user in await hass.auth.async_get_users():
        if user.system_generated:
            continue
        store = await async_user_store(hass, user.id)
        core = dict(store.data.get("core") or {})
        if picked := core.pop("default_panel", None):
            before[user.id] = picked
            await store.async_set_item("core", core)
    return before


async def async_restore_main_page(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Bring back the earlier main page, if this one is still in its place."""
    if CONF_REPLACED_PANEL not in entry.data:
        return
    store = await frontend.async_system_store(hass)
    if (store.data.get("core") or {}).get("default_panel") == PANEL_PATH:
        await _async_set_main_page(hass, entry.data[CONF_REPLACED_PANEL])
    for user_id, path in entry.data.get(CONF_REPLACED_USER_PANELS, {}).items():
        if await hass.auth.async_get_user(user_id) is None:
            continue
        user_store = await async_user_store(hass, user_id)
        core = user_store.data.get("core") or {}
        if not core.get("default_panel"):
            await user_store.async_set_item("core", {**core, "default_panel": path})


def _show_old_overview(hass: HomeAssistant, show: bool) -> None:
    """Take Home Assistant's own Overview out of the sidebar, or put it back.

    Nothing is saved or deleted: the dashboard still opens from the dashboard
    settings, and is back in the sidebar once this page stops being the main one.
    """
    panel = hass.data.get(frontend.DATA_PANELS, {}).get(OLD_OVERVIEW_PATH)
    if show:
        if hass.data.pop(HIDDEN_OVERVIEW, False) and panel:
            panel.show_in_sidebar = True
    elif panel and panel.sidebar_title == OVERVIEW_TITLE and panel.show_in_sidebar:
        panel.show_in_sidebar = False
        hass.data[HIDDEN_OVERVIEW] = True


async def async_setup_dashboard(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Serve the page and add it to the sidebar."""
    if not hass.data.get(STATIC_READY):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(FRONTEND_DIR), True)]
        )
        hass.data[STATIC_READY] = True

    main = bool(entry.options.get(CONF_LAYOUT, {}).get("main"))
    if main:
        _show_old_overview(hass, False)

    # The version in the address makes browsers fetch a changed file.
    version = await hass.async_add_executor_job(_file_version)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_PATH,
        webcomponent_name=PANEL_ELEMENT,
        module_url=f"{STATIC_URL}/home-dashboard.js?v={version}",
        sidebar_title=OVERVIEW_TITLE if main else entry.title,
        sidebar_icon="mdi:home" if main else "mdi:home-heart",
        config=dict(entry.options.get(CONF_LAYOUT, {})),
        require_admin=False,
    )
    await _async_apply_main_page(hass, entry)
    entry.async_on_unload(entry.add_update_listener(_async_layout_changed))
    return True


async def _async_layout_changed(hass: HomeAssistant, entry: ConfigEntry) -> None:
    hass.config_entries.async_schedule_reload(entry.entry_id)


def async_unload_dashboard(hass: HomeAssistant) -> bool:
    """Take the page out of the sidebar."""
    _show_old_overview(hass, True)
    frontend.async_remove_panel(hass, PANEL_PATH)
    return True
