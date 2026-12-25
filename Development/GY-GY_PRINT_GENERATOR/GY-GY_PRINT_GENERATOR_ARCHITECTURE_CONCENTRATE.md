# GY-GY PRINT GENERATOR — ARCHITECTURE CONCENTRATE

- **Document:** GY-GY_PRINT_GENERATOR_ARCHITECTURE_CONCENTRATE
- **Version:** 0.1
- **Date:** 2026-12-25
- **Status:** Working architectural concentrate; not a technical specification
- **Repository location:** `Development/GY-GY_PRINT_GENERATOR/`

## 1. Purpose and architectural position

GY-GY PRINT GENERATOR is an independent creative functional system of GY-GY Club. It creates new graphic content and provides a space for creative exploration, alternative visual realizations, and development of a user's idea.

The Generator is not a subdivision of ORCHESTRA, GY-GY EDITOR, or PRINT CORE. It retains its own functional responsibility and interacts with other systems through defined interfaces and contracts.

The Generator is intended to provide more than one-shot image output. Its conceptual capabilities include:
- creating images from a textual description;
- choosing visual styles and other visual parameters;
- generating multiple alternatives;
- repeating generation as a creative search;
- independently changing the subject description and visual style;
- selecting results for further editing or use;
- developing related image series as a future capability.

## 2. PROMPT and STYLE

**Agreed:** PROMPT and STYLE are independent dimensions of a generation request.

- **PROMPT** describes what the user wants to depict: subject, content, idea, and intent.
- **STYLE** describes how that idea should be visually realized.

The user may change PROMPT, STYLE, or both independently. Changing STYLE alone does not mean that PROMPT or the underlying creative idea has changed.

### 2.1 Repeated generation

**Agreed:** repeating a request with unchanged parameters is primarily a request for a new creative variation, not an attempt to reproduce the previous output.

The original request remains the same, while a new generation execution and a new result are created. Earlier results are retained and are not overwritten.

Exact reproduction (REPRODUCE), where technically supported, is a separate capability and must not be confused with the default NEW VARIATION behavior.

### 2.2 First-version style selection

**Agreed:** STYLE 1:1 for the first version — one selected style per generation execution.

Combining multiple styles in one execution is deferred. The architecture should not prevent a future extension, but style mixing is not part of the first-version scope.

## 3. STYLE LIBRARY and STYLE ENGINE

**Agreed at concept level:** the Generator should provide a large, expandable list of visual styles in a scrollable interface titled “Стили изображения”.

The library is not limited to academic art movements. It may include techniques, genres, subcultures, contemporary aesthetics, and other visual styles.

No separate educational product, course, or explanatory handbook is required. The primary purpose is experimentation and direct visual comparison.

Proposed architectural elements requiring further specification:
- **STYLE LIBRARY** — catalog of available styles;
- **STYLE PROFILE** — structured characteristics/instructions for a style;
- **STYLE ENGINE** — interprets a selected style and translates it into engine-usable instructions;
- **ENGINE CAPABILITY REGISTRY** — describes which engines support which styles;
- **GENERATION ENGINES** — AI and specialized algorithmic engines, potentially including vector and procedural engines.

The STYLE ENGINE is not a separate hand-built program for every style. Some styles may be handled by an AI engine with appropriate instructions; others may require specialized algorithms or engines.

## 4. Preliminary domain model

**Status: proposed; relationships and definitions require further agreement.**

| Candidate entity | Preliminary responsibility |
|---|---|
| REQUEST | User's originating idea, description, references, constraints, and context |
| GENERATION JOB | A specific execution initiated on the basis of a request |
| GENERATION OPERATION | A concrete operation within a job, with its executor, inputs, parameters, state, and outputs |
| GENERATION RESULT | A recorded output of an operation or job |
| VARIANT | A creative alternative/candidate |
| ITERATION | A recorded step in the development of a creative task |

Preliminary distinctions:
- VARIANT represents an alternative realization within a creative step.
- ITERATION represents a sequential step in the development of an idea.
- A change of STYLE alone does not necessarily create a new ITERATION.
- One REQUEST may lead to multiple JOBs.
- One JOB may contain multiple OPERATIONs.
- One OPERATION may produce multiple RESULTs.
- A VARIANT may have multiple associated result files, for example preview and full-resolution output.

These are working hypotheses, not an approved database schema. Cardinalities, ownership, identifiers, versioning, and lifecycle rules remain open.

## 5. Interrupted jobs and engine/provider changes

**Agreed behavior:**
- an interrupted JOB is retained and is not overwritten;
- already created GENERATION RESULTs are preserved;
- unfinished operations receive an appropriate interrupted/cancelled/failed state and reason;
- continuing the work may create a new JOB linked to the original REQUEST and, where applicable, the earlier JOB;
- the provider, engine version, and relevant execution parameters are recorded;
- the user decides whether and how to continue.

The system must not silently choose a previous result or automatically continue from a presumed point. It should show the available results and explain the failure, then let the user choose the continuation point and inputs.

## 6. GENERATOR FEED

**Agreed:** GENERATOR FEED is a persistent working selection of results explicitly chosen by the user. It is distinct from MY ARCHIVE and is not a public gallery or a repository of every automatically generated output.

### 6.1 First-version presentation

Agreed interface direction:
- approximately 4–5 result cards visible at once on a wide screen;
- horizontal row with left/right arrow controls;
- horizontal scrolling by mouse or touch gesture;
- responsive adaptation to narrower screens;
- feed contents persist between visits and sessions.

**First-version scope:** one chronological feed. Session grouping, filters, sorting, and other display modes are future options, not first-version UI requirements. The data model should retain links to the originating PROMPT, JOB, and creative session so future grouping and filtering can be added without redesigning the underlying records.

### 6.2 Adding a result

The user explicitly chooses “Поместить в ленту”. The feed receives a GENERATOR FEED ITEM that refers to the existing GENERATION RESULT. Adding an item to the feed does not create another copy of the image and does not transfer ownership of the underlying result.

Distinction:
- GENERATION RESULT — the generated material;
- GENERATOR FEED ITEM — its membership/presence in the working feed;
- VARIANT — the creative alternative to which a result may belong.

## 7. Result lifecycle and interactions with other systems

### 7.1 General actions

| User action | Intended effect |
|---|---|
| Transfer to EDITOR | Pass the specifically selected result, not the entire JOB |
| Place in MY ARCHIVE / personal cabinet | Add the result to the user's personal archive |
| Transfer to ATELIER | Make the selected design and exact version available for product configuration |
| Remove from GENERATOR FEED | Remove only the feed item; do not delete the underlying result |
| Remove from MY ARCHIVE | Remove archive membership; do not automatically destroy the underlying material |
| Delete GENERATION RESULT | Separate, consequential operation requiring explicit user choice |

Storage, collection membership, and publication are distinct processes.

### 7.2 EDITOR

The Generator passes a selected GENERATION RESULT to EDITOR. EDITOR creates its own editable project. Editing must not modify or overwrite the original GENERATION RESULT.

**Agreed user-control principle:** after editing, the user determines the status of the resulting work. The interface should offer understandable alternatives, such as:
1. save as a new independent work with its own identity and version history;
2. save as a derivative version linked to the source design;
3. continue working in the current EDITOR project without separately registering a result yet.

These are user-facing options to be refined. The system should preserve provenance information in accordance with user rights and applicable settings, without imposing a creative status on the user.

### 7.3 ATELIER

ATELIER receives a reference to a specific design and version for product configuration and production workflows.

Transfer does not by itself:
- transfer ownership;
- publish the design;
- grant automatic permission to manufacture;
- modify the source material.

Use must respect the relevant rights and confirmations. The relationship with PRINT OBJECT identity, authorship, rights, versions, and lifecycle requires alignment with the common Club architecture.

## 8. Deletion and dependent objects

**Agreed:** the decision to delete the GENERATION RESULT remains with the user, including where related objects exist. The system must not silently prohibit deletion or decide the fate of dependent objects on the user's behalf.

Before deletion, the system must:
1. clearly identify that the underlying GENERATION RESULT is being deleted, not merely its feed card;
2. show where and how the result is used, including EDITOR, ATELIER, MY ARCHIVE, and other known dependencies;
3. explain the possible consequences for links, projects, and future use;
4. offer available options for the fate of dependent objects;
5. request a separate, explicit confirmation.

Confirmation to delete the source does not automatically authorize deletion of dependent projects, production records, or other objects. Their fate is a separate user decision.

For an EDITOR project, possible choices may include:
- keep the project as-is, with the source link marked unavailable;
- preserve an independent copy of the source material, if technically possible and chosen by the user;
- cancel the source deletion.

For ATELIER, available options must account for whether the design is only in a configuration or is already connected to a production process. Exact options and safeguards remain to be designed.

## 9. Cross-cutting architectural principles

1. The user controls their creative work and its status.
2. The system explains consequential actions and offers choices; it does not substitute its own decisions for the user's.
3. Source generation results are not overwritten by derivative work.
4. Provenance and operation history should be retained, subject to rights and user settings.
5. Storage, collection membership, and publication are separate.
6. Transfer between systems does not by itself transfer ownership or grant authority.
7. Removing a reference, removing collection membership, and deleting the underlying material are different operations.
8. Dependent objects are not automatically deleted when a source object is deleted.
9. Technical feasibility and constraints must be disclosed where they affect the user's available choices.

## 10. Open items and verification register

| Topic | Status |
|---|---|
| Final domain model and entity relationships | OPEN |
| REQUEST revisions and GENERATION SPECIFICATION structure | OPEN |
| GENERATION RESULT identity, immutability, and versioning | OPEN |
| VARIANT lifecycle and relationship to RESULT | OPEN |
| ITERATION structure and transition rules | OPEN |
| STYLE PROFILE schema and STYLE LIBRARY taxonomy | OPEN |
| ENGINE CAPABILITY REGISTRY and engine selection | OPEN |
| Partial success/failure behavior for multi-operation jobs | OPEN |
| EDITOR integration contract | OPEN |
| ATELIER integration contract | OPEN |
| PRINT OBJECT relationship, rights, authorship, and lifecycle | REQUIRES ALIGNMENT |
| Storage, retention, deletion, and dependent-object behavior | OPEN |
| First-version/MVP boundary | OPEN |
| Local/cloud/hybrid execution allocation and provider constraints | REQUIRES TECHNICAL VERIFICATION |
| Security, privacy, licensing, and user consent requirements | REQUIRES VERIFICATION |

## 11. Document maintenance rules

This concentrate is an accumulating architectural control document, not a verbatim conversation transcript and not yet a technical specification.

For each subsequent discussion batch:
- compare new information with the current concentrate;
- add new agreed decisions;
- revise existing statements only when the change is explicit and traceable;
- preserve rationale and relevant relationships;
- identify contradictions and resolve them with the user;
- distinguish agreed, proposed, open, deferred, and verification-required items;
- retain detailed working history in DRAGA1 until the corresponding permanent documentation has been transferred and verified.

No implementation or technical schema should be inferred solely from a conceptual agreement.
