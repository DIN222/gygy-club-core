# GY-GY CLUB — PRINT CORE ARCHITECTURE

**Version:** 0.1.0  
**Date:** 2026-11-30  
**Status:** Initial architectural decisions — agreed scope; technical implementation not yet specified.  
**Project:** GY-GY Club

---

## 1. PURPOSE AND SCOPE

PRINT CORE governs the participant-facing creative workflow for PRINT objects: starting a work, editing it, preserving it in the club environment, and directing it to an authorised destination.

PRINT CORE uses the common GY-GY EDITOR as its editing workspace. It does not create a separate editor for each entry route or location.

This document records the agreed initial workflow. It does not authorise database changes, storage implementation, UI changes, or deployment.

## 2. ONE COMMON EDITOR

All print-creation and print-editing scenarios use the same GY-GY EDITOR.

The editor can receive one of three starting materials:

1. **Create your own print** — open the editor with a new, empty, transparent canvas.
2. **Choose a club print** — open the selected existing club PRINT in the editor as the starting material.
3. **Upload your own** — import a participant-supplied image into the editor as editable project content.

These are entry routes into one workspace, not separate editing products or separate editor implementations.

The editor must preserve the distinction between the editable project and its exported image. The transparent canvas and its visual checkerboard are also distinct: the checkerboard is an interface aid, not part of the artwork.

## 3. CREATION AND EDITING FLOW

The participant may create a new work, edit an uploaded work, or work from an existing club print in the common editor.

The editing workspace must not require an intermediate empty tile, placeholder card, or temporary catalogue item before the participant begins working.

A new catalogue card is created only after the participant chooses the relevant save destination and the save operation succeeds.

When an existing club PRINT is used as the starting material, its source identity and provenance must remain traceable. Editing must not silently overwrite or erase the source work or its history. The exact derivative/version rules follow the common PRINT object and lifecycle architecture.

## 4. SAVE DESTINATIONS

At the end of the creative session, the participant chooses where the resulting work is to be saved.

### 4.1. Save to My Archive

**Save to My Archive** stores the work in the participant's personal archive in the Personal Cabinet.

- The work becomes part of the participant's personal collection of works.
- This action does not publish the work in a public or club-wide print feed.
- The work remains available to the participant through the Personal Cabinet, subject to common identity, access, storage, and retention rules.
- The participant can return to the work and continue editing it, subject to the supported project format and version rules.

### 4.2. Save to the Club

**Save to the Club** submits the work to the club collection workflow.

- After a successful save/acceptance into the applicable club collection, a new tile representing the participant's finished artwork appears in the current club print feed.
- The tile displays the actual artwork, not an empty template or placeholder.
- The work remains linked to its author and its provenance.
- Saving to the Club is a separate, deliberate action; it must not happen automatically as a side effect of creating or editing a work.
- The applicable publication, review, visibility, and usage permissions remain governed by the common PRINT lifecycle, rights framework, and catalogue architecture. Saving to the Club must not be interpreted as blanket permission for every use or as automatic public-gallery approval.

The exact distinction between acceptance into a club collection, appearance in a location feed, and publication in THE PRINT PARLOUR must be maintained by the relevant publication and catalogue rules.

## 5. EXPORT TO THE PARTICIPANT'S DEVICE

Downloading a file to the participant's computer is not the same operation as saving a work inside GY-GY Club.

The participant accesses a saved work through the Personal Cabinet and can initiate export/download from there.

Accordingly:

- the editor's **Save to My Archive** action stores the work in the club's personal archive;
- the Personal Cabinet provides the participant-facing route to download an available file to their own device;
- export formats and technical limitations are defined by GY-GY EDITOR and the applicable asset-management rules;
- downloading a file does not remove the archived work or change its publication status.

The architecture must preserve portability: connecting club storage must not remove the participant's ability to obtain their own permitted files.

## 6. RESPONSIBILITY BOUNDARIES

- **PRINT CORE** — coordinates the print-specific creative workflow, starting routes, save destination selection, lifecycle references, and handoff to other print-related systems.
- **GY-GY EDITOR** — provides the single editing workspace, editable project model, editing operations, and supported file export.
- **Personal Space / Personal Cabinet** — provides the participant's personal archive and access to saved personal works.
- **THE PRINT PARLOUR and location feeds** — present works according to their respective catalogue, collection, visibility, and publication rules; they do not create a second editor.
- **GY-GY CLUB COMMON DATA ARCHITECTURE** — governs shared identity references, storage, assets, version history, provenance, rights, and Personal Space integration.
- **ATELIER** — handles product configuration and production-related workflows after an authorised handoff; it is not part of the editor's save operation.

## 7. ARCHITECTURAL RULES

1. One common editor serves all three entry routes.
2. A participant enters the editor directly; no empty placeholder tile is inserted into the feed as a preliminary step.
3. A work is represented in a feed only after the corresponding save/collection operation succeeds.
4. Personal archive storage and club collection transfer are distinct destinations and explicit participant choices.
5. Saving to My Archive does not publish the work.
6. Saving to the Club does not by itself grant unrestricted production or commercial rights.
7. A work's author, source, provenance, and version relationships must be preserved.
8. Download to the participant's computer is an export action initiated from the Personal Cabinet, not the club's internal save destination.
9. The same PRINT object and its authorised versions must be referenced across the editor, Personal Cabinet, club collection, catalogue, and downstream workflows; locations must not create unrelated duplicate identities.

## 8. IMPLEMENTATION STATUS AND OPEN TECHNICAL WORK

The decisions in this document define the target workflow, not the current implementation status.

The following require separate technical design and acceptance testing:

- editor launch contracts for the three entry routes;
- loading a new transparent project, an existing club PRINT, and an uploaded image;
- project persistence and version handling;
- integration with the common Personal Space and Personal Cabinet;
- club collection save/acceptance and feed-card creation;
- distinction between club collection membership and public catalogue publication;
- author, provenance, rights, and derivative-work handling;
- export/download formats and permissions;
- recovery, failure handling, and confirmation that a save completed successfully.

A visible control or prototype flow must not be described as implemented until the complete user scenario has been tested.

---

**END OF DOCUMENT**
