# GY-GY PRINT GENERATOR — ARCHITECTURE CONCENTRATE

- **Document:** GY-GY_PRINT_GENERATOR_ARCHITECTURE_CONCENTRATE
- **Version:** 0.6.2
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

## 4. Domain model

Core entities and responsibilities:

| Entity | Responsibility |
|---|---|
| ORIGINAL REQUEST | User's originating idea, description, references, constraints, and context |
| INTERPRETED REQUEST | Recorded interpretation of the original request |
| GENERATION SPECIFICATION | Exact creative, output, and execution requirements authorized for a JOB |
| JOB | One authorized generation task based on an exact specification revision |
| ATTEMPT | One execution attempt within a JOB |
| OPERATION | A concrete executable operation within an ATTEMPT |
| RESULT | A recorded output of an operation or job |
| VARIANT | A creative branch or alternative |
| ITERATION | A recorded development step |
| GENERATOR FEED ITEM | Membership of a VARIANT in FEED |
| MY ARCHIVE ITEM | Membership of a VARIANT or selected RESULT/revision in MY ARCHIVE |

VARIANT is a creative branch, not an execution. ITERATION is a development step, not an ATTEMPT. ATTEMPT is an execution attempt, not a new creative idea. OPERATION is an executable activity within an ATTEMPT. RESULT is an actual output, not an execution status.

One ORIGINAL REQUEST may lead to multiple specification revisions and JOBs. One JOB may contain multiple ATTEMPTs; one ATTEMPT may contain multiple OPERATIONs; one OPERATION may produce zero, one, or multiple RESULTs. A VARIANT may have multiple associated RESULTs. These are logical relationships, not a physical database schema.
## 5. Interrupted jobs, retries, and engine/provider changes

An interrupted JOB is retained and is not overwritten. Already created RESULTs are preserved. Unfinished operations receive an appropriate state and reason.

1. A technical failure, interruption, or retry without changing requirements creates a new ATTEMPT within the same JOB.
2. A material change to PROMPT, STYLE, output requirements, or other essential creative requirements requires a new GENERATION SPECIFICATION revision and a new JOB.
3. Replacing an engine/provider within the existing authorization boundary creates a new ATTEMPT in the same JOB, provided the substitution preserves authorized requirements and execution conditions.
4. Continuing from an existing RESULT creates a new ATTEMPT with an explicit reference to the exact source RESULT and revision.
5. Provider, engine version, relevant execution parameters, and substitution decisions are recorded for each ATTEMPT.
6. Earlier JOBs, ATTEMPTs, OPERATIONs, and RESULTs are not rewritten.

### 5.1. Retry and repeated command delivery

Repeated delivery of the same command with the same idempotency key must not create a second effect. A new authorized execution attempt receives a new ATTEMPT ID, its own OPERATION IDs, and new idempotency keys. Repeated delivery and a new execution attempt are different events.

### 5.2. UNKNOWN execution state

If the previous execution has an UNKNOWN state, the system must first reconcile its actual state. Automatic retry is prohibited until reconciliation establishes whether the previous operation produced an effect or result. If the actual state cannot be established, uncertainty and duplication risk must be recorded before a new execution is authorized.
## 6. GENERATOR FEED

**Agreed:** GENERATOR FEED is a persistent working selection of creative VARIANTs explicitly chosen by the user. It is distinct from MY ARCHIVE and is not a public gallery or a repository of every automatically generated output.

### 6.1 First-version presentation

The first version uses approximately 4–5 visible cards on a wide screen, arranged in a horizontal row with left/right arrow controls and horizontal scrolling by mouse or touch. The layout adapts to narrower screens.

FEED contents persist between visits and sessions. The first version uses one chronological FEED. Session grouping, filters, sorting, and other display modes are future options, not first-version requirements.

The data model retains links to the originating PROMPT, JOB, creative session, VARIANT, and associated RESULTs so future grouping and filtering can be added without redesigning the underlying records.

### 6.2 Adding a VARIANT

The user explicitly chooses to place a VARIANT in FEED. The FEED receives a GENERATOR FEED ITEM referring to the existing VARIANT. Adding an item does not create another copy of the underlying material and does not transfer ownership.

Distinction:
- RESULT — generated or derived material;
- VARIANT — creative branch containing or referencing associated RESULTs;
- GENERATOR FEED ITEM — membership of a VARIANT in the working FEED.

### 6.3 Removing a FEED item

Removing a GENERATOR FEED ITEM removes only the FEED membership. It does not delete the VARIANT, its RESULTs, or an independent MY ARCHIVE membership.
## 7. Result lifecycle and interactions with other systems

### 7.1. General actions

| User action | Intended effect |
|---|---|
| Transfer to EDITOR | Pass the selected RESULT and exact revision, not the entire JOB |
| Place in MY ARCHIVE | Add the selected VARIANT or RESULT/revision to the archive |
| Transfer to ATELIER | Make the selected PRINT MASTER version available for product configuration |
| Remove from GENERATOR FEED | Remove only FEED membership |
| Remove from MY ARCHIVE | Remove only archive membership |
| Delete RESULT | Separate consequential operation subject to deletion rules and explicit authorization |
| Create PRINT MASTER | Create a separate production object based on an exact RESULT/revision |

Storage, collection membership, publication, production preparation, and deletion are distinct.

### 7.2. EDITOR

The Generator passes a selected RESULT and its exact revision to EDITOR. EDITOR creates its own editable project. Editing must not modify or overwrite the original RESULT.

A content edit accepted as a production source creates a new PRINT MASTER version or derivative object with explicit provenance. The user determines whether the result is an independent work, a derivative version linked to its source, or remains an EDITOR working project.

### 7.3. ATELIER

ATELIER receives a reference to a specific PRINT MASTER version. Transfer does not transfer ownership, publish the design, grant automatic permission to manufacture, modify the source RESULT or PRINT MASTER, or create an accepted production obligation.

### 7.4. PRINT MASTER relationship

PRINT MASTER is a separate production-domain object. It references the exact source RESULT and revision, or the exact derivative source and its provenance. The source RESULT remains unchanged. A new content revision creates a new PRINT MASTER version. Existing placement configurations remain linked to the exact version from which they were created unless the user explicitly changes that reference.
## 8. Deletion and dependent objects

Before deletion, the system identifies whether the operation removes collection membership, logically deletes an object, or permanently erases data; shows known dependencies, including EDITOR projects, ATELIER configurations, MY ARCHIVE, PRINT MASTER, and accepted production obligations; explains consequences; and requests explicit confirmation.

Confirmation to delete a source does not automatically authorize deletion of dependent projects, production records, or other objects.

### 8.1. Dependent objects

Dependent objects are not automatically deleted merely because a source is deleted. An EDITOR project may remain independent with its source link marked unavailable, if lawful. ATELIER configurations and production records are assessed according to their own ownership, rights, operational state, and legal requirements.

### 8.2. Mandatory legal deletion

Mandatory legal erasure takes priority over ordinary history retention and provenance. The system removes or irreversibly anonymizes source data and derivative copies whose retention is not permitted, including applicable links, indexes, caches, attachments, and event records. Only legally permissible metadata may remain. The deletion outcome is recorded without preserving prohibited content. Independent objects belonging to other owners are not automatically deleted without a separate basis.
## 9. Cross-cutting architectural principles

1. The user controls their creative work and its status.
2. The system explains consequential actions and offers choices; it does not substitute its own decisions for the user's. Mandatory legal erasure takes priority over ordinary history retention and provenance preservation.
3. Source generation results are not overwritten by derivative work.
4. Provenance and operation history should be retained, subject to rights and user settings.
5. Storage, collection membership, and publication are separate.
6. Transfer between systems does not by itself transfer ownership or grant authority.
7. Removing a reference, removing collection membership, and deleting the underlying material are different operations.
8. Dependent objects are not automatically deleted when a source object is deleted.
9. Technical feasibility and constraints must be disclosed where they affect the user's available choices.

## 10. Open items and verification register

This register contains only matters that remain unresolved or require technical/external verification. Agreed architectural decisions are not OPEN merely because implementation is incomplete.

| Topic | Status |
|---|---|
| Detailed GENERATION SPECIFICATION schema and field validation | OPEN |
| STYLE PROFILE schema and STYLE LIBRARY taxonomy | OPEN |
| ENGINE CAPABILITY REGISTRY and engine-selection rules | OPEN |
| Diagnostic status model, reason codes, and service-message catalog | OPEN |
| Formal name and technical protocol of Generator–ORCHESTRA interface | OPEN |
| Resource sufficiency criteria and substitution equivalence | OPEN |
| EDITOR integration contract | REQUIRES TECHNICAL SPECIFICATION |
| ATELIER integration contract | REQUIRES TECHNICAL SPECIFICATION |
| PRINT CORE interface and acknowledgement contract | REQUIRES TECHNICAL SPECIFICATION |
| Physical data schema, indexes, and storage implementation | REQUIRES TECHNICAL DESIGN |
| Local/cloud/hybrid execution allocation and provider constraints | REQUIRES TECHNICAL VERIFICATION |
| Security, privacy, licensing, retention schedules, and legal deletion implementation | REQUIRES VERIFICATION |
| Phase-specific implementation scope and acceptance scenarios | REQUIRES PLANNING AND VALIDATION |

The following decisions are AGREED and must not remain OPEN: JOB/ATTEMPT/OPERATION separation; retry, idempotency, UNKNOWN reconciliation; independent RESULT status dimensions; RESULT immutability and PRINT MASTER provenance; exact version references in placement and production files; partial execution and separate user acceptance; MERGE behavior and provenance; quantitative production accounting; legal erasure priority; four output/quality profiles; independent FEED and MY ARCHIVE membership; and separation of ownership, stewardship, access, and usage authorization.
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

## 14. Output profiles and quality control

A3 DTF print quality is not a universal target for every creative output.

### 14.1. Output profiles

Four distinct profiles are defined:
1. CREATIVE OUTPUT — creative result against the user's idea, intent, selected style, and creative requirements.
2. PRINT-ORIENTED OUTPUT — suitability for further print preparation, without claiming production readiness.
3. A3 DTF PRINT OUTPUT — compliance with applicable A3 DTF requirements and technical targets.
4. PRODUCTION QUALITY — production material and, where applicable, physically manufactured output against production requirements.

Each JOB identifies applicable profiles in its GENERATION SPECIFICATION. A3 DTF requirements are mandatory only when selected or required by the specification or production workflow.

### 14.2. A3 DTF reference

A3 at 300 DPI is the reference target: portrait 3508 × 4961 px; landscape 4961 × 3508 px. PNG transparency is used where required. Technical suitability must be checked; unsupported guarantees must not be claimed.

### 14.3. Quality control

Applicable checks may include format, dimensions, resolution, detail, transparency, contours, small elements, technical defects, and suitability for the selected profile. Each RESULT retains GENERATION QUALITY HISTORY: checks, defects, corrections, rechecks, engine, execution parameters, and evidence where available.

### 14.4. Assessment methods

Checks may be automatic, expert/operator, user, or combined. Each records method, scope, result, responsible actor/system, time, and evidence where applicable. Mandatory and advisory criteria are distinguished.

### 14.5. Quality statuses

QUALITY STATUS: PENDING, PASSED, PASSED WITH WARNINGS, FAILED, NOT REQUIRED.

PASSED requires all applicable mandatory criteria to be checked and passed. PASSED WITH WARNINGS means mandatory criteria pass but disclosed warnings remain. FAILED means one or more mandatory criteria fail. NOT REQUIRED means no assessment is required for the object/profile. Failed results are retained.

### 14.6. Independent failure dimensions

CREATIVE FAILURE means the result does not meet user intent, style, or creative requirements. TECHNICAL FAILURE means technical defects or failure to meet applicable technical requirements. These dimensions are independent and may coexist. Technical pass does not imply creative acceptance; creative selection does not imply print suitability.
## 15. PRINT MASTER, placement, and production handoff

### 15.1. Responsibility boundaries

| System | Responsibility |
|---|---|
| GENERATOR | Creates graphic content and source results; performs applicable initial quality control |
| EDITOR | Modifies graphic content and creates derivative content/PRINT MASTER versions |
| ATELIER | Places a PRINT MASTER version on a product; adjusts size, position, orientation; prepares handoff |
| PRINT CORE | Handles accepted production and records execution and outcomes |

ATELIER placement changes do not modify source RESULT or PRINT MASTER. A mockup/placement preview is not the final production file.

### 15.2. PRINT MASTER

PRINT MASTER is a standalone production-domain object based on a specific RESULT or derivative source. It retains its identity/version, exact source RESULT and revision or derivative provenance, responsible actor, creation time/reason, and relevant technical/quality information.

It does not replace or modify the source RESULT. Content edits create a new PRINT MASTER version or derivative object with explicit provenance. Earlier versions remain identifiable.

### 15.3. PLACEMENT CONFIGURATION

PLACEMENT CONFIGURATION describes placement of a specific PRINT MASTER version on a product/model and zone. It includes product/model, zone, size, orientation, position, scale, constraints, and exact PRINT MASTER version reference.

One PRINT MASTER may have multiple independent placements. Existing placements remain linked to their source version; migration to a newer version requires an explicit user decision.

### 15.4. PRINT PRODUCTION FILE

PRINT PRODUCTION FILE is prepared from the exact PRINT MASTER version, exact PLACEMENT CONFIGURATION revision, and applicable production requirements/parameters. It preserves those exact references. A mockup, preview, or unvalidated intermediate file is not automatically a PRINT PRODUCTION FILE.

### 15.5. Placement and templates

PLACEMENT PREVIEW visualizes print on a product and is not the production file. PLACEMENT VARIANTS are independent placement alternatives, not new graphic-content versions.

A placement configuration may be reused on another product only after compatibility, dimensions, zone, and effective quality are checked. PLACEMENT TEMPLATES may be reused subject to compatibility. PERSONAL TEMPLATES and CLUB TEMPLATES are distinct; personal templates do not become shared without owner permission.

Template validation distinguishes PREVIEWED, TECHNICALLY VALIDATED, PRODUCTION TESTED, and PRODUCTION VERIFIED.

ATELIER may adjust print size. Effective resolution is assessed using actual print area. Reducing size increases effective DPI; enlarging decreases it. 300 DPI is a target, not an unconditional hard block. Below 300 DPI, ATELIER warns rather than automatically prohibiting placement.

### 15.6. Feedback and production handoff

ATELIER may return technical feedback. The Generator does not automatically alter source PRINT MASTER; a new version requires the user's decision. Production experience may inform future recommendations but does not silently modify existing templates or placements.

HANDOFF is a separate object. Submission is not acceptance. Acceptance must be explicit and recorded. HANDOFF identifies exact PRINT MASTER version, PLACEMENT CONFIGURATION revision, PRINT PRODUCTION FILE, applicable production requirements, and quantity/order context.
## 16. Creative continuity and development of alternatives

**Agreed architectural principles:**

- **ITERATIVE GENERATION & CREATIVE CONTINUITY:** a repeated generation may use a previous result as a reference and preserve selected successful characteristics. Each new generation remains a separate result; earlier results are retained and never overwritten.
- **CREATIVE CONTINUITY CONTROLS:** the user may select which characteristics should be preserved, such as composition, colors, style, elements, proportions, or the overall concept.
- **PARALLEL CREATIVE BRANCHES:** independent creative branches may develop from a common source. They do not replace one another; the user decides which branch or result to continue.
- **MERGE OF CREATIVE RESULTS:** selected characteristics from multiple results may be combined into a new independent result. The source results remain unchanged, and the new result retains provenance links to all contributing sources.

These mechanisms support creative exploration without forcing a single linear sequence or automatically selecting a winning result.


## 17. Normative domain model and execution relationships

This section establishes consolidated domain rules and logical relationships, not a physical database schema. It prevails over inconsistent preliminary wording elsewhere.

### 17.1. Request and specification chain

ORIGINAL REQUEST → INTERPRETED REQUEST → GENERATION SPECIFICATION → JOB.

A JOB refers to one exact GENERATION SPECIFICATION revision. Material clarifications create a new revision with initiator, reason, previous/new values, effect, and time. A material change to the authorized task requires a new JOB. Earlier JOBs and history remain unchanged.

### 17.2. JOB, ATTEMPT and OPERATION

JOB is the authorized task; ATTEMPT is one execution attempt; OPERATION is a concrete activity within an ATTEMPT. One JOB may contain multiple ATTEMPTs; one ATTEMPT multiple OPERATIONs; one OPERATION zero, one, or multiple RESULTs.

Each has a separate lifecycle. A parent cannot be COMPLETED while mandatory child operations remain active or lack a final outcome. Execution outcomes include COMPLETED, PARTIALLY COMPLETED, INTERRUPTED, FAILED, CANCELLED, and UNKNOWN.

- Technical retry without changed requirements: new ATTEMPT in same JOB.
- Material requirement change: new SPECIFICATION revision and JOB.
- Equivalent engine/provider substitution within authorization: new ATTEMPT in same JOB.
- Continuation from RESULT: new ATTEMPT with exact RESULT/revision reference.
- Repeated command delivery with same idempotency key: no second effect.
- New ATTEMPT: new ATTEMPT/OPERATION identifiers and idempotency keys.
- UNKNOWN: reconcile before retry; automatic retry is prohibited while outcome is uncertain.

Retry must not duplicate already accepted RESULTs.

### 17.3. RESULT identity, status and immutability

RESULT is a generated or derived result object and is immutable once recorded. New generation creates a new RESULT. Editing creates a derivative object linked to its source. File conversion must not overwrite the original. PRINT MASTER is a separate production object.

Independent status dimensions:
- QUALITY STATUS: PENDING, PASSED, PASSED WITH WARNINGS, FAILED, NOT REQUIRED.
- USER SELECTION STATUS: UNREVIEWED, SELECTED, REJECTED, DEFERRED.
- AVAILABILITY/DELETION STATUS: separate lifecycle describing available, logically deleted, under deletion, or permanently erased, as applicable.

RESULT has no GENERATION STATUS. RESULT CREATED is an event, not a RESULT status. Execution state belongs to JOB, ATTEMPT, and OPERATION. Quality, user selection, and availability/deletion dimensions must not be merged.

### 17.4. VARIANT and ITERATION

VARIANT is a creative branch; ITERATION is a development step. A VARIANT may have multiple ITERATIONs and an ITERATION may contribute to multiple VARIANTs. Returning to an existing branch does not create a duplicate. The relationship may be many-to-many. Each RESULT's branch association is explicit and traceable.

### 17.5. MERGE

MERGE is a distinct GENERATION OPERATION within JOB/ATTEMPT. It uses exact source RESULT IDs/revisions and records each MERGE SOURCE CONTRIBUTION, including role, selected characteristics, exclusions, and changes.

Successful MERGE creates a new independent RESULT. Failed MERGE without actual output creates no RESULT. A partial actual output may be preserved as a RESULT with incomplete state and quality assessment. Sources remain unchanged. Output may be associated with a new VARIANT or explicitly selected existing branch. Repeated MERGE is a new OPERATION or ATTEMPT according to execution context.

### 17.6. Authorization and engine substitution

Authorization applies to a specific JOB and exact GENERATION SPECIFICATION revision. Technical adjustments/substitutions are allowed only if they preserve creative intent, material requirements, and agreed conditions. Material changes require user confirmation and, where appropriate, a new specification revision and JOB.

READY FOR GENERATION is not authorization. Retry may use existing authorization only while requirements and conditions remain unchanged. ORCHESTRA may organize resources but may not expand authorization.

### 17.7. Partial execution and user acceptance

PARTIALLY COMPLETED describes actual execution. USER ACCEPTANCE OF PARTIAL RESULT is a separate explicit user decision. The system must not infer acceptance from completion or availability. Unexecuted operations retain their states/reasons; an unexecuted portion is not automatically defective or successful. Acceptance does not erase history or accept the unfinished portion.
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

Deletion types:
1. REMOVE FROM COLLECTION — removes FEED/archive membership; underlying object remains.
2. LOGICAL DELETE — makes an object unavailable for ordinary use while retaining only permitted/necessary history.
3. PERMANENT ERASURE — physically removes or irreversibly anonymizes data where required or authorized and legally permissible.

Before deleting a source RESULT, identify dependencies including EDITOR projects, ATELIER configurations, PRINT MASTER versions, accepted production obligations, and production records. Explain consequences and require confirmation.

An accepted production obligation is not automatically cancelled by source deletion, but it does not authorize retaining data that must legally be erased. Legal deletion takes priority. Dependent objects are assessed separately according to rights, obligations, and law.

### 19.1. Legal erasure and history

Mandatory legal deletion takes priority over ordinary history, provenance, and audit retention. Remove or irreversibly anonymize prohibited data, including applicable derivative copies, attachments, references, indexes, caches, and event-log content. Retain only legally permissible metadata and record the deletion outcome without preserving prohibited content.

### 19.2. Production obligation and quantity history

Production obligations and records are retained only as permitted by law and retention requirements. If a record may remain but source content must be erased, retain only legally permissible metadata. Production history is not a basis to retain prohibited data.
## 20. Output profiles, quality and production chain

### 20.1. Output profiles

Four profiles: CREATIVE OUTPUT, PRINT-ORIENTED OUTPUT, A3 DTF PRINT OUTPUT, PRODUCTION QUALITY. Each has its own criteria and scope. A3 DTF is not a universal constraint. Production quality is not interchangeable with generation quality.

### 20.2. A3 DTF reference

A3 at 300 DPI: portrait 3508 × 4961 px; landscape 4961 × 3508 px. PNG transparency where required. Technical suitability must be checked; unsupported guarantees must not be claimed.

### 20.3. Quality control

Applicable checks include format, dimensions, resolution, detail, transparency, contours, small elements, technical defects, and profile suitability. Each RESULT retains GENERATION QUALITY HISTORY with checks, defects, corrections, rechecks, engine, parameters, and evidence where available.

Quality statuses: PENDING, PASSED, PASSED WITH WARNINGS, FAILED, NOT REQUIRED. PASSED requires all mandatory criteria checked and passed. Failed results are retained. CREATIVE FAILURE and TECHNICAL FAILURE are distinct and may coexist.

### 20.4. Production domain

HANDOFF → PRODUCTION ORDER → PRODUCTION RUN → PRODUCTION ATTEMPT → PRODUCTION RECORD.

A PRODUCTION ORDER may be created only after HANDOFF is explicitly ACCEPTED. One accepted HANDOFF may lead to 1..N PRODUCTION ORDERs; one ORDER to 1..N RUNs; one RUN to 1..N ATTEMPTs; one ATTEMPT to 1..N RECORDs.

Submitted HANDOFF is not an accepted obligation. Production record is not a generation RESULT or PRINT MASTER. Traceability runs from source RESULT and PRINT MASTER version through placement, handoff, order, run, attempt, and record. Not every RESULT enters production.

### 20.5. Quantitative production accounting

Distinguish:
- PLANNED — quantity planned;
- PRODUCED — quantity actually manufactured;
- QUALITY PASSED — quantity that passed quality control;
- DEFECTIVE — quantity classified as defective;
- SENT FOR REWORK — quantity sent for correction;
- REPRODUCED — quantity manufactured again;
- FINALLY ACCEPTED — quantity finally accepted;
- OUTSTANDING — quantity remaining uncompleted.

Each PRODUCTION RECORD belongs to a specific PRODUCTION ATTEMPT. Repeated manufacturing creates a new record and does not overwrite prior attempts or records.

### 20.6. Quantity integrity

These indicators are not all mutually exclusive status buckets. PLANNED, PRODUCED, QUALITY PASSED, and REPRODUCED are measures/events at defined stages. DEFECTIVE, SENT FOR REWORK, FINALLY ACCEPTED, and OUTSTANDING describe dispositions/outcomes at the applicable point in the lifecycle.

The model prevents double counting of the same physical item in mutually exclusive current dispositions. An item cannot simultaneously be FINALLY ACCEPTED, DEFECTIVE, and OUTSTANDING. OUTSTANDING is uncompleted remainder, not a defect. SENT FOR REWORK does not mean rework is complete. REPRODUCED records new actual manufacturing and must not double-count an accepted item. Partial acceptance does not accept the outstanding remainder.

Prefer an event/movement-based quantity history linked to PRODUCTION ATTEMPT, deriving current totals from that history. Where items are not serialized, quantity allocations and transitions must still reconcile without duplication. Independent manual counters must not contradict the production history. Detailed schema and reconciliation formulas remain for technical specification.
## 21. Ownership, stewardship, permissions and integration contracts

The architecture distinguishes USER OWNERSHIP / AUTHORSHIP, DOMAIN STEWARDSHIP, ACCESS PERMISSIONS and USAGE AUTHORIZATION. Domain stewardship does not imply ownership or a right to use material. Access permission does not automatically grant production or publication authority. Transfer between systems does not transfer ownership.

GENERATION ENGINE CONTRACT governs interaction with an execution engine. SYSTEM CONNECTION INTERFACE governs system-level interaction between Generator and ORCHESTRA. These contracts are distinct. Generator defines the creative task and requirements; ORCHESTRA organizes external resources and execution environment; generation engines perform assigned operations.

## 22. Feedback, Knowledge Base and validation

Each functional domain is responsible for provenance and reliability of feedback originating in that domain. Technical feedback from ATELIER or PRINT CORE may inform recommendations but does not automatically change source materials or confirmed knowledge.

Feedback identifies the exact object and revision, source, actor, time, context, evidence and status. Corrections do not erase original feedback; they are subsequent events or linked corrective entries.

Generator is responsible for its Knowledge Base. External information does not automatically become confirmed knowledge. A knowledge item distinguishes source, evidence, validation status, limitations and permitted context. Knowledge claims retain VALIDATION EVIDENCE.

## 23. Integrity, versioning, events and recovery

Material changes create new revisions or derivative objects. JOB and OPERATION refer to exact specification/configuration revisions. Historical events are not rewritten; corrections are corrective events or new revisions.

### 23.1. Event identity

EVENT ACTOR identifies the person/system initiating or performing an event. EVENT RECORDER identifies the component recording it. They may coincide but are not interchangeable. An event identifies object/revision, event type, actor, recorder, time, outcome, and authorization context where applicable.

### 23.2. Idempotency and execution recovery

Require no silent loss of accepted data, idempotent handling of repeated command delivery, distinct identifiers for new attempts, clear execution outcomes, preservation of independent RESULTs after interruption, recovery without duplication, and reconciliation where handoff/receipt/acceptance is uncertain.

Same idempotency key must not create a second effect. New ATTEMPT has its own ATTEMPT ID, OPERATION IDs, and idempotency keys. UNKNOWN requires reconciliation before retry; unresolved risk must be recorded before proceeding.

### 23.3. Partial execution

Execution outcomes include FAILED, INTERRUPTED, CANCELLED, COMPLETED, PARTIALLY COMPLETED, and UNKNOWN. PARTIALLY COMPLETED describes execution, not user acceptance. USER ACCEPTANCE OF PARTIAL RESULT is separate. Unfinished operations retain states/reasons; partial acceptance does not rewrite history.

### 23.4. MERGE integrity

MERGE source references identify exact RESULT IDs/revisions. MERGE SOURCE CONTRIBUTION records roles, selected characteristics, exclusions, and modifications. Successful MERGE creates a new RESULT; failed MERGE without actual output creates none; partial actual output may be retained with partial state and quality. Sources remain unchanged.

### 23.5. Deletion and integrity

Legal deletion and permanent erasure take priority over ordinary history retention. Integrity mechanisms, event logs, recovery processes, and provenance records must not retain data that must lawfully be erased. Only legally permissible metadata may remain.
## 24. Phased implementation and functional readiness

### 24.1. Architecture and implementation depth

Architectural requirements apply from Phase I. Implementation may be simplified if it does not contradict domain boundaries, identity, authorization, provenance, RESULT independence, lifecycle rules, or separation of generation and production.

Phase I must not block Phase II or require avoidable redesign of core identities/relationships. Non-essential interface and automation may be postponed, but incompatible identities and loss of required distinctions are prohibited.

### 24.2. Phase I outcome

Phase I delivers a usable cycle: REQUEST → GENERATION → COMPARISON OF ALTERNATIVES → USER SELECTION → DEVELOPMENT OF A SELECTED BRANCH.

It supports persistent FEED displaying VARIANTs, explicit generation authorization, explicit user selection, preservation of RESULTs, independent execution and quality statuses, applicable output profiles, traceability to request/specification, and retry without duplication within the same JOB when requirements are unchanged.

### 24.3. Phase II expansion

Phase II may add MY ARCHIVE, expanded file representations, EDITOR INTAKE, broader integration, advanced filtering/grouping, templates, workflow automation, and extended production traceability/accounting. These choices do not weaken the Phase I logical model.

### 24.4. Functional readiness

Readiness requires code/data behavior, working UI, successful real scenarios, correct success/failure/interruption/recovery handling, verified permissions and authorization boundaries, traceability of requests/specifications/attempts/operations/results, verified FEED/archive behavior, correct partial execution and user acceptance, and documented limitations/acceptance outcomes.

Code or a screen alone does not establish readiness. Production readiness additionally verifies PRINT MASTER provenance, placement configuration, production file generation, HANDOFF acceptance, production records, and quantitative accounting.
## 25. Controlled editorial and source-fidelity note

This v0.6.2 is a controlled successor to the published v0.6.1.

It preserves the available v0.4 source and integrates the architectural decisions and clarifications agreed on 2026-12-25, including JOB/ATTEMPT/OPERATION, retry/idempotency/UNKNOWN reconciliation; RESULT identity, immutability, and independent statuses; RESULT-to-PRINT MASTER provenance and version relationships; PLACEMENT CONFIGURATION and PRINT PRODUCTION FILE references; partial execution and separate user acceptance; production quantity accounting and attempt-level records; MERGE outcomes and source contribution; legal erasure and dependent-object handling; four output/quality profiles; FEED/MY ARCHIVE membership; and authorization, ownership, permissions, and integration boundaries.

The complete prior v0.6 writing-block text was not available for verbatim recovery. This document must not be described as a verbatim recovery of the earlier v0.6 draft.

This is an architectural concentrate, not a technical specification or implementation authorization. Physical schema, code, deployment, operational configuration, and production changes require their own technical design and explicit authorization.
