# Averis Horizontal Scenes 1.0.0
Foundry VTT v14 / D&D5e 5.3.3 / Monk's Scene Navigation 14.02 or compatible v14 release.

## Installation
Install Module via Manifest URL:
https://raw.githubusercontent.com/Daikaze/scena-navigation/main/module.json

Alternatively download the [ZIP](https://raw.githubusercontent.com/Daikaze/scena-navigation/main/dist/averis-horizontal-scenes-1.0.0.zip) and extract its contents into Data/modules/averis-horizontal-scenes.

Activate both Monk's Scene Navigation and Averis Horizontal Scenes.
In Monk's settings enable Modify Scene Navigation and set Navigation Folders to GM or Everyone.
In Averis Horizontal Scenes settings, enable Horizontal Scene Folders. Optional: Horizontal Scenes Inside Folders; Scene / Folder Width.

This add-on modifies layout only. It does not change hierarchy, scene data, navigation permissions, or Monk's original files. Client settings can restore the original layout.

Validation: Monk 14.02 templates/styles inspected; syntax and layout helper tests. Actual Foundry runtime testing is still required.

## 1.1.0 — Compact horizontal tabs
Viewed/active scenes and root folders share a compact horizontal row. An expanded folder never grows to contain its children; the original nested menu is positioned on a separate row below the top-level buttons. Subfolders add additional aligned rows. Preserves native Monk interactions and hierarchy; observes folder expand/collapse, resize and renders. Default width is 125px (client setting can override). Original theme colors are retained; runtime test with Foundry remains necessary.

## 1.1.1 — Adjustable size
Client settings: Scene / Folder Width (90–350 px), Scene / Folder Height (26–64 px, default 34), Scene / Folder Text Size (10–20 px, default 13). Existing width preferences are preserved. Larger text automatically raises the minimum effective button height. All rows recalculate on settings changes; existing horizontal hierarchy and Monk interactions are unchanged. Live Foundry testing remains necessary.
