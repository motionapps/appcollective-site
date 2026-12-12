---
notion_id: 4331f599-42fe-8198-bc4f-c06ee7eb3eb8
icon: "🗺️"
properties:
  Name: Borderland Map
  Pitch: Map app for The Borderland festival.
  Platform: [iOS, Android, Web]
  Stack: React Native / Expo, MapLibre, GeoJSON
  Stage: Working build
  Current repo: https://github.com/motionapps/borderland-map
  Local folder: ReactPages/borderland-map
  OSS readiness: Not started
  Licence: TBD
  IP cleared: Needs check
screenshot_size:
  - 480
  - 1040
screenshots:
  - file: 1.webp
    alt: "Borderland Map: a satellite map of The Borderland with neighbourhoods such as Highlands, Lowlands, Downtown and Swamp outlined, and a search bar for buildings, neighbourhoods and camps"
    caption: Search buildings, neighbourhoods and camps on a satellite map.
site:
  icon: map
  category: TravelApplication
  os: iOS, Android, Web
  stack:
    - React Native
    - Expo
    - MapLibre
    - GeoJSON
  title: "Borderland Map: A Map App for The Borderland Festival"
  description: A map app for The Borderland festival on iOS, Android and the web. Built with React Native, Expo and MapLibre, and going open source.
  h1: "Borderland Map: find your way around The Borderland"
  lede: A festival map for The Borderland, on your phone and in the browser.
  what:
    - Borderland Map is a map app for The Borderland festival. It puts the festival site on your phone so you can find your way around.
    - It runs on iOS, Android and the web from one React Native and Expo codebase. The map is drawn with MapLibre from GeoJSON data, which makes the map data easy to read and update.
  who: People going to The Borderland, and developers who want an open example of a MapLibre map in an Expo app.
  faq:
    - - What is Borderland Map?
      - A map app for The Borderland festival that runs on iOS, Android and the web.
    - - How is the map built?
      - With MapLibre, drawing the festival site from GeoJSON data, in a React Native and Expo app.
    - - Can I help with the map data?
      - Yes. When the repository opens, map fixes and new places will be welcome as contributions.
    - - Is Borderland Map open source?
      - It is being prepared for release in the open as part of App Collective.
---
## Pitch

Map of The Borderland with points of interest and location, built on MapLibre.

## What it does

- Shows The Borderland festival site on a map, with neighbourhoods, buildings and camps you can search.
- Runs on iOS, Android and the web from one Expo codebase.

## Open-source readiness

- Based on the original Borderland web map (`borderland-original-map-main`): check its licence and the rights to map data and icons
- README is still the Expo template: rewrite

## Open questions

- Make it a generic "festival map" template other events can fork?
