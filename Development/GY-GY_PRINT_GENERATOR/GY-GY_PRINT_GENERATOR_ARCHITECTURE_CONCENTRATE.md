# GY-GY PRINT GENERATOR — ARCHITECTURE CONCENTRATE

- **Document:** GY-GY_PRINT_GENERATOR_ARCHITECTURE_CONCENTRATE
- **Version:** 0.3
- **Date:** 2026-12-25
- **Status:** Working architectural concentrate; not a technical specification
- **Updated:** 2026-12-25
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


## 12. ORCHESTRA integration and task-driven configuration

**Agreed architectural principle:** the Generator remains connected to ORCHESTRA through a standard standing connection in a normal standby mode. The Generator does not independently organize its interaction with the external environment or directly manage the required external connections and resources.

### 12.1 Standby and task-configured modes

- **STANDBY:** the Generator maintains its standard connection to ORCHESTRA and remains ready to receive and process a user request.
- **TASK CONFIGURATION:** when a user request arrives, the Generator's task-formation mechanism prepares a task specification describing what is required to execute the creative task. This specification is used to adjust the standard interaction/configuration through ORCHESTRA for the particular task.

The task-driven configuration adapts the existing standing connection; it is not treated as an unrelated connection being built from scratch for every request.

### 12.2 Separation of responsibilities

| Element | Responsibility |
|---|---|
| GENERATOR CORE | Controls the Generator's creative process and the internal logic of the task |
| Task-formation mechanism | Forms the task specification and describes the execution needs arising from the creative request |
| ORCHESTRA | Organizes interaction with the external environment and configures the required connections, execution resources, and mechanisms on the basis of the task specification |
| GENERATION ENGINES | Perform the actual image-generation or other assigned execution operations |
| GENERATION RESULT / VARIANT | Preserve the resulting outputs and creative alternatives under the Generator's domain model |

**Core rule:** the Generator specifies what it needs to accomplish the creative task; ORCHESTRA organizes how the external environment and required resources are made available.

ORCHESTRA does not determine the artistic intent or substitute its own creative decisions for the Generator's domain logic. The Generator does not take over ORCHESTRA's responsibility for external-system interaction and connection organization.

### 12.3 Initial integration scope

**Agreed for the initial stage:**
- the task specification is sufficient as the Generator's request to ORCHESTRA;
- no additional mandatory configuration-approval mechanism is introduced at this stage;
- the practical adequacy of the interaction is to be evaluated after the initial operational stage;
- only then will the need for additional negotiation, confirmation, or configuration-control mechanisms be assessed.

This defers unnecessary complexity without preventing later architectural extension.

### 12.4 Interface terminology

The Generator-to-ORCHESTRA interaction requires a defined system connection interface and contract. The exact formal name, structure, and technical protocol are **OPEN**. The previously discussed term SYSTEM CONNECTION INTERFACE is a candidate description, not an approved canonical component name.

The internal GENERATION ENGINE CONTRACT remains a separate concept: it concerns connections to execution engines within the Generator's execution domain and must not be conflated with the system-level connection to ORCHESTRA.

### 12.5 Failure diagnosis and user-facing service messages

**Agreed architectural principle:** internal diagnosis must preserve the actual reason why ORCHESTRA could not provide the configuration or resources required for a task. A generic user-facing message must not replace, erase, or terminate that internal diagnosis.

- ORCHESTRA returns the actual known reason for an unavailable, incomplete, or failed configuration to the Generator.
- The Generator uses that information to determine an appropriate service message for the user.
- The user-facing message does not have to disclose every internal technical detail. Where disclosure is premature, undesirable, or could expose internal provider/resource constraints, the Generator may use a neutral formulation, for example: “Generation error. Please try again later.”
- Such a neutral message is not a claim that the cause is known, nor does it mean that diagnosis has ended. It provides time for ORCHESTRA to investigate and establish the cause.
- The actual reason, diagnostic status, and investigation outcome must remain available internally for follow-up and resolution.
- The Generator must not invent or misrepresent a cause. If the cause is not yet established, the user-facing message must not present an unverified explanation as fact.
- Once the cause is sufficiently established, a more specific user-facing explanation may be provided when appropriate.

**Responsibility boundary:** ORCHESTRA is responsible for reporting and investigating the state of the external environment and the reasons it cannot provide the required configuration. The Generator is responsible for translating the returned information into a clear and appropriate service message for the user, without taking over ORCHESTRA's diagnostic responsibility.

The exact diagnostic status model, reason codes, message catalog, and criteria for disclosing particular details remain **OPEN** for later specification.

### 12.6 Partial configuration and execution decision

**Agreed architectural principle:** a partially available configuration does not automatically require stopping the task. The Generator evaluates whether the available configuration is sufficient to execute the user's task without changing its creative intent, specified parameters, or agreed execution conditions.

- **Sufficient partial configuration:** if the available resources and connections are sufficient to execute the task as specified, the Generator may proceed without asking the user to approve the mere fact that some unused or non-essential configuration elements are unavailable.
- **Insufficient partial configuration:** if execution is impossible, or would require changing the creative intent, specified parameters, or material execution conditions, the Generator must not make that compromise on the user's behalf. It pauses the affected execution path and asks the user how to proceed.
- ORCHESTRA reports which required configuration elements are available or unavailable and provides the known reasons and relevant constraints.
- The Generator makes the task-level assessment within its creative responsibility; ORCHESTRA remains responsible for organizing the external environment and reporting its configuration state.
- Any alternative that changes the user's creative intent, specified parameters, or material conditions requires the user's choice before proceeding.

The exact sufficiency criteria and the handling of different classes of optional, required, and substitutable resources remain **OPEN** for technical and operational specification.

### 12.7 Base configuration and task-specific execution configuration

**Agreed architectural refinement:** the Generator–ORCHESTRA interaction uses a standing base configuration that can be adapted for each individual task. A task does not require the entire connection to be established from scratch.

- **BASE CONFIGURATION:** the standing configuration associated with the Generator's normal connection to ORCHESTRA in **STANDBY** mode. It provides standard interaction and readiness to form and submit task specifications. It does not have to include every resource that could be needed for every possible generation task.
- **TASK SPECIFICATION:** the Generator's description of the requirements of a particular creative task. It provides the basis for determining which adjustments are needed for that task.
- **ORCHESTRA task adaptation:** ORCHESTRA uses the TASK SPECIFICATION to adapt the base configuration, arranging, activating, or adjusting the connections, services, engines, and other resources needed for the particular task.
- **EXECUTION CONFIGURATION:** the resulting configuration prepared for execution of that specific task. It consists of the applicable base configuration together with the task-specific adjustments.
- **Task isolation:** task-specific adjustments do not automatically become permanent changes to the BASE CONFIGURATION. After the task is completed, the system returns to the base standby mode unless a separate decision is made to change the standing configuration.

The need for a resource is assessed in relation to the requirements of the particular task, not by assigning that resource a universal mandatory status. A resource may be essential for one task, replaceable for another, and unnecessary for a third. Any substitution must preserve the user's specified requirements and material execution conditions; if it would change them, the Generator must obtain the user's decision before proceeding.

**Responsibility boundary:** the Generator specifies the task requirements and assesses whether the resulting configuration can satisfy the creative task. ORCHESTRA organizes and reports the available execution environment and the configuration adjustments. Neither system may silently change the user's creative intent or material conditions.

The detailed resource classification, equivalence criteria for substitutions, configuration lifecycle, and technical representation remain **OPEN** for later specification.
