# GY-GY PRINT GENERATOR — ARCHITECTURE CONCENTRATE

- **Document:** GY-GY_PRINT_GENERATOR_ARCHITECTURE_CONCENTRATE
- **Version:** 0.6.1
- **Date:** 2026-12-25
- **Status:** Consolidated architectural baseline; not a technical specification
- **Updated:** 2026-12-25
- **Repository location:** `Development/GY-GY_PRINT_GENERATOR/`
- **Editorial note:** The complete prior v0.6 draft was not recoverable verbatim. This controlled successor preserves the published v0.4 source and integrates later agreed decisions and control-review resolutions in the normative sections below. Where earlier preliminary wording conflicts with these sections, the later normative rule prevails.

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

## 13. Request interpretation and generation authorization

**Agreed architectural principles:**

- **PROMPT** is the user's task description; together with the selected **STYLE**, it forms the concise user-facing input to the Generator. The first-version interaction must not be burdened with mandatory administrative task cards or unnecessary forms.
- **ORIGINAL REQUEST** is preserved separately and unchanged as the source of the task.
- **INTERPRETED REQUEST** records the Generator/AI interpretation of the original request.
- **GENERATION SPECIFICATION** describes the requirements and parameters prepared for execution on the basis of that interpretation.
- **REQUEST REFINEMENT HISTORY** records material clarifications and refinements, including who initiated each change (user or AI), its reason, the previous and new values, its effect on the specification, and the time of change.
- Missing information is distinguished by importance: critical, desirable, or optional. A material ambiguity that can change the intended result requires clarification from the user. A non-material gap may be handled using a reasonable assumption, which must be made explicit.
- The Generator determines whether the task is sufficiently defined and can be marked **READY FOR GENERATION**. This readiness assessment is not permission to start execution.
- Actual generation requires a separate user authorization: **AUTHORIZED FOR GENERATION**.

The Generator may select reasonable technical execution settings without asking the user where those settings do not alter the user's intent, purpose, or material requirements.

## 14. A3 DTF print-oriented generation and quality control

**Agreed target profile:** **A3 DTF PRINT QUALITY** is the Generator's standing print-oriented quality target.

- The target sheet format is A3, with **300 DPI** as the reference resolution.
- Reference pixel dimensions at 300 DPI:
  - portrait: **3508 × 4961 px**;
  - landscape: **4961 × 3508 px**.
- The Generator creates the image with print use in mind from the outset; it is not merely an ordinary web image that is converted to print format after generation.
- The Generator selects portrait or landscape composition according to the creative content and composition.
- PNG with transparency is used where the design requires a transparent background.
- Technical suitability must be checked and reported. The system must not claim guaranteed compliance where the selected generation engine or output does not actually support it.

**Generation quality control** is a required Generator responsibility before the result is handed to EDITOR or ATELIER. The checks include format, dimensions, resolution, detail, transparency where required, contours, small elements, technical defects, and suitability for DTF use.

Each result retains a **GENERATION QUALITY HISTORY**, including checks, detected defects, corrections, rechecks, the engine, and relevant execution parameters.

Validation status:
- **PASSED** — the checked requirements are met;
- **PASSED WITH WARNINGS** — usable with disclosed limitations or warnings;
- **FAILED** — the result does not meet the applicable requirements.

A failed result is retained; it is not automatically destroyed.

Two independent failure dimensions are distinguished and may coexist:
- **CREATIVE FAILURE** — the result does not meet the user's intent, style, or creative requirements;
- **TECHNICAL FAILURE** — the result has technical defects or does not meet the applicable technical requirements.

## 15. PRINT MASTER, placement, and production handoff

**Agreed responsibility boundary:**

| System | Responsibility |
|---|---|
| GENERATOR | Creates the graphic content and source print; selects the composition/orientation and performs initial quality control |
| EDITOR | Manually modifies graphic content, elements, composition, or proportions; a content edit creates a new PRINT MASTER version |
| ATELIER | Places the print on a product model; adjusts its size, position, and orientation; previews placement and prepares the production handoff within its workflow |
| PRINT CORE | Handles the production process |

Changing the size, position, or orientation in ATELIER does not modify the source print file. A product mockup/placement preview and the final production file are different representations and must not be conflated.

The following three domain objects are agreed:

1. **PRINT MASTER** — the source graphic print, including its version, characteristics, and provenance.
2. **PLACEMENT CONFIGURATION** — the configuration for placing a particular PRINT MASTER version on a particular product/model and zone, including size, orientation, position, and scale.
3. **PRINT PRODUCTION FILE** — the production-ready file prepared from the print, its placement configuration, and applicable production requirements.

Related agreed rules:

- **ONE PRINT MASTER — MULTIPLE PLACEMENTS:** one PRINT MASTER may have multiple independent placement configurations across products and placement zones.
- **PRINT MASTER VERSION CONTROL:** editing the graphic content creates a new PRINT MASTER version. Existing placements remain linked to the version from which they were created. Moving a placement to a newer version is a user decision, not an automatic migration.
- **PLACEMENT PREVIEW:** a visualization of the print on a product model; it is not itself the production file.
- **PLACEMENT VARIANTS:** multiple independent placement alternatives may be created, compared, and selected by the user. Placement variants are not new versions of the graphic content.
- **PLACEMENT CONFIGURATION TRANSFER:** a placement configuration may be transferred as a starting point to another product model. Compatibility, dimensions, zone, and effective quality must be checked again; the source configuration remains unchanged.
- **PLACEMENT TEMPLATES:** reusable configurations may be created from successful placements and applied to other prints, subject to compatibility checks.
- **PERSONAL TEMPLATES** and **CLUB TEMPLATES** are distinct. A personal template does not become shared merely because it exists; sharing requires the owner's initiative/permission.
- **PLACEMENT TEMPLATE VALIDATION** distinguishes **PREVIEWED**, **TECHNICALLY VALIDATED**, **PRODUCTION TESTED**, and **PRODUCTION VERIFIED**. These statuses must not be treated as interchangeable.

ATELIER may adjust print size for a particular placement. Effective resolution is assessed using the actual print area on the product (for example, chest, back, or sleeve). Reducing the print size increases effective DPI; enlarging it decreases effective DPI. 300 DPI is the target, not an unconditional hard block. If effective resolution falls below 300 DPI, ATELIER warns the user; it does not automatically prohibit the placement.

**ATELIER → GENERATOR TECHNICAL FEEDBACK:** technical issues discovered during placement, preparation, or production may be returned to the Generator for analysis and improvement proposals. The Generator does not automatically alter the source PRINT MASTER. The original remains preserved; a new version is created only by the user's decision.

**PLACEMENT EXPERIENCE FEEDBACK LOOP:** actual production experience may be collected, assessed, and used to improve future recommendations and templates. Such feedback does not silently or automatically modify existing templates or placements.

## 16. Creative continuity and development of alternatives

**Agreed architectural principles:**

- **ITERATIVE GENERATION & CREATIVE CONTINUITY:** a repeated generation may use a previous result as a reference and preserve selected successful characteristics. Each new generation remains a separate result; earlier results are retained and never overwritten.
- **CREATIVE CONTINUITY CONTROLS:** the user may select which characteristics should be preserved, such as composition, colors, style, elements, proportions, or the overall concept.
- **PARALLEL CREATIVE BRANCHES:** independent creative branches may develop from a common source. They do not replace one another; the user decides which branch or result to continue.
- **MERGE OF CREATIVE RESULTS:** selected characteristics from multiple results may be combined into a new independent result. The source results remain unchanged, and the new result retains provenance links to all contributing sources.

These mechanisms support creative exploration without forcing a single linear sequence or automatically selecting a winning result.


## 17. Normative domain model and execution relationships

This section establishes the consolidated domain rules. It supersedes inconsistent preliminary descriptions in earlier sections. It defines logical relationships, not a physical database schema.

### 17.1. Request and specification chain

The canonical chain is ORIGINAL REQUEST → INTERPRETED REQUEST → GENERATION SPECIFICATION → JOB. One ORIGINAL REQUEST may have multiple interpretation revisions and multiple specification revisions. A JOB refers to one exact specification revision. Material clarifications create a new specification revision; the history records initiator, reason, previous/new values, effect and time.

### 17.2. JOB, ATTEMPT and OPERATION

JOB represents the authorized generation task. GENERATION ATTEMPT represents one execution attempt for that JOB. GENERATION OPERATION represents a concrete operation within an ATTEMPT.

One JOB may have multiple ATTEMPTs; one ATTEMPT may contain multiple OPERATIONs; one OPERATION may produce zero, one or multiple RESULTs. Each entity has a separate lifecycle. A parent cannot be COMPLETED while mandatory child operations remain active or lack a final outcome. Exact technical status vocabularies remain for technical design but must distinguish completion, partial completion, interruption, failure and cancellation.

A retry creates a new ATTEMPT within the authorization boundary. It must not duplicate already accepted RESULTs merely because an earlier ATTEMPT was interrupted.

### 17.3. RESULT identity, status and immutability

RESULT is the canonical short name for a generated or derived result object. GENERATION RESULT may be used for clarity but does not denote a different entity.

A recorded RESULT is immutable. New generation creates a new RESULT. Editing image content creates a derivative RESULT linked to its source. Format conversion may create a new RESULT FILE representation or derived file but must not overwrite the original. A VARIANT revision records development of the branch and does not rewrite individual RESULTs.

The status dimensions are independent:

- GENERATION STATUS: CREATED, INTERRUPTED, FAILED.
- QUALITY STATUS: PENDING, PASSED, FAILED, NOT_REQUIRED.
- USER SELECTION STATUS: UNREVIEWED, SELECTED, REJECTED, DEFERRED.

Generation status describes execution outcome; quality status describes assessment; user selection status records the user's decision. Object availability/deletion is a separate lifecycle dimension. Execution interruption or failure belongs to JOB, ATTEMPT or OPERATION and must not invalidate an already created RESULT.

### 17.4. VARIANT and ITERATION

VARIANT represents a creative branch. ITERATION represents a development step. One VARIANT may be developed through multiple ITERATIONs, and one ITERATION may contribute to multiple VARIANTs. Returning to an existing branch does not create a duplicate VARIANT. The VARIANT–ITERATION relationship is potentially many-to-many. One VARIANT may be associated with multiple RESULTs; each RESULT's branch association must be explicit and traceable.

### 17.5. MERGE

MERGE is a distinct GENERATION OPERATION within the common JOB/ATTEMPT framework. It takes one or more specifically identified source RESULTs and produces a new independent RESULT. It records exact source identities/revisions, selected characteristics, contribution roles, changes and exclusions. Each input is represented by MERGE SOURCE CONTRIBUTION. Source RESULTs are not modified. The output may be associated with a new VARIANT or an explicitly selected existing branch.

### 17.6. Authorization and engine substitution

Authorization applies to a specific JOB and exact GENERATION SPECIFICATION revision. Technical adjustments and resource substitutions may occur within authorization only when they preserve creative intent, material requirements and agreed execution conditions. Equivalent substitutions and technical parameter changes within agreed limits may proceed where equivalence is established.

A material change to creative requirements, output characteristics or execution conditions requires new user confirmation and, where appropriate, a new specification revision and JOB. READY FOR GENERATION is not authorization. A retry may use the existing authorization only while its requirements and conditions remain unchanged. ORCHESTRA may organize resources but may not expand authorization.

## 18. FEED, MY ARCHIVE and creative membership

This section supersedes any earlier preliminary wording that treats individual RESULTs as the primary FEED entries.

### 18.1. FEED displays VARIANTs

GENERATOR FEED displays VARIANTs, not individual RESULTs as independent feed entries. Opening a VARIANT provides access to its associated RESULTs. Selecting a RESULT does not automatically create a VARIANT. A new creative branch requires an explicit user action or defined operation.

### 18.2. Independent memberships

VARIANT is the creative branch. GENERATOR FEED ITEM represents membership of a VARIANT in FEED. MY ARCHIVE ITEM represents membership of a VARIANT or individually selected RESULT/revision in MY ARCHIVE.

FEED and MY ARCHIVE are independent collections. Removing a FEED ITEM does not remove an archive item; removing an archive item does not remove the FEED ITEM. Neither operation deletes the underlying VARIANT or RESULT.

### 18.3. Persistence

FEED is a persistent working selection, with approximately 4–5 cards visible in a horizontal row on a wide screen, horizontal scrolling and left/right arrows. It persists between visits and sessions. The first version uses one chronological feed; grouping, filters and sorting may be added later. MY ARCHIVE is separately managed.

## 19. Deletion, retention and dependent production obligations

Deletion is distinguished as:
1. REMOVE FROM COLLECTION — removes FEED or archive membership; the underlying object remains.
2. LOGICAL DELETE — makes an object unavailable for ordinary use while retaining only permitted and necessary history/references.
3. PERMANENT ERASURE — physically removes or irreversibly anonymizes data where required or explicitly authorized and legally permissible.

Before deleting a source RESULT, the system identifies dependencies, including EDITOR projects, ATELIER configurations, accepted production obligations and production records. It explains consequences and requires separate confirmation.

An accepted production obligation is not automatically cancelled merely because its source RESULT is deleted. However, the obligation does not grant unlimited permission to retain data that must legally be deleted or anonymized. Applicable legal deletion requirements take priority. Dependent objects are not automatically deleted; each is assessed according to its own rights, obligations and applicable requirements.

## 20. Output profiles, quality and production chain

### 20.1. Output profiles

The Generator distinguishes CREATIVE OUTPUT, PRINT-ORIENTED OUTPUT and A3 DTF PRINT OUTPUT. A3 DTF requirements are not universal constraints on every creative output.

### 20.2. A3 DTF reference

For A3 DTF output, A3 at 300 DPI is the reference target: portrait 3508 × 4961 px; landscape 4961 × 3508 px. PNG transparency is used where required. Technical suitability must be checked and reported; unsupported guarantees must not be claimed.

### 20.3. Quality control

Quality control is required before handoff to EDITOR or ATELIER. Applicable checks include format, dimensions, resolution, detail, transparency, contours, small elements, technical defects and suitability for the selected profile.

Each RESULT retains GENERATION QUALITY HISTORY: checks, defects, corrections, rechecks, engine and relevant execution parameters. Quality outcomes are PASSED, PASSED WITH WARNINGS or FAILED. A failed result is retained. CREATIVE FAILURE and TECHNICAL FAILURE are distinct and may coexist.

### 20.4. Production domain

The production chain is HANDOFF → PRODUCTION ORDER → PRODUCTION RUN → PRODUCTION ATTEMPT → PRODUCTION RECORD. One accepted handoff may result in an order; an order may contain multiple runs, and a run may contain multiple attempts for partial execution, defects, retries or rework.

A submitted handoff is not an accepted production obligation. A production record is not a substitute for a generation RESULT or PRINT MASTER. Traceability runs from source RESULT and PRINT MASTER version through placement, handoff, order, run, attempt and production record where applicable. Not every RESULT enters production.

## 21. Ownership, stewardship, permissions and integration contracts

The architecture distinguishes USER OWNERSHIP / AUTHORSHIP, DOMAIN STEWARDSHIP, ACCESS PERMISSIONS and USAGE AUTHORIZATION. Domain stewardship does not imply ownership or a right to use material. Access permission does not automatically grant production or publication authority. Transfer between systems does not transfer ownership.

GENERATION ENGINE CONTRACT governs interaction with an execution engine. SYSTEM CONNECTION INTERFACE governs system-level interaction between Generator and ORCHESTRA. These contracts are distinct. Generator defines the creative task and requirements; ORCHESTRA organizes external resources and execution environment; generation engines perform assigned operations.

## 22. Feedback, Knowledge Base and validation

Each functional domain is responsible for provenance and reliability of feedback originating in that domain. Technical feedback from ATELIER or PRINT CORE may inform recommendations but does not automatically change source materials or confirmed knowledge.

Feedback identifies the exact object and revision, source, actor, time, context, evidence and status. Corrections do not erase original feedback; they are subsequent events or linked corrective entries.

Generator is responsible for its Knowledge Base. External information does not automatically become confirmed knowledge. A knowledge item distinguishes source, evidence, validation status, limitations and permitted context. Knowledge claims retain VALIDATION EVIDENCE.

## 23. Integrity, versioning, events and recovery

Material changes create new revisions or derivative objects as appropriate. JOB and OPERATION refer to exact specification and configuration revisions. Historical events are not rewritten; corrections are corrective events or new revisions.

EVENT ACTOR identifies the person/system that initiated or performed an event. EVENT RECORDER identifies the component that recorded it. These roles may coincide but are not interchangeable. An event record identifies object/revision, event type, actor, recorder, time, outcome and authorization context where applicable.

The architecture requires no silent loss of accepted data, idempotent handling where repeated submissions/retries may occur, clear execution outcomes (FAILED, INTERRUPTED, CANCELLED, COMPLETED, PARTIALLY COMPLETED), preservation of independently created RESULTs after interruption, recovery without duplication and reconciliation where handoff/receipt/acceptance is uncertain.

Legal deletion and permanent erasure take priority over ordinary history retention. Integrity mechanisms must not retain data that must lawfully be erased.

## 24. Phased implementation and functional readiness

### 24.1. Architecture and implementation depth

Architectural requirements apply from Phase I. Implementation may be simplified if it does not contradict domain boundaries, identity, authorization, provenance, RESULT independence or lifecycle rules. Phase I must not block Phase II or require avoidable redesign of core identities and relationships.

### 24.2. Phase I outcome

Phase I must deliver a usable creative cycle: REQUEST → GENERATION → COMPARISON OF ALTERNATIVES → USER SELECTION → DEVELOPMENT OF A SELECTED BRANCH. It must support a minimum persistent FEED, explicit generation authorization and selection, preservation of created RESULTs and applicable output-profile/quality behavior.

### 24.3. Phase II expansion

Phase II may add MY ARCHIVE, expanded file representations, EDITOR INTAKE, broader integration, advanced filtering/grouping, extended templates and additional workflow automation. These staged choices do not weaken the Phase I logical model.

### 24.4. Functional readiness

Readiness requires code and data behavior, a working UI, successful real user scenarios, correct success/failure/interruption/recovery handling, verified permissions and authorization boundaries, traceability and documented limitations/acceptance outcomes. Code or a screen alone does not establish readiness.

## 25. Controlled editorial and source-fidelity note

This v0.6.1 is a controlled successor assembled from the published v0.4 source, the architectural decisions and clarifications agreed on 2026-12-25, and the nine amendments explicitly agreed during the v0.6 control review.

The complete prior v0.6 writing-block text was not available for verbatim recovery. This document therefore preserves the available v0.4 source and integrates the later decisions as normative sections. It must not be described as a verbatim recovery of the earlier v0.6 draft.

This is an architectural concentrate, not a technical specification or implementation authorization. Physical schema, code, deployment and operational changes require their own technical design and authorization.
