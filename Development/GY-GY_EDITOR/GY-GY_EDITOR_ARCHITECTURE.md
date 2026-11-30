# GY-GY EDITOR — ARCHITECTURE

**Version:** 0.1.2  
**Date:** 2026-11-30  
**Status:** Initial profile architecture; implementation is at laboratory/prototype stage.

## 1. Purpose and scope

GY-GY EDITOR is the common graphic editor of GY-GY Club. It provides reusable tools for creating and editing visual materials and is made available to locations through application profiles.

The editor is a common service, not a component owned by THE PRINT PARLOUR, PRINT CORE, Atelier, or any single location.

The first practical application is THE PRINT PARLOUR. Further integrations may include Atelier, Lunar Base, De-Stress Studio, and other locations where visual editing is needed.

## 2. Architectural position

The editor is separated into three cooperating parts:

- **EDITOR CORE** — project model, editing operations, object handling, history, import/export, and persistence adapters.
- **EDITOR INTERFACE** — common interface, toolbars, canvas workspace, properties, layers, and file commands.
- **EDITOR PROFILES** — location-specific configuration: canvas dimensions, available tools, templates, export requirements, and workflow restrictions.

A location profile may configure the editor but must not create a separate copy of the common editing engine or duplicate common tools.

### 2.1 Relationship with other GY-GY systems

- **PRINT CORE** governs the print-material lifecycle, authorship/provenance, collections, and transfer to Atelier.
- **GY-GY EDITOR** provides the graphic editing workspace and editable project.
- **Atelier** receives prepared print materials into its production workflow.
- **Personal Space** is the intended destination for a participant's personal saved work, subject to its separate access and storage architecture.
- **GY-GY COMMON HEADER** provides the club-wide header/navigation and identity presentation. The editor must reuse the common implementation when the runtime integration is available; it must not establish a competing club header.

The editor does not assume ownership of publication, production orders, participant identity, rights decisions, or club collection governance.

## 3. Interface structure

### 3.1 Standard top panel

The editor uses the standard GY-GY header structure:

- left: single and double GY-GY navigation arrows;
- center: current workspace identity, GY-GY EDITOR;
- right: GY-GY club identity and the common participant/Passport presentation.

The laboratory page now uses the standard visual arrangement. Its Passport badge is initialized through the common `modules/passport.js` module, and the navigation arrows use local routes to `hall.html` and `index.html`. The header wrapper and route handlers are still page-local; they are not yet an extracted shared header/navigation runtime. Browser acceptance of this integration remains pending.

The technical engine name, version, test labels, and laboratory diagnostics belong in developer documentation or a diagnostic view, not in the participant-facing header.

### 3.2 Main workspace

The common workspace consists of:

1. left tool panel;
2. central canvas and canvas information line;
3. right contextual panel with object properties, layers/objects, and brush settings;
4. status line for concise operation feedback.

The right panel may be reorganized by a profile, but core editing concepts and behavior remain consistent.

### 3.3 Left tool panel

The initial common tool grouping is:

| Group | Tools | Purpose |
|---|---|---|
| Selection | Select / move | Select and manipulate canvas objects |
| Drawing | Brush | Freehand drawing |
| Erasing | Eraser; Magic Eraser | Manual erasing and future intelligent removal |
| Text | Text | Add and edit text objects |
| Shapes | Expandable group: rectangle, circle, line | Add basic geometric objects |

The Shapes group is a single expandable control. Rectangle, circle, and line are its child commands; they are not separate top-level tools.

**Eraser** is a manual destructive/transparency operation. The working canvas is transparent by default; the checkerboard belongs to the interface and is not part of the artwork. An eraser stroke uses `destination-out` compositing so it removes existing artwork—including imported images and vector objects—down to alpha transparency. New projects and projects reopened in the current prototype retain a transparent canvas. PNG export must preserve the alpha channel. This behavior still requires browser acceptance across imported assets and export.

**Magic Eraser** is a planned intelligent tool for removing selected objects or image backgrounds. A visible control alone does not mean the algorithm exists. It requires a separately selected implementation (local or external), defined input/output behavior, undo support, privacy and cost review, and explicit status when unavailable. It must not silently pretend to erase content in the current laboratory build.

The tool panel may grow through clearly grouped tools; adding tools must not make the main controls crowded or force location-specific copies.

## 4. File operations

File handling is a separate, expandable menu in the upper command toolbar. The **Файлы** tab is itself a clickable control: clicking it opens the file-operations group; clicking it again or clicking outside closes the group. The menu contains project creation/opening, image import, project saving, and PNG/SVG export. It is not mixed into the drawing tools. The menu must behave like a conventional application menu rather than leaving all file commands permanently spread across the toolbar.

### 4.1 Distinct operations

- **New project** — create an empty editor project after confirming that unsaved work may be discarded.
- **Open project** — load an editor project, restoring its editable objects and project metadata.
- **Import image** — add an image as an object inside the currently open project. It is not the same as opening a project.
- **Save project / Save as** — export the editable project file to the participant's device.
- **Export PNG** — produce a raster image for viewing or downstream use.
- **Export SVG** — produce a vector representation where supported by the content and rendering engine.
- **Export PDF** — a planned capability; it is not represented as available until implemented and tested.

The file group must make the distinction between an editable project and a flattened output obvious. Exporting an image must not replace or destroy the editable project.

### 4.2 Project format

The editor's project format is named **GYGY-EDITOR-PROJECT**.

The project envelope is versioned and must contain, at minimum:

- format identifier;
- project-format version;
- canvas dimensions and background settings;
- editable objects and their properties;
- object ordering/layer information;
- references or embedded data for imported assets as appropriate;
- source/provenance metadata where available;
- compatibility metadata for the engine where required.

The graphic engine's internal JSON may be used as an implementation detail in an early version, but it must not become the only long-term architectural contract. The project format must support migration and eventual replacement of the rendering engine.

Legacy laboratory JSON projects should be opened where technically feasible; a format migration must not silently discard unsupported content.

## 5. Canvas, objects, and layers

The canvas is the working surface. Its dimensions and production constraints are profile-configurable.

Objects may include text, geometric shapes, freehand paths, and imported images. Each object should remain independently selectable and editable while the underlying format supports it.

The layer/object panel provides selection, ordering, and deletion. Future development may add grouping, locking, visibility, naming, alignment, and multi-object operations.

A flattened export is a derived output, not a replacement for the editable object model.

## 6. Editing history and recovery

The editor provides undo/redo for supported editing operations. Every new operation must integrate with history consistently.

The laboratory build has an in-memory history stack. It is not durable recovery: refreshing or closing the page may lose unsaved work. Autosave, crash recovery, version history, and cloud synchronization require a separate design and must not be claimed as implemented.

## 7. Storage and Personal Space

The laboratory build saves and opens project files locally on the participant's device. It does not yet provide server-side storage, account synchronization, or guaranteed recovery.

The target architecture must allow projects to be saved to the participant's Personal Space under the common Personal Space rules. Passport identity and access control must use the club's common identity and protected Personal Cabinet mechanisms; the editor must not create a separate account system.

Local project files must remain exportable and portable. Connecting cloud storage must not remove the ability to download a participant's own editable work.

## 8. Rights, authorship, and provenance

The editor does not determine legal ownership or grant usage permissions. It should preserve or carry relevant source, author, and provenance information where supplied by the participant or source system.

Publication, club-collection transfer, production permission, and other uses are governed by GY-GY RIGHTS & CONTENT USAGE FRAMEWORK and PRINT CORE, not by an editor-only consent model.

When a work is derived from another work, the editor should preserve the relationship to the source where that information is available.

## 9. Print preparation and integration

The editor may receive a profile describing the intended print use, including canvas dimensions, resolution expectations, transparency, safe areas, color constraints, and output format.

The editor prepares and exports the visual material. PRINT CORE manages its print-specific lifecycle and provenance. Transfer to Atelier is a PRINT CORE workflow boundary; product selection, production technology, pricing, and order placement belong to Atelier.

No print-readiness guarantee should be shown until the relevant profile checks have been implemented and tested.

## 10. Technology and replaceability

The current laboratory implementation uses Fabric.js 7.4.0 as a rendering/editing engine loaded from a CDN.

Fabric.js is an implementation choice, not the identity or permanent data model of GY-GY EDITOR. The architecture must allow replacement or local hosting of the engine without losing the club's project model, user data, or workflow contracts.

External dependencies must be reviewed for availability, licensing, privacy, security, performance, and offline behavior before production use.

## 11. Current implementation status — 2026-11-30

The repository contains two related experimental artifacts:

- `print-editor.html` — an earlier visual prototype;
- `gygy-editor-engine-test.html` — a Fabric.js engine laboratory.

The laboratory interface has now been reorganized to include:

- a GY-GY-style top-panel layout with the common Passport badge module and local navigation routes;
- a clickable **Файлы** toolbar tab that opens and closes a dedicated file-operations menu;
- separate project opening and image import actions;
- a grouped Shapes control with rectangle, circle, and line;
- visible Eraser and Magic Eraser controls;
- an ordinary eraser implementation using `destination-out` compositing, with the canvas background set to transparent;
- the project format label `GYGY-EDITOR-PROJECT`.

The following remain incomplete or unverified:

- extraction/reuse of a shared header/navigation runtime instead of page-local header markup and route handlers;
- the Magic Eraser algorithm;
- browser acceptance of erasing across imported images and vector objects, undo/redo of eraser strokes, and transparent PNG export;
- complete project-format validation and migration tests;
- PDF export;
- autosave, recovery, cloud storage, and Personal Space integration;
- print-profile checks and PRINT CORE / Atelier integration;
- responsive, accessibility, keyboard, and cross-browser acceptance tests.

This is a laboratory interface revision, not a declaration that GY-GY EDITOR is production-ready.

## 12. Acceptance path

Before the editor is treated as functionally ready, test at least:

1. Create a project, add text, rectangle, circle, line, and an imported image.
2. Select, move, resize, reorder, and delete objects.
3. Draw with the brush and verify undo/redo.
4. Confirm the canvas is transparent (the checkerboard is interface-only); use the ordinary eraser over freehand strokes, vector objects, text, and imported images; verify that removed pixels become transparent, undo/redo restores the result, and PNG export preserves alpha.
5. Confirm that Magic Eraser clearly reports its unavailable state until a real implementation exists.
6. Save a project, reload it, and compare objects, layers, and editable properties.
7. Import an image into an existing project without replacing the project.
8. Export PNG and SVG and inspect the resulting files.
9. Test empty states, invalid files, large images, slow or unavailable CDN, narrow screens, and keyboard navigation.
10. Verify the common header, navigation, Passport, Personal Space, and location profile integration only after those shared runtime contracts are connected.

## 13. Open decisions

- Final common-header runtime contract and navigation events.
- Final participant identity presentation and responsive header behavior.
- Whether the long-term project format embeds imported assets or stores managed asset references.
- Supported image formats, maximum file sizes, color handling, and export profiles.
- Magic Eraser technology, privacy/cost model, and fallback behavior.
- PDF export implementation and print requirements.
- Autosave, recovery, cloud storage, and Personal Space adapter.
- Location profile schema and configuration ownership.
- Version migration and long-term compatibility policy.

## 14. Related architecture

- `Development/GY-GY_CLUB_COMMON_ARCHITECTURE.md` — sections 5.13 (GY-GY EDITOR), 5.14 (GY-GY COMMON HEADER), 5.16 (modularity and replaceability), and 5.18 (Personal Cabinet).
- GY-GY PRINT CORE architecture — print lifecycle and transfer to Atelier.
- GY-GY COMMON DATA ARCHITECTURE — shared data, assets, provenance, and rights.
- GY-GY RIGHTS & CONTENT USAGE FRAMEWORK — authorship and permissions.
- THE PRINT PARLOUR and Atelier profile architectures.
