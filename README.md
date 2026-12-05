# Layers Pane Plus by dony.

[![English](https://img.shields.io/badge/Language-English-blue.svg)](README.md)
[![Español](https://img.shields.io/badge/Idioma-Español-red.svg)](README_ES.md)
[![Version](https://img.shields.io/badge/version-4.2.0-white.svg)](CHANGELOG.md)
[![After Effects](https://img.shields.io/badge/After%20Effects-2022%2B-9999ff.svg)](#compatibility)
[![CEP](https://img.shields.io/badge/CEP-11-555.svg)](#compatibility)
[![Stack](https://img.shields.io/badge/React%2019%20·%20TypeScript%20·%20Vite-1e1e1e.svg)](#tech-stack)
[![License](https://img.shields.io/badge/license-see%20LICENSE-lightgrey.svg)](LICENSE)

> **[Leer en Español](README_ES.md) | Read in English**

<p align="center">
  <img src="docs/preview.png" alt="Layers Pane Plus panel — Layers tab" width="250">
  &nbsp;&nbsp;
  <img src="docs/edit.png" alt="Layers Pane Plus panel — Edit tab" width="250">
  &nbsp;&nbsp;
  <img src="docs/settings.png" alt="Layers Pane Plus — Settings with Updates status" width="250">
</p>

## Description
Layers Pane Plus is an advanced extension for Adobe After Effects that provides extended functionality for layer creation and management. Previously distributed as a single script, Layers Pane Plus has evolved into a comprehensive CEP extension that offers a more robust, modern, and integrated After Effects experience.

## Current Version
**v4.2.0** - New layout, icons and palette, and a choice to number markers. See [CHANGELOG.md](CHANGELOG.md).

## What's New in v4.2.0
- The tools sit on one sheet of cells, and the Edit tab is grouped into Layer, Markers and Comp. The six layer types fit without scrolling.
- To create a text layer, type in the field at the top of the Layers tab and press Enter.
- The chevron in the corner of a tool opens its options, and the tool shows its current setting under its name.
- After each tool, the footer says what it did. It stays quiet when the tool fails or you cancel its dialog.
- Add marker can number markers or not, separately for the composition and for a layer.
- New icons and a monochrome palette with at least 4.5:1 contrast.
- Settings checks GitHub Releases once when the panel opens. A dot on its icon announces a newer version; open **Updates** to view the release or retry a failed check. Download and installation are manual, and tools work offline.

## Installation

### For users: quick install (recommended)
Each [release](https://github.com/dony-aep/layers-pane-plus/releases/latest) includes a signed `.zxp`. It needs no debug mode and no registry keys.

1. Download and install the free [ZXP/UXP Installer by aescripts + aeplugins](https://aescripts.com/learn/zxp-installer/) (Windows and macOS).
2. Download `layers-pane-plus-vX.Y.Z.zxp` from the latest release.
3. Close After Effects, then open the `.zxp` in the installer: drag it onto the window, or use **File > Open**.
4. Open After Effects and go to **Window > Extensions > Layers Pane Plus**.

> If the installer says no compatible application was found and marks After Effects as "Action required", Adobe's own installer needs the Creative Cloud desktop app running and signed in. You can still install without it: click **Install Anyway**. If that fails, open the installer's settings (gear icon), turn on **Install for current user only**, and install again.

> If you installed an earlier version by copying the `com.donyaep.LayersPanePlus` folder into `C:\Program Files (x86)\Common Files\Adobe\CEP\extensions` (or `/Library/Application Support/Adobe/CEP/extensions` on macOS), delete that copy first. The installer puts the new version in your user folder, and two copies of the same extension can mix their files.

### For users: manual install (zip)
1. Locate the Adobe After Effects CEP Extensions folder:
   - **Windows:** `C:\Program Files (x86)\Common Files\Adobe\CEP\extensions` (or, per user: `%APPDATA%\Adobe\CEP\extensions`)
   - **macOS:** `/Library/Application Support/Adobe/CEP/extensions` (or, per user: `~/Library/Application Support/Adobe/CEP/extensions`)
2. Extract the release zip and copy the `com.donyaep.LayersPanePlus` folder it contains into this directory.
3. Launch After Effects and open the extension via **Window > Extensions > Layers Pane Plus**.

> Unsigned builds require enabling CEP debug mode once. On Windows, double-click `Add Keys.reg`, included in the release zip, or run:
> ```
> reg add "HKCU\Software\Adobe\CSXS.11" /v PlayerDebugMode /t REG_SZ /d 1 /f
> ```
> On macOS, in Terminal:
> ```
> defaults write com.adobe.CSXS.11 PlayerDebugMode 1 && killall cfprefsd
> ```

### For developers (build from source)
Requires **Node.js 20.19+ or 22.12+** (Vite 8 requirement).

```bash
npm install        # install dependencies
npm run dev        # start the Vite dev server (browser preview)
npm test           # unit tests (vitest)
npm run build      # type-check + production build to dist/
npm run deploy     # build + copy to %APPDATA%\Adobe\CEP\extensions (local install)
npm run package    # build + zip dist/ into releases/ for distribution
npm run sign       # build + signed .zxp in releases/ (needs ZXPSignCmd and a certificate)
```

After `npm run deploy`, restart After Effects to load the updated panel.

## Tech Stack
- **React 19** + **TypeScript** UI, bundled with **Vite** (`build.target: chrome88`).
- **react-aria-components** for accessible, keyboard-navigable controls.
- **CSS Modules** + design tokens (no Tailwind), monochrome theme.
- Google Sans and the icons ([Lucide](https://lucide.dev) plus the panel's own SVG icons) bundled locally — offline-safe, no CDN.
- **ExtendScript** host logic (`public/jsx/scripts.jsx`) bridged to the UI via `CSInterface.evalScript`.

## Compatibility
| Requirement | Minimum |
|---|---|
| After Effects | 2022 (22.0) |
| CEP runtime | 11 (Chromium 88) |

> The floor is After Effects 22.0 because the Markers tool relies on `Layer.id`, introduced in After Effects 22.0.

## Main Features
- Quick creation of various layer types: Text, Solid, Null Object, Shape, Camera, Light, Adjustment
- Deletion of selected layers with confirmation
- Layer sequencing based on selection order with reverse option
- Splitting of layers at the current time indicator with directional trim options
- Precomposing selected layers using the native After Effects dialog
- Creation of new compositions through the native After Effects dialog
- **Markers tool:** add markers to the composition or the selected layer, numbered or not (numbering reuses gaps), remove all markers, and **detect & reposition** existing markers — individually or as a group — in frames with a timecode display
- Auto Parent Layers (Compatible with all layer types)
- Match Layer Duration (Compatible with all layer types)
- Settings panel for customizing extension behavior
- User-friendly interface with icon buttons
- Dockable panel in the workspace
- Responsive and resizable UI

## Settings Options
- Parent the selection to it: The new layer goes above each selected layer and becomes its parent
- Match its duration: The new layer starts and ends where the selected layer does
- Auto Delete Split Parts: Option to automatically delete split parts
- Trim Direction: Choose whether to keep the left or right side when splitting with auto delete enabled
- Show Delete Confirmation: Toggle confirmation dialog for layer deletion
- Reverse Sequence Order: Create layer sequences in reverse selection order
- Number Markers: Number new markers, set separately for the composition and for layers

## Usage
1. Open Adobe After Effects
2. Go to **Window > Extensions > Layers Pane Plus**
3. Use the buttons to create different types of layers or perform actions. To create a text layer, type in the field at the top of the Layers tab and press Enter. The chevron in the corner of a button opens its options
4. Access the Settings panel to customize script behavior
5. For layer sequencing:
   - Select layers in the desired order
   - Toggle "Reverse Order" option if needed
   - Click the sequence button
   - The extension will detect if layers are already sequenced and ask for confirmation
6. For creating layers with parenting or duration matching:
   - Enable desired options in Settings panel
   - Select target layer(s) - multiple layers supported for all layer types
   - Create new layer of any type (Text, Shape, Null, Solid, Light, Camera, or Adjustment)
7. For splitting layers:
   - Position the time indicator
   - Select specific layers or leave unselected for all layers
   - Click the split button
   - When "Auto Delete Split" is enabled, use the "Trim Left" and "Trim Right" buttons to choose whether to keep the left or right side of the split
8. For precomposing:
   - Select layers to precompose
   - Click the precompose button
   - Use the native After Effects dialog
9. For Layer Settings:
   - Select only ONE layer (extension will warn if multiple layers are selected)
   - Click Layer Settings button
10. For Markers:
   - Open the options of **Add marker** with its chevron and choose the target (Comp or Layer)
   - Tick **Number markers** to number the new markers of that target (numbering reuses gaps)
   - Click **Add marker** to add a marker at the current time (layer markers require a single selected layer)
   - Use **Remove all markers** to clear markers from the target
   - Click **Find markers** to list existing markers and move them by frame — one at a time or all together while keeping their spacing

## Version History

For detailed version history and changelog, please see [CHANGELOG.md](CHANGELOG.md).

## Support
For help or to provide feedback, please contact me at:
[https://linktr.ee/Dony.ae](https://linktr.ee/Dony.ae)

Enjoy the extension and happy creating!
