# Home dashboard page

An optional full page for the sidebar: a cutaway house, room cards (shades,
lights, music), your climate groups, security, cameras and upkeep. It is its own
page at `/home-view`, so your other dashboards are never touched. Deleting the
entry removes the page.

Add it from **Settings → Devices & services → Add integration → Mini Split
Climate Groups → The home dashboard page**. To change it later, use
**Configure** on that entry.

The layout is stored in Home Assistant. Only `rooms` is required; anything left
out is hidden, and an empty `shades` or `lights` list shows a "not connected"
placeholder.

```yaml
title: Home
floors: [Top, Main, Basement]        # the last one is drawn underground
weather: weather.home
alarm: alarm_control_panel.home
rooms:
  - name: Family Room
    short: Family                    # shorter name for the house picture
    floor: 1
    w: 150                           # relative width in the house picture
    wall: "#6a4a40"
    picture: sofa                    # sofa, bed, bunk, desk, toys, stairs, openplan
    climate: climate.family_room
    shades:
      - {name: "1", entity: cover.shade_1_bottom, top: cover.shade_1_top}
    shade_scenes: {open: scene.open, privacy: scene.privacy, closed: scene.closed}
    lights:
      - {name: Ceiling, entity: light.family_ceiling}
    music:
      player: media_player.main_floor
      speakers: [{name: Family Room, entity: media_player.family_room}]
climate:
  - {name: Upstairs, entity: climate.upstairs, names: {bedroom: Bedroom}}
doors:
  # room: the room or blank space whose card and picture show this door
  - {name: Front, door: binary_sensor.front_door, lock: lock.front_door, room: Family Room}
leaks: [{name: Kitchen, entity: binary_sensor.kitchen_leak}]
cameras:
  - {name: Porch, camera: camera.porch, last: sensor.porch_last, battery: sensor.porch_battery}
batteries: [{name: Front lock, entity: sensor.front_lock_battery, note: AA}]
```

For top-down shades, `top` and `bottom` in `shade_scenes` add **Top** and **Bottom**
buttons in place of Privacy.

A laundry room opens its machines when tapped in the house:

```yaml
blanks:
  - {name: Laundry, icon: WashingMachine, floor: 0, w: 62, laundry: true, climate: climate.laundry}
laundry:
  - {name: Washer, icon: WashingMachine, status: sensor.washer_status, remaining: sensor.washer_remaining, total: sensor.washer_total}
```

A blank space can also hold shortcuts to other pages, for example
`links: [{name: Circuit breakers, icon: Flash, path: /my-power-page}]`. A door with
`garage: true` is drawn as a roll-up door. A door without a
`lock` shows as not connected; add `noLock: true` if it has none. `at: left` or `at: right` stands a door against
that wall of its room.

`total` is the length of the whole cycle and fills the ring; without such a sensor, give
`typical: 60` in minutes.

Add `kitchenette: true` to the laundry space to draw a counter, sink and fridge
beside the machines. In `laundry`, `under: Washer` draws a machine beneath the one it names, and
`storage: true` draws a drawer beneath it.

`solar: {entity: sensor.solar_power}` draws solar panels on the roof. They light up
while generating, and tapping them opens the energy page (or `path`).

`trash: {garbage: sensor.garbage, recycling: sensor.recycling}` shows a pill the day before
each pickup. The sensors come from the Waste Collection Schedule integration, which lists
the pickup dates.

`main: true` makes this the page Home Assistant opens first, for everyone. Start
pages people had picked in their profile are cleared once; picking one again later
works. It then takes the name Overview in the sidebar, and
Home Assistant's own Overview dashboard is hidden from the sidebar but kept. Taking it out, or deleting the entry, brings back
the pages that were first before. Picking another page in Home Assistant's settings still
works.

With `picture: openplan`, a room is drawn with its front door, couch, dining table
and kitchen. Give a light `spot: door`, `couch`, `table` or `kitchen` to tie it to
one lamp, and a shade `spot: couch` or `table` to tie it to one window.

Lights that belong to no room card go in `lightTiles`, shown under the rooms of their floor.
`entities` puts several dimmers on one slider, and a `switch` becomes an on/off button. A
blank space can show switches on its own card with `switches: [{name: Lights, entity: switch.garage}]`.

```yaml
lightTiles:
  - {name: Bathroom, floor: 0, entities: [light.bath_ceiling, light.bath_mirror]}
  - {name: Back deck, floor: 1, entity: switch.back_deck}
```

Other keys: `dogs`, `otherDoors`, `offline`,
`planned`, `links`, `hints`, `lowBattery`.

Camera history is read from Home Assistant only while the Cameras view is open,
and a video loads only when it is tapped. Turning the alarm off, unlocking a
door and letting a group take control for the first time all ask first.
