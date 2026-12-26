"""The home dashboard: its own sidebar page, separate from other dashboards."""

from __future__ import annotations

from hashlib import sha256
from pathlib import Path
from typing import Any

from homeassistant.components import frontend, panel_custom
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


async def async_setup_dashboard(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Serve the page and add it to the sidebar."""
    if not hass.data.get(STATIC_READY):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(FRONTEND_DIR), True)]
        )
        hass.data[STATIC_READY] = True

    # The version in the address makes browsers fetch a changed file.
    version = await hass.async_add_executor_job(_file_version)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_PATH,
        webcomponent_name=PANEL_ELEMENT,
        module_url=f"{STATIC_URL}/home-dashboard.js?v={version}",
        sidebar_title=entry.title,
        sidebar_icon="mdi:home-heart",
        config=dict(entry.options.get(CONF_LAYOUT, {})),
        require_admin=False,
    )
    entry.async_on_unload(entry.add_update_listener(_async_layout_changed))
    return True


async def _async_layout_changed(hass: HomeAssistant, entry: ConfigEntry) -> None:
    hass.config_entries.async_schedule_reload(entry.entry_id)


def async_unload_dashboard(hass: HomeAssistant) -> bool:
    """Take the page out of the sidebar."""
    frontend.async_remove_panel(hass, PANEL_PATH)
    return True
