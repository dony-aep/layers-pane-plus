# Changelog

All notable changes to Layers Pane Plus extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [4.2.0] - 2026-12-05

### Added
- Settings checks GitHub Releases for updates, with a dot on the settings icon when a newer version is available. Shows the installed version, check status, retry and a link to the release; tools keep working offline.
- Add marker can number its markers or leave them blank, chosen separately for the composition and for the selected layer. Composition markers stay numbered and layer markers stay blank by default, so nothing changes until you change **Number markers**.
- After a tool runs, the footer says what it did, such as "Solid added", for about two seconds. It says nothing when the tool fails or when you cancel its After Effects dialog.
- Each tool with options shows its current setting under its name, such as "2 copies" or "Comp, numbered", so you can see it without opening the options.
- **Find markers** opens the markers manager from its own button in the Edit tab.

### Changed
- New layout. The tools sit on one sheet of cells instead of tiles inside a card, so the six layer types fit without scrolling. The Edit tab is grouped into Layer, Markers and Comp, with Delete layers on its own row at the end. From 380 px wide, more tools fit on each row.
- Text layers are created from a field at the top of the Layers tab: type the text and press Enter.
- A tool's options open from the chevron in the corner of its cell, in a drawer that spans the row below it. The drawer no longer grows inside the cell and pushes its row out of line.
- New icons that stay sharp at 150 % and 200 % display scaling and take the colour of the text. The tools that create something, and Find markers, have their own icons drawn from what After Effects shows; the rest use Lucide. Precompose and New comp no longer share the same icon.
- New palette, still monochrome. Text and icons have at least 4.5:1 contrast against their background; some labels were as low as 1.8:1.
- Below 240 px wide, as when the panel is docked in a narrow column, each tool takes a full-width row, so names and settings stay on one line.
- Settings is a single page. **Parent the selection to it** and **Match its duration** are switches that save as soon as you flip them, so Save and Cancel are gone. Help opens the documentation and the website, and copies the website address.

### Fixed
- Add marker could repeat a number when two composition markers already shared one. It now takes the first free number.
- Clicking a tab or a tool no longer leaves an outline around it. The outline appears only when you move through the panel with the keyboard.

## [4.1.1] - 2026-11-19

### Fixed
- Text and icons display correctly when the panel is installed for all users, in `C:\Program Files (x86)\Common Files\Adobe\CEP\extensions`, which is where the aescripts ZXP Installer puts it. The bundle built its font URLs when the panel opened, and the parentheses in that path made the browser drop them: the text fell back to the system font and each icon showed its name instead, such as `layers`. The styles now ship in their own `style.css` with relative URLs.

## [4.1.0] - 2026-09-17

### Added
- Each release now includes a signed `layers-pane-plus-vX.Y.Z.zxp`. The free ZXP/UXP Installer by aescripts + aeplugins installs it without debug mode or registry keys.

### Changed
- Duplicate no longer searches the whole composition for each new copy. Making 20 copies of 2 layers in a 300-layer composition went from about 20 seconds to under 2 on After Effects 2026.
- Solid, Light and Camera with Auto Parent or Match Layer Duration no longer write to every layer in the composition to reset the selection.
- The panel reads its saved options with one request to After Effects instead of one per option.
- The release zip includes `Add Keys.reg`, which turns on `PlayerDebugMode` for CSXS 5 to 22 on Windows with a double click.

### Fixed
- The panel opened empty on After Effects 2022 for macOS, because CEP 11 on macOS does not run ES modules loaded from the extension folder. The panel now loads as a classic script.
- On After Effects 2022 for macOS, no button, tab, checkbox or dialog reacted to clicks, because CEP there sends no pointer events. The panel now creates them from mouse clicks, and does nothing extra where CEP already sends them, as on After Effects 2026 for Windows.
- The Copy button in Help said "Copied" without copying anything, because After Effects blocks the clipboard API. It now copies the link, and says "Copied" only when the copy worked.

### Security
- The release zip no longer includes the `.debug` file, which opened a Chrome DevTools port (8088) on every install with debug mode on.

## [4.0.0] - 2026-06-01

### Changed
- **Major architectural migration:** rebuilt from a single vanilla script into a modular React + TypeScript extension bundled with Vite. The UI and the ExtendScript host logic are now cleanly separated and easier to maintain.
- Redesigned interface (monochrome theme, Google Sans) using accessible components (keyboard navigation and tooltips), while keeping the familiar tabbed layout and custom icons.
- Action grid is now responsive with a maximum of 2 columns.

### Added
- **Markers mover:** detect existing markers in the active composition and reposition them individually or as a group, working in frames with a timecode display based on the composition's frame rate.

### Compatibility
- Minimum supported version raised to After Effects 2022 (22.0) / CEP 11, required by the modern UI stack and the `Layer.id` scripting API.

## [3.2.0] - 2025-10-21

### Added
- **Duplicate Layer(s)** functionality with advanced options:
  - Duplicate with/without effects
  - Duplicate with/without expressions
  - Create multiple copies (1-100) with a single action
  - Intelligent ID-based selection system - all duplicated layers remain selected
  - Works with multiple layer selection
  - Robust detection algorithm that doesn't depend on layer names or indices
- **Markers Manager** functionality:
  - Add markers to selected layers or composition at current time
  - Remove all markers from selected layers or entire composition
  - Target selector (Layer/Comp) with radio buttons
  - Smart validation - alerts when no layers selected or no markers exist
  - Batch marker operations with count feedback
- Unified modal system - Settings and Help now accessible through a single modal with internal tabs
- Floating menu with blur effect in bottom-right corner for quick access to Settings
- New button styles: `.button-group-horizontal` for action buttons layout and `.action-btn` style for marker management buttons

### Enhanced
- Complete UI redesign with modern grayscale color palette and improved visual hierarchy
- Increased border-radius across all elements (buttons, containers, modals) for a more modern look
- Improved scrollbar design - larger (14px) and more visible for better usability
- Sticky header and footer in modal - always visible while scrolling content
- Tab bar now features backdrop blur effect for a modern glass-morphism look
- All colors centralized in CSS variables for easy theme management
- Help section redesigned with grid-based layout and categorized features:
  - Layer Creation tools
  - Layer Editing tools (including Duplicate and Markers Manager)
  - Smart Features (Duplicate Options, Batch Duplication, Layer/Comp Markers)
- Layer Settings validation now includes footage layers (images, videos, audio) with helpful messages

### Changed
- Removed "Options" tab from main interface - Settings now accessed via floating menu
- Modal structure with "General" header and organized tab navigation (Settings first, then Help)
- Hover effects now use only color transitions (removed transform animations)
- Responsive design adjustments for small screens - floating menu adapts to smaller displays

### Fixed
- Modal scroll now limited to content area only, footer remains fixed
- Duplicate layers function now properly creates exact number of copies requested
- All duplicated layers properly selected after operation regardless of quantity

### UI/UX
- Complete color system overhaul with refined grayscale palette:
  - Deeper backgrounds (#0a0a0a) for better contrast
  - More visible hover states (#2d2d2d)
  - Subtle borders (#2a2a2a) and separators
  - Improved text contrast (#e8e8e8)
  - Consistent spacing and transitions (0.25s)
- Consistent hover states across all interactive elements

## [3.1.0] - 2025-08-15

### Added
- "Reverse Order" option for layer sequencing - create sequences in reverse selection order
- Intelligent sequence detection - extension now detects if layers are already sequenced and asks for confirmation before re-sequencing

### Enhanced
- Full multiple layer support for Solid, Light, and Camera layers with native dialogs - Auto Parent and Match Duration now work correctly with multiple selected layers
- Improved Layer Settings validation - now shows specific warning when multiple layers are selected, requiring only one layer selection

### Updated
- Documentation link updated to new location: https://scriptsbydonyaep.vercel.app/extension/layers-pane-plus
- Material Symbols icons now use weight 200 for improved visual consistency

### Fixed
- Sequence function no longer causes visual artifacts (dotted lines) when re-sequencing layers
- Eliminated code redundancy by removing unused functions and cleaning up comments

## [3.0.1] - 2025-05-30

### Added
- Local loading of the Poppins font from the `fonts/` folder
- Toggle option for the "Text" button that reveals a text input field. You can now enter custom text for the new text layer; if left empty, a default text layer is created as before
- "Additional frames" option for the Split button that appears when the "Auto delete split" checkbox is activated. This feature includes increment/decrement buttons and validation to ensure only positive values can be entered
- Flyout menu with new options for the panel

### Changed
- Moved the "Comp Settings" and "Layer Settings" buttons to the "Edit" tab

### Fixed
- Added a layer type check for the "Layer Settings" button that displays helpful messages when used with Text or Shape layers, which don't have native settings dialogs in After Effects
- Improved compatibility and minor fixes in the initialization of the contextual menu

## [3.0.0] - 2025-02-25

### Added
- **Complete conversion to CEP Extension:** Now, this script is delivered as a CEP extension with an updated user interface and improved workflow
- **Compatibility for Auto Parent and Match Duration with all layer types:** Now Solid, Light, and Camera layers fully support these features
- **Special handling for Light layers:** Light layers now properly affect parented layers without position compensation
- **Directional trim options for split function:** Choose whether to keep the left or right side when splitting with auto delete enabled
- Visual feedback when copying links with a white check icon
- Responsive design for different screen sizes
- Modern UI components including custom checkboxes and toggle buttons
- Text selection feedback when copying links for improved user experience

### Changed
- Overhauled user interface with improved responsiveness
- Enhanced performance and extended functionality
- **Migrated Help and Settings panels from JSX to HTML modals** for better integration and user experience
- Moved checkbox options from JSX to HTML interface for direct interaction without script reloading
- Reorganized options into collapsible panels for a cleaner interface

### Improved
- Tooltip system with descriptive titles for all interactive elements

### Note
This release represents a significant evolution from the previous script-based approach.

## [2.1.0]

### Added
- New button to open native Composition Settings dialog
- New button to open native Layer Properties dialog
- Support for Auto Parent and Match Duration with Adjustment layers
- Copy and open link buttons in contact panel

### Changed
- Improved help panel interface
- Simplified panel titles for better visualization
- Optimized contact information presentation

### Updated
- Documentation and help texts
- Enhanced overall user experience

## [2.0.1]

### Added
- Embedded all icons directly into the script file

### Removed
- Dependency on external asset folder

### Improved
- Script stability and compatibility
- Updated version information in UI elements

## [2.0]

### Added
- Settings panel for script customization
- Auto Parent Layers feature
- Match Layer Duration functionality
- Light Layer creation
- Auto Delete Split Parts option
- Delete Confirmation dialog option

### Improved
- UI responsiveness and layout
- Documentation and help system

## [1.7]

### Added
- New button for quickly precomposing selected layers

### Changed
- Renamed the layer splitting function for better clarity
- Enhanced the layer splitting function to handle specific or all layers based on selection

## [1.6.5]

### Fixed
- Restored alert for active composition in the `splitAllLayers` function
- Fixed command ID for creating new composition

### Updated
- Layer splitting functionality
- Help text for the layer splitting button

## [1.6.4]

### Changed
- Adjusted the `splitAllLayers` function to split layers without individual notifications

### Updated
- Version text in the user interface
- Help documentation

## [1.6.3]

### Added
- Button to split layers
- Button to create new composition

### Improved
- Help documentation

## [1.6.2]

### Improved
- Text layer creation
- Compatibility with various After Effects versions

### Fixed
- Error handling issues in layer naming

## [1.6.1]

### Updated
- Layer creation to use native After Effects commands

### Improved
- Error handling and user feedback

## [1.6]

### Improved
- Solid layer creation using native dialog
- Implemented unique naming system for layers

## [1.5]

### Changed
- Rewritten layer sequencing function

## [1.4]

### Updated
- Sequencing function to respect layer in and out points

## [1.3]

### Added
- Function to create layer sequences

## [1.2]

### Added
- Icons to the user interface
- Buttons for deleting layers and help

## [1.1]

### Added
- Validations for each button
- Made panel dockable in the workspace
- Ability to adjust window size

## [1.0]

### Added
- Initial release with basic layer creation functions
