# GY-GY PRINT GENERATOR — ARCHITECTURE CONCENTRATE

- **Document:** GY-GY_PRINT_GENERATOR_ARCHITECTURE_CONCENTRATE
- **Version:** 0.9.8
- **Date:** 2026-12-30
- **Status:** Consolidated architectural baseline v0.9.8. This revision preserves the v0.9.7 baseline and adds §44, aligning the Generator-specific application of T-01.C and T-01.E with their source models, the Interface Registry, and the common migration and recovery architecture. It does not claim complete sequential reconciliation of DRAGA1, completion of companion-document synchronization, technical design completion, implementation, executed tests, deployment, or operational readiness.
- **Supersedes:** v0.9.7
- **Repository location:** `Development/GY-GY_PRINT_GENERATOR/`
- **Related control document:** `AUTHORIZATION_CONTROL_SPECIFICATION.md` v0.1.2
- **Execution coordination model:** [GENERATOR_EXECUTION_COORDINATION_FUNCTIONAL_MODEL.md](GENERATOR_EXECUTION_COORDINATION_FUNCTIONAL_MODEL.md) v0.1.0 — dependencies, admission, concurrency and resource coordination; T-01.D-01–T-01.D-21 agreed at functional architectural level.
- **Original architectural baseline:** [GY-GY_PRINT_GENERATOR_ORIGINAL_ARCHITECTURAL_BASELINE.md](GY-GY_PRINT_GENERATOR_ORIGINAL_ARCHITECTURAL_BASELINE.md) v0.1.0 — preliminary 12-module / 3-layer / 5-mechanism composition preserved and functionally mapped in §36; companion document remains a source-preservation reference, not a detailed approved specification.
- **Document type:** Architectural concentrate; not a technical specification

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

### 2.1. Repeated generation

**Agreed:** repeating a request with unchanged PROMPT, STYLE and other material requirements in order to obtain a new creative realization is a new independent GENERATION OPERATION.

It is not a technical RETRY or REPRODUCE of the previous GENERATION OPERATION.

The new operation:
- belongs to an authorized JOB and exact GENERATION SPECIFICATION revision;
- receives its own GENERATION OPERATION identity;
- requires an available authorized quantity unit;
- creates its own ATTEMPT lifecycle;
- preserves all earlier RESULTs and their provenance.

A technical RETRY or RESUMPTION continues the same GENERATION OPERATION without creating a new creative quantity unit.

REPRODUCE is a separate technical action intended to reproduce an already recorded RESULT, not to create a new creative realization. If the requested action requires a new creative generation, it must be treated as RE-GENERATION.

### 2.2. First-version style selection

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

The primary creative execution hierarchy is:

**JOB → GENERATION OPERATION → ATTEMPT → EXECUTION OPERATION → RESULT**

Core entities and responsibilities:

| Entity | Responsibility |
|---|---|
| ORIGINAL REQUEST | User's originating idea, description, references, constraints, and context |
| INTERPRETED REQUEST | Recorded interpretation of the original request |
| GENERATION SPECIFICATION | Exact creative, output, and execution requirements |
| JOB | Authorized work package associated with an exact GENERATION SPECIFICATION revision |
| GENERATION OPERATION | One independently authorized logical creative action and the unit of creative quantity accounting |
| ATTEMPT | One technical execution attempt of a GENERATION OPERATION |
| EXECUTION OPERATION | A concrete executable technical action within an ATTEMPT |
| RESULT | An independently recorded generated or derived output |
| VARIANT | A creative branch or alternative |
| ITERATION | A development step within creative continuity |
| GENERATOR FEED ITEM | Membership of a VARIANT in FEED |
| MY ARCHIVE ITEM | Membership of a VARIANT or selected RESULT/revision in MY ARCHIVE |

One ORIGINAL REQUEST may lead to multiple specification revisions and JOBs.

One JOB may contain multiple GENERATION OPERATIONs within the authorization and specification scope applicable to that JOB.

A JOB is not itself a creative quantity unit. Its authorization may establish a QUANTITY SCOPE allowing a defined maximum number of independent GENERATION OPERATIONs.

One GENERATION OPERATION may contain multiple ATTEMPTs.

One ATTEMPT may contain multiple EXECUTION OPERATIONs.

An EXECUTION OPERATION may produce zero, one, or multiple RESULTs, subject to the applicable operation contract.

A GENERATION OPERATION is the creative quantity accounting unit. ATTEMPT and EXECUTION OPERATION are execution entities and do not independently consume creative quantity.

VARIANT and ITERATION describe creative organization and development. They are not execution attempts and are not independent quantity counters.

REPRODUCE is a technical reproduction action and is not automatically a GENERATION OPERATION. RE-GENERATION is a new creative action and is represented by a new GENERATION OPERATION.

These are logical relationships, not a physical database schema.

## 5. Interrupted work, retries, resumptions, reproduction, and engine/provider changes

An interrupted JOB, GENERATION OPERATION or ATTEMPT is retained and is not overwritten. Already recorded RESULTs remain preserved, subject to applicable deletion and legal-erasure rules. Unfinished execution entities receive an appropriate state and reason.

1. A technical failure, interruption, or retry without changing material requirements creates a new ATTEMPT within the same GENERATION OPERATION.
2. RESUMPTION continues the same unfinished GENERATION OPERATION after interruption or blocking, subject to renewed authorization and execution checks.
3. A material change to PROMPT, STYLE, output requirements, or other essential creative requirements requires a new GENERATION SPECIFICATION revision and a separately authorized GENERATION OPERATION. A new JOB is required where the authorized task itself materially changes.
4. Equivalent engine/provider substitution within the authorization boundary creates a new ATTEMPT within the same GENERATION OPERATION.
5. Continuing from an existing RESULT as a new creative action creates a new GENERATION OPERATION and references the exact source RESULT and revision.
6. Provider, engine version, relevant execution parameters, and substitution decisions are recorded for each ATTEMPT.
7. Earlier JOBs, GENERATION OPERATIONs, ATTEMPTs, EXECUTION OPERATIONs, and RESULTs are not rewritten.
8. RETRY and RESUMPTION within a JOB are permitted only while its execution lifecycle remains open and the relevant authorization remains valid. An ATTEMPT must not be created after execution closure. Financial or legal closure on separate axes does not by itself reopen or close the execution lifecycle.
9. REPRODUCE may technically reproduce an already recorded RESULT without creating a new creative GENERATION OPERATION, provided it does not silently substitute a new creative generation.
10. If exact technical reproduction is unavailable and a new creative generation is required, the system must identify the action as RE-GENERATION and obtain the applicable authorization and creative quantity unit before starting it.

A technical RETRY is not a new creative variation. A new creative variation is not a technical RETRY.

### 5.1. Retry and repeated command delivery

Repeated delivery of the same command with the same idempotency key must not create a second effect.

A new technical execution attempt receives a new ATTEMPT ID, its own EXECUTION OPERATION IDs, and new idempotency keys.

Creative quantity consumption is idempotent at GENERATION OPERATION level, not merely at ATTEMPT level.

REPRODUCE has its own technical idempotency control so repeated delivery of the same reproduction command does not create duplicate reproduction effects. This does not turn REPRODUCE into a creative quantity unit.

### 5.2. UNKNOWN execution state

If the previous ATTEMPT has an UNKNOWN execution or start state, the system must first reconcile its actual state.

Automatic retry or resumption is prohibited while the previous outcome remains uncertain and duplicate execution risk is unresolved.

UNKNOWN does not establish either confirmed launch or confirmed non-launch. Applicable reservations remain held until reconciliation.

Execution closure must not be recorded while an operation or ATTEMPT retains an unresolved UNKNOWN state. If execution closure has been validly recorded, it must not be silently reopened; later reconciliation or correction is recorded as a post-closure event. Any further generation execution requires a new JOB and valid authorization.

### 5.3. Creative quantity admission paths

Creative quantity admission is determined by the execution history of the GENERATION OPERATION, not by ATTEMPT count.

**A. NEW GENERATION OPERATION**
- Requires valid authorization, authority, unchanged authorized scope, no active blocks, an open JOB execution lifecycle, and an available QUANTITY SCOPE unit.
- The creative quantity unit is atomically reserved before admission.
- Reservation, admission and READY TO START do not consume the unit.
- Consumption occurs only on the first reliably confirmed ACTUAL START for that GENERATION OPERATION.

**B. PRE-START RETRY**
- Applies before any reliably confirmed ACTUAL START for the same GENERATION OPERATION.
- A reliably confirmed NON-START releases the prior creative quantity reservation.
- The next ATTEMPT requires a new atomic creative quantity reservation.
- If QUANTITY SCOPE has been exhausted, the pre-start retry cannot launch.
- The same JOB, GENERATION OPERATION, exact specification revision and materially unchanged creative requirements must be retained.

**C. POST-START RETRY / RESUMPTION**
- Applies only after the first ACTUAL START for the same GENERATION OPERATION has been reliably confirmed.
- RETRY / RESUMPTION retains the same GENERATION OPERATION ID, JOB, exact specification revision and materially unchanged creative requirements.
- No additional creative quantity reservation or consumption is required for subsequent ATTEMPTs of that operation, even if QUANTITY SCOPE is now exhausted.
- Authorization validity, authority, scope, blocks and open JOB execution lifecycle must be rechecked before each ATTEMPT.
- Applicable compute, budget, provider and other technical resources are independently checked/reserved for each ATTEMPT.

**UNKNOWN**
- UNKNOWN start/execution state retains the applicable reservation and requires reconciliation before another launch.
- An operation without a reliably confirmed first ACTUAL START cannot use the post-start continuation path.
- UNKNOWN is not evidence of either NON-START or ACTUAL START.

A material change in creative intent or requirements creates a new GENERATION OPERATION and follows the NEW GENERATION OPERATION path. Technical resource reservations are not waived by the creative quantity continuation rule.

## 6. GENERATOR FEED

**Agreed:** GENERATOR FEED is a persistent working selection of creative VARIANTs explicitly chosen by the user. It is distinct from MY ARCHIVE and is not a public gallery or a repository of every automatically generated output.

### 6.1. First-version presentation

The first version uses approximately 4–5 visible cards on a wide screen, arranged in a horizontal row with left/right arrow controls and horizontal scrolling by mouse or touch. The layout adapts to narrower screens.

FEED contents persist between visits and sessions. The first version uses one chronological FEED. Session grouping, filters, sorting, and other display modes are future options, not first-version requirements.

The data model retains links to the originating PROMPT, JOB, GENERATION OPERATION, creative session, VARIANT, and associated RESULTs so future grouping and filtering can be added without redesigning the underlying records.

### 6.2. Adding a VARIANT

The user explicitly chooses to place a VARIANT in FEED. The FEED receives a GENERATOR FEED ITEM referring to the existing VARIANT. Adding an item does not create another copy of the underlying material and does not transfer ownership.

Distinction:
- RESULT — generated or derived material;
- VARIANT — creative branch containing or referencing associated RESULTs;
- GENERATOR FEED ITEM — membership of a VARIANT in the working FEED.

### 6.3. Removing a FEED item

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
| REPRODUCE | Technically reproduce an existing RESULT without creating a new creative generation, where supported |
| RE-GENERATE | Create a new creative result through a new GENERATION OPERATION |

Storage, collection membership, publication, production preparation, reproduction, and deletion are distinct.

### 7.2. EDITOR

The Generator passes a selected RESULT and its exact revision to EDITOR. EDITOR creates its own editable project. Editing must not modify or overwrite the original RESULT.

A content edit accepted as a production source creates a new PRINT MASTER version or derivative object with explicit provenance. The user determines whether the result is an independent work, a derivative version linked to its source, or remains an EDITOR working project.

EDITOR processing and editing do not consume Generator creative quantity merely by being performed.

### 7.3. ATELIER

ATELIER receives a reference to a specific PRINT MASTER version. Transfer does not transfer ownership, publish the design, grant automatic permission to manufacture, modify the source RESULT or PRINT MASTER, or create an accepted production obligation.

ATELIER placement and product configuration do not consume Generator creative quantity.

### 7.4. PRINT MASTER relationship

PRINT MASTER is a separate production-domain object. It references the exact source RESULT and revision, or the exact derivative source and its provenance. The source RESULT remains unchanged.

A new content revision creates a new PRINT MASTER version. Existing placement configurations remain linked to the exact version from which they were created unless the user explicitly changes that reference.

## 8. Deletion and dependent objects

Before deletion, the system identifies whether the operation removes collection membership, logically deletes an object, or permanently erases data; shows known dependencies, including EDITOR projects, ATELIER configurations, MY ARCHIVE, PRINT MASTER, and accepted production obligations; explains consequences; and requests explicit confirmation.

Confirmation to delete a source does not automatically authorize deletion of dependent projects, production records, or other objects.

### 8.1. Dependent objects

Dependent objects are not automatically deleted merely because a source is deleted.

An EDITOR project may remain independent with its source link marked unavailable, if lawful. ATELIER configurations and production records are assessed according to their own ownership, rights, operational state, and legal requirements.

### 8.2. Mandatory legal deletion

Mandatory legal erasure takes priority over ordinary history retention and provenance. The system removes or irreversibly anonymizes source data and derivative copies whose retention is not permitted, including applicable links, indexes, caches, attachments, and event records.

Only legally permissible metadata may remain. The deletion outcome is recorded without preserving prohibited content. Independent objects belonging to other owners are not automatically deleted without a separate basis.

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
10. Creative quantity accounting is based on GENERATION OPERATION, not on the number of RESULTs, VARIANTs, ITERATIONs, ATTEMPTs, EXECUTION OPERATIONs, or files.
11. Authorization validation, technical resource admission, and creative quantity consumption are separate control events.
12. QUANTITY SCOPE exhaustion, authorization expiry, authorization revocation, and JOB EXECUTION CLOSURE are distinct conditions and must not be treated as interchangeable.
13. A JOB whose EXECUTION CLOSURE has been recorded does not accept new ATTEMPTs. Further generation execution requires a new JOB and new authorization.
14. REPRODUCE is distinct from RE-GENERATION. A technical reproduction does not consume creative quantity; a new creative generation does.
15. Before the first reliably confirmed ACTUAL START, a confirmed NON-START releases the creative quantity reservation and the next ATTEMPT requires a new reservation.
16. After the first reliably confirmed ACTUAL START, RETRY / RESUMPTION of the same GENERATION OPERATION requires no additional creative quantity reservation or consumption.
17. UNKNOWN start/execution state retains applicable reservations and must be reconciled before another launch; it cannot qualify as confirmed NON-START or confirmed ACTUAL START.
18. Creative quantity idempotency is enforced at GENERATION OPERATION level, while technical resource admission is evaluated for every ATTEMPT.

## 10. Open items and verification register

This register contains only matters that remain unresolved or require technical/external verification. Agreed architectural decisions are not OPEN merely because implementation is incomplete.

| Topic | Status |
|---|---|
| Detailed GENERATION SPECIFICATION schema and field validation | OPEN |
| STYLE PROFILE schema and STYLE LIBRARY taxonomy | OPEN |
| ENGINE CAPABILITY REGISTRY and engine-selection rules | OPEN |
| Diagnostic and service-message functional model | FUNCTIONALLY DEFINED IN §42; detailed schemas, thresholds, catalog implementation and delivery integration require technical design |
| Technical API, protocol, schemas, transport, authentication, failure handling and implementation of the GENERATOR–ORCHESTRA SYSTEM CONNECTION INTERFACE | REQUIRES TECHNICAL DESIGN |
| Formal name and functional responsibility boundary of Generator–ORCHESTRA interface | FUNCTIONALLY AGREED IN §12.4 AND §36.7 |
| Resource sufficiency criteria and substitution equivalence | OPEN |
| EDITOR integration contract | REQUIRES TECHNICAL SPECIFICATION |
| ATELIER integration contract | REQUIRES TECHNICAL SPECIFICATION |
| PRINT CORE interface and acknowledgement contract | REQUIRES TECHNICAL SPECIFICATION |
| Physical data schema, indexes, and storage implementation | REQUIRES TECHNICAL DESIGN |
| Local/cloud/hybrid execution allocation and provider constraints | REQUIRES TECHNICAL VERIFICATION |
| Security, privacy, licensing, retention schedules, and legal deletion implementation | REQUIRES VERIFICATION |
| Phase-specific implementation scope and acceptance scenarios | REQUIRES PLANNING AND VALIDATION |
| Technical implementation of atomic quantity reservation and ACTUAL START confirmation | REQUIRES TECHNICAL DESIGN |
| Technical reconciliation of UNKNOWN start and execution states | REQUIRES TECHNICAL DESIGN |
| Technical REPRODUCE feasibility, fidelity guarantees, and supported reproduction modes | REQUIRES TECHNICAL VERIFICATION |
| Source reconciliation for authorization decisions 2.10–2.12 in AUTHORIZATION CONTROL SPECIFICATION v0.1.2 | OPEN; source wording not reconstructed |
| Cross-document alignment of quantity-admission paths, quantity-exhaustion continuation and independent JOB closure axes with AUTHORIZATION CONTROL SPECIFICATION v0.1.2 | RESOLVED BY SYNCHRONIZED REVISION v0.1.2 / v0.7.2 |
| Technical representation of independent JOB closure axes, closure prerequisites, and reconciliation after execution closure | REQUIRES TECHNICAL DESIGN |
| SECURITY_EXCEPTION schema, lifecycle, evidence linkage, accountability and expiry enforcement | REQUIRES TECHNICAL DESIGN |
| Architecture decision registry, status transitions, supersession links and implementation traceability | REQUIRES TECHNICAL DESIGN |
| Unified version registry, compatibility declarations, support lifecycle and historical validation | REQUIRES TECHNICAL DESIGN |
| GENERATION CONFIGURATION SNAPSHOT schema, completeness rules and ATTEMPT-level change records | REQUIRES TECHNICAL DESIGN |
| Reproducibility assessment methods, thresholds, independent verification and evidence model | REQUIRES TECHNICAL DESIGN AND VALIDATION |
| AUTHOR_ACCEPTANCE lifecycle and dependency-impact handling | REQUIRES TECHNICAL DESIGN |
| USAGE_AUTHORIZATION delegation, revocation, pre-use checks and evidence model; alignment with AUTHORIZATION_CONTROL_SPECIFICATION | REQUIRES TECHNICAL DESIGN; functional principles and AC-01–AC-04 cross-references incorporated, companion-document reconciliation remains open |
| UNAUTHORIZED_USAGE_CASE, corrective action, effectiveness review and ROOT_CAUSE_ANALYSIS models | REQUIRES TECHNICAL DESIGN |
| SYSTEMIC_IMPACT_ASSESSMENT scope, revision, independent review and object-discovery mechanisms | REQUIRES TECHNICAL DESIGN AND VALIDATION |
| IMAGE INPUT ASSIGNMENT and IMAGE INPUT MANIFEST physical representation and integration with ATTEMPT / GENERATION CONFIGURATION SNAPSHOT | REQUIRES TECHNICAL DESIGN |
| Upload transport, durable DIGITAL ASSET registration, preview/derivative pipeline, supported formats and file-size/dimension limits | REQUIRES TECHNICAL DESIGN AND VERIFICATION |
| Provider-specific image-role capability evidence, external image-transfer enforcement and IMAGE INPUT acceptance tests | REQUIRES TECHNICAL DESIGN AND VALIDATION |
| HANDOFF EXECUTION / ATTEMPT physical relationship, cardinality, identifiers, and state transitions | REQUIRES TECHNICAL DESIGN |
| HANDOFF execution queue schema, ordering policy, starvation controls, and priority configuration | REQUIRES TECHNICAL DESIGN |
| HANDOFF retry, resumption, idempotency, partial-operation recovery, and UNKNOWN-outcome reconciliation algorithms | REQUIRES TECHNICAL DESIGN AND VALIDATION |
| HANDOFF execution error and reason-code registry, evidence model, and diagnostic integration | REQUIRES TECHNICAL DESIGN |
| HANDOFF-specific event adapters, monitoring interfaces, notification delivery and acknowledgement integration | REQUIRES TECHNICAL DESIGN |
| HANDOFF execution failure-injection, timeout, retry, recovery, queue, and concurrency test suite | REQUIRES TECHNICAL VALIDATION |
| Destination-specific rejection reason mapping and recipient response integration | REQUIRES TECHNICAL DESIGN AND VALIDATION |
| PROVENANCE RECORD physical schema and RESULT/ASSET/source-revision relationship constraints | REQUIRES TECHNICAL DESIGN |
| Provenance evidence formats, integrity verification, confidence-status validation, and dispute workflow implementation | REQUIRES TECHNICAL DESIGN AND VALIDATION |
| Provenance dependency-graph storage, derivative discovery, impact traversal, and reassessment orchestration | REQUIRES TECHNICAL DESIGN AND VALIDATION |
| FULL / SUMMARY PROVENANCE REPORT generation, versioning, integrity references, and access-filtered export | REQUIRES TECHNICAL DESIGN AND VALIDATION |
| Integration of shared PROVENANCE checks with A-04, A-03 RESULT INTAKE, A-08 RESULT VALIDATION, and Authorization Control | REQUIRES CROSS-DOCUMENT RECONCILIATION AND TECHNICAL DESIGN |
| HANDOFF approval-expiration semantics: validity start, expiry trigger, pre-action enforcement, impact on pending/in-flight HANDOFFs, and renewed approval | REQUIRES TECHNICAL DESIGN |
| Normalization of duplicate DRAGA1 source identifier 1.151 while preserving the distinct §118 APPROVAL EXPIRATION and §119 HANDOFF authorization decisions | OPEN; SOURCE-REGISTER MAINTENANCE |
| Workspace information architecture, screen layouts, interaction states and responsive breakpoints | REQUIRES UI TECHNICAL DESIGN |
| Accessibility implementation and interface acceptance criteria | REQUIRES TECHNICAL DESIGN AND VALIDATION |
| Draft autosave frequency, persistence format, conflict resolution and recovery implementation | REQUIRES TECHNICAL DESIGN |
| VARIANT formation and RESULT-to-VARIANT association rules, including FEED synchronization | REQUIRES TECHNICAL DESIGN |
| Cross-document reconciliation of AC-01–AC-04 with AUTHORIZATION CONTROL, GY-GY CLUB COMMON DATA ARCHITECTURE, OPS-026 CONSENT_MANAGEMENT, Provider Governance and Rights & Content Usage Framework | REQUIRES COMPANION-DOCUMENT RECONCILIATION |
| Cross-system interface contracts and acknowledgement semantics for PRINT Object, EDITOR, PRINT CORE, THE PRINT PARLOUR and ATELIER | REQUIRES TECHNICAL DESIGN |
| Legal/policy and technical procedures for consent withdrawal, external copies, retention and downstream-use restrictions | REQUIRES POLICY DEFINITION AND TECHNICAL DESIGN |

The following decisions are AGREED and must not remain OPEN: JOB/GENERATION OPERATION/ATTEMPT/EXECUTION OPERATION separation; multiple GENERATION OPERATIONs within one authorized JOB and QUANTITY SCOPE; retry, resumption, idempotency and UNKNOWN reconciliation; first-confirmed-start creative quantity consumption; independent RESULT status dimensions; RESULT immutability and PRINT MASTER provenance; exact version references in placement and production files; partial execution and separate user acceptance; creative MERGE behavior and provenance; distinction between creative and technical MERGE; quantitative production accounting; legal erasure priority; four output/quality profiles; independent FEED and MY ARCHIVE membership; separation of ownership, stewardship, access, and usage authorization; distinction between REPRODUCE and RE-GENERATION; and distinction between quantity exhaustion and JOB EXECUTION CLOSURE; SECURITY_EXCEPTION governance and non-perpetual exceptions; architecture decision management and implementation traceability; change-impact analysis and backward compatibility; version lifecycle and unified version registry; immutable GENERATION CONFIGURATION SNAPSHOT; reproducibility levels and independent assessment; separation of technical quality from AUTHOR_ACCEPTANCE; independent USAGE_AUTHORIZATION and its evidence; unauthorized-use investigation and corrective-action lifecycle; root-cause analysis and systemic impact assessment; separation of shared DIGITAL ASSET MANAGEMENT from Generator-specific IMAGE INPUT; explicit image assignment and user confirmation; immutable ATTEMPT-level IMAGE INPUT MANIFEST; distinction between selected, confirmed and actually submitted image inputs; rights-controlled external ENGINE transfer.

## 11. Document maintenance rules

This concentrate is an accumulating architectural control document, not a verbatim conversation transcript and not a technical specification.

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

### 12.1. Standby and task-configured modes

- **STANDBY:** the Generator maintains its standard connection to ORCHESTRA and remains ready to receive and process a user request.
- **TASK CONFIGURATION:** when a user request arrives, the Generator's task-formation mechanism prepares a task specification describing what is required to execute the creative task. This specification is used to adjust the standard interaction/configuration through ORCHESTRA for the particular task.

The task-driven configuration adapts the existing standing connection; it is not treated as an unrelated connection being built from scratch for every request.

### 12.2. Separation of responsibilities

| Element | Responsibility |
|---|---|
| GENERATOR CORE | Controls the Generator's creative process and the internal logic of the task |
| Task-formation mechanism | Forms the task specification and describes the execution needs arising from the creative request |
| ORCHESTRA | Organizes interaction with the external environment and configures the required connections, execution resources, and mechanisms on the basis of the task specification |
| GENERATION ENGINES | Perform the actual image-generation or other assigned execution operations |
| GENERATION OPERATION / ATTEMPT / EXECUTION OPERATION | Represent the logical creative action and its technical execution lifecycle |
| GENERATION RESULT / VARIANT | Preserve the resulting outputs and creative alternatives under the Generator's domain model |

**Core rule:** the Generator specifies what it needs to accomplish the creative task; ORCHESTRA organizes how the external environment and required resources are made available.

ORCHESTRA does not determine the artistic intent or substitute its own creative decisions for the Generator's domain logic. The Generator does not take over ORCHESTRA's responsibility for external-system interaction and connection organization.

ORCHESTRA resource allocation or engine substitution does not itself create a new GENERATION OPERATION. Whether a new ATTEMPT is required depends on the execution lifecycle and whether an actual new technical attempt is initiated.

### 12.3. Initial integration scope

**Agreed for the initial stage:**
- the task specification is sufficient as the Generator's request to ORCHESTRA;
- no additional mandatory configuration-approval mechanism is introduced at this stage;
- the practical adequacy of the interaction is to be evaluated after the initial operational stage;
- only then will the need for additional negotiation, confirmation, or configuration-control mechanisms be assessed.

This defers unnecessary complexity without preventing later architectural extension.

### 12.4. Interface terminology

**Canonical functional name: GENERATOR–ORCHESTRA SYSTEM CONNECTION INTERFACE.** This names the system-level functional connection through which GENERATOR communicates its task requirements and execution needs, and ORCHESTRA coordinates the relevant external environment, resources and shared capabilities.

The functional responsibility boundary is agreed: GENERATOR owns the creative task, its specification and creative authorization; ORCHESTRA coordinates the external environment and shared resources and does not assume creative intent, rights ownership, consent ownership or the Generator's operation-specific authorization decision.

The canonical name does not define a deployed software component or a technical API. Physical API/protocol, schemas, transport, authentication, error handling, acknowledgements, versioning and implementation remain technical-design work and are tracked in §10.

The internal GENERATION ENGINE CONTRACT remains separate: it governs connections to execution engines within the Generator's execution domain and must not be conflated with the system-level connection to ORCHESTRA.

### 12.5. Failure diagnosis and user-facing service messages

**Agreed architectural principle:** internal diagnosis must preserve the actual reason why ORCHESTRA could not provide the configuration or resources required for a task. A generic user-facing message must not replace, erase, or terminate that internal diagnosis.

- ORCHESTRA returns the actual known reason for an unavailable, incomplete, or failed configuration to the Generator.
- The Generator uses that information to determine an appropriate service message for the user.
- The user-facing message does not have to disclose every internal technical detail. Where disclosure is premature, undesirable, or could expose internal provider/resource constraints, the Generator may use a neutral formulation, for example: “Generation error. Please try again later.”
- Such a neutral message is not a claim that the cause is known, nor does it mean that diagnosis has ended. It provides time for ORCHESTRA to investigate and establish the cause.
- The actual reason, diagnostic status, and investigation outcome must remain available internally for follow-up and resolution.
- The Generator must not invent or misrepresent a cause. If the cause is not yet established, the user-facing message must not present an unverified explanation as fact.
- Once the cause is sufficiently established, a more specific user-facing explanation may be provided when appropriate.

**Responsibility boundary:** ORCHESTRA is responsible for reporting and investigating the state of the external environment and the reasons it cannot provide the required configuration. The Generator is responsible for translating the returned information into a clear and appropriate service message for the user, without taking over ORCHESTRA's diagnostic responsibility.

The functional diagnostic, reason-code and service-message model is defined in §42. Detailed schemas, reason-code catalogue implementation, severity thresholds, disclosure rules and delivery integration remain subject to technical design.

### 12.6. Partial configuration and execution decision

**Agreed architectural principle:** a partially available configuration does not automatically require stopping the task. The Generator evaluates whether the available configuration is sufficient to execute the user's task without changing its creative intent, specified parameters, or agreed execution conditions.

- **Sufficient partial configuration:** if the available resources and connections are sufficient to execute the task as specified, the Generator may proceed without asking the user to approve the mere fact that some unused or non-essential configuration elements are unavailable.
- **Insufficient partial configuration:** if execution is impossible, or would require changing the creative intent, specified parameters, or material execution conditions, the Generator must not make that compromise on the user's behalf. It pauses the affected execution path and asks the user how to proceed.
- ORCHESTRA reports which required configuration elements are available or unavailable and provides the known reasons and relevant constraints.
- The Generator makes the task-level assessment within its creative responsibility; ORCHESTRA remains responsible for organizing the external environment and reporting its configuration state.
- Any alternative that changes the user's creative intent, specified parameters, or material conditions requires the user's choice before proceeding.

The exact sufficiency criteria and the handling of different classes of optional, required, and substitutable resources remain **OPEN** for technical and operational specification.

### 12.7. Base configuration and task-specific execution configuration

The Generator–ORCHESTRA interaction uses a standing BASE CONFIGURATION and task-specific execution planning and materialization.

- BASE CONFIGURATION: the standing configuration associated with the Generator's normal connection to ORCHESTRA in STANDBY mode. It provides standard interaction and readiness to form and submit task specifications.
- TASK SPECIFICATION: the description of requirements for a particular generation task, prepared by GENERATION PLANNER.
- PLANNED EXECUTION CONFIGURATION: the versioned planning artifact owned by A-06 GENERATION PLANNER. It describes the intended ENGINE, ENGINE VERSION, CONNECTION, execution mode, parameters, capabilities, dependencies, resources, inputs, fallback conditions and other requirements for execution.
- EFFECTIVE EXECUTION CONFIGURATION: the task-specific configuration materialized by ORCHESTRA, where external infrastructure coordination is required. It combines the applicable BASE CONFIGURATION with task-specific infrastructure and resource adjustments while preserving the requirements and constraints of the approved plan.
- EXECUTION CONFIGURATION VALIDATION: A-02 ENGINE EXECUTION GATEWAY verifies that the effective configuration corresponds to the applicable plan and satisfies technical pre-dispatch conditions.

PLANNED EXECUTION CONFIGURATION and EFFECTIVE EXECUTION CONFIGURATION are linked but distinct representations. Their identities, revisions and relationship must remain traceable.

ORCHESTRA must not silently change the creative intent, mandatory task requirements, selected ENGINE, material execution conditions or permitted substitution boundaries established by the plan.

If infrastructure materialization cannot satisfy the plan, or requires a material change to it, the configuration is returned for reassessment by A-06 and, where required, A-01 and the applicable authorization controls. Such a change must not be silently applied during dispatch.

Task-specific adjustments do not automatically become permanent changes to BASE CONFIGURATION. After the task is completed, the system returns to the base standby mode unless a separate decision is made to change the standing configuration.

ORCHESTRA coordinates external infrastructure and resources where required. It is not a mandatory intermediary for every generation operation.

The detailed resource classification, equivalence criteria for substitutions, configuration lifecycle and technical representation remain OPEN for later specification.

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

The execution lifecycle distinguishes the following stages:

1. **READY FOR GENERATION** — the request and GENERATION SPECIFICATION are sufficiently defined for execution planning.
2. **AUTHORIZED FOR GENERATION** — the user or another properly authorized actor has granted permission for the specified creative work.
3. **ADMITTED** — the authorization and applicable execution/resource gates have passed.
4. **READY TO START** — the admitted ATTEMPT has passed applicable pre-launch preparation.
5. **ACTUAL START** — the execution engine has reliably confirmed that execution actually began.

These stages are not interchangeable.

READY FOR GENERATION does not grant authorization. AUTHORIZED FOR GENERATION does not prove admission or actual start. ADMITTED and READY TO START do not consume creative quantity.

Creative quantity is consumed only upon the first reliable confirmation of ACTUAL START for the relevant GENERATION OPERATION.

### 13.1. JOB-level authorization and quantity scope

One JOB may contain multiple independent GENERATION OPERATIONs under one authorization, provided that each operation remains within the exact authorized GENERATION SPECIFICATION revision, scope, validity period, and other applicable conditions.

The authorization's QUANTITY SCOPE defines the maximum number of new GENERATION OPERATIONs that may be admitted under that authorization.

The quantity is not consumed or fully reserved merely because the JOB is created or authorization is issued. Each GENERATION OPERATION is admitted and accounted for individually.

A new GENERATION OPERATION requires an available quantity unit and must pass the applicable authorization and execution gates.

A technical RETRY or RESUMPTION of a GENERATION OPERATION that has already had a confirmed ACTUAL START does not require another creative quantity unit. It must nevertheless pass renewed authorization and execution checks.

### 13.2. Separate authorization and JOB conditions

The following conditions are distinct and must be represented separately:

- **QUANTITY SCOPE EXHAUSTED:** no additional new GENERATION OPERATION may be admitted under the exhausted scope. This does not by itself close the JOB or prevent permitted continuation of an already-started GENERATION OPERATION.
- **AUTHORIZATION EXPIRED:** the authorization has passed its validity deadline. No new execution may start or continue under that expired authorization unless a valid authorization explicitly provides otherwise.
- **AUTHORIZATION REVOKED:** permission has been withdrawn. New execution and continuation are blocked according to the revocation's effective scope and timing.
- **JOB EXECUTION CLOSED:** the JOB is closed for further generation execution. No new GENERATION OPERATION or ATTEMPT may be created in that JOB, including for retry or resumption. Further generation execution requires a new JOB and a new valid authorization.
- **JOB EXECUTION OPEN:** the JOB remains eligible for otherwise permitted generation operations, subject to authorization validity, scope, blocks, and execution checks.

The companion authorization model distinguishes three independent JOB closure axes: EXECUTION CLOSURE, FINANCIAL CLOSURE, and LEGAL COMPLIANCE CLOSURE. Execution closure prohibits further generation attempts. Financial and legal closure may remain pending and continue through separately recorded post-closure events; those events do not reopen generation execution. Overall JOB closure reflects all applicable axes. The detailed authorization dimensions, independent block reasons, authority and scope checks, resource reservations, admission, start confirmation, and closure records remain governed by AUTHORIZATION CONTROL SPECIFICATION v0.1.1. This concentrate does not replace that control model.

The agreed continuation exception in §13.3 — continuation of an already-started GENERATION OPERATION after QUANTITY SCOPE exhaustion, when all other conditions remain valid — requires a corresponding alignment amendment to AUTHORIZATION CONTROL SPECIFICATION. That separate document is not modified by this publication. Its source-reconciliation gap for decisions 2.10–2.12 also remains open.

These conditions must not be collapsed into one generic “unavailable” or “closed” state.

### 13.3. RETRY and RESUMPTION after quantity exhaustion

When QUANTITY SCOPE is exhausted, a GENERATION OPERATION that has already had its first confirmed ACTUAL START may continue through RETRY or RESUMPTION within the same open JOB, provided that:
- the JOB execution lifecycle remains open;
- the authorization remains valid and has not been revoked;
- the operation remains within its original authorized scope;
- no independent legal, security, or other applicable block prevents execution;
- all required authorization and technical resource checks pass.

No additional creative quantity unit is consumed for such continuation.

A GENERATION OPERATION that has never had a confirmed ACTUAL START cannot use the continuation exception. Its reservation and actual execution state must first be reconciled. It must not be treated as an already-started operation merely because it was created, admitted, or marked READY TO START.

### 13.4. Final execution closure and independent JOB closure axes

EXECUTION CLOSURE is an explicit lifecycle event that closes the JOB for further generation execution. It is separate from QUANTITY SCOPE exhaustion and from the other JOB closure axes.

Execution closure may be recorded only after all GENERATION OPERATIONs and ATTEMPTs have been completed or explicitly classified, no unresolved UNKNOWN execution/start state remains, and applicable quantity/resource reservations have been reconciled. If these conditions cannot be met, execution closure is BLOCKED and the unresolved items and reasons remain visible.

The JOB retains three independent closure axes, consistent with the companion authorization model:
- **EXECUTION CLOSURE** — generation operations and ATTEMPTs are completed or explicitly classified. Once closed, no new GENERATION OPERATION or ATTEMPT may be created in that JOB.
- **FINANCIAL CLOSURE** — expenses, resource reservations, provider data, and financial obligations are reconciled. Later corrections are recorded as separate post-closure events and do not authorize new execution or rewrite the original closure record.
- **LEGAL COMPLIANCE CLOSURE** — applicable legal blocks, processing restrictions, retention and erasure obligations are completed, or legally permissible exceptions are documented. Legal obligations may continue after execution closure.

Closing one axis does not automatically close the others. Overall JOB closure reflects all applicable axes. A later financial or legal event does not reopen execution closure; any further generation execution requires a new JOB and a new valid authorization.

After EXECUTION CLOSURE:
- no new GENERATION OPERATION may be admitted in that JOB;
- no new ATTEMPT may be created in that JOB;
- RETRY and RESUMPTION in that JOB are no longer permitted;
- existing history and RESULTs remain preserved subject to deletion and legal-erasure requirements;
- further creative work requires a new JOB, a valid authorization, and applicable quantity scope.

Execution closure does not itself delete GENERATION OPERATIONs, ATTEMPTs, EXECUTION OPERATIONs, or RESULTs. The technical closure state machine and reconciliation protocol remain subject to technical design.

The Generator may select reasonable technical execution settings without asking the user where those settings do not alter the user's intent, purpose, or material requirements.

### 13.5. REPRODUCE and RE-GENERATION authorization

REPRODUCE is a technical action that attempts to reproduce an already recorded RESULT using retained material, parameters, and supported reproduction mechanisms. It does not consume a creative quantity unit merely by reproducing the existing RESULT.

REPRODUCE remains subject to applicable technical authorization, resource availability, access permissions, and any restrictions attached to the source material.

If the system cannot perform technical reproduction and would instead create a new creative output, it must not silently proceed. The action must be presented as RE-GENERATION, represented by a new GENERATION OPERATION, and pass the new-operation authorization and quantity gates.

## 14. Output profiles and quality control

A3 DTF print quality is not a universal target for every creative output.

### 14.1. Output profiles

Three user-facing GENERATION SPECIFICATION profiles are defined: CREATIVE, PRINT, and CUSTOM. They describe the user's intended output route and simplify initial task setup. TRANSPARENT BACKGROUND is a separate output setting, not a fourth purpose/profile; it is available when supported by the selected engine and output route.

The following four assessment/production targets remain distinct from the user-facing profile selector:

1. CREATIVE OUTPUT — creative result against the user's idea, intent, selected style, and creative requirements.
2. PRINT-ORIENTED OUTPUT — suitability for further print preparation, without claiming production readiness.
3. A3 DTF PRINT OUTPUT — compliance with applicable A3 DTF requirements and technical targets.
4. PRODUCTION QUALITY — production material and, where applicable, physically manufactured output against production requirements.

The GENERATION SPECIFICATION records the selected user-facing profile and the applicable downstream assessment/production target(s). A3 DTF requirements are mandatory only when selected or required by the specification or production workflow. The user-facing profile does not by itself certify print or production readiness.

### 14.2. A3 DTF reference

A3 at 300 DPI is the reference target: portrait 3508 × 4961 px; landscape 4961 × 3508 px. PNG transparency is used where required. Technical suitability must be checked; unsupported guarantees must not be claimed.

### 14.3. Quality control

Applicable checks may include format, dimensions, resolution, detail, transparency, contours, small elements, technical defects, and suitability for the selected profile.

Each RESULT retains GENERATION QUALITY HISTORY: checks, defects, corrections, rechecks, engine, execution parameters, and evidence where available.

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

PRINT CORE production operations and production accounting do not consume Generator creative quantity.

## 16. Creative continuity and development of alternatives

**Agreed architectural principles:**

- **ITERATIVE GENERATION & CREATIVE CONTINUITY:** a new GENERATION OPERATION may use a previous RESULT as a reference and preserve selected successful characteristics. Each independent new creative realization remains a separate operation and result; earlier results are retained and never overwritten.
- **CREATIVE CONTINUITY CONTROLS:** the user may select which characteristics should be preserved, such as composition, colors, style, elements, proportions, or the overall concept.
- **PARALLEL CREATIVE BRANCHES:** independent creative branches may develop from a common source. They do not replace one another; the user decides which branch or result to continue.
- **MERGE OF CREATIVE RESULTS:** selected characteristics from multiple results may be combined into a new independent result. The source results remain unchanged, and the new result retains provenance links to all contributing sources.

Returning to an existing VARIANT, selecting a RESULT, or changing FEED/ARCHIVE membership does not itself create a GENERATION OPERATION.

A new creative action may develop an existing VARIANT and still constitute a new GENERATION OPERATION.

Creative MERGE is a separate GENERATION OPERATION. Technical file merging without creative synthesis is not.

### 16.1. Partial RESULT and continuation

A partial RESULT may be used in two different ways:

- **RESUMPTION:** the same unfinished GENERATION OPERATION continues its execution through a new ATTEMPT. The partial RESULT and prior execution history are preserved. No new creative quantity unit is consumed.
- **NEW CREATIVE DEVELOPMENT:** the user chooses the partial RESULT as source material for a new creative action, such as changing its composition, developing a new variation, or materially transforming it. This creates a new GENERATION OPERATION and requires a separate quantity unit.

The visual similarity of the resulting output does not determine which path applies. The determining factor is whether the system is continuing the same unfinished execution or performing a new independent creative action.

### 16.2. REPRODUCE and RE-GENERATION

REPRODUCE attempts technical reproduction of an existing RESULT. It does not create a new creative branch merely because another technical output or file is produced.

RE-GENERATION creates a new creative realization, even when the existing RESULT is used as a reference and the user requests maximum similarity.

If a reproduction request cannot be fulfilled technically, the system must disclose that limitation and obtain authorization for RE-GENERATION rather than silently converting one action into the other.

These mechanisms support creative exploration without forcing a single linear sequence or automatically selecting a winning result.

## 17. Normative domain model and execution relationships

This section establishes consolidated domain rules and logical relationships, not a physical database schema. It prevails over inconsistent preliminary wording elsewhere.

### 17.1. Request and specification chain

**ORIGINAL REQUEST → INTERPRETED REQUEST → GENERATION SPECIFICATION → JOB.**

A JOB refers to one exact GENERATION SPECIFICATION revision.

Material clarifications create a new revision with initiator, reason, previous/new values, effect, and time. A material change to the authorized task requires a new JOB. Earlier JOBs and history remain unchanged.

A JOB may contain multiple independently authorized GENERATION OPERATIONs, provided each operation remains within the applicable JOB and specification scope and the authorization's QUANTITY SCOPE.

### 17.2. JOB, GENERATION OPERATION, ATTEMPT and EXECUTION OPERATION

JOB is the authorized work package associated with an exact GENERATION SPECIFICATION revision. It has its own execution lifecycle, including an explicit EXECUTION CLOSURE. Execution closure is distinct from the independent financial and legal compliance closure axes.

One JOB may contain multiple GENERATION OPERATIONs within the applicable authorization and QUANTITY SCOPE. JOB creation does not itself consume or reserve all quantity units.

GENERATION OPERATION is one independently authorized logical creative action within JOB and the unit of creative quantity accounting.

ATTEMPT is one technical execution attempt of a GENERATION OPERATION.

EXECUTION OPERATION is a concrete executable technical action within an ATTEMPT.

One GENERATION OPERATION may contain multiple ATTEMPTs. One ATTEMPT may contain multiple EXECUTION OPERATIONs.

Each entity has its own identity and lifecycle. A parent cannot be treated as successfully completed while mandatory child work remains unresolved.

Execution outcomes include COMPLETED, PARTIALLY COMPLETED, INTERRUPTED, FAILED, CANCELLED, and UNKNOWN, as applicable to the relevant entity.

- Technical retry without changed requirements: new ATTEMPT in the same GENERATION OPERATION.
- Resumption: continuation of the same unfinished GENERATION OPERATION through a new ATTEMPT.
- Material requirement change: new GENERATION SPECIFICATION revision and new authorized GENERATION OPERATION; a new JOB where the authorized task materially changes.
- Equivalent engine/provider substitution: new ATTEMPT in the same GENERATION OPERATION.
- New creative action based on a previous RESULT: new GENERATION OPERATION with exact source RESULT/revision reference.
- Repeated command delivery with the same idempotency key: no second effect.
- New ATTEMPT: new ATTEMPT and EXECUTION OPERATION identifiers and new idempotency keys.
- UNKNOWN: reconcile before retry or resumption.
- REPRODUCE: technical reproduction of an existing RESULT, not a new creative GENERATION OPERATION, provided no new creative generation is performed.
- RE-GENERATION: new creative GENERATION OPERATION and separate creative quantity accounting.
- JOB EXECUTION CLOSURE: no new ATTEMPT may be created in that JOB.

Retry must not duplicate already accepted RESULTs.

### 17.3. RESULT identity, status and immutability

RESULT is a generated or derived result object and is immutable once recorded. New generation creates a new RESULT. Editing creates a derivative object linked to its source. File conversion must not overwrite the original. PRINT MASTER is a separate production object.

Each RESULT retains traceability to the EXECUTION OPERATION and ATTEMPT that produced it, and through them to its GENERATION OPERATION, JOB, and exact GENERATION SPECIFICATION revision. A reproduced technical copy must reference the source RESULT and the reproduction action; it must not be misrepresented as a new creative GENERATION OPERATION.

Independent status dimensions:
- QUALITY STATUS: PENDING, PASSED, PASSED WITH WARNINGS, FAILED, NOT REQUIRED.
- USER SELECTION STATUS: UNREVIEWED, SELECTED, REJECTED, DEFERRED.
- AVAILABILITY/DELETION STATUS: separate lifecycle describing available, logically deleted, under deletion, or permanently erased, as applicable.

RESULT has no GENERATION STATUS. RESULT CREATED is an event, not a RESULT status. Execution state belongs to JOB, GENERATION OPERATION, ATTEMPT, and EXECUTION OPERATION. Quality, user selection, and availability/deletion dimensions must not be merged.



#### 17.3.1. RESULT REGISTRATION

RESULT is a distinct GENERATOR domain object representing one identifiable generated or derived outcome. It is not identical to an ENGINE RESPONSE, a file, an ASSET, a QC RECORD, or an author decision.

- Each RESULT has its own immutable `result_id`.
- One ATTEMPT may produce zero or more RESULTs; each RESULT is linked to the ATTEMPT that produced it.
- Where the originating EXECUTION OPERATION is known, the RESULT links to that exact operation. If the source cannot yet be established reliably, the provenance state remains explicitly UNRESOLVED; the system must not invent a source link.
- The RESULT preserves links to JOB, GENERATION OPERATION, ATTEMPT, exact GENERATION SPECIFICATION revision, ENGINE and ENGINE VERSION, and EXECUTION OPERATION where established.
- A RESULT derived from an earlier RESULT identifies the exact source RESULT/version and the derivation or creative operation.
- ENGINE RESPONSE does not become RESULT automatically. A-02 validates the technical response boundary; A-03 determines whether the material output meets the minimum criteria for RESULT registration.
- A RESULT may be registered before all expected ASSETs have arrived. Registration and ASSET COMPLETENESS are independent.
- Repeated registration of the same domain result within the applicable idempotency scope must not create a duplicate RESULT. Registration events and corrections remain traceable; an existing RESULT identity is not silently overwritten.
- RESULT identity and its established history are immutable. Later facts, corrections, registrations of additional ASSETs, QC checks and author decisions are appended or separately recorded.

Registration does not establish ASSET completeness, storage availability, successful QC, USER SELECTION, AUTHOR_ACCEPTANCE, production readiness or usage permission.

#### 17.3.2. RESULT ASSET AND ASSET DERIVATION

RESULT ASSET is a separately identifiable material component belonging to a RESULT.

- Each RESULT ASSET has its own `result_asset_id`.
- One RESULT may have zero or more RESULT ASSETs. Each RESULT ASSET belongs to exactly one RESULT.
- A RESULT may exist before any ASSET is registered.
- ASSET identity is independent of its filename, storage location or physical copy.
- ASSET metadata includes, as applicable, media/type, format, dimensions or size, checksum, integrity facts and storage references.
- A checksum match is evidence of content equivalence for the checked bytes; it does not by itself establish identity of domain objects or authorship.
- A content-changing transformation creates a new ASSET identity linked to its source; it does not overwrite the source ASSET.
- Removal or loss of an ASSET does not automatically delete the RESULT.

ASSET DERIVATION is a traceable directed graph:

- one source ASSET may produce multiple derived ASSETs;
- one derived ASSET may have multiple source ASSETs;
- each derivation records the transformation type and the responsible operation/tool where known;
- original source ASSETs remain unchanged;
- derivation relationships must be acyclic.

ASSET DERIVATION records material lineage. It does not itself create a new creative GENERATION OPERATION unless the work includes a new creative realization under the Generator's operation rules.

#### 17.3.3. EXPECTED ASSET MANIFEST AND ASSET COMPLETENESS

EXPECTED ASSET MANIFEST describes the expected material composition of an execution result, based on the applicable TASK SPECIFICATION and OUTPUT PROFILE.

It identifies:
- expected output-item and ASSET types;
- expected multiplicity where relevant;
- MANDATORY and OPTIONAL components;
- applicable format, dimension, resolution, transparency or other output constraints.

Rules:

- Absence of an OPTIONAL component does not make the RESULT incomplete.
- Absence of a MANDATORY component means the expected ASSET set is incomplete.
- The manifest applicable to an execution is fixed and traceable to that execution's planning/configuration snapshot.
- A later change in output requirements does not rewrite the earlier manifest. A material change requires the appropriate specification/configuration revision and authorization.
- A RESULT may be REGISTERED while its ASSET COMPLETENESS remains INCOMPLETE or not yet assessed.
- ASSET COMPLETENESS is independent of QUALITY STATUS and STORAGE AVAILABILITY.

The logical manifest and its applicable revision must be identifiable. Whether it is implemented as a separately versioned domain object or as an immutable part of EXECUTION SNAPSHOT remains open for technical design.

#### 17.3.4. ASSET STORAGE RECORD AND STORAGE AVAILABILITY

ASSET identity is not a storage location.

- `result_asset_id` identifies the material ASSET.
- `asset_storage_record_id` identifies a particular storage placement or copy of that ASSET.
- One ASSET may have multiple storage records, including replicas or copies across providers.
- Moving or copying an ASSET creates or updates a separately traceable storage record; it does not change the ASSET identity.
- A provider change does not change `result_asset_id`.
- Unavailability of one copy does not establish loss of the ASSET if another copy is confirmed available.
- Deletion of a physical copy does not automatically delete the ASSET domain record or its RESULT.
- Deletion of the last available copy is a controlled lifecycle action subject to applicable retention, authorization and recovery rules.

ASSET COMPLETENESS answers whether the expected material components exist. STORAGE AVAILABILITY answers whether the registered material can currently be retrieved from an available copy. These dimensions must not be collapsed.

Storage-provider states, replica consistency, retention enforcement, recovery procedures and physical deletion mechanics remain technical-design matters.

#### 17.3.5. QC RECORD

QC RECORD is an independently identifiable record of a quality assessment performed against a specific RESULT and its applicable version.

- One RESULT may have zero or more QC RECORDs.
- Each new assessment creates a new record; it does not overwrite a previous assessment.
- A QC RECORD identifies the assessed RESULT/version, applicable criteria/profile and revision, assessment time, outcome, findings and evidence references, as applicable.
- An assessment may conclude PASSED, PASSED WITH WARNINGS, FAILED or INDETERMINATE.
- The current QUALITY STATUS is derived from the applicable QC decision and policy; the history of earlier checks remains available.
- ASSET integrity and completeness checks by A-03 are not a substitute for the full output-quality assessment owned by A-08.
- A repeated QC assessment may be required after a correction, new ASSET arrival, changed criteria or a disputed finding.

The existing QUALITY STATUS values in §17.3 remain in force: PENDING, PASSED, PASSED WITH WARNINGS, FAILED and NOT REQUIRED. NOT REQUIRED is not equivalent to PASSED and does not itself authorize use or transfer.

QC RECORD does not modify the RESULT, confer AUTHOR_ACCEPTANCE or grant usage rights.

#### 17.3.6. RESULT CHAIN AND INDEPENDENT DECISION DIMENSIONS

The functional relationship is:

`ENGINE RESPONSE → A-02 TECHNICAL RESPONSE HANDLING → A-03 RESULT INTAKE / REGISTRATION → ASSET COMPLETENESS & STORAGE AVAILABILITY → A-08 RESULT VALIDATION / QC → USER REVIEW`

Following USER REVIEW, two distinct decision paths may be recorded:

- **USER SELECTION:** which RESULT/version or VARIANT the user wishes to develop, retain as a preferred direction or return to.
- **AUTHOR_ACCEPTANCE:** whether the author accepts a specific RESULT/version as an author decision.

These paths may occur close together or in either order where the applicable workflow permits. Neither decision is inferred from the other. The chain is a functional responsibility map, not a rigid requirement that every stage be completed before any subsequent creative action.

A partial but identifiable output may be registered as an incomplete RESULT when the minimum intake criteria are satisfied. Its incomplete state must remain visible; it must not be presented as a complete or QC-passed RESULT.

The following dimensions remain independent:

RESULT REGISTRATION ≠ ASSET COMPLETENESS ≠ STORAGE AVAILABILITY ≠ QUALITY STATUS ≠ USER SELECTION ≠ AUTHOR_ACCEPTANCE.

### 17.4. VARIANT and ITERATION

VARIANT is a creative branch; ITERATION is a development step.

A VARIANT may have multiple ITERATIONs and an ITERATION may contribute to multiple VARIANTs. The relationship may be many-to-many.

A VARIANT is not a GENERATION OPERATION. An ITERATION is not automatically a GENERATION OPERATION.

A new independent creative action may develop an existing VARIANT and still constitute a new GENERATION OPERATION.

Returning to an existing branch, selecting an existing RESULT, or changing collection membership does not itself consume creative quantity.

Each RESULT's branch association is explicit and traceable. The number of VARIANTs, ITERATIONs or RESULTs is not a substitute for the GENERATION OPERATION quantity ledger.



#### 17.4.1. CREATIVE CONTINUITY MANAGEMENT

CREATIVE CONTINUITY MANAGEMENT is an internal functional responsibility of GENERATOR CORE. This designation does not assign a new A-block number and does not establish a separate software module.

It manages the continuity of the user's creative development across VARIANTs, ITERATIONs, GENERATION OPERATIONs and RESULTs. Its responsibilities include:

- maintaining explicit links between creative branches (VARIANTs), development stages (ITERATIONs), GENERATION OPERATIONs and their RESULTs;
- preserving the history of how a creative branch and its results developed;
- allowing the user to select the exact existing RESULT/version to serve as the source for further creative work;
- recording which characteristics or elements are intended to continue, change, combine or be excluded;
- supporting parallel branches and returns to earlier branches without rewriting their history.

CREATIVE CONTINUITY MANAGEMENT does not itself create authorization, JOBs, GENERATION OPERATIONs or ATTEMPTs. A new creative realization based on an existing RESULT is admitted and lifecycle-managed by A-01 under the applicable authorization and quantity rules. Planning remains with A-06; material RESULT intake remains with A-03; quality assessment remains with A-08. Selection or return to an existing branch, without a new creative realization, does not by itself consume creative quantity.

The responsibility may use shared identity, event, state and history mechanisms; it must not create a parallel identity or history system.

### 17.5. MERGE

MERGE has two distinct functional forms.

**CREATIVE MERGE**

Creative MERGE combines selected characteristics of multiple source RESULTs to create a new composition.

It is a distinct GENERATION OPERATION, with its own ATTEMPT and EXECUTION OPERATION history.

It references exact source RESULT IDs/revisions and records each MERGE SOURCE CONTRIBUTION, including role, selected characteristics, exclusions, and changes.

The first reliable ACTUAL START consumes one creative quantity unit for this GENERATION OPERATION.

A successful MERGE creates a new independent RESULT. Source RESULTs remain unchanged.

A failed MERGE without actual output creates no RESULT. A partial actual output may be preserved as a RESULT with incomplete execution and quality state.

The output may be associated with a new VARIANT or an explicitly selected existing branch.

**TECHNICAL FILE MERGE**

Technical file merging, packaging, conversion, or assembly without creative synthesis is not a creative MERGE and does not create a GENERATION OPERATION solely by virtue of file combination.

It follows applicable technical execution and resource controls.

A technical retry of creative MERGE does not create a new GENERATION OPERATION or consume another creative quantity unit.

### 17.6. Authorization, quantity scope, JOB lifecycle and engine substitution

Authorization applies to a JOB and the exact GENERATION SPECIFICATION revision, with the authorized GENERATION OPERATIONs and applicable scopes recorded.

One JOB may contain multiple GENERATION OPERATIONs within its authorized QUANTITY SCOPE. Each new GENERATION OPERATION is admitted and accounted for individually.

Creative quantity is consumed once, upon the first reliable confirmation of ACTUAL START for that GENERATION OPERATION. Consumption is idempotent at GENERATION OPERATION level, not ATTEMPT level.

Before first ACTUAL START:
- creation of JOB or GENERATION OPERATION does not consume quantity;
- reservation and admission do not consume quantity;
- READY TO START does not consume quantity;
- confirmed NON-START releases the creative quantity reservation;
- a subsequent pre-start ATTEMPT requires a new creative quantity reservation;
- if QUANTITY SCOPE is exhausted, a pre-start retry cannot launch;
- an unresolved UNKNOWN state retains the reservation pending reconciliation.

After first confirmed ACTUAL START:
- RETRY and RESUMPTION within the same GENERATION OPERATION do not reserve or consume another creative quantity unit;
- authorization validity, authority, scope, blocks and open JOB execution lifecycle are rechecked;
- applicable technical resources are checked/reserved for each ATTEMPT;
- the operation must remain within its original JOB, exact specification revision and materially unchanged creative requirements.

The admission paths are distinct: NEW GENERATION OPERATION, PRE-START RETRY after confirmed NON-START, and POST-START RETRY / RESUMPTION after confirmed first ACTUAL START. UNKNOWN qualifies for neither confirmed path and must be reconciled before launch.

The following conditions are distinct:

1. **QUANTITY SCOPE EXHAUSTED:** prevents admission of additional new GENERATION OPERATIONs under that scope. It does not by itself close JOB or prohibit continuation of an already-started GENERATION OPERATION.
2. **AUTHORIZATION EXPIRED:** prevents execution under the expired authorization, including continuation, unless another valid authorization applies.
3. **AUTHORIZATION REVOKED:** blocks execution according to the effective scope and timing of revocation.
4. **JOB EXECUTION CLOSED:** prevents creation of any further ATTEMPT or GENERATION OPERATION in that JOB. Financial and legal compliance closure remain independent axes; further generation execution requires a new JOB and new authorization.
5. **JOB OPEN:** permits otherwise valid operations subject to authorization, quantity, scope, and technical checks.

A GENERATION OPERATION that has not had a confirmed ACTUAL START cannot use the exception for continuation after quantity exhaustion. Its reservation and actual state must first be reconciled.

Equivalent engine/provider substitution within authorization creates a new ATTEMPT, not a new GENERATION OPERATION, and does not consume another creative quantity unit.

ORCHESTRA may organize resources but may not expand authorization, change creative intent, or independently create permission.

REPRODUCE is subject to technical authorization and resource checks but does not consume creative quantity merely because it technically reproduces an existing RESULT. If a new creative generation is required, the action must be converted to RE-GENERATION only after the user is informed and the new-operation authorization and quantity gates pass.

### 17.7. Partial execution and user acceptance

PARTIALLY COMPLETED describes actual execution at the relevant JOB, GENERATION OPERATION, or ATTEMPT level.

USER ACCEPTANCE OF PARTIAL RESULT is a separate explicit user decision.

The system must not infer acceptance from completion or availability.

Unexecuted EXECUTION OPERATIONs retain their states and reasons. An unexecuted portion is not automatically defective or successful.

Acceptance does not erase execution history or accept unfinished work.

RESUMPTION continues the same unfinished GENERATION OPERATION, if the JOB execution lifecycle remains open and authorization is valid.

A new creative development based on an already recorded partial RESULT creates a new GENERATION OPERATION. It must not be represented as RESUMPTION merely because the source RESULT came from an interrupted operation.

## 18. FEED, MY ARCHIVE and creative membership

This section supersedes any earlier preliminary wording that treats individual RESULTs as the primary FEED entries.

### 18.1. FEED displays VARIANTs

GENERATOR FEED displays VARIANTs, not individual RESULTs as independent feed entries. Opening a VARIANT provides access to its associated RESULTs.

Selecting a RESULT does not automatically create a VARIANT. A new creative branch requires an explicit user action or defined operation.

### 18.2. Independent memberships

VARIANT is the creative branch. GENERATOR FEED ITEM represents membership of a VARIANT in FEED. MY ARCHIVE ITEM represents membership of a VARIANT or individually selected RESULT/revision in MY ARCHIVE.

FEED and MY ARCHIVE are independent collections. Removing a FEED ITEM does not remove an archive item; removing an archive item does not remove the FEED ITEM. Neither operation deletes the underlying VARIANT or RESULT.

### 18.3. Persistence

FEED is a persistent working selection, with approximately 4–5 cards visible in a horizontal row on a wide screen, horizontal scrolling and left/right arrows. It persists between visits and sessions.

The first version uses one chronological feed; grouping, filters and sorting may be added later. MY ARCHIVE is separately managed.

## 19. Deletion, retention and dependent production obligations

Deletion types:

1. REMOVE FROM COLLECTION — removes FEED/archive membership; underlying object remains.
2. LOGICAL DELETE — makes an object unavailable for ordinary use while retaining only permitted/necessary history.
3. PERMANENT ERASURE — physically removes or irreversibly anonymizes data where required or authorized and legally permissible.

Before deleting a source RESULT, identify dependencies including EDITOR projects, ATELIER configurations, PRINT MASTER versions, accepted production obligations, and production records. Explain consequences and require confirmation.

An accepted production obligation is not automatically cancelled by source deletion, but it does not authorize retaining data that must legally be erased. Legal deletion takes priority. Dependent objects are assessed separately according to rights, obligations, and law.

### 19.1. Legal erasure and history

Mandatory legal deletion takes priority over ordinary history, provenance, and audit retention.

Remove or irreversibly anonymize prohibited data, including applicable derivative copies, attachments, references, indexes, caches, and event-log content.

Retain only legally permissible metadata and record the deletion outcome without preserving prohibited content.

### 19.2. Production obligation and quantity history

Production obligations and records are retained only as permitted by law and retention requirements.

If a record may remain but source content must be erased, retain only legally permissible metadata. Production history is not a basis to retain prohibited data.

## 20. Output profiles, quality and production chain

### 20.1. Output profiles

Four profiles: CREATIVE OUTPUT, PRINT-ORIENTED OUTPUT, A3 DTF PRINT OUTPUT, PRODUCTION QUALITY.

Each has its own criteria and scope. A3 DTF is not a universal constraint. Production quality is not interchangeable with generation quality.

### 20.2. A3 DTF reference

A3 at 300 DPI: portrait 3508 × 4961 px; landscape 4961 × 3508 px. PNG transparency where required. Technical suitability must be checked; unsupported guarantees must not be claimed.

### 20.3. Quality control

Applicable checks include format, dimensions, resolution, detail, transparency, contours, small elements, technical defects, and profile suitability.

Each RESULT retains GENERATION QUALITY HISTORY with checks, defects, corrections, rechecks, engine, parameters, and evidence where available.

Quality statuses: PENDING, PASSED, PASSED WITH WARNINGS, FAILED, NOT REQUIRED.

PASSED requires all mandatory criteria checked and passed. Failed results are retained. CREATIVE FAILURE and TECHNICAL FAILURE are distinct and may coexist.

### 20.4. Production domain

**HANDOFF → PRODUCTION ORDER → PRODUCTION RUN → PRODUCTION ATTEMPT → PRODUCTION RECORD.**

A PRODUCTION ORDER may be created only after HANDOFF is explicitly ACCEPTED.

One accepted HANDOFF may lead to 1..N PRODUCTION ORDERs; one ORDER to 1..N RUNs; one RUN to 1..N ATTEMPTs; one ATTEMPT to 1..N RECORDs.

Submitted HANDOFF is not an accepted obligation. Production record is not a generation RESULT or PRINT MASTER.

Traceability runs from source RESULT and PRINT MASTER version through placement, handoff, order, run, attempt, and record. Not every RESULT enters production.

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

The model prevents double counting of the same physical item in mutually exclusive current dispositions. An item cannot simultaneously be FINALLY ACCEPTED, DEFECTIVE, and OUTSTANDING.

OUTSTANDING is uncompleted remainder, not a defect. SENT FOR REWORK does not mean rework is complete. REPRODUCED records new actual manufacturing and must not double-count an accepted item. Partial acceptance does not accept the outstanding remainder.

Prefer an event/movement-based quantity history linked to PRODUCTION ATTEMPT, deriving current totals from that history. Where items are not serialized, quantity allocations and transitions must still reconcile without duplication. Independent manual counters must not contradict the production history.

Detailed schema and reconciliation formulas remain for technical specification.

## 21. Ownership, stewardship, permissions and integration contracts

The architecture distinguishes USER OWNERSHIP / AUTHORSHIP, DOMAIN STEWARDSHIP, ACCESS PERMISSIONS and USAGE AUTHORIZATION.

Domain stewardship does not imply ownership or a right to use material. Access permission does not automatically grant production or publication authority. Transfer between systems does not transfer ownership.

GENERATION ENGINE CONTRACT governs interaction with an execution engine. GENERATOR–ORCHESTRA SYSTEM CONNECTION INTERFACE governs system-level interaction between Generator and ORCHESTRA. These contracts are distinct.

Generator defines the creative task and requirements; ORCHESTRA organizes external resources and execution environment; generation engines perform assigned operations.

## 22. Feedback, Knowledge Base and validation

Each functional domain is responsible for provenance and reliability of feedback originating in that domain. Technical feedback from ATELIER or PRINT CORE may inform recommendations but does not automatically change source materials or confirmed knowledge.

Feedback identifies the exact object and revision, source, actor, time, context, evidence, and status. Corrections do not erase original feedback; they are subsequent events or linked corrective entries.

Generator is responsible for its Knowledge Base. External information does not automatically become confirmed knowledge. A knowledge item distinguishes source, evidence, validation status, limitations, and permitted context. Knowledge claims retain VALIDATION EVIDENCE.

## 23. Integrity, versioning, events and recovery

Material changes create new revisions or derivative objects. JOB and GENERATION OPERATION refer to exact specification/configuration revisions. Historical events are not rewritten; corrections are corrective events or new revisions.

### 23.1. Event identity

EVENT ACTOR identifies the person/system initiating or performing an event. EVENT RECORDER identifies the component recording it. They may coincide but are not interchangeable.

An event identifies object/revision, event type, actor, recorder, time, outcome, and authorization context where applicable.

### 23.2. Idempotency and execution recovery

Idempotency and recovery apply across the full execution hierarchy.

Repeated command delivery with the same idempotency key must not create a second effect.

A new ATTEMPT has its own ATTEMPT ID, EXECUTION OPERATION IDs, and idempotency keys, while remaining linked to the same GENERATION OPERATION when it is a retry or resumption.

Creative quantity consumption is idempotent at GENERATION OPERATION level.

REPRODUCE has separate technical idempotency protection and does not create a creative quantity consumption event. RE-GENERATION follows the GENERATION OPERATION quantity rules.

UNKNOWN requires reconciliation before another launch. Unresolved risk must be recorded before any permitted continuation.

Recovery must prevent silent loss of accepted data, duplication of accepted RESULTs, and loss of provenance.

A JOB whose EXECUTION CLOSURE has been recorded cannot receive a new ATTEMPT. Recovery and reconciliation must not silently reopen generation execution. Financial or legal post-closure events do not reopen it. Any further execution requires a new JOB and valid authorization.

### 23.3. Partial execution

Execution outcomes include FAILED, INTERRUPTED, CANCELLED, COMPLETED, PARTIALLY COMPLETED, and UNKNOWN.

PARTIALLY COMPLETED describes execution, not user acceptance. USER ACCEPTANCE OF PARTIAL RESULT is separate.

Unfinished operations retain states/reasons; partial acceptance does not rewrite history.

RESUMPTION continues the same unfinished GENERATION OPERATION through a new ATTEMPT, subject to an open JOB and valid authorization.

Using a partial RESULT as the source for a new creative action creates a new GENERATION OPERATION.

### 23.4. MERGE integrity

Creative MERGE is a GENERATION OPERATION and must retain exact source RESULT IDs/revisions and MERGE SOURCE CONTRIBUTION records.

Technical file merging without creative synthesis is not a creative GENERATION OPERATION.

Successful creative MERGE creates a new independent RESULT; failed MERGE without actual output creates none; partial actual output may be retained with partial state and quality.

Sources remain unchanged.

### 23.5. Deletion and integrity

Legal deletion and permanent erasure take priority over ordinary history retention.

Integrity mechanisms, event logs, recovery processes, and provenance records must not retain data that must lawfully be erased. Only legally permissible metadata may remain.

## 24. Phased implementation and functional readiness

### 24.1. Architecture and implementation depth

Architectural requirements apply from Phase I.

Implementation may be simplified if it does not contradict domain boundaries, identity, authorization, provenance, RESULT independence, lifecycle rules, or separation of generation and production.

Phase I must not block Phase II or require avoidable redesign of core identities/relationships. Non-essential interface and automation may be postponed, but incompatible identities and loss of required distinctions are prohibited.

### 24.2. Phase I outcome

Phase I delivers a usable creative cycle:

**REQUEST → GENERATION SPECIFICATION → AUTHORIZATION → GENERATION OPERATION → ATTEMPT / EXECUTION → RESULTs → COMPARISON OF ALTERNATIVES → USER SELECTION → DEVELOPMENT OF A SELECTED BRANCH.**

It supports:
- distinct JOB, GENERATION OPERATION, ATTEMPT, and EXECUTION OPERATION identities;
- multiple GENERATION OPERATIONs within one authorized JOB and QUANTITY SCOPE;
- explicit authorization and creative quantity control;
- first-start consumption and idempotent accounting;
- technical retry and resumption without duplicate creative consumption;
- UNKNOWN reconciliation;
- preservation of independent RESULTs;
- independent execution and quality statuses;
- applicable output profiles;
- persistent FEED displaying VARIANTs;
- explicit user selection;
- traceability to exact request and specification revisions.

### 24.3. Phase II expansion

Phase II may add MY ARCHIVE, expanded file representations, EDITOR INTAKE, broader integration, advanced filtering/grouping, templates, workflow automation, and extended production traceability/accounting.

These choices do not weaken the Phase I logical model.

### 24.4. Functional readiness

Readiness requires code/data behavior, working UI, and successful real scenarios covering the complete GENERATION OPERATION lifecycle.

Verification includes:
- correct creation and identity of JOB, GENERATION OPERATION, ATTEMPT, and EXECUTION OPERATION;
- correct authorization and quantity reservation;
- consumption only at first confirmed ACTUAL START;
- release after confirmed non-launch;
- no duplicate consumption after retry or resumption;
- continuation of an already-started operation after quantity exhaustion, where the JOB execution lifecycle remains open and all other conditions permit;
- prohibition of new ATTEMPTs after JOB EXECUTION CLOSURE;
- distinction between quantity exhaustion, expiry, revocation, and JOB EXECUTION CLOSURE;
- UNKNOWN reconciliation and prevention of duplicate launches;
- correct REPRODUCE behavior without creative quantity consumption;
- prohibition on silently converting REPRODUCE into RE-GENERATION;
- correct RE-GENERATION authorization and quantity consumption;
- correct creative and technical MERGE behavior;
- verified RESULT provenance;
- verified FEED/archive behavior;
- correct partial execution and user acceptance;
- documented limitations and acceptance outcomes.

Code or a screen alone does not establish readiness.

Production readiness additionally verifies PRINT MASTER provenance, placement configuration, production file generation, HANDOFF acceptance, production records, and quantitative accounting.

## 25. Controlled editorial and source-fidelity note

This v0.7.1 is a controlled reconstruction and successor assembled from the published v0.6.2, AUTHORIZATION CONTROL SPECIFICATION v0.1.1, and decisions confirmed in the working discussions. It is not a verbatim recovery of an earlier v0.6 or v0.7.1 writing-block artifact.

It introduces the execution hierarchy:

**JOB → GENERATION OPERATION → ATTEMPT → EXECUTION OPERATION → RESULT**

and establishes GENERATION OPERATION as the unit of creative quantity accounting.

It distinguishes independent creative variation from technical retry and resumption; defines first-confirmed-start consumption; separates creative MERGE from technical file merging; distinguishes REPRODUCE from RE-GENERATION; and separates quantity exhaustion, authorization expiry, authorization revocation, and JOB EXECUTION CLOSURE.

It also establishes that one JOB may contain multiple GENERATION OPERATIONs within the authorized QUANTITY SCOPE, while JOB EXECUTION CLOSURE prohibits further ATTEMPT creation in that JOB.

The earlier v0.6.2 wording remains part of the historical publication record and is superseded where it conflicts with the normative rules of v0.7.1.

The complete prior v0.6 writing-block text was not available for verbatim recovery. The exact approved wording of authorization decisions 2.10–2.12 also remains unrecovered in AUTHORIZATION CONTROL SPECIFICATION v0.1.1; this concentrate does not reconstruct those missing decisions. This document must not be described as a verbatim recovery of the earlier v0.6 draft or as a source-complete authorization specification.

This is an architectural concentrate, not a technical specification or implementation authorization. Physical schema, code, deployment, operational configuration, and production changes require their own technical design and explicit authorization.

## 26. Functional block 1 — GENERATION SPECIFICATION and STYLE PROFILE

**Status:** functional baseline agreed in the working discussion; detailed field validation, implementation and scenario testing remain open. This section records functional decisions and does not claim implementation.

### 26.1. User-facing specification inputs

The first-version user-facing mandatory inputs are:

- **PROMPT** — what the user wants depicted: subject, content, idea and intent.
- **STYLE** — the selected visual realization style.
- **OUTPUT PROFILE** — one of CREATIVE, PRINT or CUSTOM.

Other parameters are optional or conditional. The interface should request additional information only when a missing or ambiguous value can materially change the intended result or prevent a valid output.

The three profiles have these functional meanings:

- **CREATIVE** — free creative generation focused on the user's idea and chosen style.
- **PRINT** — output intended for further print preparation; selecting it does not by itself certify production readiness.
- **CUSTOM** — user-defined output requirements where the user needs to specify a non-default combination or particular constraints.

**TRANSPARENT BACKGROUND** is a separate output setting, not an independent purpose/profile. It may be selected where supported by the chosen engine and output route. Unsupported transparency must be disclosed; it must not be silently simulated or claimed.

### 26.2. Specification content and provenance

The GENERATION SPECIFICATION captures all parameters that can materially influence the expected result, without forcing the user to define values the Generator can safely determine.

User-provided or user-confirmed inputs may include:
- PROMPT;
- STYLE;
- optional reference image/example;
- OUTPUT PROFILE;
- format;
- dimensions/resolution where applicable;
- background requirement, including transparent/opaque where supported;
- additional requirements and exclusions.

Generator-derived/structured interpretation may include:
- INTERPRETED REQUEST;
- COMPOSITION;
- COLOR REQUIREMENTS;
- DETAIL LEVEL;
- EXCLUSIONS;
- ASSUMPTIONS.

The specification and its history preserve:
- specification identity and revision;
- ORIGINAL REQUEST unchanged;
- selected STYLE and OUTPUT PROFILE;
- all material clarifications and changes;
- who initiated each refinement (user or Generator/AI);
- reason, previous value, new value, effect on the specification and timestamp;
- agreed output parameters and readiness state.

ORIGINAL REQUEST is never overwritten by interpretation or refinement. INTERPRETED REQUEST records the Generator's interpretation; GENERATION SPECIFICATION records the operative requirements derived from it.

### 26.3. Clarification and readiness

Missing information is classified as:
- **CRITICAL** — clarification is required before readiness;
- **DESIRABLE** — clarification may improve the result but is not always blocking;
- **OPTIONAL** — may be omitted or safely determined.

A material ambiguity that can change the user's intended result requires clarification. A non-material gap may be resolved using a reasonable, explicit assumption recorded in the specification.

The Generator determines whether the task is sufficiently defined and may mark it **READY FOR GENERATION**. Readiness is not authorization. Actual execution remains subject to the separate Generator Authorization Gate and the applicable authorization/quantity rules.

A material change to PROMPT, STYLE, output requirements or another essential creative requirement creates a new specification revision and requires separately authorized execution. Where the authorized task materially changes, a new JOB is required. Previous JOBs, specification revisions and history remain immutable.

### 26.4. STYLE LIBRARY and STYLE PROFILE

The user-facing library is titled **«Стили изображения»**. It is an expandable, scrollable catalog and may include academic art movements, techniques, genres, subcultures, contemporary aesthetics and other visual styles. Its purpose is direct experimentation and comparison, not delivery of a course or handbook.

Two library scopes are distinguished:
- **STANDARD STYLE LIBRARY** — curated styles made available by the Generator.
- **USER STYLE LIBRARY** — user-created or user-customized styles saved for that user's own use.

A user-created style does not become public or shared automatically. Sharing requires a separate explicit owner decision and applicable permissions.

A **STYLE PROFILE** is the structured description of a style: its defining visual characteristics, instructions, constraints and relevant exclusions. A **STYLE ENGINE** interprets the selected profile and translates it into engine-usable instructions. It is not a bespoke hand-coded program for every style; some styles can be expressed through AI-engine instructions, while others may require specialized algorithms or engines.

First version: **STYLE 1:1** — one selected style per generation execution. Style mixing is deferred, without preventing a future extension.

### 26.5. STYLE PROFILE validation and engine compatibility

STYLE PROFILE validation status is separate from engine compatibility:

- **DRAFT** — profile exists but has not been validated.
- **VALIDATED** — profile structure and content have been checked and it is suitable for use.
- **LIMITED** — profile is usable with known limitations.

For each STYLE PROFILE + GENERATION ENGINE pairing, compatibility is recorded independently:

- **SUPPORTED** — the engine can support the selected style for the relevant use.
- **PARTIALLY SUPPORTED** — support exists with disclosed limitations.
- **UNSUPPORTED** — the engine cannot meet the required style conditions.
- **UNVERIFIED** — compatibility has not yet been checked.

The evidence status of an engine capability is also distinct:
- **VERIFIED** — practically checked;
- **DECLARED** — stated by the provider/developer but not practically verified;
- **UNKNOWN** — insufficient or unavailable information.

A VALIDATED profile does not guarantee that every engine can render it, and compatibility does not guarantee that a particular RESULT will faithfully realize it.

### 26.6. RESULT assessment

After generation, the RESULT may be assessed against five independent criteria:

1. **PROMPT MATCH** — correspondence to the user's intended subject, content and idea.
2. **STYLE MATCH** — correspondence to the selected STYLE PROFILE.
3. **COMPOSITION MATCH** — correspondence to composition requirements.
4. **OUTPUT COMPLIANCE** — compliance with the selected profile and applicable format, dimensions, resolution and background requirements.
5. **QUALITY** — technical image quality, including artifacts, defects and integrity of details.

Each criterion has one of four assessment states: **PASS**, **PARTIAL**, **FAIL**, or **NOT CHECKED**.

Assessment does not replace the user's final choice. Creative acceptance, technical/print suitability and user selection remain distinct dimensions. A technically compliant result is not automatically creatively accepted; a user-selected result is not thereby certified as print-ready.

### 26.7. Distinct actions after a result or interruption

The user-facing actions are distinguished as follows:

- **RETRY** — technical retry after failure/interruption with unchanged requirements; creates a new ATTEMPT within the same GENERATION OPERATION.
- **REGENERATE** — a new creative realization with unchanged material requirements; creates a new independent GENERATION OPERATION and is not a technical retry. The domain action corresponds to RE-GENERATION.
- **REFINE** — material change to PROMPT, STYLE or another essential requirement; creates a new GENERATION SPECIFICATION revision and separately authorized execution, with a new JOB when the authorized task materially changes.
- **REPRODUCE** — technical reproduction of an existing RESULT, where technically supported; it is not silently converted into a new creative generation.

A retry, resumption or equivalent technical engine substitution does not create new creative authority or rewrite prior JOB, ATTEMPT or RESULT history. If the previous execution state is UNKNOWN, it must be reconciled before retry/resumption; UNKNOWN is neither proof of failure nor proof of non-start. Reproduction limitations must be disclosed, and conversion to REGENERATE requires a separate user decision and authorization.

### 26.8. Functional completion boundary

The functional baseline in this block is agreed. The following remain open and must not be represented as completed:
- exact physical/logical schema and field-level validation rules;
- complete STYLE LIBRARY taxonomy and STYLE PROFILE schema;
- detailed clarification and assumption rules;
- concrete assessment methods, evidence and thresholds;
- implementation of style interpretation and engine compatibility checks;
- UI, integration and persistence implementation;
- acceptance scenarios and practical verification.

This block is ready for architectural consolidation, but is not a technical specification, implementation, or proof of working generator behavior.

## 27. Functional block 2 — ENGINE CAPABILITIES, ENGINE SELECTION & RESOURCE SUFFICIENCY

**Status:** functional baseline agreed in the working discussion; detailed technical models, implementation and scenario testing remain open. This section records functional decisions and does not claim that any engine, provider, resource monitor, registry, benchmark or failover mechanism has been implemented or verified.

### 27.1. ENGINE CAPABILITY REGISTRY

The Generator maintains a centralized, expandable registry of available GENERATION ENGINEs and their capabilities.

The registry records, as applicable:

- ENGINE identity and provider;
- ENGINE VERSION and relevant version history;
- ENGINE CONNECTION and its internal/external references;
- supported generation types and use cases;
- supported styles, techniques and STYLE PROFILE compatibility;
- PROMPT handling and reference-image handling;
- supported output formats, resolutions, dimensions and output quantities;
- transparent-background support;
- known quality limits and operational constraints;
- compute, memory, storage and other resource requirements;
- dependencies, limitations, incompatibilities and unknown capabilities;
- capability evidence, verification methods, test references and update timestamps.

**Capability evidence and capability status are independent dimensions.**

EVIDENCE LEVEL:
- DECLARED — capability stated by the provider/developer but not yet tested under an applicable controlled procedure;
- TESTED — capability has been tested and a test result is recorded, but the evidence does not necessarily meet the requirements for VERIFIED;
- VERIFIED — capability has passed an applicable approved verification procedure, with sufficient current evidence and matching validity scope.

CAPABILITY STATUS:
- ACTIVE — currently applicable and available within its recorded conditions;
- RESTRICTED — available only within explicitly recorded limitations;
- EXPIRED — previously supported evidence or validity has expired;
- SUSPENDED — temporarily unavailable or suspended pending reassessment;
- REVOKED — capability support has been withdrawn or invalidated;
- UNKNOWN — current support cannot be established.

The registry must not collapse EVIDENCE LEVEL and CAPABILITY STATUS into one status.

Mandatory rules:

1. DECLARED does not mean TESTED or VERIFIED.
2. TESTED does not automatically mean VERIFIED.
3. VERIFIED does not mean permanently valid.
4. VERIFIED + EXPIRED is not current verification for a new assessment.
5. RESTRICTED requires explicit conditions and limitations.
6. UNKNOWN cannot be treated as confirmation of a mandatory capability.
7. Evidence must identify the ENGINE, applicable VERSION, CONNECTION, capability revision, conditions and validity scope.
8. A capability may be confirmed at one scope and unconfirmed at another.
9. Previous evidence and status transitions remain available in history; a new assessment does not overwrite the previous record.

The registry provides capability facts and their evidence to ENGINE SELECTION and other consuming functions. It does not perform task-specific compatibility assessment, ranking or ENGINE SELECTION.
### 27.2. ENGINE SELECTION — A-06 GENERATION PLANNER

This subsection records the functional baseline for ENGINE SELECTION. Its unified ownership, planning context, execution-mode relationship and integrated selection model are consolidated under A-06 in §39.3. This is one selection responsibility, not a second or parallel selection mechanism.

Engine selection follows a controlled sequence:

1. Exclude engines that fail any mandatory GENERATION SPECIFICATION requirement.
2. Check compatibility with the selected STYLE PROFILE.
3. Check RESOURCE SUFFICIENCY for the proposed execution mode and workload.
4. Compare the remaining eligible engines using the agreed priority order.
5. Record the selected engine, alternatives and reasons in ENGINE SELECTION RECORD.

If no engine satisfies all mandatory requirements and resource conditions, the Generator must not launch generation. It explains the blocker and may offer alternatives, but it must not silently relax the user's requirements.

Cost or speed must never override a mandatory user requirement.

### 27.3. Selection priorities and ties

Among engines that have passed all mandatory checks, the agreed comparison priority is:

1. result quality;
2. correspondence to the selected STYLE PROFILE;
3. reliability and stability;
4. execution speed;
5. cost.

When candidates are tied at one criterion, comparison proceeds to the next criterion. If the criteria remain equal, preference is given to the engine whose relevant capability evidence is stronger, in this order: VERIFIED, TESTED, DECLARED. UNKNOWN evidence does not establish a tie-break advantage and cannot satisfy an unknown mandatory capability. Evidence strength is considered only within its applicable ENGINE, VERSION, CONNECTION and condition scope. If equality remains, an applicable user preference is considered. If no preference resolves the tie, the Generator asks the user to choose rather than inventing a distinction.

The user may set a preferred ENGINE. This preference is advisory: all mandatory capability, compatibility and resource checks still apply, and preference does not guarantee selection.

### 27.4. Exclusion and re-admission of engines

The Generator may exclude an engine from the eligible candidate set when a relevant check identifies:
- failure to meet a mandatory requirement;
- insufficient resources;
- service unavailability;
- a confirmed critical technical error.

The exclusion reason and affected scope are recorded and disclosed; an engine must not be silently hidden without an explainable reason.

After the cause is resolved, the engine may be re-admitted only after renewed checks of capabilities, compatibility and resources succeed. The original exclusion and the re-admission evidence remain in history.

A confirmed serious error may trigger an automatic status downgrade and temporary exclusion. The scope must match the demonstrated problem:
- an engine-wide defect may exclude the engine generally;
- a STYLE PROFILE-specific defect limits use for that profile;
- a format/resolution-specific defect limits the corresponding output combination.

After a successful re-test, eligibility may be restored only for the scope actually re-tested. Other exclusions remain in force.

### 27.5. Engine substitution and equivalence

An automatic engine substitution is allowed only when the alternative is confirmed equivalent for every mandatory requirement in the active GENERATION SPECIFICATION. Equivalence requires preservation of all mandatory user-visible output conditions, including as applicable:
- generation type and intended output purpose;
- format, dimensions and resolution;
- background requirements, including transparency;
- mandatory STYLE PROFILE characteristics;
- quantity and quality constraints;
- all other explicitly mandatory user requirements.

If any mandatory condition is unsupported, unverified or materially disadvantaged, the alternative is not an equivalent substitute. The Generator must disclose the difference and obtain the user's consent before proceeding. If consent is not given, execution stops. An equivalent technical substitution does not create a new JOB or change creative requirements; it is recorded as a new ATTEMPT within the same GENERATION OPERATION, subject to all applicable authorization and execution checks.

Technical equivalence does not imply visually identical creative output. Before a new ATTEMPT using a different engine, the Generator warns of known or reasonably evidenced visual differences that may affect composition, detail, color, texture, visual character or style realization. Material differences require user consent.

### 27.6. RESOURCE SUFFICIENCY

Before execution, the Generator checks resource sufficiency across these dimensions:

- **COMPUTE**;
- **MEMORY**;
- **STORAGE**;
- **TIME**;
- **SERVICE AVAILABILITY**;
- **QUOTA & COST**.

Each dimension receives one of these states:
- **SUFFICIENT**;
- **INSUFFICIENT**;
- **UNKNOWN**.

An execution must not silently launch when a mandatory resource is insufficient or its status is unknown. The Generator may propose another eligible engine, execution mode or parameter adjustment. Any adjustment that changes a creative or other mandatory user requirement requires the user's approval.

Resource sufficiency is checked independently of creative authorization and creative quantity accounting. Each ATTEMPT must pass its applicable technical resource checks even when it continues an already-started GENERATION OPERATION.

### 27.7. Execution modes and mode-selection order

The supported conceptual execution modes are:
- **LOCAL** — execution on the user's/local controlled environment;
- **CLOUD** — execution through an external service/provider;
- **HYBRID** — a defined combination of local and cloud processing.

Mode selection follows this order:
1. Check LOCAL first.
2. If LOCAL meets every mandatory requirement and resource condition, it may be selected.
3. Otherwise check CLOUD.
4. If neither LOCAL nor CLOUD can individually support the complete process, check whether HYBRID can satisfy the full set of requirements.
5. If no mode is suitable, stop and explain the blocker.

LOCAL must not be selected merely for privacy if it cannot meet mandatory quality, format or output requirements. Use of external services and transfer of user data require applicable privacy, disclosure and consent controls. A mode preference does not bypass capability or resource checks.

### 27.8. Runtime monitoring, interruption and recovery

The runtime control capabilities are conceptually:
- **MONITOR** — observe execution and relevant resource/service state;
- **PAUSE** — pause where the selected engine/provider supports it;
- **RECOVERY** — determine whether execution can safely continue or recover;
- **SAFE STOP** — stop safely where supported and record the outcome.

If a CLOUD ENGINE becomes unavailable during generation, the Generator must:
1. record the current ATTEMPT state;
2. preserve intermediate output where technically supported;
3. determine whether execution completed, stopped, or remains uncertain;
4. reconcile an UNKNOWN state before retry or resumption;
5. check whether continuation/recovery is supported;
6. assess an alternative engine under the equivalence and authorization rules;
7. never blindly relaunch while duplicate-execution risk remains unresolved.

The user must be notified. The notice states the known cause, confirmed ATTEMPT state, whether intermediate output was preserved, actions taken and available next steps. Unconfirmed details must be explicitly identified as uncertain.

### 27.9. Control levels and manual selection

Engine-control levels are:
- **AUTOMATIC**;
- **RECOMMENDED**;
- **USER-SELECTED**.

Mandatory capability, compatibility, authorization and resource checks apply in every level.

The user may manually choose another available engine. The Generator rechecks the mandatory requirements, STYLE PROFILE compatibility and resources. A manual selection cannot force an unsuitable engine to launch; the reason for refusal is disclosed.

### 27.10. ENGINE SELECTION RECORD and selection history

A mandatory ENGINE SELECTION RECORD is retained for each GENERATION ATTEMPT. It includes:
- selected ENGINE and exact version;
- execution mode (LOCAL, CLOUD or HYBRID);
- fit against mandatory requirements;
- STYLE PROFILE compatibility;
- resource-check results;
- alternatives considered;
- selection rationale;
- limitations and warnings;
- selection control level (AUTOMATIC, RECOMMENDED or USER-SELECTED);
- timestamp.

The selection history is retained per ATTEMPT. It must support later review of the engine, version, alternatives, checks, rationale, warnings and whether selection was automatic or user-directed.

### 27.11. Accumulated ENGINE evaluation

The Generator may use confirmed historical performance when comparing eligible engines. Evidence may include:
- confirmed result quality;
- reliability and stability;
- frequency and type of errors;
- speed;
- performance for particular STYLE PROFILEs.

Evaluation has two distinct layers:
- **general ENGINE evaluation** — reliability, stability, speed and general error behavior;
- **ENGINE + STYLE PROFILE evaluation** — quality and fidelity for a specific style profile.

Historical evaluation never replaces current capability, compatibility, availability or resource checks.

Where evidence is insufficient, the Generator must not fabricate a score. It displays **INSUFFICIENT DATA**, indicates the number of relevant tests and may still allow the engine if mandatory capabilities, compatibility and resources are independently confirmed.

The user can see a concise comparison containing general reliability, quality for the selected style, speed, limitations, confidence/evidence status and number of tests. Supporting details explain which tests and criteria support the assessment and what deficiencies were observed.

Evaluation is refreshed after each newly confirmed qualifying test. Previous assessment snapshots remain in history. More recent tests carry greater weight; older evidence gradually loses relevance. A materially changed engine version is assessed separately while the history of prior versions is retained.

A material engine update is one that may affect generation quality, supported formats/resolutions, transparency, PROMPT adherence, STYLE PROFILE fidelity, performance or stability. Such a version requires separate validation. Non-material interface/infrastructure updates that do not affect these characteristics do not require a complete re-test.

If information about a selected engine's capabilities or evaluation is stale, the Generator warns the user, shows the last-check date, affected characteristics and uncertainty. If stale information concerns a mandatory requirement, execution is blocked until that requirement is rechecked.

### 27.12. ENGINE TEST REGISTRY and ENGINE TEST PROFILE

A unified ENGINE TEST REGISTRY records each qualifying engine test and links it to:
- ENGINE and exact version;
- GENERATION SPECIFICATION;
- STYLE PROFILE;
- GENERATION ATTEMPT;
- resulting RESULT;
- assessment and evidence;
- observed limitations and errors;
- test date and applicable test-method version.

A standard **ENGINE TEST PROFILE** defines the controlled test method. It includes representative control PROMPTs, STYLE PROFILEs, output formats and resolutions, transparency checks where applicable, and checks for quality and requirement compliance. Each method version and its effective date are recorded so results from different method versions are not treated as directly comparable without checking comparability.

The standard test method is controlled by the Generator administrator. Users may conduct additional personal tests, but these do not modify the standard method. Changes to the standard method create a new version; previous versions are retained.

User-run tests do not automatically affect the general ENGINE rating. They remain in the user's personal statistics unless separately reviewed and confirmed for inclusion in the shared assessment.

Each displayed ENGINE assessment must be explainable by its supporting tests, criteria, detected deficiencies, evidence confidence and test count. The previous assessment history is retained after recalculation.

**Ownership clarification:**

ENGINE TEST REGISTRY and the registry of standard ENGINE TEST PROFILE versions belong to A-05. TEST RUN execution follows A-02 and T-01.E execution/interaction responsibilities. RESULT intake follows A-03. Actual output quality assessment remains with RESULT VALIDATION / QC.

TEST PROFILE, TEST RUN, TEST RESULT, EVIDENCE LEVEL and CAPABILITY STATUS are distinct records or dimensions and must not be represented as interchangeable statuses.

The standard test method is versioned. A change to the method does not rewrite previous TEST RUN records or their results.

Personal user tests remain private by default. Their contribution to a shared ENGINE assessment requires explicit consent and review.


### 27.13. BENCHMARK and comparative engine tests

The user may compare two or more engines on the same task using the same GENERATION SPECIFICATION. Each engine receives a separate ATTEMPT and independently passes authorization, capability, compatibility and resource checks. Each RESULT and its cost/usage evidence is retained separately. The Generator provides a visual comparison; equal specifications do not guarantee identical outputs or equal costs.

The Generator may suggest a comparative test when an ENGINE or STYLE PROFILE is used for the first time, but must not launch that test without the user's consent.

**BENCHMARK** is the persistent history of comparative engine tests. It retains the specification, style profile, engine/version, individual ATTEMPTs and RESULTs, and relevant quality, speed and cost comparisons. Previous comparisons remain available for review and may be compared with later engine versions.

Personal BENCHMARK records are private by default. Their contribution to a shared engine assessment requires the owner's consent. Publication or sharing must not disclose PROMPTs, images or personal data without separate explicit permission.

**BENCHMARK ownership clarification:**

A-05 maintains the registry and traceability of comparative ENGINE test records and their evidence. BENCHMARK comparison does not independently select an ENGINE, approve a generation task or replace RESULT VALIDATION / QC.

A comparison between ENGINEs under the same GENERATION SPECIFICATION provides comparative evidence, not a guarantee of identical outputs, equal quality or equal resource cost.

Personal BENCHMARK records remain private by default. Their contribution to shared assessments requires explicit owner consent.


### 27.14. Failover, backup engines and user preferences

Where technically possible, each mandatory generation type should have a primary and a backup ENGINE. A backup must pass the same capability, compatibility and resource checks and must be equivalent for all mandatory requirements. If no confirmed equivalent backup exists, the Generator discloses that fact and does not promise uninterrupted operation.

Backup engines are checked periodically for availability, version, capabilities and resources. Full control tests are performed according to a schedule and after material engine updates. Results are recorded in ENGINE TEST REGISTRY. A backup that has not passed current checks is not represented as guaranteed.

Automatic failover to a backup is permitted only when equivalence is confirmed, checks are current, and no user requirement changes. Otherwise the Generator notifies the user and requests consent.

The user may choose a backup/failover mode:
- **AUTOMATIC** — switch automatically to a confirmed equivalent backup;
- **ASK USER** — notify and request consent before switching;
- **DISABLED** — do not switch automatically; stop and inform the user.

All mandatory checks remain in force in every mode.

Persistent ENGINE preferences are stored in the user's Generator settings, separately from individual JOB settings. A JOB captures a snapshot of the preferences effective when it is created. The user may override the preferred ENGINE and failover mode for a specific JOB; the local override applies only to that JOB, takes precedence over persistent preferences and is recorded in the JOB settings snapshot. Later changes to persistent preferences do not rewrite existing JOB history.

An ENGINE may be changed after JOB creation but not by silently redirecting an executing ATTEMPT. A change is allowed before an ATTEMPT starts, or for a new ATTEMPT after the previous ATTEMPT has stopped and its state has been reconciled. The current ATTEMPT's state is recorded before the next engine is selected.

### 27.15. Functional completion boundary

The functional baseline of this block is agreed. The following remain open and must not be represented as implemented or technically resolved:
- exact registry schemas, identifiers, relations and field validation;
- measurable capability definitions and evidence collection;
- resource-estimation and monitoring algorithms;
- freshness thresholds and schedules for periodic checks;
- concrete scoring formulae, weighting and statistical confidence methods;
- test corpus, thresholds and benchmark methodology details;
- provider/API integrations and local/cloud/hybrid routing;
- privacy/consent implementation for external processing and shared benchmarks;
- runtime pause, recovery, safe-stop and failover mechanisms;
- UI and user preference persistence;
- acceptance tests and practical verification.

This block is ready for architectural consolidation. It is not a technical specification, implementation, provider selection, or proof that any engine or backup currently works.


## 28. Security governance and controlled exceptions

This block records the agreed security-governance decisions Q120–Q123. It extends the existing integrity, authorization and incident principles; it does not replace ORCHESTRA security infrastructure or the separate GENERATOR domain responsibilities.

### 28.1. SECURITY_EXCEPTION

A SECURITY_EXCEPTION is a formally controlled, temporary exception to an otherwise applicable security rule. Each exception has its own immutable identity and records:
- justification and basis;
- affected entities and exact versions;
- initiating subject and independent approving subject;
- scope, permitted deviations and mandatory restrictions;
- applicable security-policy version;
- start, expiry and termination conditions;
- responsible subject for monitoring;
- operations that actually used the exception;
- impact assessment and linked incidents or consequences.

A SECURITY_EXCEPTION must not rewrite evidence, erase incident history, automatically authorize reuse of a blocked package, or override mandatory ORCHESTRA security standards.

### 28.2. Expiry, renewal and use audit

Perpetual exceptions are prohibited. Every exception has a mandatory expiry. Renewal requires a new justification and independent approval; it is not an automatic extension. Expiry is enforced automatically. Dependent unfinished operations pause when the exception expires or its conditions cease to hold. An exception cannot become a permanent alternative security standard.

Every use of an exception must be reconstructable, including initiator, approver, policy version, restrictions temporarily changed, exact operations that relied on it, end time and consequences/incidents. If an exception use cannot be unambiguously linked to a specific operation, that operation cannot be considered audited.

### 28.3. Accountability

The subject accountable for the exception monitors its scope, restrictions and expiry and initiates a stop of affected operations when adverse consequences are detected. A post-use impact assessment is required. Responsibility for approving the exception and responsibility for technically executing an operation under it are recorded separately. AI may identify risks and recommend a stop but does not replace the authorized decision-maker.

## 29. Architecture decision management and change governance

### 29.1. Architecture decision record

Every material architectural decision receives a unique decision identifier and a controlled record containing:
- status: PROPOSED, ACCEPTED, REJECTED or SUPERSEDED;
- rationale and scope;
- related entities, documents and contracts;
- dependencies on other decisions;
- conditions for review;
- change and supersession history.

An accepted decision is not rewritten retroactively. A replacement is a new decision explicitly linked to the superseded decision.

### 29.2. Traceability to implementation

A material decision must be traceable through:

**DECISION → REQUIREMENT → MODEL → CONTRACT → IMPLEMENTATION → TEST → VERIFIED**

Agreement is not design completion; design completion is not implementation; implementation is not verified completion. IMPLEMENTED/VERIFIED claims require the corresponding implementation evidence and test results. A decision without confirming tests must not be represented as verified.

### 29.3. Change impact and backward compatibility

A change to an accepted requirement, model, contract or decision requires:
- identification of affected components, dependent decisions and historical objects;
- impact assessment for JOB, RESULT and GENERATION PACKAGE;
- migration or adapter determination;
- regression/re-test plan;
- preservation of prior versions and decision history.

A contract/model change must not silently break earlier packages or results. Each contract version has an identifier and a documented compatibility relationship. Incompatible changes require an explicit migration or adapter. Historical JOB and RESULT retain their original contract references; historical GENERATION PACKAGE remains assessable under its original applicable rules. Migration does not rewrite original evidence or provenance.

### 29.4. Version lifecycle and unified version registry

Versions of decisions, requirements, models, contracts, cryptographic policies, software components and test specifications are represented in a unified version registry. Each entry records its identifier, status, effective date, dependencies, compatibility and repository location.

The registry must make it possible to reconstruct the exact configuration applicable to a JOB and RESULT. Support for new operations is distinct from historical verifiability: a version may be retired for new work, but the system must preserve the means to assess historical records created under it. Deprecation is announced with a migration or preservation path. Archival status does not by itself invalidate historical results.

## 30. JOB configuration snapshots and reproducibility

### 30.1. GENERATION CONFIGURATION SNAPSHOT

Each JOB receives an immutable GENERATION CONFIGURATION SNAPSHOT at creation. As applicable, it identifies:
- exact GENERATION SPECIFICATION revision and output requirements;
- versions of models and contracts;
- software components and selected engine/provider versions;
- cryptographic-policy version;
- execution parameters that can materially affect the result;
- referenced resources and dependencies;
- the corresponding unified version-registry entries.

The snapshot is not rewritten by later changes. Any permitted ATTEMPT-specific execution variation is recorded separately and linked to that ATTEMPT. A snapshot supports reconstruction but does not itself prove reproducibility.

### 30.2. Reproducibility levels

Reproducibility is assessed for an exact RESULT version and its applicable configuration. The result is classified as one of:
- **EXACT_REPRODUCTION** — an identical result is reproduced under the preserved conditions;
- **FUNCTIONAL_REPRODUCTION** — the reproduced result may differ technically but satisfies the same functional requirements;
- **NON_REPRODUCIBLE** — conditions or dependencies do not permit reproducibility to be established.

The classification requires recorded checks and reasons. A material change in engine, model, contract, dependency or execution environment does not inherit an earlier confirmation automatically. Historical confirmations remain immutable; reassessment creates a new record. If the original conditions are unavailable, that limitation is recorded.

### 30.3. Reproducibility verification operation

A reproducibility check is a distinct operation linked to the original RESULT and its CONFIGURATION SNAPSHOT. It has its own ATTEMPT and verification result and does not modify the source RESULT. The check compares:
1. technical identity — format, structure, integrity, metadata and hashes;
2. functional conformity — satisfaction of the original SPECIFICATION;
3. visual/content conformity — composition, style, colors, details and other material characteristics.

Applicable criteria, tolerances and method version are recorded for each dimension. Missing criteria are not treated as a pass. Differences are retained explicitly and must not be hidden through averaging or replacement of the original result.

### 30.4. Independent verification and automatic-assessment boundary

The executor of a repeated generation cannot solely attest to the reproducibility of its own output. Verification is performed by an independent mechanism or reviewer using the original RESULT, snapshot and criteria. The method version, reviewer, evidence and any conflict of interest are recorded. An unavailable independent verifier produces an indeterminate/unconfirmed assessment, not success.

Automatic checks may confirm only formalized, objectively measurable criteria. Subjective artistic quality, aesthetic coherence and fidelity to authorial intent require an approved assessment method and/or author review. Unassessed criteria are marked NOT_ASSESSED. Partial success is not represented as full confirmation; the overall status must reflect the most material unconfirmed dimension. An old confirmation is specific to the exact RESULT and configuration and is not a perpetual guarantee.

## 31. RESULT quality and author control

### 31.1. AUTHOR_ACCEPTANCE

AUTHOR_ACCEPTANCE is a domain decision separate from technical validation. The author may accept a specific RESULT version, reject it or request further work. Each decision is recorded against the exact RESULT/version and retained independently of automated quality checks.

Author acceptance does not waive technical defects, security restrictions, mandatory requirements or administrative controls. AI assessment does not replace the author's decision.

### 31.2. Withdrawal and renewed acceptance

The author may withdraw an earlier acceptance. Withdrawal creates a new record with reason, actor and time; it does not delete the original acceptance or alter the RESULT. A material concern may pause new dependent use pending assessment. Existing completed operations retain their history. Dependent packages and operations are identified for review, but withdrawal alone does not establish technical invalidity.

The author may later accept the same or a revised RESULT again. Renewed acceptance is a new record that identifies what changed: the RESULT, assessment conditions or the author's decision. If the RESULT did not change, this is stated explicitly. Earlier rejection or withdrawal remains in history. Renewed acceptance does not remove independent technical, cryptographic, legal or administrative restrictions.



### 31.3. USER SELECTION is not AUTHOR_ACCEPTANCE

USER SELECTION records the user's preferred creative direction. It may apply to a specific RESULT/version or to a VARIANT as a creative branch.

- Selection of a VARIANT does not automatically select or accept every RESULT associated with that branch.
- Selection of a RESULT/version does not automatically accept it as an author decision.
- USER SELECTION may guide subsequent planning and creative continuity, but it does not by itself create a new GENERATION OPERATION, authorize execution or grant usage rights.
- The existing USER SELECTION STATUS values in §17.3 (UNREVIEWED, SELECTED, REJECTED, DEFERRED) remain the status vocabulary for a specific RESULT. A selection of a VARIANT is recorded against that VARIANT and must not be projected as an acceptance or selection status for every RESULT within it.
- Selection and deselection/change of preference are retained as traceable decisions; the current selection is a view of that history, not a reason to rewrite RESULT or QC records.

USER SELECTION and AUTHOR_ACCEPTANCE may occur at the same time, but one must never automatically generate the other.

### 31.4. AUTHOR_ACCEPTANCE applies to an exact RESULT/version

AUTHOR_ACCEPTANCE is recorded against the exact RESULT and version under consideration. It is independent of USER SELECTION, QC outcome, ASSET completeness, storage availability and usage authorization.

- A specific RESULT/version may have no author decision or multiple historical decision records.
- Acceptance, rejection, withdrawal and renewed acceptance are separate recorded decisions; later decisions do not delete or rewrite earlier ones.
- Where the RESULT content changes, the revised content is a distinct version/derived RESULT as applicable and requires its own explicit author decision. Acceptance of an earlier version does not automatically extend to changed content.
- Where the RESULT has not changed but the author reconsiders a prior decision, the new decision identifies that it concerns the same RESULT/version.
- The current AUTHOR_ACCEPTANCE state is derived from the applicable decision history and rules; the exact event schema and precedence rules remain for technical design.

AUTHOR_ACCEPTANCE does not establish production readiness, publication permission, transfer permission, manufacturing permission or commercial-use rights. Those remain subject to their own controls.

## 32. Authorship, usage rights and authorization control

### 32.1. Separate authorship, acceptance and usage authorization

Authorship/ownership, AUTHOR_ACCEPTANCE and permission to use are separate concepts. AUTHOR_ACCEPTANCE does not grant publication, transfer, manufacturing or commercial-use rights.

USAGE_AUTHORIZATION is a separate authorization record identifying the authorized subject, purpose, scope, restrictions, validity period and basis. The right to use is not inferred from access, transfer, possession of a RESULT or author acceptance. AI cannot independently grant usage rights.

### 32.2. Delegation and revocation

Usage authorization is not transferable or delegable by default. Delegation requires an explicit basis and records the granting and receiving parties, delegated scope and term. A recipient cannot receive more authority than the granting party holds. The original authorization and delegation history remain preserved.

An authorized subject may revoke an authorization through a distinct event recording actor, reason and time. Revocation stops new uses within the revoked scope. Completed operations remain in history. Dependent delegated permissions are assessed according to their basis and conditions; resumption requires a new valid authorization where required.

### 32.3. Pre-use validation and evidence

Authorization is checked immediately before actual use, not only when an operation is created. The check covers current validity, expiry, subject, purpose, scope, restrictions, original authorization and any delegated chain. A change in permissions between scheduling and execution requires a fresh check. Revoked, expired or ambiguous authority blocks use.

USAGE_AUTHORIZATION_EVIDENCE is an immutable record linked to the exact authorization/version, RESULT/version, user or acting subject, actual operation and purpose, pre-use validation result and time. Subsequent revocation does not erase the evidence of the earlier check.

The actual use is compared with the authorized purpose and scope. Use outside the permitted boundaries is blocked; a changed purpose requires a new or updated authorization. An indeterminate purpose is routed for review. The comparison result is linked to the evidence record.

The functional permission and consent principles in §36.4 (AC-01–AC-04) apply across usage authorization and consent-related checks. They do not merge RIGHT TO USE, CONSENT, GENERATION AUTHORIZATION or TECHNICAL ACCESS into one permission. Detailed cross-document reconciliation with the common consent, rights and provider-governance records remains an Open Item under §10.

## 33. Unauthorized use investigation and response

### 33.1. Detection and case lifecycle

An operation without valid authorization or outside its scope produces an UNAUTHORIZED_USAGE_DETECTED event. The event records the RESULT, subject, operation, suspected deviation and available evidence. New dependent operations may be paused pending assessment; completed operations retain their history and are assessed for consequences.

A detection is a suspicion, not an automatic finding of a confirmed violation. Final determination belongs to an authorized subject; AI may detect, correlate and analyze evidence but does not make the final administrative determination.

Each UNAUTHORIZED_USAGE_CASE has a unique ID and follows:

**OPEN → INVESTIGATING → CONFIRMED / NOT_CONFIRMED → RESOLVED → CLOSED**

The case links to the detection event, evidence, investigator and decision-maker. New evidence may reopen a closed case through a new record; prior findings and decisions are not overwritten. Closing the case does not automatically restore affected permissions or eliminate the need to assess dependencies.

### 33.2. Consequences and corrective actions

A confirmed violation does not rewrite the original RESULT. Related usage authorizations are reviewed for restriction or revocation; dependent operations and recipients are identified; new use may be blocked while consequences are assessed. The need to notify affected subjects is evaluated and recorded.

Each corrective action receives its own ID, basis, responsible subject, due date and completion criterion. Completion requires evidence, not merely an executor's declaration. Overdue actions are surfaced to the responsible subject. Mandatory safety blocks remain until required actions are completed and verified. Verification of a corrective action is separate from case closure.

### 33.3. Effectiveness and root-cause analysis

Completion of an action does not prove that the underlying problem has been resolved. A separate effectiveness check determines whether the root cause was addressed rather than only its visible symptoms. Recurrence creates a linked new action or a documented revision of the earlier approach; prior cases and action history remain intact.

ROOT_CAUSE_ANALYSIS is required for material confirmed violations and recurring problems. It distinguishes immediate cause, systemic cause and contributing factors; links conclusions to evidence; labels unconfirmed hypotheses; and uses ROOT_CAUSE_UNDETERMINED when the cause cannot be established. Findings may initiate review of requirements, models, contracts, policies or architectural decisions. Analysis does not modify source records or evidence.

## 34. Systemic impact assessment and independent review

### 34.1. Scope of systemic impact

When a root-cause analysis identifies a systemic issue, the Generator identifies potentially affected components and versions, discovers related JOB, RESULT and GENERATION PACKAGE records, assesses risks to existing outputs, determines whether new operations need a temporary scoped block, and assigns an accountable owner. The affected-object list and assessment evidence are retained.

Restrictions must be proportionate to demonstrated impact. Potential impact does not automatically mean that an object is damaged, invalid or unusable. Unaffected objects must not be restricted without a documented basis.

### 34.2. SYSTEMIC_IMPACT_ASSESSMENT

A SYSTEMIC_IMPACT_ASSESSMENT records:
- source problem and linked root-cause analysis;
- affected components, models and versions;
- potentially and actually affected JOB, RESULT and GENERATION PACKAGE objects;
- confidence/confirmation level of the impact;
- severity and likelihood of consequences;
- restrictions and the basis for their scope;
- uncertainties and missing evidence;
- accountable assessor and assessment date.

### 34.3. Revision and independent review

New evidence creates a new assessment revision; prior revisions and their evidence remain immutable. A change in impact scope triggers renewed discovery of affected objects. Lifting a restriction requires evidence that the relevant risk has been addressed; expanding a restriction requires a documented basis. New information must not be retroactively represented as if it were known in an earlier assessment.

A material systemic impact assessment is independently reviewed. The assessor cannot be the sole confirmer of their own assessment. Review covers completeness of the affected-object set, evidence for risk, and proportionality of restrictions. Disagreements are recorded separately. Material unresolved disagreement sets the assessment to REQUIRES_REVIEW; critical restrictions are not lifted until the disagreement is resolved by an authorized process. The review has its own record, responsible reviewer and evidence.

## 35. Consolidation status and implementation boundary for Q120–Q156

The decisions in this block are **AGREED at architectural level**. They do not establish that the corresponding entities, registries, workflows, cryptographic controls, authorization checks, user interfaces, integrations, tests or automated enforcement have been implemented.

The next technical-design work must reconcile these additions with the existing domain model and the companion AUTHORIZATION_CONTROL_SPECIFICATION, identify which functions can be supplied by existing ORCHESTRA infrastructure, define the required GENERATOR domain records and contracts, and produce acceptance scenarios. No duplicate execution/audit subsystem is implied: existing ORCHESTRA task, event, evidence and access-control mechanisms should be reused through explicit contracts wherever they can satisfy the requirements.

## 36. Original architectural baseline — preservation and functional mapping

The preliminary GENERATOR CORE composition recorded in DRAGA1 §103 (2026-12-25) is preserved in the companion document [GY-GY_PRINT_GENERATOR_ORIGINAL_ARCHITECTURAL_BASELINE.md](GY-GY_PRINT_GENERATOR_ORIGINAL_ARCHITECTURAL_BASELINE.md) v0.1.0. This section now records the functional mapping between that preliminary baseline and the current architecture concentrate.

### 36.1. Mapping of the twelve original modules

| Original module | Current functional representation | Mapping |
|---|---|---|
| GCC-01 REQUEST INTAKE | §§26.1, 43.2 | DIRECT |
| GCC-02 REQUEST INTERPRETER | §§26.2–26.3 | DIRECT |
| GCC-03 GENERATION SPECIFICATION | §26 | DIRECT |
| GCC-04 GENERATION PLANNER | A-06, §39.3 | DIRECT |
| GCC-05 ENGINE REGISTRY | A-05, §39.2 | DIRECT |
| GCC-06 RESOURCE MANAGER | T-01.D, ORCHESTRA, §§27.6–27.8, §39.3 | DISTRIBUTED |
| GCC-07 JOB ORCHESTRATOR | A-01, §§17, 23, 39.6, 42.11 | DISTRIBUTED |
| GCC-08 ENGINE EXECUTION GATEWAY | A-02, T-01.E, §§39.4, 39.6, 40 | DISTRIBUTED |
| GCC-09 RESULT INTAKE | A-03, §§17.3, 40.3 | DIRECT |
| GCC-10 RESULT VALIDATOR | A-08, §§17.3.5, 39.6, 42.11 | DISTRIBUTED |
| GCC-11 RESULT & ITERATION MANAGER | §§17.4, 18, 31 | TRANSFORMED |
| GCC-12 PROVENANCE & HANDOFF MANAGER | Shared PROVENANCE, A-04, §38 | TRANSFORMED |

Mapping terms:
- **DIRECT** — the original responsibility is represented by a clearly corresponding current function or section.
- **DISTRIBUTED** — the original responsibility is preserved but allocated across multiple functional responsibilities, shared mechanisms or systems.
- **TRANSFORMED** — the original grouping has been reorganized into current domain entities, lifecycle rules or cross-cutting responsibilities without losing its functional purpose.
- **MISSING** — no current functional representation has been identified.
- **UNRESOLVED** — available evidence is insufficient to determine the relationship.

The current mapping identifies no MISSING original module function. This is a functional traceability conclusion based on the original baseline and the current concentrate; it is not proof that every technical detail is specified or implemented. The companion baseline's role descriptions are orientation glosses and must not be treated as approved detailed module specifications.

### 36.2. Mapping of the three functional layers

| Original layer | Current functional allocation | Interpretation |
|---|---|---|
| CONTROL LAYER | GCC-01–GCC-05, GCC-07 and the control/planning part of GCC-06 | Request intake and interpretation, specification, planning, engine registry, resource requirements, authorization/admission and JOB/operation control |
| EXECUTION & RESULT LAYER | GCC-08–GCC-10 and the execution/resource part of GCC-06 | Engine dispatch and execution, monitoring, ATTEMPT control, result intake/registration, validation and technical quality control |
| CREATIVE CONTINUITY LAYER | GCC-11 and the creative-continuity part of GCC-12 | RESULT/VARIANT relationships, iteration, FEED/archive use, creative continuation and provenance continuity |

The original baseline did not establish a one-to-one assignment of all twelve modules to the three layers. The allocation above is the current functional interpretation: GCC-06 crosses control and execution/resource coordination; GCC-12 includes cross-cutting PROVENANCE and the cross-system HANDOFF responsibility. The layers are functional groupings, not separate products, services, deployment tiers or mandatory software boundaries.

### 36.3. Mapping of the five cross-cutting mechanisms

| Original mechanism | Current functional representation | Status |
|---|---|---|
| Identity & Correlation | T-01.A; JOB, GENERATION OPERATION, ATTEMPT, EXECUTION OPERATION, RESULT and ASSET identity/correlation | FUNCTIONALLY COVERED |
| State Management | T-01.C; lifecycle responsibilities across A-01, A-02, A-03 and independent RESULT status dimensions | FUNCTIONALLY COVERED |
| Event & History | T-01.C; §23; §40 monitoring and execution history; HANDOFF and PROVENANCE event/history | FUNCTIONALLY COVERED |
| Error & Recovery | §§40, 42; T-01.C; A-01/A-02/A-03; shared ORCHESTRA coordination where applicable | FUNCTIONALLY COVERED |
| Access & Consent | Authorization Control, rights and consent frameworks, Provider Governance, Generator Authorization Gate and common technical access enforcement; detailed principles in §36.4 | FUNCTIONALLY COVERED; COMPANION-DOCUMENT RECONCILIATION REMAINS OPEN |

These mechanisms span the functional layers; they are not additional Generator modules and do not require a separate Block 5.

### 36.4. Access & Consent — agreed functional principles AC-01–AC-04

Access & Consent is functionally covered through coordinated responsibilities. The following principles clarify the relationships; they do not merge distinct rights, permissions, consents or authorization decisions into a single record.

**AC-01 — Permission binding.** Each permission or consent is bound, as applicable, to the subject, the object/material and its exact version, the permitted action, purpose, recipient or route, validity period and limitations. GENERATION AUTHORIZATION remains a separate authorization for a specific GENERATION OPERATION.

**AC-02 — Consent-purpose separation.** The consent model distinguishes PROCESSING, EXTERNAL TRANSFER, STORAGE, REUSE and ANALYTICS / TRAINING. These are distinct purposes or modes and a consent for one does not automatically extend to another. This classification does not mean that five separate consents are always required: the applicable legal/policy basis and scenario determine whether consent is required and how it is recorded.

**AC-03 — Change and withdrawal impact.** A change or withdrawal triggers an impact assessment covering active or pending operations, source and derived materials, external providers/copies, RESULTs and further HANDOFF, publication or production. Consent withdrawal, stopping further processing, access restriction, deletion, retention expiry and legal erasure are distinct events and must not be treated as interchangeable.

**AC-04 — Verifiable evidence and history.** Each permission/consent decision has verifiable evidence identifying the subject, applicable legal/policy basis and version, object/material, decision, scope, purpose, recipient/route, validity, limitations and history. A new decision or later withdrawal does not rewrite the historical record of an earlier decision.

Four concepts remain distinct:
- **RIGHT TO USE** — a rights-based permission to use the relevant material for a defined purpose.
- **CONSENT** — a consent decision where required for a defined processing or use purpose.
- **GENERATION AUTHORIZATION** — Generator's authorization for a specific creative GENERATION OPERATION.
- **TECHNICAL ACCESS / ADMISSION** — enforcement of whether an actor or system may perform the requested action in the current technical context.

None of these concepts substitutes for another. In particular, access to a file does not establish a right to use it; consent does not itself grant copyright or other usage rights; a right to use does not authorize a particular generation operation; and a Generator authorization does not override technical access controls or provider restrictions.

### 36.5. Access & Consent responsibility boundaries

| Responsibility | Functional owner / authoritative model |
|---|---|
| Identity and subject resolution | Common identity/data architecture and applicable ORCHESTRA identity capabilities |
| Rights in material and permitted uses | Rights & Content Usage Framework and applicable rights records |
| Consent records, purpose, change, withdrawal and history | Common Data Architecture / Consent Management, including OPS-026 CONSENT_MANAGEMENT |
| External provider and route conditions | Provider Governance / AI Provider Model Supply Chain Governance |
| Authorization for a specific creative operation | Generator Authorization Control and Generator Authorization Gate |
| Shared technical access enforcement | SFW-013 / applicable common security infrastructure; ORCHESTRA coordinates or consumes relevant capabilities through its defined integration |
| RESULT provenance and onward HANDOFF checks | Generator PROVENANCE responsibilities, A-03 and A-04, using authoritative rights/consent/authorization records |

SFW-013 and applicable common security infrastructure provide technical access enforcement. ORCHESTRA coordinates or consumes relevant shared capabilities through defined integration; it is not the owner of material rights, consent decisions or Generator creative authorization. Generator remains responsible for checking the authorization required for its specific creative operation.

### 36.6. Cross-system functional boundaries

| System / domain | Primary responsibility | Boundary with Generator |
|---|---|---|
| GY-GY PRINT GENERATOR | Creative content generation, specification, planning, execution lifecycle, RESULT/VARIANT management and creative continuity | Owns the creative task and operation-specific generation authorization |
| ORCHESTRA | Shared club-wide coordination, external environment, resource and integration coordination | Supplies/coordinates shared capabilities; does not absorb Generator creative logic or grant creative authorization |
| PRINT Object | Identity, versions, authorship, provenance, rights and lifecycle of print-related objects | Generator provides/consumes linked materials and provenance; PRINT Object remains authoritative for its object-domain responsibilities |
| GY-GY EDITOR | Manual editing, objects/layers and project preparation | Receives exact RESULT/material references and applicable provenance; does not replace Generator generation lifecycle |
| PRINT CORE | Print-specific workflow, storage and production handoff | Receives approved/authorized print materials under its own workflow and contracts |
| THE PRINT PARLOUR | Catalogue, review and publication | Publication/review decisions remain in that domain; Generator output or user selection alone does not publish |
| ATELIER | Product configuration and manufacturing | Consumes eligible designs/materials under product and manufacturing rules; does not grant rights or author acceptance |
| External GENERATION ENGINE providers | Assigned execution under the applicable GENERATION ENGINE CONTRACT and provider conditions | Execute only the admitted operation and permitted inputs; do not own Generator task or authorization decisions |

Mandatory boundary rules:

1. Generator retains ownership of its creative task, GENERATION SPECIFICATION, GENERATION OPERATION lifecycle and creative-continuity decisions.
2. ORCHESTRA coordinates shared environment, external connections and resources; it does not grant rights, consent or Generator creative authorization.
3. PRINT Object's identity, version, authorship, provenance, rights and lifecycle responsibilities are not duplicated as a parallel Generator ownership registry.
4. EDITOR's manual editing and project-preparation responsibilities remain distinct from Generator generation and iteration.
5. PRINT CORE owns print-specific workflow and handoff; Generator does not claim production completion merely because a RESULT was generated or selected.
6. THE PRINT PARLOUR owns catalogue/review/publication decisions; no Generator status implies publication.
7. ATELIER owns product configuration/manufacturing decisions; receipt of a design does not itself authorize manufacture.
8. External engines execute only within the assigned contract, permitted route, input rights/consent, and operation-specific authorization.

The referenced PRINT Object and THE PRINT PARLOUR architecture documents are currently marked **Architectural Draft — For Review**. Their inclusion here records functional boundaries only and does not declare those companion architectures approved. Technical interface contracts, acknowledgements, failure semantics and acceptance tests remain open under §10.

### 36.7. Canonical Generator–ORCHESTRA interface

**Canonical functional name: GENERATOR–ORCHESTRA SYSTEM CONNECTION INTERFACE.**

The interface connects the Generator's task and execution requirements with ORCHESTRA's coordination of the shared external environment, resources and relevant integration capabilities.

- Generator defines the creative task, required execution configuration, operation-specific authorization and expected functional outcome.
- ORCHESTRA coordinates the relevant external environment, resources, connections and shared capabilities in response to the Generator's task requirements.
- ORCHESTRA does not determine artistic intent, grant usage rights or consent, or replace Generator Authorization Control.
- Generator does not take over ORCHESTRA's club-wide external-environment and shared-resource coordination.
- This system-level interface is distinct from GENERATION ENGINE CONTRACT, which governs Generator interaction with an execution engine.

The name and functional responsibility boundary are agreed. The term does not imply a deployed software component or settle API/protocol, schemas, transport, authentication, acknowledgements, versioning, failure handling or implementation; those remain technical-design work listed in §10.

### 36.8. Mapping conclusion and Stage 2 status

The original twelve-module composition is functionally represented in the current architecture concentrate. The three original layers have a documented current functional allocation, and all five cross-cutting mechanisms have functional representation. GCC-06 and GCC-12 are intentionally distributed across functional responsibilities; GCC-11 is represented through the current RESULT, VARIANT and creative-continuity model.

Access & Consent is functionally closed at the agreed architectural level through AC-01–AC-04 and the responsibility boundaries above. Its companion-document synchronization, policy/legal procedures and technical enforcement details remain open work. No separate standalone Block 5 is justified by the current mapping: the identified residuals are cross-document alignment, interface contracts and technical design, not an uncovered Generator functional domain.

Stage 2 consolidation status:
- **S2-01 — FUNCTIONALLY CLOSED:** mapping of twelve modules, three layers and five mechanisms recorded.
- **S2-02 — FUNCTIONAL PRINCIPLES AGREED AND KEY EXTRACT CROSS-REFERENCES INCORPORATED:** companion-document reconciliation and technical design remain open.
- **S2-03 — FUNCTIONALLY DEFINED:** cross-system responsibilities and boundaries recorded; technical contracts and acknowledgement semantics remain open.
- **S2-04 — FUNCTIONALLY AGREED:** canonical interface name and responsibility boundary recorded; technical interface design remains open.

This mapping is based on targeted comparison of the preserved original baseline and the current Extract, together with the reviewed architecture references. It is not a claim of complete sequential DRAGA1 review, complete companion-document synchronization, technical design completion, implementation, testing or operational readiness. Stage 2 remains in progress until the remaining architecture-document reconciliation and integrated-document review are completed. Stage 3 functional specification remains a separate subsequent phase.

## 37. Execution coordination and resource management — T-01.D

The functional model for dependencies between GENERATION OPERATIONs, dependency evaluation and grouping, execution admission, admission validity, concurrent execution, resource locks, deadlock detection/resolution, resource fairness, capacity, usage accounting and limits, release, leases, recovery and reconciliation is recorded in the companion [GENERATOR_EXECUTION_COORDINATION_FUNCTIONAL_MODEL.md](GENERATOR_EXECUTION_COORDINATION_FUNCTIONAL_MODEL.md) v0.1.0.

**Decision status:** T-01.D-01–T-01.D-21 — AGREED at functional architectural level.

This model extends the shared DEPENDENCY architecture to GENERATION OPERATIONs and defines Generator-specific coordination requirements. It does not replace the existing authorization model or imply a duplicate ORCHESTRA task/event/audit subsystem. Physical data structures, APIs, algorithms, integration contracts and acceptance tests remain technical-design work. No implementation or operational readiness is claimed.


## 38. Functional block A-04 — HANDOFF MANAGER

**Status:** AGREED at functional architectural level.  
**Source baseline:** DRAGA1 §§111.4, 116–122, including HANDOFF PROVENANCE, destination-specific contracts, execution and delivery control, receipt and reconciliation, closure, and exception/dispute management.  
**Consolidation:** This section consolidates the A-04 functional responsibility and GCC-12 material. It does not claim that the technical model, interfaces, state machines, implementation, or tests are complete.

### 38.1. Purpose and responsibility boundary

**HANDOFF MANAGER (A-04)** is an internal functional responsibility of GENERATOR CORE that governs the authorized transfer of registered RESULTs and associated materials to internal and external systems or recipients.

A-04 governs the subject-matter lifecycle of a HANDOFF:
- identifying the sender, recipient, purpose, direction, and applicable authority;
- defining and freezing the transfer package;
- selecting and applying the recipient-specific HANDOFF CONTRACT;
- validating permissions, conditions, compatibility, and approvals;
- authorizing and controlling transfer execution;
- recording delivery, receipt, and integrity evidence;
- managing recipient acceptance, rejection, clarification, and correction;
- reconciling partial, delayed, duplicated, or conflicting outcomes;
- closing the HANDOFF under its applicable conditions;
- handling exceptions, disputes, appeals, escalation, audit, and learning.

A-04 is a functional responsibility, not a requirement for a separately deployed service or microservice. Its implementation may be an internal module or a coordinated set of components.

A-04 does not replace:
- T-01.A universal identity, ownership, relationship, foreign-key, and correlation mechanisms;

A-04 HANDOFF permission checks must apply the AC-01–AC-04 principles in §36.4 to the exact material and version, action, purpose, recipient/route, validity and limitations. A HANDOFF approval is not a substitute for underlying rights, required consent, Generator authorization or technical access enforcement. Changes or withdrawal require impact assessment for pending/in-flight transfers, external copies and downstream use; the applicable policy and technical procedures remain an Open Item under §10.
- T-01.B JOB, ATTEMPT, RESULT, ASSET, and storage responsibilities;
- T-01.C generic event, state, history, and recovery mechanisms;
- T-01.D shared dependency, execution-admission, and resource coordination;
- T-01.E ENGINE interaction;
- the separate production responsibilities of PRINT CORE or the receiving system.

Transfer does not itself change ownership, grant usage rights, authorize publication or manufacture, or establish recipient acceptance. The source RESULT and its exact revision remain unchanged.

### 38.2. Functional areas within A-04

A-04 is organized into the following functional areas. These are responsibility boundaries, not mandatory deployment units.

| Area | Name | Responsibility |
|---|---|---|
| A-04.1 | HANDOFF CORE | HANDOFF identity and purpose, sender/recipient, authority, MANIFEST, permissions, lifecycle |
| A-04.2 | HANDOFF CONTRACT MANAGEMENT | Destination-specific contracts, versions, applicability, compatibility, inheritance, approval, testing |
| A-04.3 | EXECUTION & DELIVERY CONTROL | Final preflight, execution authorization, attempts, channels, retries, queues, resources, delivery control |
| A-04.4 | RECEIPT & RECONCILIATION | Receipt confirmation, evidence validation, completeness, integrity, duplicate detection, discrepancy reconciliation |
| A-04.5 | ACCEPTANCE & CLOSURE | Component and package acceptance, rejection, correction, redelivery, closure conditions |
| A-04.6 | EXCEPTION & DISPUTE MANAGEMENT | Exception and dispute cases, containment, investigation, decisions, appeal, escalation, independent verification |
| A-04.7 | GOVERNANCE & KNOWLEDGE | Audit, reporting, metrics, trends, lessons learned, prevention, governance review |

### 38.3. Core HANDOFF records and package identity

The functional model distinguishes at least:
- **HANDOFF** — one governed transfer to a defined recipient for a defined purpose;
- **HANDOFF MANIFEST** — the immutable declaration of the exact package contents and revisions for that HANDOFF;
- **HANDOFF CONTRACT** — the versioned recipient-specific requirements applicable to the transfer;
- **CONTRACT SELECTION TRACE** — the recorded basis for selecting the applicable contract version;
- **HANDOFF EXECUTION** — a record of one execution of the transfer;
- **HANDOFF ATTEMPT** — a distinct attempt within the execution/delivery process;
- **RECEIPT CONFIRMATION** and **RECEIPT EVIDENCE** — recipient confirmation and the evidence supporting it;
- **COMPONENT ACCEPTANCE** — an acceptance outcome for an individual package component;
- **RECONCILIATION RECORD** — a record of comparing sender and recipient facts and resolving discrepancies;
- **HANDOFF EXCEPTION** and **HANDOFF DISPUTE** — separately identifiable controlled problem processes;
- **HANDOFF CLOSURE RECORD** — evidence that applicable closure conditions were met.

The HANDOFF MANIFEST identifies the exact assets/materials and versions included in the transfer. It is not interchangeable with an expected-output manifest or other manifest owned by T-01.B. Once the transfer package is committed for execution, changes to its contents require a separately controlled revision or new HANDOFF as defined by the technical model; historical evidence must not be silently rewritten.

The exact cardinality between RESULT and HANDOFF remains unresolved. The provisional working assumption is that one RESULT may be referenced by zero or more HANDOFFs, but this is not yet an approved physical or logical cardinality decision.

### 38.4. Destination-specific HANDOFF CONTRACTS

Each receiving destination uses a versioned HANDOFF CONTRACT defining, as applicable:
- accepted object types, formats, metadata, and required components;
- mandatory, recommended, conditional, and non-applicable requirements;
- compatibility with the recipient's version and configuration;
- transfer protocol, acknowledgement, integrity, and error handling;
- permitted usage, access, retention, and confidentiality conditions;
- recipient acceptance criteria and correction requirements;
- deadlines, notifications, escalation, and approval requirements.

A HANDOFF binds to the exact contract version used for its validation and execution. Later contract changes do not silently rewrite an existing HANDOFF, MANIFEST, or historical evidence.

Contract lifecycle states recorded in the source model are DRAFT, UNDER_REVIEW, APPROVED, ACTIVE, SUSPENDED, and RETIRED. Only an ACTIVE contract may be selected for a new HANDOFF. Contract inheritance and overrides must be explicit, auditable, and must not weaken security, access, or usage-right restrictions.

Automatic contract selection is allowed only when the applicable choice is unambiguous. The selection trace records the selected contract and version and the basis for selection. A CONTRACT PRECHECK is advisory/preparatory: it does not create a HANDOFF, authorize a transfer, or replace the mandatory recheck immediately before actual execution.

Changes to a contract require impact assessment for pending and in-flight HANDOFFs, controlled notifications, and a defined treatment of recipient responses. Silence is not consent. Role and authority checks, separation of duties, independent approvals where required, approval rejection, and approval withdrawal remain explicit.

**Open:** APPROVAL EXPIRATION remains unresolved in the source material. The source uses identifier 1.151 for this issue in §118 and also uses 1.151 for an execution-authorization item in §119. The duplicate identifier must be normalized during source-register maintenance; the two subjects must not be conflated.

### 38.5. Execution and delivery control

A-04 governs the HANDOFF-specific execution and delivery lifecycle. It validates the conditions for each actual launch, records execution and attempt history, coordinates delivery-specific operations, and verifies execution outcomes.

A-04 reuses shared execution coordination mechanisms defined in T-01.D. It does not create a second dependency engine, admission framework, resource manager, event infrastructure, or generic execution scheduler.

#### 38.5.1. Final execution admission

Before each actual HANDOFF execution launch, A-04 verifies:

- the current HANDOFF lifecycle state;
- the exact applicable HANDOFF CONTRACT version;
- the identity and authority of the initiating actor;
- all mandatory approvals and their current validity;
- package and MANIFEST readiness;
- permissions, usage restrictions, and recipient compatibility;
- required dependencies and their current evaluations;
- availability of required resources;
- the absence of blocking conditions, unresolved integrity issues, or conflicting execution outcomes.

The validation result is recorded with its timestamp, responsible actor or system component, applicable contract and package versions, decision basis, and identified blocking conditions.

A previous successful precheck does not replace the mandatory revalidation immediately before actual execution.

An execution is not admitted when a mandatory condition is FAILED, UNKNOWN, expired, revoked, or otherwise insufficiently evidenced.

The A-04 execution admission decision is HANDOFF-specific. Shared dependency evaluation, admission infrastructure, and resource coordination remain governed by T-01.D.

#### 38.5.2. HANDOFF EXECUTION and HANDOFF ATTEMPT

The functional model distinguishes:

- **HANDOFF EXECUTION** — an identifiable record of an actual execution launch within the HANDOFF delivery lifecycle;
- **HANDOFF ATTEMPT** — an identifiable attempt associated with execution, retry, or resumption, retaining its own outcome and causal history.

Each actual launch must be traceable to its HANDOFF, exact MANIFEST and CONTRACT versions, initiating actor, authorization basis, execution channel, and relevant attempt history.

A retry or resumption is never represented by silently reopening or overwriting an earlier execution record.

The relationship and cardinality between HANDOFF EXECUTION and HANDOFF ATTEMPT remain subject to technical design. The functional model requires distinct identities, causal links, and complete history, but does not prematurely impose an unapproved physical schema or cardinality.

A new execution launch must have a valid execution basis. It must not be initiated merely because a previous acknowledgement or response is missing.

#### 38.5.3. Execution lifecycle and unknown outcomes

The source functional execution states are:

- PENDING;
- AUTHORIZED;
- RUNNING;
- SUCCEEDED;
- FAILED;
- CANCELLED;
- INTERRUPTED.

State transitions are controlled, justified, and retained in history.

The following conditions remain distinct:

- execution timeout;
- interruption;
- confirmed failure;
- cancellation;
- successful execution;
- unknown execution outcome.

TIMEOUT does not automatically mean FAILED. A missing response does not prove that the operation did not occur.

When an outcome is UNKNOWN, A-04 initiates controlled verification and reconciliation before a potentially duplicative launch.

The record preserves, as applicable:

- the last confirmed execution stage;
- the last confirmed operation;
- outstanding and completed operations;
- known side effects;
- unresolved operation outcomes;
- resource and channel state;
- evidence required for safe recovery.

Confirmed operations must not be repeated as if they had never occurred.

Resumption is allowed only after the applicable state, authorization, dependencies, and execution safety have been re-evaluated. The resumed activity receives a distinct traceable execution/attempt record linked to the earlier history.

#### 38.5.4. Package integrity, duplicate prevention, and dependencies

Execution control verifies correspondence between the authorized HANDOFF package and the data actually submitted for transfer.

Checks include:

- exact MANIFEST and component versions;
- component identity and completeness;
- integrity evidence and checksums or equivalent verification;
- absence of unauthorized modification or substitution;
- recipient and destination correspondence;
- applicable dependency and ordering conditions.

Duplicate detection considers, as applicable, HANDOFF identity, package/MANIFEST identity and version, recipient, operation context, and execution/attempt history.

A potentially duplicated request is not automatically treated as a new authorized transfer. Its relationship to earlier executions and their outcomes must first be established.

A new legitimate attempt after a confirmed failure or authorized recovery remains separately identifiable.

Dependency evaluation and dependency-group semantics are supplied by T-01.D. A-04 applies the resulting dependency conditions to HANDOFF execution and records the relevant evaluation references. It must not independently redefine the shared dependency taxonomy.

A dependent operation may start only when its required conditions are satisfied. UNKNOWN or unresolved mandatory dependencies block admission.

#### 38.5.5. Parallel execution and resource coordination

Parallel execution is permitted only where the relevant operations are independent and compatible with the HANDOFF contract, package integrity, dependencies, recipient constraints, and applicable permissions.

A-04 prevents conflicting delivery operations from producing inconsistent package versions, duplicate acceptance outcomes, or incompatible modifications.

Shared resource coordination is provided through T-01.D, including:

- resource availability and capacity;
- reservations and actual consumption;
- RESOURCE LOCK and RESOURCE LEASE;
- concurrent allocation and conflict prevention;
- DEADLOCK detection and controlled resolution;
- resource fairness and starvation detection;
- release, recovery, and reconciliation.

A-04 supplies HANDOFF-specific resource requirements and applies the shared coordination decisions. It does not create a second resource ledger or independent lock/lease lifecycle.

Unknown resource use is not treated as confirmed release or free capacity.

#### 38.5.6. Priorities, execution queue, and retry policy

HANDOFF and its individual delivery operations may have separately recorded priorities.

Priority assignment may consider urgency, criticality, contractual deadlines, dependencies, recipient constraints, and operational risk.

Priority does not:

- bypass authorization or mandatory approvals;
- override unresolved integrity or security conditions;
- bypass mandatory dependencies;
- authorize unsafe parallel execution;
- automatically interrupt an active execution.

Priority changes record the previous and new values, responsible actor, timestamp, and reason.

The HANDOFF execution queue records, as applicable:

- HANDOFF and operation identity;
- priority and time of admission to the queue;
- current readiness and blocking conditions;
- dependency evaluation references;
- resource availability;
- queue position or ordering basis;
- changes, suspension, removal, and re-entry;
- the reason and actor/system responsible for each change.

Before an item leaves the queue for actual execution, its mandatory conditions are re-evaluated.

Queue residence does not itself constitute authorization to execute.

The queue policy must provide visibility into prolonged waiting and prevent indefinite starvation. Resource fairness and resource-allocation behavior remain governed by T-01.D.

The retry policy defines, as applicable:

- retry eligibility by failure category;
- maximum permitted attempts;
- retry intervals and backoff conditions;
- conditions requiring renewed authorization;
- treatment of partially completed operations;
- handling of UNKNOWN outcomes;
- idempotency and duplicate-prevention requirements;
- conditions requiring human review or intervention.

A retry is not justified by timeout or missing acknowledgement alone.

Confirmed operations are not repeated without a valid and recorded basis. Every retry or resumption retains its own identity and links to the preceding execution/attempt history.

Exact retry limits, intervals, algorithms, and transaction boundaries remain technical-design work.

#### 38.5.7. Execution error classification and root-cause analysis

A-04 uses the following HANDOFF execution error categories:

- **TRANSIENT** — a temporary condition that may permit a controlled retry after revalidation;
- **PERMANENT** — a condition not expected to be resolved by an ordinary retry;
- **CONFIGURATION** — an invalid or incompatible configuration;
- **AUTHORIZATION** — missing, invalid, expired, or revoked authority or approval;
- **INTEGRITY** — corruption, mismatch, unauthorized modification, or failed integrity verification;
- **DEPENDENCY** — an unmet, failed, or unresolved prerequisite;
- **RESOURCE** — unavailable, insufficient, conflicting, or unreconciled resources;
- **UNKNOWN** — the cause has not yet been established.

The category influences the permitted response but does not itself establish the root cause or authorize a retry.

ROOT CAUSE ANALYSIS links the observed error to the exact HANDOFF, execution, attempt, operation, package version, and relevant evidence.

It distinguishes:

- confirmed root cause;
- contributing factors;
- observed symptoms;
- unverified explanations or hypotheses;
- unresolved cause.

Diagnostic conclusions identify their evidence and confidence/verification status. An unconfirmed hypothesis must not be presented as an established cause.

Corrective actions are recorded separately from diagnosis. Their execution does not by itself prove that the cause has been eliminated.

Where required by the applicable governance rules, critical root-cause conclusions and corrective actions receive independent human verification.

#### 38.5.8. Execution event log, monitoring, and notifications

A-04 requires a HANDOFF-specific execution view over the shared EVENT / HISTORY mechanisms.

The relevant event history must permit reconstruction of:

- execution and attempt creation;
- admission and authorization decisions;
- execution state transitions;
- operation starts, completions, and outcomes;
- retries, resumptions, cancellations, and interruptions;
- errors, blocking conditions, and their resolution;
- priority and queue changes;
- dependency and resource coordination outcomes;
- delivery-channel changes;
- correction and redelivery;
- actions performed by participants and automated components.

Each event retains its identity, timestamp, source, relevant HANDOFF and execution/attempt references, and supporting evidence where applicable.

The shared event/history architecture remains authoritative for generic event identity, integrity, and retention mechanisms. A-04 supplies the domain-specific meaning and relationships of HANDOFF execution events.

EXECUTION MONITORING provides authorized participants with visibility into, as applicable:

- current HANDOFF and execution status;
- active and waiting operations;
- progress and last confirmed stage;
- outstanding dependencies;
- queue and priority state;
- resource availability and relevant conflicts;
- errors, warnings, and blocking conditions;
- timeout and deadline deviations;
- unresolved and unknown outcomes.

Monitoring is observational. Viewing a status does not grant authority to alter execution, retry, cancel, or release resources.

EXECUTION EVENT NOTIFICATIONS may be triggered by critical errors, interruption, timeout, prolonged waiting, blocking conditions, resource conflicts, successful execution, or a required human decision.

Notification rules respect participant roles, authority, relevance, and urgency.

The following events are distinct and must not be inferred from one another:

- notification created;
- notification sent;
- notification delivered;
- notification received;
- notification acknowledged;
- required response recorded.

Sending a notification does not prove receipt or acknowledgement. Silence is not consent or approval.

#### 38.5.9. Completion, correction, and redelivery

Before execution is considered successfully completed, A-04 verifies:

- completion of mandatory operations and dependencies;
- correspondence of the resulting package to the applicable HANDOFF MANIFEST;
- required integrity checks;
- presence of mandatory results and evidence;
- absence of unresolved critical errors or blocking conditions;
- compliance with the applicable HANDOFF CONTRACT.

Execution success, technical delivery, recipient receipt, integrity verification, recipient acceptance, and HANDOFF closure remain separate outcomes.

Where a recipient rejects a result or requests correction, the original result, package version, execution history, and rejection evidence remain preserved.

A corrected result or component receives a new version/identity as applicable, is linked to the original and the reason for correction, and is subject to renewed contract and integrity checks.

Redelivery is represented by a separate controlled delivery record and does not overwrite the original delivery or acceptance outcome.

The applicable component-level and package-level acceptance rules remain governed by §38.7.

#### 38.5.10. Responsibility boundary and implementation status

A-04 owns the HANDOFF-specific execution and delivery requirements, including recipient context, contract application, execution records, delivery attempts, delivery outcomes, and correction/redelivery control.

T-01.D owns shared dependency evaluation, admission coordination, concurrency, and resource coordination.

T-01.C owns shared EVENT, STATE, HISTORY, and recovery mechanisms.

T-01.E governs ENGINE request/response interaction and does not replace HANDOFF delivery to recipient systems.

The functional requirements in this subsection do not imply that execution queues, retry algorithms, event adapters, monitoring interfaces, or technical state machines have already been implemented.

Their physical schemas, interfaces, transaction boundaries, operational policies, and executable tests remain subject to technical design and validation.

### 38.6. Receipt, integrity, and reconciliation

Technical delivery, recipient receipt, receipt completeness, integrity verification, acceptance, and HANDOFF closure are separate facts and control outcomes.

Receipt and reconciliation cover:

**1. Recipient receipt confirmation**
- Confirmation is bound to the exact HANDOFF, MANIFEST version, component identity/version, delivery attempt, and recipient.
- System-generated acknowledgement and human acknowledgement are distinct evidence types.
- SENT, DELIVERED, RECEIVED, and ACCEPTED are separate states and must not be inferred from one another.
- A delivery-channel acknowledgement does not by itself prove that the intended recipient received the complete package.

**2. Receipt evidence validation**
- Validate the identity and authenticity of the evidence source, its authority, timestamp, integrity, and association with the exact HANDOFF and relevant component/version.
- Detect expired, duplicated, conflicting, replayed, or otherwise invalid evidence.
- Invalid or insufficient evidence cannot establish confirmed receipt.

**3. Receipt acknowledgement timeout**
- The applicable HANDOFF contract defines the expected acknowledgement period or the policy used to determine it.
- Expiration of that period creates a distinct RECEIPT_TIMEOUT condition.
- RECEIPT_TIMEOUT means that the required confirmation has not been obtained within the applicable period; it does not mean receipt, rejection, or delivery failure.
- Timeout may trigger notification, escalation, or a controlled confirmation-retrieval request.
- A new delivery attempt must not be initiated solely because acknowledgement is late or absent; the previous attempt must first be reconciled.

**4. Receipt completeness and partial receipt**
- The applicable contract and MANIFEST determine which receipt confirmations and components are mandatory.
- Completeness is checked against that exact requirement set.
- RECEIVED must not be assigned as a complete HANDOFF receipt while mandatory confirmations or components remain missing.
- Each arrived component may be registered independently, with its identity, version, source, timestamp, integrity result, and relationship to the HANDOFF.
- Partial receipt is not partial acceptance and does not establish permission to use or process the received components.

**5. Component integrity**
- Verify component identity, version, size where applicable, checksum or equivalent integrity evidence, and correspondence to the MANIFEST.
- Detect corruption, unauthorized modification, substitution, and version mismatch.
- Isolate affected components without invalidating unrelated components that have independently passed verification.
- Reacquisition or replacement should target affected components where technically and contractually possible.
- Original records and evidence remain preserved.

**6. Duplicate and ordering/dependency control**
- Distinguish an identical repeated arrival from a new version or a conflicting component.
- Identical repeated arrivals must not create duplicate receipt or acceptance records.
- Conflicting versions are referred to reconciliation; they must not be silently selected or overwritten.
- Validate declared component dependencies and required processing order.
- Independent components may be received in any order; dependent components remain pending until their prerequisites are satisfied.
- Actual arrival order and all relevant dependency decisions remain traceable.

**7. Source authentication and access control**
- Authenticate the source and relevant participants, verify their authority for the exact HANDOFF and action, and preserve the result.
- Distinguish permission to view, inspect, modify, confirm receipt, accept, release from quarantine, and resolve a dispute.
- Unauthorized access or modification is blocked and recorded.
- Authority changes, delegation, expiry, and revocation are traceable.

**8. Quarantine and controlled disposition**
- Suspicious, corrupted, unauthorized, mismatched, or otherwise untrusted components are isolated from ordinary processing.
- Quarantine preserves the original material, its identity, evidence, and reason for isolation.
- Authorized disposition decisions are distinct:
  RELEASE, REJECT, RETURN_TO_SENDER, REPLACE, and RETAIN_FOR_REVIEW.
- Each disposition records the decision-maker, authority, time, reason, evidence, affected component/version, and resulting status.
- Release requires successful completion of the applicable checks; quarantine itself does not imply rejection.

**9. Sender/recipient reconciliation**
- Compare sender-side and recipient-side statuses and the evidence supporting each status.
- Preserve conflicting, missing, delayed, or uncertain information as such.
- Assign an accountable reconciliation owner and applicable deadline.
- Separate technical investigation, evidence validation, and authorized final decision according to the applicable authority model.
- No participant may silently rewrite the original sender or recipient record to remove a discrepancy.

**10. Reconciliation report**
- A completed reconciliation produces a separate, identifiable and versioned reconciliation report.
- The report includes the HANDOFF and MANIFEST identity/version, original sender and recipient statuses, relevant components and attempts, evidence references, discrepancies, checks performed, findings, decisions and reasons, responsible participants, unresolved questions, limitations, and resulting status.
- The original report remains immutable. Reopening or correcting reconciliation creates a linked new record/version and preserves the earlier report and its conclusions.

**11. Deadlines, evidence retention, and reopening**
- Receipt and reconciliation deadlines, reminders, overdue conditions, escalation, and permitted extensions are recorded.
- Evidence is retained according to the applicable retention policy and remains linked to the HANDOFF and reconciliation history.
- Reconciliation may be reopened when new material evidence or a significant error justifies review.
- Reopening requires documented grounds and appropriate authority; it does not erase or silently replace the earlier outcome.

**12. Anomaly detection and channel reliability**
- Analyze recurring delays, timeouts, integrity failures, duplicate arrivals, status conflicts, and synchronization problems.
- Channel reliability assessments identify the observation period, data volume, source indicators, calculation method, and limitations.
- Missing observations must not be treated as proof of poor reliability.
- Comparative channel analysis uses common criteria and sufficiently comparable periods and workloads; relevant speed, stability, compatibility, cost, recovery, and security constraints are disclosed.
- Analytics may recommend corrective action but do not independently change authorization or block a channel.

**13. Failover, testing, and failback**
- Backup channels have defined readiness, compatibility, authentication, authorization, and integrity requirements.
- Failover must preserve HANDOFF scope, MANIFEST identity, attempt history, and authorization conditions.
- A channel change that materially changes the authorized HANDOFF terms requires the applicable renewed authorization.
- Backup-channel testing is performed without creating a real receipt or changing real HANDOFF delivery/acceptance statuses.
- Failback is controlled and verifies that the primary channel is stable and that active operations, queued work, evidence, and history remain consistent.
- Repeated uncontrolled switching (flapping), loss, and duplicate execution must be prevented.

**14. Core invariants**
- UNKNOWN is not FAILED, DELIVERED, RECEIVED, or ACCEPTED.
- Partial receipt is not partial acceptance.
- Receipt is not acceptance.
- Acceptance is not HANDOFF closure.
- Absence of acknowledgement is not proof of non-delivery.
- A retry is not justified by timeout alone.
- Original evidence and event history are not silently overwritten.
- Reconciliation and disposition decisions require the applicable authority and traceable evidence.

### 38.7. Acceptance, partial acceptance, correction, and closure

Acceptance is assessed against the exact HANDOFF CONTRACT and exact MANIFEST/package version. The model distinguishes package-level status from component-level outcomes.

The proposed component outcomes are:
- PENDING_ACCEPTANCE;
- ACCEPTED;
- REJECTED;
- CORRECTION_REQUIRED.

The overall HANDOFF may reflect PARTIALLY_ACCEPTED when some components are accepted and other components remain rejected, correction-required, or pending. The overall status is not a substitute for the component records.

**Decision 1.173 — PARTIAL DELIVERY ACCEPTANCE: AGREED.**

Partial acceptance is permitted only when all of the following hold:
1. the applicable HANDOFF CONTRACT explicitly permits independent component acceptance;
2. the components are independently acceptable under the contract, or their required dependencies have been satisfied;
3. the recipient and accepting actor have the required authority;
4. every outcome is linked to the exact HANDOFF and MANIFEST version;
5. accepted and unresolved components remain separately identifiable.

When partial acceptance is permitted:
- accepted components retain their accepted status and are not resent solely because another component was rejected;
- rejected components are linked to reasons and supporting evidence;
- only affected components are corrected and redelivered where the contract permits;
- a corrected component is a new version/record linked to the earlier component; the original is preserved;
- the system separately evaluates overall HANDOFF completion.

When the contract requires an indivisible package, partial acceptance is not permitted. Partial receipt or component-level integrity results may still be recorded, but they do not establish acceptance of the package.

**PARTIALLY_ACCEPTED does not mean HANDOFF_CLOSED.** Closure requires all mandatory components and obligations to be resolved, or an explicitly authorized partial-closure path where the contract permits it. Closure also considers access and usage conditions, outstanding corrections, unresolved exceptions/disputes, notifications, retention, and required evidence.

**Recipient rejection reason categories.**

A recipient rejection or correction request is linked to one or more explicit reason categories:

- **CONTENT_MISMATCH** — delivered content does not correspond to the agreed content or purpose;
- **INCOMPLETE_DELIVERY** — one or more mandatory components or required elements are missing;
- **INTEGRITY_FAILURE** — integrity verification failed or the delivered material was corrupted or altered;
- **CONTRACT_NONCOMPLIANCE** — the delivered result does not satisfy an applicable HANDOFF CONTRACT requirement;
- **FORMAT_MISMATCH** — the delivered format is unsupported or incompatible with the receiving destination;
- **QUALITY_FAILURE** — the result does not satisfy the applicable quality or acceptance criteria;
- **OTHER** — another reason requiring an explicit explanation.

The rejection record identifies the exact HANDOFF, MANIFEST/package version, affected component or package, recipient decision-maker, timestamp, reason category, explanation, and supporting evidence where available.

Multiple reason categories may be recorded when independently justified.

A reason category is not itself a correction instruction or authorization for redelivery. The required corrective action and its authorization are recorded separately.

The original rejection remains immutable. A subsequent clarification, revised assessment, or withdrawal is a new linked event.

### 38.8. Exception, dispute, closure, knowledge, and governance management

A HANDOFF exception is registered, classified, assigned severity and urgency, and linked to affected HANDOFF objects and evidence. The process covers accountable ownership, investigation, root-cause analysis, containment, resolution planning, controlled execution, independent verification, reopening, recurrence, and closure.

A HANDOFF dispute is a distinct process covering registration, evidence, review, decision, appeal, closure, cross-impact, escalation, deadlines, communications, and an auditable decision trail. EXCEPTION, DISPUTE, and APPEAL retain separate identities, authorities, histories, and closure criteria.

Escalation does not itself make the substantive decision. Investigation, corrective-action execution, independent verification, and dispute decision authority must be distinguishable where separation of duties is required. AI may support analysis and recommendations but does not grant authorization, make binding governance decisions, or impose or lift restrictions.

HANDOFF closure, EXCEPTION resolution, and DISPUTE closure are independent lifecycle outcomes. An unresolved exception or dispute blocks HANDOFF closure where mandatory contract conditions or obligations remain unsatisfied. It may remain open after HANDOFF closure only where the applicable contract permits this and an authorized decision records the disposition, residual obligations, responsible owner, and required follow-up.

**Exception ownership and investigation.** Each exception has a unique identity, HANDOFF/step linkage, accountable owner, responsibility scope, assignment history, investigation record, evidence, and distinction between confirmed root cause, contributing factors, and hypotheses. An undetermined cause remains explicitly undetermined.

**Resolution planning and verification.** Resolution plans identify cause linkage, temporary and permanent measures, owners, authority, sequence, dependencies, risks, success criteria, and required evidence. Execution is recorded separately from verification. Verification records the verifier, evidence, criteria, and outcome: PASS, PARTIAL, FAIL, or RESOLUTION_VERIFICATION_PENDING. Completion of actions alone does not establish resolution.

**Dispute evidence and decision integrity.** Evidence is individually identified and linked to the disputed position, source, author, acquisition time/context, integrity/provenance, and relevant version. VERIFIED, UNVERIFIED, and CONTESTED evidence states are not treated as findings of truth by themselves. Review distinguishes established facts, assertions, and hypotheses. Decisions identify the authorized decision-maker, grounds, evidence, parties' positions, actions, deadlines, and appeal route. Partial resolution is recorded explicitly; AI analysis remains advisory.

**Cross-impact, escalation, deadlines, and communications.** Related exceptions and disputes are linked without merging their identities or histories. Confirmed relationships are distinguished from hypotheses. Escalation records its grounds, target, owner transfer, evidence, acceptance/rejection, and history; escalation does not confer authority. Response, investigation, resolution, and dispute deadlines are tracked separately. Sending, delivery, receipt, and acknowledgement of communications are distinct recorded events.

**Closure, knowledge, and improvement.** Closure records preserve final status, rationale, authority, time, condition checks, evidence links, exceptions, limitations, and outstanding authorized follow-up. Lessons learned distinguish verified findings from hypotheses and retain context, limitations, sources, and exact versions. Knowledge version status is limited to CURRENT, UNDER_REVIEW, SUPERSEDED, and RETIRED. Evidence quality and context-specific reuse assessment are separate dimensions: CURRENT does not automatically mean VERIFIED or universally applicable. Knowledge conflicts are not resolved automatically; dependencies and impact are assessed against exact versions. Temporary restrictions or review holds are recorded as separate use restrictions/events, not as additional knowledge-version statuses.

Improvement recommendations use the source-defined lifecycle PROPOSED, UNDER_REVIEW, APPROVED, REJECTED, DEFERRED, IMPLEMENTED, VERIFIED. Approval and implementation authorization are distinct; implementation and effectiveness verification are distinct. If effectiveness evidence is insufficient, the item remains IMPLEMENTED and the validation result is recorded as EFFECTIVENESS_UNVERIFIED. Metrics, trends, prevention recommendations, effectiveness checks, and governance reports feed into controlled process improvement without rewriting historical records.

Governance reports identify period, version, sources, recipients, access scope, review owner, and follow-up responsibility. REPORT_ISSUED, REPORT_DELIVERED, REPORT_ACKNOWLEDGED, REPORT_REVIEWED, and REPORT_RESPONSE_RECORDED are distinct events. Receipt, acknowledgement, and agreement are not interchangeable; silence is not agreement.

**Execution error diagnosis and root-cause linkage.**

Execution error classification under §38.5.7 and HANDOFF EXCEPTION investigation under this subsection are related but distinct responsibilities.

An execution error may be classified before its root cause is known. A HANDOFF EXCEPTION is registered where the applicable exception criteria are met; not every transient execution error automatically requires a separate exception case.

Where an exception is opened, its investigation references the relevant error category, HANDOFF EXECUTION, HANDOFF ATTEMPT, operation, evidence, and diagnostic findings.

The investigation preserves the distinction between confirmed root cause, contributing factors, symptoms, and hypotheses.

A corrective action must identify the diagnosed cause or the unresolved condition it addresses, its owner, authorization, expected result, and verification criteria.

The result of corrective-action verification is recorded separately from the original error and execution outcome.

The shared governance architecture owns generic exception-governance principles, authority/delegation rules, separation-of-duties requirements, and common governance reporting. A-04 owns only the HANDOFF-specific exception/dispute case context: HANDOFF and step linkage, transfer evidence, recipient/contract impact, operational containment, delivery/reconciliation consequences, and the HANDOFF-specific actions and outcomes. A-04 must use shared governance services and records where available; it must not create a second universal exception registry, generic investigation engine, dispute authority framework, or governance reporting system. Where no shared technical service has yet been specified, the functional responsibility boundary remains as stated and the integration contract is OPEN for technical design.

### 38.9. Lifecycle summary and status distinctions

The functional lifecycle is:

**PREPARATION → MANIFEST & CONTRACT VALIDATION → AUTHORIZATION → EXECUTION & DELIVERY → RECEIPT & INTEGRITY → ACCEPTANCE (when applicable) → CLOSURE**

**RECONCILIATION** is a cross-lifecycle control, not an exclusively post-acceptance stage. It may be initiated whenever sender-side and recipient-side records, receipt evidence, integrity results, delivery attempts, acceptance outcomes, or later corrections are missing, delayed, conflicting, or otherwise require comparison. It may run before acceptance, during acceptance, after acceptance, or after closure where reopening is authorized. Its reports and decisions remain separately identified and historically preserved under §38.6.

**EXCEPTION / DISPUTE / APPEAL** are conditional control branches that may arise at the stage where their triggering conditions occur. Not every HANDOFF requires them. The applicable path is determined by the contract, package, evidence, outcome, and governing rules.

The following statuses/facts must remain distinct:
- SENT — the sender initiated the transfer;
- DELIVERED — the transfer channel or intermediary reports delivery;
- RECEIVED — the recipient confirms receipt;
- INTEGRITY_VERIFIED — applicable integrity checks passed;
- ACCEPTED — the recipient accepted the relevant component/package under the contract;
- HANDOFF_COMPLETED — the HANDOFF's completion conditions have been satisfied.

These are semantic distinctions; the exact canonical state machine and event taxonomy remain technical-design work.

### 38.10. Relationship to existing Generator and shared models

A-04 uses the shared models without duplicating them:

| Shared model | Shared responsibility retained | A-04-specific responsibility |
|---|---|---|
| T-01.A | Universal identity, ownership, relationships, foreign keys, correlation | HANDOFF-specific relationships and recipient context |
| T-01.B | JOB, ATTEMPT, RESULT, ASSET, storage, versions | HANDOFF, HANDOFF MANIFEST, transfer-package references |
| T-01.C | Generic EVENT, STATE, HISTORY, RECOVERY | HANDOFF-specific events, state semantics, reconciliation outcomes |
| T-01.D | Dependency evaluation, admission, concurrency, resource coordination | Delivery-specific execution requirements and business lifecycle |
| T-01.E | ENGINE request/response interaction | HANDOFF delivery to recipient systems; this is not ENGINE REQUEST DELIVERY |
| AUTHORIZATION CONTROL | Shared authorization policy, decision model, authority/delegation rules, and decision governance | A-04 binds and applies the current decision to the exact HANDOFF scope and performs just-in-time revalidation; A-04 does not grant, expand, or override authorization |

PROVENANCE is preserved across the transfer: the package references exact source objects and revisions, the applicable contract, execution records, receipt evidence, acceptance outcomes, corrections, and closure.
 

### 38.10.1. PROVENANCE RECORD and source-contribution model

PROVENANCE is a shared, cross-domain functional responsibility. It is not owned by A-04 and must not be duplicated as an A-04 subsystem.

Each registered RESULT receives a PROVENANCE RECORD. Each derivative material receives its own record linked to the exact source objects and revisions. Where a derivative combines multiple sources, all contributing source objects remain individually traceable. Missing information is explicitly represented as UNKNOWN, NOT_RECORDED, or NOT_APPLICABLE; absent facts must not be invented.

The record captures, as applicable:
- source-object identity and exact version/revision;
- known author/source, acquisition method, and acquisition time;
- relationship between each source and the resulting derivative;
- source-contribution role, such as primary source, composition reference, palette, individual element, or supporting material;
- material transformations that affect origin or identity;
- actor (human, AI, or system), tool/engine, time, and relevant OPERATION / ATTEMPT references;
- provenance confidence/status and linked evidence.

Contribution roles describe the nature of contribution. Artificial percentage allocation is not required. Technical micro-actions that do not affect origin or material identity need not be recorded as separate provenance transformations.

### 38.10.2. Evidence, confidence, disputes, and correction history

PROVENANCE records distinguish three related but non-interchangeable dimensions:

**1. Claim/source basis**
- **DECLARED** — information or a contribution is asserted by a participant/source and has not, by that fact alone, been independently confirmed.
- **SYSTEM_DETECTED** — information or a relationship was detected by an automated process; detection alone does not establish correctness against a primary source.

**2. Verification assessment**
- **VERIFIED** — the specific claim or relationship is supported by identified, checkable evidence and a recorded verification method.
- Where verification has not been completed or evidence is insufficient, the record remains explicitly unverified/undetermined; it must not be promoted to VERIFIED.

DECLARED and SYSTEM_DETECTED describe how a claim entered the record; VERIFIED describes its evidence-based assessment. They are therefore not mutually exclusive alternatives. A declared or system-detected claim may later be verified, while its original basis and assessment history remain preserved.

**3. Dispute state**
- **DISPUTED** — a claim is subject to a recorded conflict or challenge. This is a separate dispute flag/process state, not a verification result and not proof that the claim is false.

Each evidence item records its source, acquisition context/time, integrity where applicable, verification method, assessor/actor, and the exact claim it supports. Historical bases, assessments, evidence, and reasons for change are preserved. A status must not be upgraded without supporting evidence.

The evidence labels **VERIFIED / UNVERIFIED / CONTESTED** used in §38.8 describe the assessment of evidence submitted within an EXCEPTION or DISPUTE process. They do not replace the PROVENANCE claim-basis and verification dimensions above: CONTESTED means that the evidence item or its interpretation is challenged in that process, while DISPUTED identifies a provenance claim under dispute. The two vocabularies may be linked but must not be collapsed into one universal status registry.

Conflicting provenance claims may be marked **DISPUTED**. Competing versions, their authors, timestamps, and evidence are retained independently; the system must not silently overwrite or automatically select a winning claim. PROVENANCE records the dispute and its process/outcome but does not act as a legal arbiter.

Corrections are recorded as new events. The original record and the fact that a gap or error existed remain visible. A broken relationship may be restored only when supported by evidence; correction must not imply that the chain was always continuous.

The relationship to EDITOR, ATELIER, PRINT CORE, and other recipients is governed by destination-specific contracts. The existing PRINT MASTER / placement / production handoff material in §15 remains a specific production-domain path; it does not replace or narrow the general A-04 HANDOFF MANAGER responsibility.

**T-01.D application to HANDOFF execution.**

T-01.D provides shared dependency, admission, concurrency, and resource-coordination mechanisms. A-04 applies these mechanisms to HANDOFF-specific operations and recipient delivery requirements.

The distinction is:

- T-01.D evaluates shared dependencies and execution eligibility; A-04 supplies HANDOFF-specific prerequisites and applies the resulting conditions to a transfer.
- T-01.D coordinates shared resources, locks, leases, capacity, and recovery; A-04 declares HANDOFF-specific resource requirements and observes the coordination outcomes.
- T-01.D governs shared concurrency and resource fairness; A-04 defines which HANDOFF operations are independent and may safely execute in parallel.
- T-01.C provides generic EVENT / STATE / HISTORY mechanisms; A-04 defines the HANDOFF-specific event meaning and required operational evidence.
- A-04 retains responsibility for HANDOFF execution identity, delivery attempts, recipient context, delivery outcomes, and correction/redelivery.

No second dependency engine, admission subsystem, resource ledger, generic event log, or independent execution scheduler is introduced by this consolidation.

### 38.11. Source traceability and unresolved work

| DRAGA1 source | Consolidated destination in this section |
|---|---|
| §103 | Original GENERATOR CORE concept, PROVENANCE & HANDOFF MANAGER placement, and cross-system boundaries |
| §106 | Authorization context, protected transfer actions, version binding, just-in-time revalidation, and fail-closed rules |
| §111.4 | A-04 purpose, responsibility boundary, destinations, and separation from PRINT CORE production responsibilities |
| §§112–115 | Shared identity/relationships, RESULT/ASSET model, event/state/recovery, and ENGINE interaction boundaries |
| §116 | HANDOFF object types, recipient/direction, permissions, lifecycle, manifest, delivery modes/channels, material classification and mixed-package controls, independent access-expiration/retention/revocation semantics, reusable templates and group scenarios with controlled automation, cancellation/revocation, access, return transfer, and A-03 intake boundary → 38.12–38.15 / AC-60–AC-63 |
| §117 (1.101–1.120) | PROVENANCE RECORD for each RESULT and derivative; source identity and contribution roles; material transformation history; VERIFIED / DECLARED / SYSTEM_DETECTED evidence states; disputes and competing claims; full/summary reports; pre-use validation; dependency graph and impact assessment; evidence-based correction history → 38.10–38.10.2 / 38.15 / 38.15.2 / AC-24–AC-25, AC-64–AC-69 |
| §118 | Destination-specific contracts and contract governance |
| §119 (1.151–1.173) | HANDOFF execution authorization and final admission; HANDOFF EXECUTION / ATTEMPT identity and history; execution lifecycle, timeout, interruption, UNKNOWN outcome and safe resumption; package integrity, duplicate prevention and dependency checks; parallel execution and T-01.D resource coordination; priorities, queue, fairness and retry policy; error classification and root-cause analysis; execution event history, monitoring and notifications; completion, recipient rejection categories, correction and redelivery; PARTIAL DELIVERY ACCEPTANCE decision 1.173 → 38.5 / 38.7 / 38.8 / 38.10 / E2E scenarios |
| §120 (1.174–1.198) | Recipient receipt confirmation and evidence validation; acknowledgement timeout; sender/recipient status reconciliation; offline confirmation retrieval; receipt completeness and partial receipt; component integrity, duplicate and dependency/order checks; source authentication and access control; quarantine and authorized disposition; reconciliation authority, deadlines, evidence, versioned report and reopening; anomaly detection, channel reliability and comparative analysis; failover, isolated backup-channel testing and failback → 38.6 / A04-E2E-07 / AC-36–AC-43 |
| §121.1–§121.3 (1.199–1.206) | HANDOFF closure eligibility, final status/record, post-closure access, correction/reopening, retention/disposition, final notification, and lifecycle completion verification → E2E-08 |
| §121.4 (1.207–1.210) | Lifecycle metrics, improvement recommendations/tracking, authorization boundary, and effectiveness validation → 38.8 / E2E-10 / AC-28–AC-35 |
| §121.5 (1.211–1.216) | Knowledge retention/reuse, canonical version statuses, conflict resolution, quality assessment, and deprecation/retirement → 38.8 / E2E-10 / AC-28–AC-35 |
| §121.6 (1.217–1.219) | Knowledge dependency/impact analysis and governance review → E2E-10 / AC-28–AC-35 |
| §121.7 (1.220–1.223) | Governance reporting, role-based distribution/access, acknowledgement, review, and response → 38.8 / E2E-10 / AC-28–AC-35 |
| §122.1–§122.2 (1.224–1.232) | Exception registration/classification, severity/priority, ownership, investigation, containment, resolution planning/execution/verification, reopening and recurrence → 38.8 / E2E-09 |
| §122.3–§122.5 (1.233–1.244) | Dispute registration/evidence/review/decision/appeal/closure, cross-impact, escalation, deadlines, communication, audit trail, and finalization verification → 38.8 / E2E-09 |
| §122.6–§122.7 (1.245–1.250) | Lessons learned, trends, prevention recommendations/validation, governance review and reporting → 38.8 / E2E-10 / AC-28–AC-35 |

**§118 source reconciliation note.**

The reviewed DRAGA1 §118 material has been reconciled against §§38.4, 38.16, and 38.17. The functional model now explicitly covers requirement-level contract-version comparison, per-HANDOFF impact classification, contract-change notification records, and the HANDOFF RESPONSIBLE → AUTHORIZED MANAGER → PROCESS OWNER escalation route.

APPROVAL EXPIRATION remains OPEN. Its technical semantics require definition, including validity start, expiry trigger, enforcement before significant actions, impact on pending and in-flight HANDOFFs, and renewed approval. The duplicate source identifier 1.151 remains unresolved: §118 APPROVAL EXPIRATION and §119 HANDOFF execution authorization are separate decisions and must not be conflated. Source-register normalization must preserve both original references.

The §118 review was a source-to-Extract reconciliation for this section; it does not mean that the complete DRAGA1 has undergone sequential review.

**§117 source reconciliation note.**

The reviewed DRAGA1 §117 (points 1.101–1.120) has been reconciled against §§38.10, 38.15, and the related A-04 controls. The functional model now explicitly covers per-RESULT and derivative PROVENANCE RECORDs; exact source and revision links; source-contribution roles; material transformation history; evidence-linked confidence statuses; preservation of competing claims and disputes; full and summary reporting; pre-use validation; dependency/impact analysis; and evidence-based correction history.

PROVENANCE remains a shared cross-domain responsibility. A-04 consumes provenance checks and preserves references to the exact evidence relevant to a HANDOFF; it does not own or duplicate the PROVENANCE model. This is a source-to-Extract reconciliation for §117, not a claim that the full DRAGA1 has undergone complete sequential review.

**§116 source reconciliation note.**

The reviewed DRAGA1 §116 material has been reconciled against §§38.12–38.15 and the A-04 acceptance criteria. The functional model now explicitly records per-item material classification and mixed-PACKAGE controls; separates ACCESS EXPIRATION, RETENTION PERIOD, and REVOCATION; and defines reusable HANDOFF TEMPLATES, GROUP HANDOFF SCENARIOS, and the boundaries for event/rule-triggered automation. Each concrete recipient retains an independent HANDOFF and authorization lifecycle. This is a source-to-Extract reconciliation for §116, not a claim that the full DRAGA1 has undergone complete sequential review.

**§119 source reconciliation note.**

The functional consolidation of §119 distinguishes HANDOFF-specific responsibilities from shared T-01.C and T-01.D mechanisms. Reuse of a shared mechanism does not mean that its HANDOFF-specific application, evidence requirements, or recipient-facing behavior can be omitted.

Decision 1.173 — PARTIAL DELIVERY ACCEPTANCE — is already AGREED and represented in §38.7. It is not reopened by this consolidation.

The duplicate source identifier 1.151 remains a source-register normalization issue: the APPROVAL EXPIRATION question in §118 and the HANDOFF execution-authorization item in §119 are separate matters and must not be conflated.

The reviewed §119 source material has been reconciled thematically for this package. This does not claim that all DRAGA1 source material has undergone complete sequential review.

The following remain OPEN or require technical design:
- APPROVAL EXPIRATION (source issue 1.151);
- normalization of the duplicate source identifier 1.151 without conflating the two underlying questions;
- RESULT-to-HANDOFF cardinality (provisional 0:N assumption only);
- exact schemas, keys, constraints, indexes, and storage;
- canonical HANDOFF and HANDOFF EXECUTION state machines and event taxonomy;
- transaction boundaries, idempotency keys, safe retry, and recovery/reconciliation algorithms;
- evidence formats and validation methods for delivery, receipt, integrity, and acceptance;
- contract/API/adapters for each destination and supported transfer channels;
- partial-operation recovery, resource coordination details, metrics, and notifications;
- execution of the defined end-to-end scenarios, integration tests, and operational monitoring.

**Functional decision status:** A-04 and GCC-12 responsibilities are consolidated at functional architectural level for the reviewed DRAGA1 §§116–122 source ranges. HANDOFF object/recipient/direction and transfer lifecycle controls from §116; PROVENANCE responsibilities and the A-04 integration boundary from §117; destination-specific contract governance from §118; execution/delivery control from §119; receipt and reconciliation from §120; HANDOFF closure from §121; and exception/dispute lifecycle from §122 are represented in the functional architecture and cross-scenario acceptance criteria.

**Source review limitation:** The source-to-Extract reviews described above cover the selected DRAGA1 sections §§116–122. They were section-focused/thematic reconciliations, not a complete sequential review of all DRAGA1 content. Broader DRAGA1 sequential reconciliation remains incomplete.

**Not claimed:** completed technical design, implementation, executed integration tests, deployment, or operational readiness.


### 38.12. Transfer object types, recipients, and directions

A-04 supports three distinct transfer object types:
- **RESULT HANDOFF** — transfer of a registered RESULT;
- **ASSET HANDOFF** — transfer of a specific file or set of files associated with a RESULT;
- **PACKAGE HANDOFF** — transfer of a defined package that may include multiple RESULTs, source materials, metadata, and accompanying information.

A transfer of one file does not automatically transfer all related files, the complete RESULT, or its history. The exact transferred objects and revisions are declared in the HANDOFF MANIFEST.

Recipient categories include:
- **INTERNAL** — a component or process within GY-GY Club;
- **EXTERNAL** — an external service, ENGINE, or organization;
- **USER / RECIPIENT** — a user or specifically identified person.

Each HANDOFF identifies one concrete recipient. **One HANDOFF — one recipient.** A transfer to multiple recipients is represented by separate HANDOFF records, each with its own authorization, MANIFEST, status, and history. Related HANDOFF records may be linked to one exchange or business operation.

The principal destination paths include:
- **EDITOR** — a registered RESULT for further creative editing;
- **ATELIER** — materials and prepared data for the relevant creative/product workflow;
- **PRINT CORE** — a PRINT PRODUCTION FILE and associated production information;
- other authorized internal or external recipients under an explicit integration contract.

Transfer to PRINT CORE does not automatically convert an ordinary RESULT into a PRINT MASTER or PRINT PRODUCTION FILE. Those are distinct objects and preparation stages. The production chain remains the responsibility of the relevant production-domain systems.

A return transfer from a recipient is a separate HANDOFF with its own MANIFEST, permissions, statuses, and history, linked to the originating HANDOFF where appropriate. Incoming materials receive their own identities and PROVENANCE; they do not overwrite the source RESULT. If an incoming material is to become a new GENERATOR RESULT, it passes through the separate A-03 RESULT INTAKE registration process.

### 38.13. Authorization, consent, and protected transfer actions

Every HANDOFF requires a separate authorization check. The decision is bound, as applicable, to:
- the initiating subject and trusted/service identity, while preserving the original initiator;
- the specific action and exact object/resource versions;
- the identified recipient;
- the exact MANIFEST contents and material classification;
- the transfer purpose, channel, scope, and applicable conditions;
- the authority/delegation basis and applicable policy version;
- the validity period and relevant operation context.

Permission to perform one HANDOFF does not automatically authorize another HANDOFF, another recipient, a changed package, or a later transfer. A batch or PACKAGE HANDOFF does not silently authorize every item: each item and its applicable restrictions must be evaluated under the governing authorization policy.

The authorization outcome is distinct from execution and business outcome. The common authorization model may return **ALLOW**, **DENY**, or **CONDITIONAL**. CONDITIONAL is not permission to dispatch until the stated conditions have been verified and a current decision has been obtained. A DENY cannot be bypassed by retry, escalation, or an ORCHESTRA instruction.

A-04 performs a just-in-time revalidation immediately before actual dispatch and before each subsequent delivery attempt where applicable. A change to recipient, content, MANIFEST/version, purpose, channel, executor, participant, route, environment, resource owner, authority, policy, or relevant recovery state triggers the required revalidation. Expired, revoked, missing, conflicting, or UNKNOWN authorization context blocks the protected transfer action until reconciled.

Passing identity or authorization context between systems does not transfer or expand permissions. A service identity and the originating human/system initiator remain distinguishable. A new executor or participant does not automatically inherit the prior actor's rights.

Where recipient consent or approval is required, access or use is not enabled until the required confirmation is received. The confirmation is linked to the exact HANDOFF and applicable terms/MANIFEST version. Changed terms require a new confirmation. No response is not consent. If consent is not required, that basis is explicitly recorded.

AI may interpret requirements, identify risks, and recommend actions, but it does not grant authorization, override DENY, approve a recipient, or independently cancel/revoke a HANDOFF. Authorization governance remains with the designated policy and authority owners; A-04 applies the decision.

### 38.13.1. Material classification and mixed-package controls

Each HANDOFF MANIFEST item receives an explicit material classification under the applicable classification policy. The baseline classification levels are:

- **PUBLIC** — approved for public disclosure within the defined scope;
- **RESTRICTED** — access is limited to identified recipients, roles, or purposes;
- **CONFIDENTIAL** — disclosure is limited to specifically authorized recipients and protected handling conditions;
- **SENSITIVE** — material requiring the highest applicable protection and explicit review of legal, privacy, security, rights, or other special restrictions.

Classification is attached to each individual MANIFEST item and its exact version, not inferred solely from the PACKAGE as a whole. A mixed PACKAGE retains the classification and restrictions of every component. The effective handling of the PACKAGE must satisfy the strictest applicable requirements for the included items; this does not downgrade or replace item-level classification. If a recipient, channel, or transfer environment cannot meet the requirements for one or more items, those items must be excluded through an explicitly authorized package revision or the HANDOFF must be blocked. Classification uncertainty is not treated as PUBLIC or as permission to disclose.

Classification does not itself grant or deny usage rights; authorization, consent, recipient eligibility, and purpose restrictions remain independently evaluated. Classification changes are versioned and recorded without rewriting historical MANIFESTs or prior transfer decisions.

### 38.14. Cancellation, revocation, use restrictions, and access termination

Before the HANDOFF reaches DISPATCHED, its initiator may cancel it subject to applicable authority and lifecycle rules. After dispatch, the historical HANDOFF and its evidence are not erased or rewritten. A separate revocation, withdrawal, or access-termination action may be initiated.

Authorized initiators of cancellation or revocation may include the transfer initiator, the author/material owner within their authority, or an authorized administrator acting on a documented security or policy basis. After recipient acceptance, revocation requires a separate rights/authority basis and impact assessment. Revocation does not guarantee deletion of copies already received by the recipient.

HANDOFF records applicable usage restrictions, which may include receipt and storage conditions, view-only access where technically supported, purpose limitation, prohibition on onward transfer, access duration, and other author or policy restrictions.

Restrictions are distinguished as:
- **ENFORCEABLE RESTRICTIONS** — technically enforced by the system;
- **DECLARED RESTRICTIONS** — recorded and communicated to the recipient but not technically guaranteed.

The system must not claim that a restriction is technically enforced when the actual mechanism does not provide that assurance.

A **USAGE CONFIRMATION** is an optional report that the recipient began or completed use. It is not a permission and does not replace **USAGE_AUTHORIZATION**. Usage completion, access termination, confirmed return/deletion of materials, and an unconfirmed outcome are separately recorded where applicable. Expiry of an access link or access period does not prove that the recipient deleted or ceased to retain previously received materials.

### 38.14.1. Independent access, retention, and revocation semantics

The following concepts are independent and must not be collapsed into one expiry or deletion status:

- **ACCESS EXPIRATION** — the end of a defined permission or technical access window. It prevents further access through the controlled mechanism after effective expiry, subject to technical enforcement and any separately authorized extension or renewal.
- **RETENTION PERIOD** — the period during which a system or recipient is required or permitted to retain a particular record or material under the applicable policy, contract, legal obligation, or consent. Its end triggers a separately governed disposition or deletion process; it does not itself revoke an access grant before that point.
- **REVOCATION** — a distinct authorized action withdrawing or terminating a previously granted permission, consent, or authorization. It is recorded as a new event with its authority, scope, effective time, reason, and affected HANDOFF/MANIFEST items.

Expiry of access does not prove deletion of retained copies. End of a retention period does not prove that deletion has occurred. Revocation does not retroactively erase prior lawful actions or automatically establish deletion of copies already received. Where deletion, return, or cessation of use is required, the system records the obligation, responsible party, deadline, requested action, evidence received, and whether the outcome is CONFIRMED, UNCONFIRMED, DISPUTED, or NOT_VERIFIABLE. A system must not claim deletion or recipient compliance without sufficient evidence.

The applicable retention schedule, legal holds, deletion methods, recipient obligations, and technical enforcement remain subject to policy, contract, legal review, and technical verification. If applicable periods or effects are unknown or conflict, the affected disposition or transfer action is routed for authorized review rather than guessed.

### 38.15. Delivery modes, channels, updates, and provenance checks

A HANDOFF may use:
- **IMMEDIATE** delivery;
- **SCHEDULED** delivery at a defined time;
- **CONDITION-BASED** delivery after a specified condition is met.

Partial delivery is tracked at MANIFEST-item level. Each component is marked as delivered, pending, or not delivered. Receipt of part of a PACKAGE does not establish receipt or acceptance of the complete package. Completion is determined by the applicable contract and package-completeness rules.

A HANDOFF may use one or more channels, including internal transfer, API, cloud storage or link, user-interface file delivery, and other compatible mechanisms. The channel is recorded for each attempt. In multi-hop delivery, every intermediary stage has its own participant, channel, status, and confirmation; success at an intermediate stage does not prove delivery to the final recipient. The original initiator and final recipient remain identifiable.

Before each actual send, A-04 rechecks current permissions, conditions, recipient, and package composition. If authorization expires or conditions change, the HANDOFF is paused in a revalidation-required state (source concept: **PENDING_REVALIDATION**); automatic dispatch is suspended until the required checks and any new consent are completed. The original schedule and its changes remain in history.

Internal object references and external identifiers/links are tied to the HANDOFF and MANIFEST. Link availability and expiry are monitored where technically possible. A link alone is not proof of receipt or acceptance.

An update to previously transferred material does not replace the original HANDOFF or MANIFEST. It is represented by a separate HANDOFF or controlled new transfer version, and the recipient is notified and asked to confirm the update where required. A recipient request for resend, missing components, additional material, or a newer version is independently checked and does not automatically expand the original authorization or HANDOFF scope.

PROVENANCE is checked before publication, printing, transfer, commercial or other use. The check considers completeness of the origin chain, current permissions and restrictions, open disputes, evidence currency, and consistency with the intended purpose. Critical violations block the protected action; uncertainty is routed for human review. Each check records the exact material/version, purpose, time, conditions checked, issues, outcome (**PASSED**, **FAILED**, or **REQUIRES_REVIEW**), and applicable rules version. Unknown or unrecorded provenance must remain explicitly unknown; it must not be invented.

### 38.15.1. Reusable HANDOFF TEMPLATES, group scenarios, and controlled automation

A **HANDOFF TEMPLATE** is a reusable, versioned preparation pattern for a recurring transfer purpose. It may define default object categories, recipient role or destination class, required MANIFEST fields, applicable contract-selection constraints, validation steps, delivery mode, notification expectations, and required approvals. A template is a preparation aid; it is not itself a HANDOFF, authorization, consent, recipient identity, or proof that a future transfer is permitted.

A **GROUP HANDOFF SCENARIO** coordinates a set of related transfers to multiple recipients or destination processes. It may share a parent scenario identity and common preparation context, but each concrete recipient receives a separate HANDOFF with its own recipient-specific MANIFEST, contract/version, authorization, pre-dispatch validation, execution/attempt history, receipt, acceptance, and closure. Failure, cancellation, revocation, or acceptance for one recipient does not automatically change the state or authority of another recipient's HANDOFF.

Event- or rule-triggered preparation and dispatch may be automated only within a previously approved and versioned scenario whose scope, triggering conditions, eligible recipients, permitted object classes, purposes, channels, quantity/frequency limits, authority basis, and stop conditions are explicit. Prior approval of a template or scenario does not create blanket authorization for arbitrary future contents or recipients. Immediately before each actual dispatch, the system must resolve the concrete recipient and exact MANIFEST, verify the current contract and rights/consent/authorization, check classification and compatibility, and confirm that all scenario conditions remain valid. Any changed, ambiguous, expired, revoked, UNKNOWN, or out-of-scope condition blocks dispatch and routes the case for authorized human review. AI or automation may prepare, validate, and recommend; neither may expand the approved scope, override DENY, or grant missing authority.

Template and scenario revisions are versioned. Every resulting HANDOFF records the exact template/scenario version and the triggering event or rule, while preserving the independent identity and history of each HANDOFF. A change to a template or scenario does not silently alter pending or completed HANDOFFs.



### 38.15.2. PROVENANCE reports, dependency impact, and corrective review

PROVENANCE supports a **FULL PROVENANCE REPORT** for authorized participants and a **SUMMARY PROVENANCE REPORT** suitable for an external transfer context. Reports include applicable source identities, contribution roles, transformations, evidence, confidence statuses, unresolved disputes, report date/version, and an integrity reference. Report export does not grant access to restricted source materials or underlying evidence; disclosure is filtered by applicable access and confidentiality rules.

A provenance/dependency graph identifies direct and indirect derivatives, related operations, and relevant uses. When new evidence, a rights/permission revocation, a provenance dispute, a broken source link, or a changed restriction affects a provenance claim, the system identifies potentially affected materials, operations, and HANDOFFs for reassessment.

The system records an impact assessment and recommends proportionate follow-up, such as revalidation, notification, or temporary hold where an authorized rule requires it. Recommendations do not themselves make legal or administrative decisions, grant authority, or silently change an existing HANDOFF.

Each pre-use validation remains bound to the exact material/version, intended purpose, checks performed, outcome, and rules version. Affected material is rechecked when relevant facts change. The original validation and subsequent assessments remain separately accessible.

### 38.16. Additional destination-contract governance requirements

Each HANDOFF CONTRACT classifies requirements as:
- **MANDATORY** — failure blocks the transfer;
- **RECOMMENDED** — deviation is recorded and may require confirmation by an authorized participant.

Conditional requirements record one of **APPLICABLE**, **NOT_APPLICABLE**, or **REQUIRES_REVIEW**. Ambiguity is not silently treated as non-applicability.

Before a contract version becomes ACTIVE, it is tested against representative control packages and scenarios, including valid and incomplete packages, invalid formats, missing permissions, conflicting requirements, and recipient incompatibility. Required tests must pass; failed or inconclusive mandatory tests do not count as successful activation. New versions rerun applicable regression tests and preserve version-specific results.

A previously verified contract version may be restored through a new lifecycle event with a documented reason, responsible actor, and renewed compatibility check. Multiple contract versions may operate in parallel for one recipient only where scope, applicable processes/scenarios, and validity periods are explicit. Ambiguous contract selection blocks preparation. Automatic selection is permitted only where the choice is unambiguous and a selection trace is recorded.

Contract-related recipient notifications preserve the exact affected HANDOFF and contract version. Recipient responses distinguish:
- **ACKNOWLEDGED**;
- **REQUIRES_CLARIFICATION**;
- **OBJECTED**;
- **WITHDRAWN** — a previously provided recipient acknowledgement or consent is withdrawn; the withdrawal is recorded as a new response and does not erase the earlier response;
- **NO_RESPONSE**.

Deadlines, reminders, overdue status, escalation, and temporary delegation may be configured. Escalation routes the issue to the next authorized level but does not make the substantive decision. Delegation has an explicit scope, authority, approver, and expiry; a substitute receives no broader authority than explicitly delegated. Silence is not consent.

**CONTRACT VERSION COMPARISON**

When a new HANDOFF CONTRACT version is proposed, the system must compare its requirements with the previous applicable version. The comparison identifies:
- added and removed requirements;
- changed conditions, values, and restrictions;
- changes to requirement classification or mandatory status;
- changes to recipient, process, scenario, configuration, or compatibility scope;
- changes to rights, security, access, authorization, consent, or approval requirements;
- changes that may affect existing HANDOFFs.

Each difference is linked to the source requirement and the exact old and new contract versions. The comparison is part of change assessment; it does not itself authorize activation.

**HANDOFF IMPACT CLASSIFICATION**

Each HANDOFF assessed for a contract change receives one explicit impact status:
- **UNAFFECTED** — the change does not affect this HANDOFF; continuation under its pinned contract version may be allowed with a recorded rationale.
- **AFFECTED** — the change affects this HANDOFF and requires a defined corrective action, revalidation, or renewed confirmation.
- **BLOCKED** — continuation is prohibited until the identified blocker is resolved or the required authorization is obtained.
- **REQUIRES_REVIEW** — impact cannot be determined reliably and requires review by an authorized participant.

The assessment records the HANDOFF identity, exact contract version, rationale, identified differences, assessment time, responsible subject, and required follow-up. UNAFFECTED is a documented assessment outcome, not an assumption.

**CONTRACT CHANGE NOTIFICATION RECORD**

Each contract-change notification has its own identity and preserves:
- the HANDOFF CONTRACT identity and affected version or versions;
- affected HANDOFF identities;
- the reason and content of the change;
- recipient identity and the basis for notification;
- creation and dispatch timestamps;
- delivery channel and dispatch outcome;
- available delivery or receipt evidence;
- recipient response, author, timestamp, and authority;
- response deadline and applicable escalation rule.

Dispatch failure, absence of response, and confirmed receipt are distinct outcomes. Silence is not consent, approval, or authorization. A notification does not replace any required authorization or consent.

**CONTRACT GOVERNANCE ESCALATION**

Where a response is overdue, absent, objected to, or otherwise unresolved, escalation follows the applicable route:
**HANDOFF RESPONSIBLE → AUTHORIZED MANAGER → PROCESS OWNER**.

For each escalation step, the record preserves the reason and time, originating and receiving responsibility levels, response deadline, transferred evidence, decision or absence of decision, and the next action with its authorized owner.

Escalation transfers responsibility for review, not decision-making authority by default. It does not lift a HANDOFF block, extend an expired approval, or replace a required approval.

Authority and role are checked immediately before each significant action. Separation of duties may prevent one participant from authoring, approving, and activating the same critical contract or exception. Where required by policy, the FOUR-EYES PRINCIPLE requires two distinct authorized participants with independently verified authority. Approval rejection blocks the action and preserves the rejected attempt; approval withdrawal before execution blocks the action until a new valid approval is obtained. Withdrawal after execution does not undo the completed action retroactively and instead triggers a separate impact assessment.

### 38.17. A-04 end-to-end control scenarios

**Purpose and status.** This section defines ten functional end-to-end control scenarios for A-04: GENERATOR → EDITOR, GENERATOR → ATELIER, GENERATOR/ATELIER → PRINT CORE, GENERATOR → external recipient, return transfer, contract change and compatibility, delivery failure and reconciliation, acceptance/closure/reopening, exception and dispute lifecycle, and governance/provenance impact/prevention. These are scenario specifications and acceptance criteria, not evidence that integration tests have been executed. Technical test data, interfaces, state transitions, and execution evidence remain to be designed and produced.

**Scope boundary.** The scenarios validate A-04 HANDOFF responsibilities and their interfaces. They do not transfer domain ownership from EDITOR, ATELIER, PRINT CORE, A-03 RESULT INTAKE, or shared T-01 models. The scenarios remain functional control definitions; technical design, implementation, and test execution are separate work.

#### 38.17.1. Invariants applicable to every scenario

1. One HANDOFF has one concrete final recipient. Multiple final recipients require separate HANDOFF records.
2. The HANDOFF MANIFEST identifies the exact objects and versions included in that transfer.
3. Authorization is bound to the exact HANDOFF, recipient, purpose, contents, conditions, and applicable contract/version.
4. Authorization and relevant conditions are revalidated immediately before dispatch and before each subsequent send/retry.
5. SENT, DELIVERED, RECEIVED, INTEGRITY_VERIFIED, ACCEPTED, and CLOSED are distinct facts/outcomes; none is inferred automatically from another.
6. Source objects, prior versions, HANDOFF records, MANIFESTs, and event history are not silently overwritten.
7. A change to recipient, object/version, MANIFEST, purpose, channel, route, or other authorization-relevant condition does not expand the original permission automatically.
8. Exceptions, objections, failed attempts, and unresolved evidence preserve their reason, actor, time, affected object/version, and available evidence.
9. AI may advise and identify issues but does not grant authorization, override DENY, or independently cancel/revoke a transfer.
10. HANDOFF closure occurs only when the applicable contract's required delivery, receipt, integrity, acceptance, and exception conditions have been satisfied or explicitly resolved by an authorized actor.

#### 38.17.2. A04-E2E-01 — GENERATOR → EDITOR

**Preconditions and inputs**
- A registered RESULT and exact version exist, with the relevant ASSET versions and PROVENANCE information.
- EDITOR is identified as the internal recipient; the applicable contract/version, sender authority, permitted editing purpose, rights, and any required consent are available.
- The intended objects and versions are enumerated in the HANDOFF MANIFEST.

**Control flow**
1. Create a distinct HANDOFF and its MANIFEST.
2. Check PROVENANCE, rights, restrictions, contract applicability, and sender/recipient authority.
3. Record the authorization and any required consent against the exact HANDOFF and MANIFEST.
4. Revalidate authorization immediately before dispatch.
5. Execute delivery and record attempt/channel evidence.
6. Record recipient receipt separately from integrity/completeness verification.
7. Record acceptance, rejection, or clarification under the applicable contract.
8. If EDITOR creates derivative content, register it as a distinct object/version with its own identity and PROVENANCE link to the source.

**Expected outcome**
- The source RESULT and its versions remain unchanged.
- Only authorized objects are delivered.
- A derivative created by EDITOR has its own identity and traceable source relationship.
- Editing permission does not imply publication, commercial use, onward transfer, or production permission.

**Negative and recovery cases**
- Unregistered RESULT; missing/uncertain rights; inactive or ambiguous contract; recipient or MANIFEST changed after authorization; partial receipt; integrity failure; recipient rejection; or uncertain outcome of a prior attempt.
- A retry must reconcile the previous attempt first and revalidate authorization; it must not create an untracked duplicate or silently alter the original MANIFEST.

**Acceptance criteria**
- Exact object/version and recipient are traceable.
- No unauthorized object is transferred.
- Source is not overwritten.
- Derivative provenance is retained.
- Receipt is not treated as acceptance.
- All attempts and exceptions can be reconstructed.

#### 38.17.3. A04-E2E-02 — GENERATOR → ATELIER

**Preconditions and inputs**
- The HANDOFF contains a PRINT MASTER or another object explicitly permitted by the applicable contract, with exact version and PROVENANCE.
- The applicable ATELIER recipient/contract, rights, permitted purpose, and any required product/order context are identified.
- Any supplied source RESULT and ASSET references are explicit and version-bound.

**Control flow**
1. Create HANDOFF and exact MANIFEST.
2. Verify PROVENANCE, rights, contract, sender authority, recipient identity, and purpose.
3. Record authorization/consent and revalidate immediately before dispatch.
4. Deliver and record attempt, receipt, integrity, and acceptance as separate outcomes.
5. ATELIER performs its own product compatibility and placement work within its responsibility.
6. A PLACEMENT CONFIGURATION is created as a separate object/revision referencing the exact PRINT MASTER version and relevant product/zone parameters.
7. If production is later required, initiate a separate HANDOFF to PRINT CORE under its own contract and authorization.

**Expected outcome**
- Source RESULT and PRINT MASTER remain unchanged by placement work.
- PLACEMENT CONFIGURATION is independently identifiable and references the exact PRINT MASTER version.
- A mockup or placement preview is not treated as a PRINT PRODUCTION FILE (PPF).
- Delivery to ATELIER does not itself authorize manufacturing or transfer to PRINT CORE.

**Negative and recovery cases**
- Preview/mockup supplied where a different authorized object is required; missing rights; changed source/master version; incomplete or incompatible product/zone information; request for additional material outside the authorized scope; attempted manufacturing without the required permission; or attempted PRINT CORE transfer without a separate HANDOFF.
- A-04 controls the transfer and its authorization; it does not replace ATELIER's responsibility for product compatibility and placement decisions.

**Acceptance criteria**
- Exact transferred object/version is traceable.
- PLACEMENT CONFIGURATION links to the correct PRINT MASTER version.
- Preview/PPF distinction is preserved.
- No production authority is inferred from receipt or acceptance by ATELIER.
- Any next transfer is separately authorized.

#### 38.17.4. A04-E2E-03 — GENERATOR / ATELIER → PRINT CORE

**Preconditions and inputs**
- An exact PRINT MASTER version exists.
- A PLACEMENT CONFIGURATION revision references that exact PRINT MASTER version.
- A registered PPF is derived from the exact PRINT MASTER version, PLACEMENT CONFIGURATION revision, and applicable production requirements/parameters.
- The production context (including order/quantity where applicable), PRINT CORE recipient/contract, rights, and authorization are available.

**Control flow**
1. Verify PPF identity/version and its links to the exact PRINT MASTER and PLACEMENT CONFIGURATION revision.
2. Verify required production parameters and validation evidence are present.
3. Create HANDOFF and MANIFEST identifying the PRINT MASTER, PLACEMENT CONFIGURATION, PPF, production requirements, and applicable order/quantity context.
4. Verify PROVENANCE, purpose, rights, contract, and actor/recipient authority.
5. Revalidate immediately before dispatch and record delivery attempt/channel.
6. Record PRINT CORE receipt and integrity verification separately.
7. PRINT CORE performs its own acceptance and production-suitability checks under its responsibility.
8. Record production execution and outcomes in PRINT CORE's domain, not as GENERATOR creative-generation activity.

**Expected outcome**
- PPF is traceable to the exact master and placement revisions from which it was prepared.
- An ordinary RESULT does not become a PRINT MASTER or PPF merely because it is transferred.
- Sending or receipt does not equal production acceptance or production start.
- PRINT CORE retains responsibility for production execution and its accounting; production quantity is not conflated with GENERATOR creative quantity.

**Negative and recovery cases**
- RESULT supplied instead of required PPF; missing PRINT MASTER; placement linked to a different master version; unvalidated PPF; missing production parameters; PRINT CORE rejection; file changed after authorization; or attempted production before required acceptance/authorization.
- Any changed production file or manifest requires the applicable new version/authorization checks.

**Acceptance criteria**
- Complete lineage and exact versions are recorded.
- Invalid or incomplete production packages are blocked or routed for the required review.
- A-04 does not make PRINT CORE production decisions.
- Dispatch, receipt, acceptance, and production execution remain distinct.

#### 38.17.5. A04-E2E-04 — GENERATOR → external recipient

**Preconditions and inputs**
- The external recipient is identified sufficiently for the applicable risk and contract.
- Purpose, objects/versions, rights, restrictions, channel/route, contract/version, sender authority, and required consent are defined.
- The MANIFEST lists exact RESULT, ASSET, or PACKAGE components and versions.

**Control flow**
1. Create a separate HANDOFF for each final recipient and its exact MANIFEST.
2. Select the applicable contract and preserve the contract-selection trace.
3. Verify recipient identity, rights/PROVENANCE, purpose, authority, restrictions, and consent.
4. Check channel/route suitability and any required safeguards.
5. Revalidate immediately before each send; record each attempt and each hop in a multi-hop route.
6. Record intermediate and final delivery/receipt evidence separately.
7. Verify completeness and integrity against the MANIFEST.
8. Apply acceptance rules from the exact contract. Partial acceptance is allowed only under the conditions in decision 1.173 and the applicable contract.
9. Route rejected or correction-required components separately; preserve accepted components and do not resend them merely because another component failed.
10. Handle revocation, expired links, disputes, and unresolved delivery outcomes as explicit lifecycle events; reconcile before retry or closure.

**Expected outcome**
- Each final recipient has a distinct HANDOFF.
- An intermediary's confirmation does not prove delivery to the final recipient.
- Link availability does not prove receipt or acceptance.
- Partial delivery does not equal partial acceptance.
- PARTIALLY_ACCEPTED does not by itself mean HANDOFF_CLOSED.
- Decision 1.173 is respected: component-level acceptance is possible only when the contract permits independent acceptance and required dependencies/authority are satisfied.
- Revocation preserves history and does not imply guaranteed deletion of received copies.
- ENFORCEABLE and DECLARED restrictions are represented accurately.

**Negative and recovery cases**
- Recipient cannot be identified; contract selection is ambiguous; consent/authority is missing; only an intermediary confirms delivery; package is incomplete; integrity fails; contract prohibits partial acceptance; component is rejected; authorization expires or conditions change; recipient requests additional material; link expires; revocation is requested after dispatch; or a dispute remains open.
- Expired or uncertain authorization places the transfer into revalidation-required handling (PENDING_REVALIDATION); automatic sending remains suspended until resolved.

**Acceptance criteria**
- Recipient, contract, authorization, MANIFEST, and every transfer hop are traceable.
- Receipt, integrity, acceptance, use confirmation, and closure are not conflated.
- Partial acceptance follows decision 1.173 and contract terms.
- Accepted components are not unnecessarily resent.
- Revocation and restrictions are not overstated.
- Retry, dispute, and closure decisions are auditable.

#### 38.17.6. A04-E2E-05 — return transfer from recipient

**Preconditions and inputs**
- An originating HANDOFF exists and is identifiable.
- The recipient has authority to send the returning material, and the return purpose, scope, rights, PROVENANCE, and receiving internal destination are defined.
- The receiving path is known; where incoming material is to become a new RESULT, A-03 RESULT INTAKE requirements apply.

**Control flow**
1. Register the return intent against the originating HANDOFF.
2. Verify the actual sender's identity and authority and identify the new final recipient.
3. Create a separate return HANDOFF and a new MANIFEST; link it to the originating HANDOFF without reusing or rewriting the original record.
4. Verify incoming objects, versions, PROVENANCE, rights, contract, and purpose.
5. Revalidate authorization immediately before dispatch.
6. Record delivery, receipt, integrity verification, and acceptance as distinct outcomes.
7. Assign incoming material its own identity and PROVENANCE record.
8. If it is to be registered as a new RESULT, route it through A-03 RESULT INTAKE; A-04 does not itself register or overwrite a RESULT.
9. Preserve both the original and return HANDOFF histories.

**Expected outcome**
- Return is a distinct HANDOFF with its own MANIFEST and lifecycle.
- The source object and original transfer history remain unchanged.
- Incoming material has its own identity and provenance; its relationship to the original transfer is explicit.
- Return does not automatically mean cancellation, revocation, access termination, or verified deletion of copies.

**Negative and recovery cases**
- Sender cannot be identified; sender authority is absent; returned object is not in the MANIFEST; PROVENANCE is unknown or contradictory; rights conflict; file is corrupted; A-03 intake rejects the material; returned version changes; or deletion/retention is claimed without verifiable evidence.
- Unknown provenance remains unknown and is routed for review; it is not inferred from the original HANDOFF alone.

**Acceptance criteria**
- Return is separately identifiable and linked to the original HANDOFF.
- Original source and history remain unchanged.
- Incoming identity and PROVENANCE are retained.
- A-03 RESULT INTAKE boundary is respected.
- Return, revocation, cancellation, access termination, and deletion are distinguished.
- The full transfer chain can be reconstructed.

#### 38.17.7. A04-E2E-06 — Contract change and compatibility

**Preconditions and inputs**
- One or more HANDOFF CONTRACT versions exist with explicit recipient, process, scenario, and validity scopes.
- Existing HANDOFF records identify the exact contract version selected at creation and the authorization/consent context applicable to their MANIFEST.
- A proposed contract change has an identified owner, rationale, change set, intended effective scope, and impact-assessment criteria.

**Control flow**
1. Register the proposed contract version/change without overwriting the currently active version or prior contract history.
2. Resolve inherited and local requirements. Every inherited requirement retains its source and source version; a local refinement cannot silently remove or weaken an applicable inherited requirement.
3. Determine whether parallel contract versions are required. Parallel active versions are permitted only with explicit, non-ambiguous applicability scopes and validity periods.
4. Test the candidate version against representative valid, incomplete, malformed, unauthorized, conflicting, and recipient-incompatible control packages. Run applicable regression tests before activation.
5. Record test results, reviewer/approver authority, activation decision, effective scope, and rollback reference.
6. Assess the impact of the change separately for each affected HANDOFF, including already-dispatched and already-accepted HANDOFFs.
7. Distinguish changes affecting new HANDOFFs from changes affecting existing HANDOFFs. Where rights, security, mandatory requirements, authorization, or consent are affected, suspend the impacted HANDOFF for review and revalidation. Where the pinned prior version remains valid and the change does not affect that HANDOFF, continuation may be permitted under the pinned version with a recorded rationale.
8. Preserve recipient responses as distinct states: **ACKNOWLEDGED**, **REQUIRES_CLARIFICATION**, **OBJECTED**, **WITHDRAWN**, and **NO_RESPONSE**. ACKNOWLEDGED means awareness only; it is not consent or authorization. WITHDRAWN records withdrawal of a prior response/consent and does not erase it.
9. If rollback is required, restore the prior verified version through a new lifecycle event and renewed compatibility check. Do not rewrite the failed or superseded version history.

**Expected outcome**
- Every HANDOFF remains traceable to the exact contract version applied to it.
- Requirement inheritance and overrides preserve source provenance.
- Parallel versions cannot be selected ambiguously.
- Candidate activation is supported by passing required tests and an authorized decision.
- Each existing HANDOFF receives an individual impact result; unaffected HANDOFFs are not needlessly blocked, while affected HANDOFFs do not continue under stale permissions.
- Rollback preserves the complete version and decision history.

**Negative and recovery cases**
- Ambiguous version applicability; missing source for an inherited requirement; attempted weakening of a mandatory inherited requirement; failed or inconclusive mandatory regression test; unauthorized activation; recipient objection or withdrawal; change to rights/security/authorization; and rollback to a version that is no longer compatible.
- Ambiguous contract selection blocks preparation. A failed candidate is not activated. An affected HANDOFF remains suspended until its impact and authorization are resolved. An already-dispatched HANDOFF is assessed and notified where required but is never rewritten.

**Acceptance criteria**
- Contract versions, scopes, validity periods, and selection trace are explicit.
- Inherited requirements retain source/version provenance.
- Required pre-activation and regression tests are recorded.
- Rollback is a new auditable event.
- Recipient response states are not conflated with consent or authorization.
- Impact is assessed per HANDOFF and exact contract version.
- Existing HANDOFF history remains immutable.

#### 38.17.8. A04-E2E-07 — Delivery, receipt, and reconciliation

**Preconditions and inputs**
- A HANDOFF, exact MANIFEST, recipient, selected contract, authorization context, and delivery channel are registered.
- Each MANIFEST component has an identifiable object/version reference.
- Delivery attempt history and receipt evidence can be associated with the HANDOFF, MANIFEST version, component, and relevant attempt.
- The applicable receipt requirements, acknowledgement policy, safe-retry policy, and channel/failover constraints are defined, or an authorized human decision path is available.

**Control flow**

1. Create or identify the delivery attempt and record its identity, HANDOFF, MANIFEST version, recipient, channel, route/hop, executor, time, and available evidence.
2. Execute delivery under the applicable authorization and contract. Record sending and technical delivery outcomes separately from recipient receipt.
3. Obtain the recipient acknowledgement, if available. Authenticate its source, verify the source's authority, and bind the evidence to the exact HANDOFF, MANIFEST version, component/version, recipient, and delivery attempt.
4. Apply the acknowledgement policy. If the required confirmation does not arrive within the applicable period, record RECEIPT_TIMEOUT. Do not infer receipt, rejection, or failure from timeout alone.
5. Validate receipt completeness against the exact HANDOFF contract and MANIFEST. Register each arrived component independently. Keep missing confirmations and components explicitly identifiable; partial receipt must not be represented as complete receipt or acceptance.
6. Validate component identity, version, checksum or equivalent integrity evidence, duplicates, and dependencies/order. Preserve valid unaffected components when another component is invalid or missing.
7. Quarantine corrupted, suspicious, unauthorized, or mismatched components. Record the reason, evidence, authority, and affected component. Apply a distinct authorized disposition: RELEASE, REJECT, RETURN_TO_SENDER, REPLACE, or RETAIN_FOR_REVIEW.
8. Compare sender-side and recipient-side statuses. Where they differ, are delayed, or remain uncertain, preserve the discrepancy and establish REQUIRES_RECONCILIATION. Assign a responsible owner, applicable deadline, and evidence collection procedure.
9. Produce a separate, identifiable and versioned reconciliation report. Record original statuses, evidence references, discrepancies, checks, findings, decisions and reasons, participants, unresolved questions, limitations, and resulting status. Preserve the report and its history.
10. If new material evidence or a significant error justifies reopening, create a linked review record and a new report version. Preserve the original report and its original conclusions.
11. Where appropriate and authorized, fail over to a backup channel. Verify backup-channel readiness and compatibility. Revalidate authorization whenever channel, route, or other relevant conditions require it. Preserve all prior attempts and prevent duplicate execution.
12. Test the backup channel separately from actual delivery. A test must not create a real receipt, acceptance, or HANDOFF state transition.
13. Where appropriate, return to the primary channel only after controlled verification of its stability and compatibility. Preserve active operations, queues, evidence, and attempt history; prevent uncontrolled repeated switching.
14. Account for queues, priorities, resource limits, deferred work, and late/offline confirmations without losing evidence or creating duplicate receipt records.
15. Treat UNKNOWN as unresolved, not as FAILED. Reconcile the previous attempt before retry. Retry only under an explicit safe-retry/idempotency policy or an authorized human decision. Revalidate applicable authorization before a new send.
16. Keep execution/attempt/channel control in A-04.3 and actual receipt verification/reconciliation in A-04.4. Preserve their interface and responsibility boundaries.

**Expected outcome**
- Every delivery attempt and receipt confirmation is traceable to its source and exact HANDOFF scope.
- Receipt completeness and component integrity are independently established.
- Partial receipt is registered without being misrepresented as acceptance.
- Invalid components are isolated without silently invalidating unrelated valid components.
- Quarantine disposition is explicit, authorized, and evidenced.
- Sender/recipient discrepancies have an accountable owner and a recorded reconciliation result.
- Reconciliation reports are independently identifiable, versioned, and historically preserved.
- UNKNOWN outcomes remain unresolved until supported by evidence or an authorized decision.
- Failover, backup testing, and failback preserve authorization, scope, route, and attempt traceability.
- Retry does not create unsafe duplicate delivery or erase prior outcomes.

**Negative and recovery cases**
- Missing, late, duplicated, replayed, unauthenticated, or conflicting acknowledgement.
- Confirmation associated with another HANDOFF, recipient, MANIFEST version, component, or attempt.
- RECEIPT_TIMEOUT followed by a late confirmation.
- Partial receipt, missing component, checksum mismatch, corruption, unauthorized modification, or version conflict.
- Dependency/order violation or duplicate component arrival.
- Unauthorized quarantine release or disposition.
- Conflicting sender/recipient status, expired reconciliation deadline, or insufficient evidence.
- Reopening after a new evidence item or discovery of a material error.
- Backup channel unavailable, incompatible, unauthorized, or outside the HANDOFF scope.
- Failback while operations remain active or queued.
- UNKNOWN outcome followed by a proposed retry.
- Resource exhaustion, offline synchronization, or late confirmation arriving after a subsequent attempt.

No retry is initiated merely because acknowledgement is late or absent. If the previous attempt may have succeeded, reconcile first. If evidence remains insufficient, retain unresolved status and escalate to an authorized decision-maker.

**Acceptance criteria**
- Attempt, route, channel, MANIFEST, component, and evidence history is reconstructable.
- Confirmation source and authority are validated.
- Receipt completeness is checked against the exact contract and MANIFEST.
- RECEIPT_TIMEOUT is distinct from confirmed receipt, rejection, and delivery failure.
- Partial receipt is not treated as partial acceptance.
- Integrity, duplicate, version, and dependency checks are independently evidenced.
- Quarantine disposition records authority, reason, evidence, and outcome.
- Reconciliation has an owner, deadline, evidence, and separate versioned report.
- Reopening preserves the previous report and creates a linked new record/version.
- UNKNOWN is never silently converted to FAILED, DELIVERED, RECEIVED, or ACCEPTED.
- Failover, backup testing, and switchback do not bypass authorization or create fictitious receipt events.
- Retry is demonstrably safe or explicitly authorized.

#### 38.17.9. A04-E2E-08 — Acceptance, closure, and reopening

**Preconditions and inputs**
- Delivery, receipt, integrity, and component-level acceptance evidence is available for the exact HANDOFF/MANIFEST version.
- The applicable contract defines whether acceptance is indivisible or may occur independently per component.
- Retention, archive, access-termination, deletion, notification, and outstanding-obligation rules are known or explicitly marked for review.

**Control flow**
1. Evaluate receipt and integrity independently from acceptance.
2. Where independent component acceptance is contractually permitted, record each component as PENDING_ACCEPTANCE, ACCEPTED, REJECTED, or CORRECTION_REQUIRED.
3. Apply decision 1.173: accepted components retain their accepted outcome and are not resent because another component was rejected; rejected/correction-required components link to reasons/evidence and follow a separate correction path. Corrected components receive a new version/record; original versions remain preserved.
4. Where the contract defines an indivisible package, do not infer partial acceptance.
5. Determine HANDOFF closure only against the exact contract's completion conditions. An unresolved exception or dispute blocks closure where mandatory conditions or obligations remain unsatisfied. It may remain open after HANDOFF closure only where the contract permits this and an authorized decision records the disposition, residual obligations, responsible owner, and follow-up. Do not treat an open EXCEPTION/DISPUTE as automatically blocking or automatically permitting closure.
6. Create an immutable closure record containing HANDOFF ID, final status and rationale, time, initiator/authority, verified closure conditions, references to execution/delivery/receipt/acceptance/reconciliation evidence, and any authorized exceptions or limitations. Preserve prior lifecycle events and versions.
7. Track three distinct completion outcomes: HANDOFF_CLOSED, OBLIGATIONS_RESOLVED, and RETENTION_DISPOSITION_COMPLETED. They may occur at different times and must not be inferred from one another.
8. Apply post-closure access controls, distinguishing view, audit, export, and administrative actions. Log access, exports, permission changes, and revocations. Ordinary mutation of closed records is prohibited; corrections use a controlled, separately recorded process.
9. Apply retention/archive and controlled deletion rules by data type and applicable requirements. Preserve mandatory evidence and closure records; block deletion during applicable dispute, audit, or investigation holds. Expiry alone does not trigger deletion. Record authority, basis, scope, actor, time, and result of disposition.
10. Send final notifications to role-authorized stakeholders. Record sent, delivered, received, and acknowledged as distinct facts; notification does not imply consent or agreement.
11. Reopen the original HANDOFF only when its closure was erroneous or obligations applicable at the time of closure were not fulfilled. Record authority, grounds, evidence, scope, and a distinct reopening event while preserving the original closure. If the original closure was correct and a new need arises later, create a separate corrective HANDOFF.
12. Keep EXCEPTION and DISPUTE closure independent from HANDOFF closure; one does not automatically close the others. Record any authorized disposition allowing an exception or dispute to remain open after HANDOFF closure.
13. Verify finalization across the complete event set, consistency of final status with facts, evidence/log preservation, required notifications, outstanding obligations/procedures, storage/access controls, and audit reconstructability. If any mandatory check is incomplete, record FINALIZATION_REVIEW_REQUIRED rather than asserting completion.

**Expected outcome**
- Component-level acceptance follows decision 1.173 and the contract.
- Partial acceptance does not automatically close the HANDOFF.
- Closure, obligation resolution, and retention disposition remain separate.
- Reopening preserves the original closure decision and its context.
- A new need after a correct closure is handled through a new HANDOFF.
- Retention/deletion and stakeholder notifications are auditable.

**Negative and recovery cases**
- Attempted partial acceptance under an indivisible contract; missing recipient authority; unresolved dependency; accepted component resent without cause; closure while a mandatory obligation remains unresolved; deletion without authority; access expiry treated as deletion proof; new need incorrectly reopening a correctly closed HANDOFF; and HANDOFF closure used to close an open EXCEPTION/DISPUTE.
- A closure error is corrected through a recorded reopening event. A later independent need is routed to a new HANDOFF. Any uncertainty about deletion or recipient action remains explicitly unresolved.

**Acceptance criteria**
- Acceptance status is component-specific where permitted and contract-bound.
- Accepted components are preserved; corrections create new versions/records.
- PARTIALLY_ACCEPTED is not equivalent to HANDOFF_CLOSED.
- Three completion outcomes are separately recorded.
- Reopening follows the stated criteria and preserves history.
- Retention, deletion, access termination, and notifications are independently evidenced.
- EXCEPTION/DISPUTE lifecycle is not silently closed by HANDOFF closure.

#### 38.17.10. A04-E2E-09 — Exception and dispute lifecycle

**Preconditions and inputs**
- A HANDOFF or delivery/acceptance action has an identified deviation, contested fact, objection, or disputed obligation.
- Relevant participants, evidence, contract terms, deadlines, and authority/delegation rules are identifiable.
- Conflict-of-interest and independent-review requirements are available for the applicable decision.

**Control flow**
1. Register an EXCEPTION for a deviation from the expected process/outcome and/or a DISPUTE for a formal challenge to facts, rights, obligations, results, or a decision. Registration records the claim; it does not prove it.
2. Keep EXCEPTION, DISPUTE, and APPEAL as distinct processes. Link related records where they share facts, but do not merge their identities or lifecycles.
3. Record SEVERITY, URGENCY, and PRIORITY independently. Assign a responsible party, investigation plan, deadlines, and completion criteria.
4. Apply proportionate containment to the affected object, component, route, or HANDOFF. Do not block unrelated HANDOFFs without a documented basis.
5. Classify evidence as VERIFIED, UNVERIFIED, or CONTESTED; preserve source, custody/context, version, and review history.
6. Track investigation, remediation, and dispute-resolution timing separately.
7. Route escalation to an authorized level; escalation itself is not a substantive decision. Verify authority and manage conflicts of interest.
8. Provide an independent APPEAL review stage for a challenge to a decision. The appeal review is distinct from the original decision-maker and preserves the original decision and its context.
9. Close EXCEPTION and DISPUTE through their respective procedures and criteria. New facts may reopen an EXCEPTION; a challenge to a decision invokes APPEAL. Neither action automatically changes the other process's status.

**Expected outcome**
- Deviation, challenge, and appeal are separately identifiable and linked where appropriate.
- Evidence reliability and contestation are visible.
- Containment is proportionate and scoped.
- Independent review and authority controls are applied.
- Each lifecycle has its own conclusion and rationale.

**Negative and recovery cases**
- Registration treated as proof; unverified evidence treated as verified; conflict of interest; escalation treated as approval; unrelated HANDOFFs blocked without basis; appeal decided by the same conflicted decision-maker; exception closure used to resolve a dispute; dispute closure used to erase an exception; or new facts ignored after closure.
- New facts trigger a controlled EXCEPTION reopening. A challenge to a decision creates/continues an APPEAL path. Previous decisions and evidence are retained.

**Acceptance criteria**
- EXCEPTION, DISPUTE, and APPEAL remain distinct and traceable.
- Severity, urgency, and priority are separate fields/concepts.
- Owner, plan, deadlines, criteria, evidence statuses, and rationale are recorded.
- Containment is proportionate and scoped.
- Appeal has independent review.
- Closure and reopening rules do not alter another lifecycle automatically.
- Escalation is not treated as a decision or authorization.

#### 38.17.11. A04-E2E-10 — Governance, provenance impact, and prevention

**Preconditions and inputs**
- One or more objects, versions, HANDOFFs, or decisions have PROVENANCE records and prior checks.
- New evidence, external-source information, transformation information, or a provenance-chain gap has been identified.
- Governance owners, affected recipients, applicable policies, and reporting cadence are defined.

**Control flow**
1. Assess PROVENANCE COMPLETENESS and RELIABILITY separately; do not treat a complete chain as automatically reliable or a reliable source as proof of a complete chain.
2. Record external sources and material transformations, including source identity, acquisition context, transformation, actor/system, and affected object/version.
3. Register provenance-chain gaps explicitly and link them to the affected objects/versions; do not invent missing links.
4. Preserve the context and evidence underlying historical decisions, even when new facts later change the assessment.
5. Bind every impact result to the specific object/version assessed. Use AFFECTED, POTENTIALLY_AFFECTED, NOT_AFFECTED, or UNRESOLVED.
6. Before reusing prior knowledge, verify its version, applicability, currency, and governing context. Historical approval is not automatically current approval.
7. Produce governance reports with identified recipients, reporting cadence, review history, comments, and follow-up ownership.
8. Version preventive and corrective changes, test them before activation where required, and measure their effectiveness after implementation.
9. Distinguish correction of an individual exception from removal of a systemic root cause. A local fix does not establish systemic prevention.
10. Authorized subjects determine whether blocking, revocation, recipient notification, or other protective action is required. AI may identify impact and recommend action but cannot independently impose or lift restrictions.
11. Retain knowledge records with unique IDs, versions, sources, evidence links, creation/change history, context, limitations, and applicability. Separate verified findings from hypotheses and preserve the exact knowledge version used by each HANDOFF/decision.
12. Before reuse, assess context match, currentness, governing contract/version, source/evidence quality, applicability conditions, and conflicts. Record the reuse assessment and outcome; a CURRENT status alone does not authorize reuse.
13. Use only the canonical knowledge-version statuses CURRENT, UNDER_REVIEW, SUPERSEDED, and RETIRED. Preserve superseded/retired history and dependencies. Any temporary use restriction or review hold is a separate recorded condition/event, not a fifth knowledge-version status.
14. Register conflicting knowledge versions and compare source reliability, evidence, dates, context, and applicability. Do not select a winning version automatically. Until an authorized review resolves the conflict, mark the relevant reuse assessment as requiring verification.
15. Assess knowledge quality using evidence completeness, source reliability/independence, currency, consistency, use outcomes, unverified assumptions, and applicability. Low quality triggers review or use limitations, not automatic deletion.
16. When knowledge is superseded or retired, assess dependencies across recommendations, contracts, procedures, current/future HANDOFFs, prior decisions, and implemented improvements. Distinguish direct impact from assumed impact; do not alter dependent records automatically.
17. Register each improvement recommendation with unique ID, source, owner, due dates, evidence, expected effect, risks, and history. Use the source-defined statuses PROPOSED, UNDER_REVIEW, APPROVED, REJECTED, DEFERRED, IMPLEMENTED, and VERIFIED.
18. Record review decision and rationale separately from implementation authorization. APPROVED does not itself authorize or execute a change. Record implementation as a separate event and preserve the prior rule/contract version.
19. Validate effectiveness after implementation against the expected effect, before/after evidence, side effects, and sustainability. If evidence is insufficient, retain status IMPLEMENTED and record EFFECTIVENESS_UNVERIFIED; do not mark VERIFIED.
20. Produce a knowledge-impact report identifying affected knowledge IDs/versions, related HANDOFFs/contracts/decisions/recommendations, impact confidence, consequences of inaction, proposed actions, priorities, and questions for authorized review.
21. Produce governance reports with reporting period, version, source links, recipients, access scope, owner, cadence, and follow-up responsibilities. Aggregation must not conceal critical individual cases.
22. Record REPORT_ISSUED, REPORT_DELIVERED, REPORT_ACKNOWLEDGED, REPORT_REVIEWED, and REPORT_RESPONSE_RECORDED separately. Receipt, acknowledgement, and agreement are distinct; silence is not agreement.
23. Bind each report comment/response to the exact report version and section, assign a responsible reviewer, record disposition and rationale, and track follow-up actions without rewriting the issued report.

**Expected outcome**
- Provenance completeness and reliability are independently assessed.
- External sources, transformations, and gaps are traceable.
- Historical decision context remains reconstructable.
- Impact is scoped to exact objects/versions.
- Reused knowledge is checked for current applicability.
- Governance reporting and preventive actions have accountable owners and effectiveness evidence.

**Negative and recovery cases**
- Completeness assumed from reliability; external source omitted; transformation unrecorded; gap silently filled by inference; new evidence overwrites historical decision context; impact applied to an entire family without version-level assessment; stale knowledge reused; report without owner/recipient/cadence; local correction declared systemic prevention; or AI treated as an authority.
- Uncertain impact remains UNRESOLVED and is routed for authorized review. New evidence creates a new assessment linked to, not overwriting, the historical assessment.

**Acceptance criteria**
- Completeness and reliability are separate assessments.
- Sources, transformations, gaps, and exact versions are recorded.
- Historical decision context is preserved.
- Impact status is bound to the assessed object/version.
- Knowledge reuse checks version, applicability, and currency.
- Governance reports and preventive actions have owners, cadence, review, and effectiveness evidence.
- AI remains advisory; restrictions and revocation require authorized decisions.

#### 38.17.12. Cross-scenario acceptance checklist

| ID | Control criterion |
|---|---|
| AC-01 | HANDOFF has an identity and lifecycle distinct from transferred objects. |
| AC-02 | One HANDOFF has one concrete final recipient. |
| AC-03 | MANIFEST fixes exact object identities and versions. |
| AC-04 | Authorization and consent are bound to exact HANDOFF scope and terms. |
| AC-05 | Just-in-time revalidation occurs before dispatch and each applicable retry/send. |
| AC-06 | PROVENANCE and rights are checked for the intended purpose. |
| AC-07 | Sending, delivery, receipt, integrity, acceptance, use confirmation, and closure remain distinct. |
| AC-08 | Partial delivery is not conflated with partial acceptance. |
| AC-09 | Partial acceptance follows decision 1.173 and the applicable contract. |
| AC-10 | Accepted components are not resent merely because another component failed. |
| AC-11 | Corrected components receive new versions/records; original records remain. |
| AC-12 | Source objects, prior transfers, contract versions, and history are not silently overwritten. |
| AC-13 | Exceptions and recovery preserve reasons, actors, evidence, and prior attempts. |
| AC-14 | A-04, A-03, EDITOR, ATELIER, PRINT CORE, and external-recipient responsibilities remain separated. |
| AC-15 | Contract inheritance, applicability, activation, rollback, and selection are traceable. |
| AC-16 | Recipient acknowledgement, consent, authorization, objection, and withdrawal are distinct. |
| AC-17 | UNKNOWN delivery outcome is reconciled before retry and is not treated as FAILED. |
| AC-18 | Confirmation source and authority are validated. |
| AC-19 | Quarantine, dependencies, failover, and switchback preserve scope and authorization. |
| AC-20 | HANDOFF_CLOSED, OBLIGATIONS_RESOLVED, and RETENTION_DISPOSITION_COMPLETED are distinct outcomes. |
| AC-21 | Reopening a HANDOFF, reopening an EXCEPTION, APPEAL, and reopening reconciliation do not change one another automatically. |
| AC-22 | EXCEPTION, DISPUTE, and APPEAL have distinct identities, authority, and closure criteria. |
| AC-23 | Severity, urgency, and priority are assessed separately. |
| AC-24 | PROVENANCE completeness and reliability are assessed separately and impact is version-bound. |
| AC-25 | Historical evidence and decision context are preserved when new information arrives. |
| AC-26 | Governance reports and preventive/corrective actions have owners, review, and effectiveness evidence. |
| AC-27 | AI remains advisory and does not grant authorization, make governance decisions, or override DENY. |
| AC-28 | HANDOFF closure conditions, immutable closure record, post-closure access, retention, and finalization verification are evidenced separately. |
| AC-29 | An unresolved EXCEPTION or DISPUTE blocks HANDOFF closure when mandatory conditions remain; otherwise post-closure continuation requires an explicit authorized disposition and recorded residual obligations/owner. |
| AC-30 | Knowledge-version statuses are limited to CURRENT, UNDER_REVIEW, SUPERSEDED, and RETIRED; use restrictions and review holds are separate recorded conditions. |
| AC-31 | Knowledge evidence quality, version status, and context-specific reuse assessment are independent dimensions; CURRENT does not imply VERIFIED or universal applicability. |
| AC-32 | Knowledge conflicts, source quality, and applicability are reviewed without automatic winner selection or silent replacement of historical versions. |
| AC-33 | Improvement tracking preserves PROPOSED, UNDER_REVIEW, APPROVED, REJECTED, DEFERRED, IMPLEMENTED, and VERIFIED; approval, implementation authorization, execution, and effectiveness verification remain distinct. |
| AC-34 | Knowledge dependency/impact reports identify exact versions and affected HANDOFFs, contracts, decisions, recommendations, confidence, and follow-up ownership. |
| AC-35 | Governance report issue, delivery, acknowledgement, review, and response are distinct, version-bound events; silence is not agreement. |
| AC-36 | Receipt evidence is bound to the exact HANDOFF, MANIFEST version, recipient, component/version, source, and relevant delivery attempt. |
| AC-37 | Acknowledgement timeout, missing confirmation, confirmed receipt, rejection, and unresolved delivery outcome are distinct recorded conditions; absence of acknowledgement is not treated as proof of non-delivery. |
| AC-38 | Receipt completeness is validated against the applicable contract and MANIFEST; partial receipt, complete receipt, partial acceptance, and acceptance remain distinct outcomes. |
| AC-39 | Component integrity, identity/version consistency, duplicate detection, and dependency/order validation are independently evidenced; invalid components do not silently invalidate unrelated valid components. |
| AC-40 | Source authentication, participant authority, access rights, quarantine, and quarantine disposition are controlled, evidence-based, and traceable. |
| AC-41 | Reconciliation has an accountable owner, applicable deadline, preserved evidence, and a separate identifiable/versioned report; reopening preserves the original report and creates a linked new record/version. |
| AC-42 | Receipt and reconciliation analytics disclose observation period, data volume, source indicators, calculation method, and limitations; channel comparison uses common criteria and comparable evidence. |
| AC-43 | Backup-channel readiness, failover, isolated backup testing, and controlled failback are evidenced; testing creates no real receipt or acceptance, and channel switching does not bypass authorization or lose active-operation history. |
| AC-44 | Every actual HANDOFF execution launch has a distinct traceable execution record. |
| AC-45 | HANDOFF EXECUTION and HANDOFF ATTEMPT retain distinct identities and causal links; their physical cardinality remains subject to technical design. |
| AC-46 | An UNKNOWN outcome or timeout does not automatically authorize a retry or establish failure. |
| AC-47 | Confirmed operations are not repeated without a valid and recorded basis. |
| AC-48 | Mandatory dependencies and resource conditions are re-evaluated before actual execution. |
| AC-49 | Priority and queue changes preserve their author, reason, timestamp, and history. |
| AC-50 | Retry decisions are consistent with the applicable error category, authorization, idempotency, and partial-execution state. |
| AC-51 | Execution monitoring and notifications do not grant operational authority. |
| AC-52 | Error classification is distinct from confirmed root-cause findings. |
| AC-53 | Recipient rejection is linked to an explicit reason category and exact package/component version. |
| AC-54 | Corrected components and redelivery preserve the original result, rejection, and delivery history. |
| AC-55 | Partial acceptance remains governed by §38.7 and does not automatically establish HANDOFF closure. |
| AC-56 | HANDOFF CONTRACT version comparison identifies requirement-level additions, removals, changes, and their source/version provenance before activation. |
| AC-57 | Each assessed HANDOFF receives UNAFFECTED, AFFECTED, BLOCKED, or REQUIRES_REVIEW with an evidence-based rationale and exact contract-version binding. |
| AC-58 | Contract-change notifications preserve recipient, content, affected HANDOFF/version, channel, dispatch/delivery evidence, response, and applicable deadline. |
| AC-59 | Contract-governance escalation preserves each responsibility transfer and decision trail without automatically expanding authority or lifting restrictions. |
| AC-60 | Every HANDOFF MANIFEST item has an explicit material classification; mixed PACKAGES preserve item-level restrictions and are blocked or revised when recipient/channel protections are insufficient. |
| AC-61 | ACCESS EXPIRATION, RETENTION PERIOD, and REVOCATION are separate recorded concepts and events; expiry or elapsed retention does not by itself prove deletion or compliance. |
| AC-62 | HANDOFF TEMPLATES and GROUP HANDOFF SCENARIOS preserve separate recipient-specific HANDOFF identities, MANIFESTs, contracts, authorization, execution, receipt, and closure. |
| AC-63 | Event/rule-triggered automation dispatches only within a versioned, explicitly approved scenario and after just-in-time validation of the concrete recipient, exact MANIFEST, rights, classification, contract, and authorization; uncertainty or scope change blocks dispatch. |
| AC-64 | Every RESULT and derivative has a PROVENANCE RECORD linked to exact source objects and revisions; missing facts remain explicitly UNKNOWN, NOT_RECORDED, or NOT_APPLICABLE. |
| AC-65 | Source-contribution roles and material transformations are traceable to the resulting derivative, actor/tool/time, and relevant OPERATION / ATTEMPT without requiring artificial percentage allocation or immaterial micro-action logging. |
| AC-66 | VERIFIED, DECLARED, and SYSTEM_DETECTED remain distinct; evidence is linked to exact provenance claims; conflicting claims and disputes are preserved without silent overwrite or automatic winner selection. |
| AC-67 | Each pre-use PROVENANCE validation is bound to the exact material/version, purpose, checks, time, outcome, and rules version; relevant changed facts trigger reassessment. |
| AC-68 | The provenance/dependency graph identifies potentially affected derivatives, operations, and HANDOFFs after relevant source, evidence, rights, dispute, or restriction changes. |
| AC-69 | FULL and SUMMARY PROVENANCE REPORTS respect access restrictions; corrections are additive events that preserve original records and the history of gaps/errors. |

#### 38.17.13. Cross-scenario reopening and lifecycle distinctions

The following are separate controlled processes and must not alter one another's status automatically:

1. **HANDOFF REOPENING** — permitted when the original closure was erroneous or obligations applicable at the time of closure were not fulfilled. A new need after a correct closure creates a separate corrective HANDOFF.
2. **EXCEPTION REOPENING** — initiated by new facts or an unresolved deviation requiring renewed investigation.
3. **DISPUTE APPEAL** — a separate review of a challenged decision, preserving the original decision and its context.
4. **RECONCILIATION REOPENING** — initiated by new, late, or contradictory evidence affecting a previously reconciled delivery/receipt outcome.

Each process records its own trigger, authority, owner, evidence, rationale, status history, and resulting actions. A HANDOFF may be closed while an EXCEPTION or DISPUTE remains open if the contract and authorized decision permit it; conversely, closing an EXCEPTION or DISPUTE does not automatically close a HANDOFF.

#### 38.17.14. Remaining work after scenario definition

The following work remains OPEN; defining scenarios does not complete it:
- formal HANDOFF and HANDOFF EXECUTION state transitions and event taxonomy;
- canonical component-level delivery, receipt, integrity, acceptance, and correction state models;
- schemas, keys, constraints, indexes, storage, and transaction boundaries;
- test fixtures, sample MANIFESTs, representative objects, and controlled test data;
- role/permission, contract-applicability, and failure matrices;
- evidence formats and validation methods for send, receipt, integrity, acceptance, provenance, and return;
- retry, idempotency, safe-retry, recovery, failover, and reconciliation algorithms/test cases;
- destination-specific contracts, APIs, and adapters for EDITOR, ATELIER, PRINT CORE, and external recipients;
- A-04 ↔ A-03 RESULT INTAKE interface specification;
- implementation and execution of the ten E2E scenarios, capture of test evidence, defect handling, regression, and operational monitoring.

**Scenario-suite status:** ten end-to-end control scenarios and the 27-item cross-scenario acceptance checklist are DEFINED at functional level.  
**Not claimed:** technical test cases fully implemented, integration tests executed, or technical/operational readiness established.

### 38.17.15. A-04 functional exit point

**Functional architecture status: CLOSED FOR THIS DESIGN STAGE.** The integrated A-04 audit has been completed against §§38.5–38.17. The audit corrections F-01–F-05 and the PROVENANCE terminology clarification are incorporated in this edition. The lifecycle model distinguishes cross-lifecycle reconciliation from acceptance and closure; shared authorization and governance responsibilities are explicit; PROVENANCE claim basis, verification assessment, and dispute state are distinguished; source traceability is placed in sequence; and the source-review limitation is stated consistently.

The functional A-04 scope is represented by the consolidated responsibilities, interfaces, control rules, acceptance criteria, source traceability, and ten end-to-end scenarios in §38. This closes the functional architecture stage for A-04 and permits transition to the next architectural stage without reopening the agreed functional model absent new evidence, contradiction, or a material requirement change.

**Open beyond this exit point:** technical schemas and state machines; API/adapters and integration contracts; exact APPROVAL EXPIRATION semantics; duplicate DRAGA1 source identifier 1.151 normalization; retry/idempotency/recovery algorithms; technical test cases and execution evidence; implementation, deployment, and operational monitoring. These are technical-design, implementation, or source-governance tasks and do not negate the functional-stage exit recorded here.

**Explicit boundary:** this functional exit point is not a claim that A-04 has been technically designed in full, implemented, integration-tested, deployed, or declared operationally ready.


## 39. GAP-05 — ENGINE CAPABILITIES, SELECTION, READINESS, MONITORING & RESPONSE CONTROL

**Documentary status:** This section records functional decisions agreed in the working conversation. It does not claim that the full DRAGA1 source array has been reconciled. The destination map and sequential DRAGA1 review remain working controls; no source material is considered transferred merely because a related concept appears here.

### 39.1. Functional readiness register

Percentages below are qualitative estimates of functional-model maturity, not measured test coverage, implementation progress, or proof of source-document reconciliation.

| Work package | Functional readiness | Status and remaining work |
|---|---:|---|
| GAP-05.1 — ENGINE IDENTITY & REGISTRY | 100% | Functional package closed for this stage; technical detail for IF-AE-03 and EXECUTION SNAPSHOT remains separate work. |
| GAP-05.2 — ENGINE CAPABILITIES & COMPATIBILITY | 85% | Functional model agreed; detailed evidence rules, schemas, test profiles, and implementation remain open. |
| GAP-05.3 — ENGINE SELECTION LOGIC | 90% | Selection, ranking, primary/fallback, rejection trace, and substitution-equivalence model agreed; technical algorithms and evidence-backed validation remain open. |
| GAP-05.4 — ENGINE EXECUTION READINESS | 100% | Functional readiness dimensions, change control, readiness record, and package boundaries agreed; technical implementation and tests remain open. |
| GAP-05.5 — ENGINE EXECUTION MONITORING & RESPONSE CONTROL | 90% | Functional model agreed across monitoring, response handling, error classification, retry, recovery/resumption, cancellation/abort, and escalation; provider-specific parameters, detailed T-01.C/T-01.E mappings, technical contracts, tests, and implementation remain open. |

These percentages must be updated when substantive functional decisions are accepted or gaps are closed. Do not increase them merely because prose has been moved into this document. Do not derive a single GAP-05 aggregate percentage by averaging unlike work packages.

### 39.2. GAP-05.2 — ENGINE CAPABILITIES & COMPATIBILITY

#### 39.2.1. ENGINE CAPABILITY RECORD

The functional record for a particular engine capability includes the following logical information (not an approved physical schema):

- engine_id;
- engine_version_id;
- connection_id;
- capability_id and capability_revision_id;
- capability_category and capability_description;
- supported_conditions;
- capability_status;
- evidence_level;
- evidence_reference;
- verification_method_id;
- verified_at;
- validity_scope.

Evidence levels and capability statuses are independent dimensions.

**Evidence levels:** DECLARED, TESTED, VERIFIED.

**Capability statuses:** ACTIVE, RESTRICTED, EXPIRED, SUSPENDED, REVOKED, UNKNOWN.

Rules:
1. TESTED + ACTIVE does not equal VERIFIED.
2. VERIFIED + EXPIRED is not current evidence for a new assessment without applicable retesting.
3. UNKNOWN capability evidence cannot be treated as support.
4. Capability claims are bound to engine/version/connection, capability revision, conditions, and validity scope.

Initial extensible capability categories: CREATIVE, STYLE, FORMAT, RESOLUTION, ASPECT RATIO, TRANSPARENCY, DETAIL, EDITING, BATCH, PRINT.

#### 39.2.2. ENGINE TEST REGISTRY and TEST PROFILE

The functional model separates:
- **TEST PROFILE** — method, scope, conditions, inputs, mandatory/optional criteria, thresholds, expected evidence, and acceptance criteria;
- **TEST RUN** — engine/version, capability revision, profile revisions, environment, parameters, resources, run time, actor/system, raw outputs/evidence, normalized outcome, and limitations.

TEST RUN outcomes: PASSED, PASSED_WITH_WARNINGS, FAILED, INCONCLUSIVE, NOT_RUN.

TEST RESULT, EVIDENCE LEVEL, and CAPABILITY STATUS are not interchangeable.

VERIFIED requires an approved test profile, sufficient evidence, all mandatory criteria passed, current evidence, and a matching validity scope. For nondeterministic generation, reproducibility applies to the test protocol and acceptance thresholds; it does not require identical generated images.

Retest triggers include engine version or capability revision changes, material connection/provider configuration changes, material test-profile changes, API/model behavior changes, expired evidence, and provider deprecation/incidents. No universal evidence-expiry duration is assumed.

#### 39.2.3. Four compatibility assessments

1. **ENGINE CAPABILITY ASSESSMENT:** C-01 capability existence; C-02 evidence validity; C-03 version applicability; C-04 conditions; C-05 operational availability.
2. **SPECIFICATION COMPATIBILITY:** S-01 OUTPUT TYPE; S-02 FORMAT; S-03 DIMENSIONS; S-04 RESOLUTION; S-05 CONTENT REQUIREMENTS; S-06 CONSTRAINTS.
3. **STYLE COMPATIBILITY:** ST-01 STYLE INTERPRETATION; ST-02 VISUAL CHARACTERISTICS; ST-03 STYLE CONSISTENCY; ST-04 REFERENCE ROLE; ST-05 STYLE LIMITATIONS; ST-06 STYLE TEST EVIDENCE.
4. **OUTPUT PROFILE COMPATIBILITY:** O-01 OUTPUT FORMAT; O-02 DIMENSIONS; O-03 RESOLUTION; O-04 TRANSPARENCY; O-05 VISUAL QUALITY; O-06 PRODUCTION REQUIREMENTS; O-07 QUALITY EVIDENCE.

Each assessment resolves to COMPATIBLE, CONDITIONALLY COMPATIBLE, INCOMPATIBLE, or UNKNOWN.

Rules:
- UNKNOWN is not COMPATIBLE.
- An unsupported mandatory requirement means INCOMPATIBLE.
- An unknown mandatory requirement prevents a COMPATIBLE conclusion.
- ENGINE capability, compatibility, resource sufficiency, and actual RESULT quality are separate concepts.
- Specification requirements and output-profile acceptance criteria may be related but are not duplicate assessments.
- ENGINE format support does not establish production readiness.
- Compatibility assessments are version-bound to the relevant engine, connection, capability, specification, style, output profile, and evidence/test-profile revisions.
- A material revision invalidates automatic reuse of an earlier assessment.

The Extract's existing OUTPUT PROFILE concepts remain distinct: CREATIVE OUTPUT, PRINT-ORIENTED OUTPUT, A3 DTF PRINT OUTPUT, and PRODUCTION QUALITY. A3 DTF 300 DPI reference dimensions are portrait 3508×4961 px and landscape 4961×3508 px; PNG transparency is required where the applicable profile says so. These are target requirements, not proof that any engine supports them.


#### 39.2.4. ENGINE IDENTITY AND VERSION CROSSWALK

The functional identity model distinguishes:

- ENGINE — stable internal identity of a generation engine;
- ENGINE VERSION — a specific model, engine or provider-relevant version;
- ENGINE CONNECTION — a specific internal connection/configuration through which the engine is accessed;
- ENGINE CAPABILITY — a separately identified capability with its own revision, evidence and applicability scope;
- EXTERNAL PROVIDER REFERENCE — an identifier assigned by an external provider.

An external provider identifier does not replace an internal GENERATOR identity.

The logical relationships are:

1. One ENGINE may have multiple ENGINE VERSION records.
2. One ENGINE may have multiple ENGINE CONNECTION records.
3. A capability record must reference the ENGINE and identify the applicable VERSION and CONNECTION scope where relevant.
4. Changes to an external provider identifier must not silently create a new internal ENGINE identity.
5. A new ENGINE VERSION does not overwrite or invalidate the historical identity and evidence of a previous version.
6. ENGINE VERSION, API VERSION and ENGINE INTERFACE CONTRACT VERSION are distinct version dimensions. Their relationships must be explicitly recorded where applicable.

The exact physical identifiers, cardinalities and storage implementation remain technical design matters.

#### 39.2.5. CAPABILITY APPLICABILITY SCOPE

A capability claim must specify the scope to which its evidence applies.

Possible scopes include:

- ENGINE-wide;
- ENGINE VERSION-specific;
- ENGINE CONNECTION-specific;
- CONDITION-specific, including provider route, account tier, configuration or execution mode.

A capability confirmed for one VERSION or CONNECTION must not automatically be assumed valid for another.

Where a capability is supported by the underlying ENGINE but restricted by a particular CONNECTION or execution route, the registry must preserve both facts and expose the effective restriction.

The effective capability available to a consuming assessment is the capability supported by the applicable ENGINE, VERSION, CONNECTION and recorded CONDITIONS together.

#### 39.2.6. REGISTRY STATUS, CONNECTION STATUS AND AVAILABILITY

The following concepts remain separate:

- ENGINE REGISTRY STATUS — whether the ENGINE and its records are registered and eligible for consideration;
- ENGINE CONNECTION STATUS — the state of a specific connection, maintained through the ENGINE interaction boundary;
- CURRENT PROVIDER AVAILABILITY — observed availability of the external provider or route;
- RESOURCE SUFFICIENCY — whether the required resources are sufficient for a particular operation;
- TASK-SPECIFIC COMPATIBILITY — whether the ENGINE can satisfy a particular GENERATION SPECIFICATION.

A-05 owns registry information and capability evidence. T-01.E owns ENGINE interaction facts and connection/external response handling. T-01.D evaluates shared dependency and resource conditions. A-06 performs task-specific compatibility assessment and selection.

A-05 must not become a parallel runtime monitoring, dependency evaluation or resource coordination mechanism.

Time-sensitive information must retain its observation time and source. Stale or inconclusive information must not be presented as current confirmation.

#### 39.2.7. ENGINE TEST EVIDENCE AND BENCHMARK OWNERSHIP

A-05 maintains the functional registry of ENGINE TEST PROFILES, TEST RUN references, test evidence and ENGINE capability assessments.

The following responsibilities are distinct:

- TEST PROFILE — controlled test methodology, scope, conditions, inputs, criteria, thresholds and acceptance rules;
- TEST RUN — an individual execution of a test profile against a specific ENGINE VERSION and applicable CONNECTION;
- TEST RESULT — the recorded outcome of a test run;
- CAPABILITY EVIDENCE — evidence supporting a capability claim;
- RESULT VALIDATION / QC — assessment of the actual generated RESULT;
- BENCHMARK — persistent comparative history of tests involving multiple engines.

A-05 owns the registry and traceability of test methods and evidence. Execution of a test uses the applicable A-02 / T-01.E execution and interaction mechanisms. Result intake and registration follow A-03 responsibilities. Actual generated-output quality remains subject to RESULT VALIDATION / QC.

Standard ENGINE TEST PROFILE methodology is controlled by the designated Generator administrator. Changes create a new profile version; previous versions and their results remain preserved.

Personal user tests remain private by default. Their inclusion in shared assessments or shared BENCHMARK conclusions requires the user's explicit consent and the applicable review.

TEST RUN outcomes are:
- PASSED;
- PASSED_WITH_WARNINGS;
- FAILED;
- INCONCLUSIVE;
- NOT_RUN.

A TEST RESULT, EVIDENCE LEVEL and CAPABILITY STATUS are not interchangeable.

A successful engine test does not automatically establish that every generated RESULT is acceptable. Likewise, successful execution does not itself establish quality compliance.

Personal BENCHMARK data, PROMPTs, reference images and personal information must not be disclosed or reused for shared assessments without the applicable permission.


### 39.3. A-06 — GENERATION PLANNER: TASK PLANNING & ENGINE SELECTION

This section consolidates the A-06 responsibility and integrates the existing functional rules in §§27.2–27.14. Those earlier subsections remain the functional baseline for selection priorities, resource sufficiency, execution modes, monitoring, testing, benchmarks, failover and preferences; §39.3 defines their ownership and their relationship to the executable plan. They must not be implemented as parallel selection or registry mechanisms.

#### 39.3.1. Purpose and responsibility

A-06 — GENERATION PLANNER is the internal functional responsibility of GENERATOR CORE that transforms a ready GENERATION SPECIFICATION into a structured execution plan.

A-06 determines execution requirements, mandatory capabilities, eligible ENGINE candidates, resource and format constraints, the proposed execution mode and configuration. It creates TASK SPECIFICATION and EXECUTION CONFIGURATION, submits the plan for the applicable readiness and authorization process, and preserves plan versions and selection rationale for traceability and reproducibility.

A ready GENERATION SPECIFICATION is an input to planning; it is not, by itself, authorization to execute.

A-06 owns:
- derivation of task-specific execution requirements from the exact GENERATION SPECIFICATION and applicable profiles;
- preparation and revision of TASK SPECIFICATION;
- identification of mandatory ENGINE capabilities, input requirements and constraints;
- candidate discovery and task-specific compatibility assessment using A-05 registry facts;
- ENGINE candidate evaluation, ranking and selection;
- PRIMARY and FALLBACK planning;
- LOCAL, CLOUD or HYBRID execution-mode planning;
- preparation and revision of EXECUTION CONFIGURATION;
- application of persistent and JOB-specific ENGINE preferences;
- recording of selection rationale, alternatives, conditions, evidence and limitations;
- re-evaluation of the plan when material requirements or execution conditions change.

A-06 must not change the user's creative intent or materially alter the GENERATION SPECIFICATION without the user's applicable confirmation. It does not grant authorization, consume creative quota, create or manage JOB lifecycle, launch an ENGINE, perform runtime monitoring, own external infrastructure or guarantee resource availability.

The first implementation may use a simple, deterministic planning and selection procedure. Complex autonomous optimization is deferred until practical use demonstrates a need for it.

#### 39.3.2. TASK SPECIFICATION

TASK SPECIFICATION is the structured description of what must be accomplished for a particular planned GENERATION OPERATION.

It is derived from the exact GENERATION SPECIFICATION revision and applicable PROMPT, STYLE PROFILE, OUTPUT PROFILE, reference assignments and other mandatory inputs.

Its logical contents include:
- source JOB and GENERATION OPERATION references, where assigned;
- GENERATION SPECIFICATION identity and revision;
- applicable PROMPT, STYLE PROFILE and OUTPUT PROFILE revisions;
- required input and reference identities and their assigned roles;
- mandatory and optional output requirements;
- mandatory ENGINE capabilities and supported operation types;
- format, dimensions, resolution, transparency and production constraints where applicable;
- quality, content and style requirements;
- prohibited conditions and other explicit constraints;
- applicable privacy, external-processing and data-transfer restrictions;
- task-specific priorities and acceptable conditions;
- unresolved requirements, assumptions or insufficient information.

TASK SPECIFICATION does not redefine or silently modify the source GENERATION SPECIFICATION. A material change to the user's requirements follows the existing specification-revision, JOB and authorization rules.

#### 39.3.3. EXECUTION CONFIGURATION

A-06 owns and versions the PLANNED EXECUTION CONFIGURATION as part of GENERATION PLANNER.

PLANNED EXECUTION CONFIGURATION describes how the task is intended to be executed.

Its logical contents include:
- selected ENGINE, ENGINE VERSION and ENGINE CONNECTION;
- selected execution mode: LOCAL, CLOUD or HYBRID;
- relevant ENGINE parameters and planned configuration revision;
- required capabilities and their evidence references;
- applicable compatibility assessments and their revisions;
- required dependency and resource conditions;
- input and reference delivery requirements;
- applicable ENGINE interaction-contract revision;
- PRIMARY and FALLBACK references, where available;
- fallback policy and permitted substitution conditions;
- known limitations, warnings and conditions;
- references to TASK SPECIFICATION and source revisions.

TASK SPECIFICATION and PLANNED EXECUTION CONFIGURATION are separate logical objects. TASK SPECIFICATION describes what must be executed; PLANNED EXECUTION CONFIGURATION describes the intended means and conditions of execution.

ORCHESTRA may materialize an EFFECTIVE EXECUTION CONFIGURATION from the BASE CONFIGURATION and the requirements of the planned configuration where external infrastructure coordination is required.

The EFFECTIVE EXECUTION CONFIGURATION must preserve the material requirements and constraints of the PLANNED EXECUTION CONFIGURATION. Any material deviation requires reassessment and must not be silently applied.

A-02 ENGINE EXECUTION GATEWAY validates the effective technical configuration before dispatch.

The planned and effective configurations, their revisions and their relationship must remain traceable.

A material change creates a new plan revision or a corresponding effective-configuration revision; previous plans and assessments remain preserved.

PLANNED EXECUTION CONFIGURATION does not prove that resources remain available, authorization is valid, or dispatch is permitted.

#### 39.3.4. ENGINE candidate assessment and selection sequence

The unified A-06 selection sequence is:

1. **CANDIDATE DISCOVERY** — retrieve registered ENGINE, VERSION, CONNECTION and capability information from A-05.
2. **REGISTRY AND EVIDENCE FILTER** — exclude candidates whose registry status, capability status, evidence scope or known restrictions do not support the proposed task. RESTRICTED candidates may proceed only where their explicit conditions are satisfied. EXPIRED, SUSPENDED, REVOKED or UNKNOWN mandatory capability status is not treated as current confirmation.
3. **MANDATORY REQUIREMENTS FILTER** — exclude candidates that fail any mandatory GENERATION SPECIFICATION or TASK SPECIFICATION requirement.
4. **COMPATIBILITY ASSESSMENT** — assess ENGINE CAPABILITY against the exact specification, STYLE PROFILE, OUTPUT PROFILE, assigned inputs and applicable conditions.
5. **RESOURCE SUFFICIENCY CHECK** — obtain the applicable dependency and resource assessment from T-01.D and the supporting infrastructure context from ORCHESTRA where required.
6. **CANDIDATE RANKING** — compare only eligible candidates that have passed mandatory filtering.
7. **PRIMARY / FALLBACK PLANNING** — determine the preferred candidate and any independently qualified fallback.
8. **SELECTION RECORD** — preserve the decision, evidence, alternatives, conditions and reasons.

Compatibility outcomes remain:
- COMPATIBLE;
- CONDITIONALLY COMPATIBLE;
- INCOMPATIBLE;
- UNKNOWN.

UNKNOWN is not COMPATIBLE. An unknown mandatory requirement prevents an unconditional compatibility conclusion. CONDITIONALLY COMPATIBLE candidates may be admitted only when their conditions are explicit and acceptable for the task.

INCOMPATIBLE candidates are excluded from ordinary selection. UNKNOWN candidates may be routed to testing, clarification or reassessment, but are not treated as ordinarily eligible.

Among candidates that pass all mandatory checks, the agreed comparison priority is lexicographic and remains:
1. result quality;
2. correspondence to the selected STYLE PROFILE;
3. reliability and stability;
4. execution speed;
5. cost.

Comparison proceeds to the next criterion only when candidates are tied at the preceding criterion. The task and OUTPUT PROFILE determine how each criterion is assessed, but no universal numeric weights are imposed. Mandatory quality and other non-negotiable requirements cannot be compensated by speed, cost or another advantage.

Where relevant evidence is used as a tie-break, its strength is considered in the current A-05 evidence model: VERIFIED, then TESTED, then DECLARED. UNKNOWN does not establish a capability and cannot be used to manufacture a ranking advantage. Evidence is valid only within its recorded ENGINE, VERSION, CONNECTION and condition scope. Evidence from one materially different ENGINE VERSION is not automatically transferred to another.

An applicable user preference may resolve a remaining tie, subject to all mandatory checks. If no evidence or preference resolves the tie, GENERATOR presents the remaining alternatives and asks the user rather than inventing a distinction.

If evidence is insufficient for a defensible comparative assessment, GENERATOR must not invent a score. It reports INSUFFICIENT DATA, the number of relevant tests and material uncertainty. A candidate may still be considered only where mandatory capabilities, compatibility and resources are independently confirmed.

#### 39.3.5. ENGINE control modes

ENGINE selection supports three user control modes:
- **AUTOMATIC** — GENERATOR selects the best eligible candidate according to the agreed requirements, priority order and available evidence.
- **RECOMMENDED** — GENERATOR presents a recommended candidate and relevant alternatives for user consideration. A recommendation is not silently treated as user approval where confirmation is required.
- **USER-SELECTED** — the user selects an available ENGINE; GENERATOR still performs all mandatory capability, compatibility, resource, privacy and authorization checks.

A manual selection does not override mandatory requirements. If the selected ENGINE is unsuitable or cannot be confirmed, GENERATOR explains the reason and blocks execution planning or requests clarification as applicable.

The selected control mode and its effective preferences are preserved in the selection record.

#### 39.3.6. Execution-mode planning

A-06 evaluates the intended execution mode:
- **LOCAL** — execution in the user's local or otherwise user-controlled environment;
- **CLOUD** — execution through an external service or provider;
- **HYBRID** — a defined combination of local and cloud processing.

The functional evaluation sequence remains:
1. Evaluate LOCAL against mandatory task requirements and resource conditions.
2. If LOCAL satisfies all mandatory requirements, it may be selected.
3. Otherwise evaluate CLOUD, including external-processing, privacy, disclosure and consent requirements.
4. If neither LOCAL nor CLOUD independently supports the complete task, evaluate whether HYBRID can satisfy it through a defined division of operations.
5. If no permissible mode satisfies the requirements, stop planning and explain the blocking conditions.

LOCAL is not selected solely for privacy if it cannot satisfy mandatory quality, format or output requirements. CLOUD or HYBRID must not transfer user data externally without applicable disclosure, permission and authorization.

A-06 determines the planned mode and its requirements. ORCHESTRA coordinates or provides external infrastructure and services where required; it is not a mandatory intermediary for every generation operation. T-01.D evaluates shared dependencies and resource sufficiency. A-01 manages the authorized JOB and operation lifecycle. A-02 performs the applicable technical pre-dispatch checks and ENGINE command interaction.

The selection of a mode does not establish that the relevant infrastructure is connected, available or operational.

#### 39.3.7. ENGINE performance evidence, tests and BENCHMARK

A-06 consumes historical ENGINE evidence maintained by A-05 when evaluating candidates.

Relevant evidence may include:
- overall ENGINE reliability and stability;
- quality and consistency for the applicable STYLE PROFILE;
- error frequency and severity;
- speed and performance under comparable conditions;
- resource consumption and cost;
- number and recency of relevant tests;
- evidence level, validity scope, confidence and known limitations.

General ENGINE assessment and ENGINE-plus-STYLE PROFILE assessment remain distinct.

Historical performance is informative but does not replace current capability, compatibility, connection, availability or resource checks. Stale, incomparable or out-of-scope evidence must be identified and must not be presented as current confirmation. If stale or insufficient evidence concerns a mandatory requirement, the candidate cannot be treated as confirmed for that requirement.

A materially changed ENGINE VERSION is evaluated separately. Evidence from a previous version is not automatically transferred.

A-05 owns ENGINE TEST REGISTRY, standard ENGINE TEST PROFILE versions, TEST RUN evidence and BENCHMARK history. A-06 consumes those records for candidate assessment. Test execution uses the applicable A-01/A-02 and T-01.E responsibilities; RESULT intake follows A-03; actual generated-output quality remains the responsibility of RESULT VALIDATION / QC.

Personal tests and BENCHMARK data remain private by default. Their use in shared comparative assessments requires the applicable explicit owner consent and review. BENCHMARK evidence supports comparison; it does not itself approve a task or select an ENGINE.

#### 39.3.8. PRIMARY, FALLBACK and failover policy

A-06 may prepare a PRIMARY ENGINE and one or more FALLBACK candidates where technically and functionally justified.

Each FALLBACK candidate requires an independent assessment of:
- mandatory capabilities;
- specification, style and output compatibility;
- resource sufficiency;
- applicable connection and availability conditions;
- substitution equivalence;
- authorization and execution-contract constraints.

A FALLBACK candidate is never presumed equivalent to PRIMARY. Compatibility alone does not establish substitution equivalence.

The existing SUBSTITUTION EQUIVALENCE assessment remains independent from compatibility. Its outcomes remain EQUIVALENT, CONDITIONALLY EQUIVALENT, NON-EQUIVALENT and UNKNOWN.

Fallback control modes are:
- **AUTOMATIC** — automatic substitution is permitted only for an independently assessed equivalent candidate, with current evidence, unchanged mandatory requirements and valid authorization and execution conditions.
- **ASK USER** — GENERATOR informs the user and requests consent before substitution.
- **DISABLED** — automatic substitution is disabled; execution stops or remains safely suspended and the user is informed.

CONDITIONALLY EQUIVALENT substitution requires all recorded conditions to be satisfied and the applicable explicit decision. NON-EQUIVALENT or UNKNOWN candidates cannot be used for automatic substitution.

A substitution that materially changes the user's requirements, expected output or authorization scope requires the applicable new decision and, where required, a new specification revision or JOB.

If an ATTEMPT is still executing or its state is UNKNOWN, its actual state must first be reconciled. A running ATTEMPT must not be silently redirected. Any subsequent ATTEMPT follows the established retry, resumption, authorization, idempotency and JOB-lifecycle rules.

A-06 plans PRIMARY and FALLBACK. A-01 manages the authorized JOB and ATTEMPT lifecycle. A-02 performs the technical ENGINE command and interaction responsibilities. T-01.C preserves shared execution state, events, history and recovery.

#### 39.3.9. Persistent and JOB-specific ENGINE preferences

Persistent ENGINE preferences are maintained in GENERATOR settings separately from JOB settings.

At JOB creation, GENERATOR preserves a snapshot of the effective persistent preferences.

The user may override the preferred ENGINE, control mode, execution mode or fallback policy for a particular JOB where those settings are supported. A JOB-specific override takes precedence only within that JOB and is recorded in its preference snapshot.

Subsequent changes to persistent preferences do not rewrite existing JOB snapshots or historical selection records.

An ENGINE may be changed after JOB creation before an ATTEMPT begins, or for a new ATTEMPT after the previous ATTEMPT has been stopped and its state reconciled.

An executing ATTEMPT must not be silently redirected. The actual state of the current ATTEMPT must first be established; a subsequent selection and execution decision is recorded separately.

Preferences do not override mandatory capability, compatibility, resource, privacy, authorization or execution-readiness requirements.

#### 39.3.10. ENGINE SELECTION RECORD and plan traceability

For every planned ENGINE selection, the ENGINE SELECTION RECORD preserves, at minimum:
- JOB and GENERATION OPERATION references, where assigned;
- ATTEMPT reference when applicable;
- source GENERATION SPECIFICATION and revision;
- TASK SPECIFICATION identity and revision;
- EXECUTION CONFIGURATION identity and revision;
- PROMPT, STYLE PROFILE and OUTPUT PROFILE revisions;
- selected ENGINE, VERSION and CONNECTION;
- capability records, evidence and test references;
- compatibility assessments and their revisions;
- resource/dependency assessment references;
- candidate list and REJECTION TRACE;
- ranking criteria, priority order and comparison results;
- control mode: AUTOMATIC, RECOMMENDED or USER-SELECTED;
- execution mode: LOCAL, CLOUD or HYBRID;
- PRIMARY and FALLBACK decisions;
- substitution-equivalence assessment and conditions;
- persistent and JOB-specific preference snapshot;
- reasons, limitations, warnings and unresolved uncertainty;
- decision actor/system and decision time.

Each materially revised selection creates a new record or revision linked to the preceding decision. Historical records are preserved.

ENGINE SELECTION RECORD does not create a parallel event/history mechanism. T-01.C remains responsible for shared event, state and history mechanisms.

#### 39.3.11. Plan change and reassessment

A-06 must reassess the plan when a material planning input or condition changes.

At minimum:
- a GENERATION SPECIFICATION, PROMPT, STYLE PROFILE or OUTPUT PROFILE change invalidates the affected plan and compatibility conclusions;
- an ENGINE VERSION, CONNECTION or material configuration change requires the applicable identity, capability and compatibility reassessment;
- a material resource or dependency change requires a renewed resource assessment from T-01.D;
- a material input/reference change requires reassessment of the affected input and ENGINE compatibility conditions;
- a change in privacy, external-processing or authorization conditions must be referred to the applicable permission and authorization controls.

A previous plan, selection or readiness assessment remains in history but must not be treated as current after material conditions change. Reassessment creates a new traceable record; it does not rewrite the prior decision.

A-06 does not itself approve changed creative requirements, renew authorization or dispatch a revised plan. Those actions remain with the user, Authorization Control, A-01 and A-02 within their respective boundaries.

### 39.4. GAP-05.4 — ENGINE EXECUTION READINESS

#### 39.4.1. EXECUTION READINESS ASSESSMENT

The assessment contains seven dimensions:
- ER-01 ENGINE IDENTITY — engine, version and connection match the approved plan;
- ER-02 COMPATIBILITY VALIDITY — assessment remains valid for current specification and profiles;
- ER-03 RESOURCE READINESS — required resources are available and sufficient;
- ER-04 CONFIGURATION READINESS — engine and connection parameters are valid;
- ER-05 INPUT READINESS — required inputs and references are available;
- ER-06 AUTHORIZATION READINESS — execution is permitted by current authorization;
- ER-07 EXECUTION CONTRACT READINESS — request, dispatch, response and error handling conform to T-01.E.

Overall outcomes: READY, CONDITIONALLY READY, NOT READY, UNKNOWN.

CONDITIONALLY READY never waives mandatory authorization or mandatory technical requirements.

#### 39.4.2. Change control between assessment and dispatch

Changes after a READY assessment are controlled as follows:
- RC-01 ENGINE VERSION change: recheck identity, capability and compatibility.
- RC-02 CONNECTION or configuration change: recheck availability and configuration.
- RC-03 resource change: repeat resource readiness assessment.
- RC-04 SPECIFICATION, STYLE or OUTPUT PROFILE change: previous readiness is invalid; perform new compatibility assessment and planning.
- RC-05 authorization change, expiry or revocation: block dispatch until current authorization is confirmed.

Repeat only the affected checks for a non-material or localized change, but perform an overall reassessment where requirements or authorization change. A previous assessment remains in history but cannot authorize dispatch after material conditions have changed.

A readiness result is bound to the exact plan revision, engine/version, connection/configuration revision, specification/profile revisions, input state, resource snapshot, authorization reference, and execution-contract revision. Revalidation creates a new assessment; it does not rewrite the prior one.

#### 39.4.3. EXECUTION READINESS RECORD v0.1

The logical record groups:
- identity: JOB, GENERATION OPERATION, ATTEMPT;
- plan and plan revision;
- engine/version/connection;
- compatibility references;
- resource readiness/snapshot;
- configuration revision;
- input and reference availability/integrity;
- authorization reference and validity;
- execution-contract revision;
- outcome, reasons, conditions, limitations, and assessment time.

Each assessment has its own identity. Reassessment creates a new record. Blocking reasons and their resolution are preserved. The record may reference an ATTEMPT but a repeated readiness check does not itself create an ATTEMPT. An ATTEMPT begins when a new technical execution attempt actually begins.

READINESS confirms permission/conditions to proceed; it does not prove dispatch, execution, ENGINE completion, RESULT registration, or quality acceptance.

#### 39.4.4. Responsibility and final gate

- **A-05** supplies current ENGINE, VERSION, CONNECTION and capability registry information and evidence.
- **A-06 — GENERATION PLANNER** owns TASK SPECIFICATION, EXECUTION CONFIGURATION, task-specific compatibility assessment, candidate evaluation, ENGINE selection, execution-mode planning, PRIMARY/FALLBACK planning and selection re-evaluation.
- **A-01 — JOB ORCHESTRATOR** manages the authorized JOB and GENERATION OPERATION lifecycle, admission and ATTEMPT lifecycle, including the mandatory Generator Authorization Gate. It applies the applicable authorization decision; it does not create task plans or perform ENGINE dispatch.
- **Authorization Control** owns authorization rules and permission decisions. The Generator Authorization Gate is the mandatory GENERATOR-side control boundary and cannot be bypassed.
- **A-02 — ENGINE EXECUTION GATEWAY** accepts only commands admitted through the applicable JOB and authorization controls; it performs final technical pre-dispatch checks, verifies the relevant ENGINE interaction conditions and controls command transmission and technical exchange. It does not create authorization, change the creative plan or independently select or silently replace an ENGINE.
- **T-01.D / ORCHESTRA** provide shared dependency/resource evaluation and external infrastructure coordination within their respective boundaries. ORCHESTRA is involved where required by the selected execution mode; it is not a mandatory intermediary for every operation.
- **T-01.E** defines ENGINE interaction contracts and provider-specific request/response behavior.
- **T-01.C** owns shared events, states, history, correlation, reconciliation and recovery.
- **A-03** owns response intake and RESULT / ASSET registration within its defined responsibility; actual output quality remains with RESULT VALIDATION / QC.

EXECUTION READINESS is therefore a coordinated control, not a permission created by A-06. A-01 controls JOB admission and the Generator Authorization Gate; A-02 enforces the applicable technical pre-dispatch and ENGINE interaction conditions.

If dispatch outcome is uncertain, reconcile using correlation, idempotency and execution history before retrying. Absence of a response does not prove non-execution. Preserve idempotency and prohibit hidden ENGINE substitution.

### 39.5. GAP-05.5 — ENGINE EXECUTION MONITORING & RESPONSE CONTROL

**Normative reference:** Section 40 — GAP-05.5 ENGINE EXECUTION MONITORING & RESPONSE CONTROL.

Section 40 is the single canonical functional model for:
- ENGINE EXECUTION MONITORING;
- ENGINE RESPONSE handling and correlation;
- ENGINE error classification;
- RETRY eligibility and control;
- RECOVERY and RESUMPTION;
- CANCELLATION and ABORT;
- ESCALATION;
- associated responsibility and interface boundaries.

This section retains the architectural cross-reference and traceability of GAP-05.5 within the Section 39 functional architecture.

No independent or competing monitoring, response-handling, retry or recovery model is established by this section.

The responsibility boundaries are:
- A-01 owns JOB, GENERATION OPERATION and ATTEMPT lifecycle decisions, including RETRY and RESUMPTION decisions.
- A-02 owns technical ENGINE dispatch, execution-side interaction, technical response handling and reporting of confirmed execution facts.
- A-03 owns RESULT INTAKE and RESULT / ASSET registration.
- A-08 owns RESULT VALIDATION / QC.
- T-01.C owns shared events, states, history, correlation, reconciliation and recovery mechanisms.
- T-01.E owns ENGINE interaction contracts.

The detailed functional rules and remaining technical work are defined exclusively in Section 40.

### 39.6. Cross-package consistency and ownership

The functional responsibility boundaries are:

- **A-01 — JOB ORCHESTRATOR:** owns JOB and GENERATION OPERATION lifecycle management, authorized-work admission, the mandatory Generator Authorization Gate, ATTEMPT creation and lifecycle control, RETRY and RESUMPTION decisions, lifecycle transitions and JOB closure. It uses confirmed technical facts reported by A-02. It does not perform ENGINE dispatch or technical ENGINE interaction.
- **A-02 — ENGINE EXECUTION GATEWAY:** owns the technical boundary for admitted ENGINE commands, final technical pre-dispatch checks, validation of the EFFECTIVE EXECUTION CONFIGURATION, command transmission, ENGINE interaction, technical response handling, execution-side cancellation and reporting of confirmed technical facts to A-01 and A-03. It does not create ATTEMPTs, decide JOB lifecycle transitions, grant authorization or independently select or silently replace an ENGINE.
- **A-03 — RESULT INTAKE:** owns material response intake, payload and file integrity/readability checks, output-item and file-set interpretation, idempotent RESULT / ASSET registration, identity and provenance linkage. It does not own technical ENGINE protocol handling, JOB / ATTEMPT lifecycle decisions or actual output quality assessment.
- **A-05 — ENGINE REGISTRY:** owns ENGINE, ENGINE VERSION, ENGINE CONNECTION and ENGINE CAPABILITY registry information; capability evidence and status; registry history; ENGINE TEST PROFILE registry; test evidence references and comparative BENCHMARK history.
- **A-06 — GENERATION PLANNER:** owns task planning, TASK SPECIFICATION, PLANNED EXECUTION CONFIGURATION, task-specific compatibility assessment, candidate evaluation, ranking, ENGINE selection, selection rationale, execution-mode planning, PRIMARY/FALLBACK planning, preference application, plan reassessment and ENGINE SELECTION RECORD.
- **CREATIVE CONTINUITY MANAGEMENT (internal functional responsibility; no A-block number assigned):** owns the functional coordination of VARIANT / ITERATION continuity, explicit creative-branch relationships, selection of an exact source RESULT/version for further development, and preservation of creative-development history. It does not create JOBs, GENERATION OPERATIONs, ATTEMPTs or authorization and does not replace A-01, A-03, A-06 or A-08.
- **T-01.A — IDENTITY & RELATIONSHIPS:** owns internal identity, ownership, relationships, external identity mapping and correlation.
- **T-01.B — DOMAIN MODEL:** owns the shared logical domain entities and their relationships within its defined scope.
- **T-01.C — EVENT / STATE / HISTORY / RECOVERY:** owns shared event, state, history, reconciliation and recovery mechanisms.
- **T-01.D — DEPENDENCY:** owns shared dependency evaluation and resource coordination. It consumes applicable ENGINE availability, capability and resource facts but does not own ENGINE registry information, external ENGINE telemetry or ENGINE SELECTION.
- **T-01.E — ENGINE INTERACTION:** owns external ENGINE interaction contracts, CONNECTION interaction facts, request, delivery, execution, response and ENGINE-specific normalization.
- **Authorization Control:** owns authorization rules and permission decisions. The Generator Authorization Gate is the mandatory internal control boundary and is not owned by A-06.
- **ORCHESTRA:** coordinates external infrastructure, services, routes and resources where required. Where applicable, it materializes EFFECTIVE EXECUTION CONFIGURATION from BASE CONFIGURATION and A-06 planning requirements. It does not own GENERATOR task requirements, creative decisions, ENGINE selection, authorization decisions, JOB / ATTEMPT lifecycle or the PLANNED EXECUTION CONFIGURATION.
- **RESULT VALIDATION / QC:** owns actual generated-output quality assessment; successful ENGINE execution is not quality acceptance.
- **Generator administrator:** controls the standard ENGINE TEST PROFILE methodology within the Generator governance model.

Ownership invariants:

1. A-05 supplies trustworthy, scoped and traceable ENGINE information; A-06 consumes it for task-specific planning and selection.
2. A-06 prepares and versions the plan; A-01 manages the authorized JOB and operation lifecycle and applies the Generator Authorization Gate; A-02 performs technical dispatch and ENGINE interaction.
3. T-01.D evaluates dependencies and resource sufficiency; it does not select an ENGINE.
4. Authorization Control owns permission decisions; neither A-06 nor ORCHESTRA can create or expand authorization.
5. T-01.E provides ENGINE interaction contracts and facts; it does not take over A-06 planning or business selection logic.
6. T-01.C remains the shared event, state, history, reconciliation and recovery owner.
7. A-05 test evidence and BENCHMARK records do not replace RESULT VALIDATION / QC.
8. ORCHESTRA coordinates external infrastructure when required but does not change GENERATOR domain rules or become a mandatory intermediary for every generation.
9. CREATIVE CONTINUITY MANAGEMENT preserves creative branch and development history but does not create authorization or take over JOB / ATTEMPT lifecycle, planning, RESULT intake or QC.
10. USER SELECTION is a creative-direction decision and is not AUTHOR_ACCEPTANCE.
11. RESULT REGISTRATION, ASSET COMPLETENESS, STORAGE AVAILABILITY, QUALITY STATUS, USER SELECTION and AUTHOR_ACCEPTANCE remain independent dimensions.

The following distinctions are mandatory:

ENGINE IDENTITY ≠ ENGINE VERSION ≠ ENGINE CONNECTION.

ENGINE CAPABILITY ≠ CAPABILITY EVIDENCE ≠ CAPABILITY STATUS.

CAPABILITY ≠ COMPATIBILITY ≠ RESOURCE SUFFICIENCY ≠ RESULT QUALITY.

TASK SPECIFICATION ≠ PLANNED EXECUTION CONFIGURATION ≠ EFFECTIVE EXECUTION CONFIGURATION.

PLAN PREPARED ≠ AUTHORIZED ≠ READY ≠ DISPATCHED ≠ EXECUTED.

REGISTERED ≠ AVAILABLE ≠ COMPATIBLE ≠ SELECTED ≠ READY ≠ EXECUTED.

TESTED ≠ VERIFIED.

ENGINE EXECUTION COMPLETION ≠ RESPONSE VALIDATED ≠ RESULT ACCEPTED ≠ QUALITY PASSED.

ENGINE RESPONSE HANDLING ≠ RESULT INTAKE ≠ RESULT VALIDATION / QC.

ATTEMPT LIFECYCLE DECISION ≠ TECHNICAL EXECUTION ACTION.

### 39.7. Source reconciliation and documentary limitations

This update records the decisions accepted in the working conversation and their functional boundaries. It is not proof that every original DRAGA1 proposition has been reviewed and assigned a destination.

Still required:
1. Continue sequential review of the complete relevant DRAGA1 GENERATOR material, including untagged passages and earlier source wording.
2. Classify each proposition as new, refinement, correction, contradiction, open question, or already covered.
3. Map each proposition to the Extract, IF-REGISTRY, baseline, functional model or technical specification as appropriate.
4. Verify that no source meaning, condition, limitation, or historical decision is lost.
5. Record unresolved discrepancies and preserve source traceability.
6. Only after separate authorization for each transfer, verify the actual destination content after the write.

A-05 F-01–F-06 in v0.9.1 consolidate the scoped functional clarifications based on DRAGA1 §§107–115, the current Extract §§27 and 39, and IF-REGISTRY v0.4. This is a targeted source-to-model reconciliation for the identified A-05 material; it is not a claim that every DRAGA1 section has undergone a complete sequential review.

A-06 F-01–F-07 in v0.9.2 consolidate the scoped GENERATION PLANNER responsibility based on DRAGA1 §§108.3–108.18 and §111.6, the current Extract §§27 and 39, and IF-REGISTRY v0.5. The reconciliation integrates the existing selection, resource, execution-mode, monitoring, test, BENCHMARK, failover and preference rules into one A-06 responsibility without creating duplicate registry, resource, authorization, JOB-lifecycle or ENGINE-interaction mechanisms. This is a targeted source-to-model reconciliation, not a claim that every DRAGA1 section has undergone a complete sequential review.

A-01–A-06 integration corrections F-01–F-05 in v0.9.3 reconcile the functional responsibility boundaries using the current Extract v0.9.2, DRAGA1 §111.1–§111.6 and related existing execution, configuration, response, recovery and result-assessment sections.

The reconciliation clarifies:
- A-06 planned execution configuration versus ORCHESTRA effective configuration materialization;
- A-01 lifecycle ownership versus A-02 technical execution and recovery actions;
- A-02 technical response handling versus A-03 material RESULT intake and registration;
- Section 40 as the canonical GAP-05.5 functional model;
- RESULT INTAKE versus RESULT VALIDATION / QC terminology and ownership.

This is a targeted integration reconciliation. It is not a claim that the complete DRAGA1 has undergone a sequential review.

No DRAGA1 source history is modified or cleared by this update.

RESULT CHAIN reconciliation — DRAGA1 §113.9–§113.19 and current Extract §§17, 18 and 31:

This v0.9.4 update consolidates the scoped RESULT CHAIN material from DRAGA1 §113.9–§113.19 against the current Extract domain model and the established A-01–A-06 / A-08 responsibility boundaries. This is a targeted section-focused reconciliation, not a claim that the complete DRAGA1 has undergone a full sequential review.

The reconciliation records the following source outcomes:
- RESULT identity, registration, provenance and cardinality: incorporated or clarified in §§17.3.1–17.3.6.
- RESULT ASSET identity, derivation and storage separation: incorporated or clarified in §§17.3.2–17.3.4.
- EXPECTED ASSET MANIFEST and ASSET COMPLETENESS: incorporated functionally; physical entity/version representation remains open.
- QC RECORD and independent QC history: incorporated in §17.3.5; detailed record schema remains technical work.
- USER SELECTION versus AUTHOR_ACCEPTANCE: clarified in §§31.3–31.4.
- VARIANT / ITERATION creative continuity: clarified in §17.4.1 without assigning an A-block number or creating a separate software module.
- Lifecycles and cardinality: functional distinctions retained; final state machines, decision precedence and physical data structures remain open.

Source divergence — DRAGA1 §113.17 described FEED and MY ARCHIVE as independent collections of RESULT membership. The later and currently normative Extract §18 refines this model: FEED displays VARIANTs, while MY ARCHIVE may contain VARIANTs or individually selected RESULT/version entries. This v0.9.4 update preserves the later Extract rule and does not revert FEED to individual RESULT cards.

The update does not create a separate RESULT PROVENANCE engine or duplicate the shared PROVENANCE service. RESULT source relationships and evidence references remain linked to the established provenance responsibilities. No DRAGA1 source history is modified or cleared by this update.


The IF-REGISTRY v0.5 is not changed by this update: A-06 consumes the existing T-01.A–T-01.E logical boundaries; no additional technical interface contract is approved by this functional consolidation.

DRAGA1 has not been modified by this update. No code, database schema, technical implementation, or test suite has been changed or claimed complete.


### 39.8. A-06 GENERATION PLANNER — FUNCTIONAL EXIT POINT

**Status: CLOSED FOR THIS DESIGN STAGE — FUNCTIONAL ARCHITECTURAL LEVEL.**

A-06 — GENERATION PLANNER is functionally consolidated for the current design stage.

The consolidated responsibility includes:
- transformation of a ready GENERATION SPECIFICATION into TASK SPECIFICATION and EXECUTION CONFIGURATION;
- ENGINE candidate discovery, mandatory filtering, compatibility assessment, ranking and selection;
- application of the agreed comparison priority order and evidence constraints;
- AUTOMATIC, RECOMMENDED and USER-SELECTED control modes;
- LOCAL / CLOUD / HYBRID execution-mode planning;
- use of scoped ENGINE capability, test and BENCHMARK evidence;
- PRIMARY / FALLBACK planning and controlled substitution;
- persistent and JOB-specific ENGINE preferences;
- versioned ENGINE SELECTION RECORD and plan reassessment;
- explicit responsibility boundaries with A-01, A-02, A-03, A-05, T-01.A–T-01.E, Authorization Control, RESULT VALIDATION / QC and ORCHESTRA.

The existing functional rules in §§27.2–27.14 remain the baseline for selection priorities, resource sufficiency, execution modes, monitoring, tests, BENCHMARK, failover and preferences. §39.3 integrates these rules under the single A-06 GENERATION PLANNER responsibility. No parallel selection engine or duplicate registry/resource/history mechanism is created.

A-06 prepares the plan; A-01 manages JOB admission, authorization-gate application and the ATTEMPT lifecycle; A-02 controls technical dispatch and ENGINE interaction. A-06 does not grant authorization, consume creative quota, launch an ENGINE or guarantee resource availability.

This functional closure does not mean:
- physical data models or database schemas are complete;
- TASK SPECIFICATION or EXECUTION CONFIGURATION has been implemented;
- ranking formulas, numeric weights or statistical methods have been technically specified;
- LOCAL / CLOUD / HYBRID routing has been implemented;
- provider integrations or ENGINE adapters have been completed;
- authorization, dispatch, retry, recovery or failover algorithms have been implemented;
- software tests have been executed or passed;
- the Generator is deployed or operationally ready.

Remaining work belongs to subsequent technical design, implementation and validation. It does not prevent closure of the current functional architecture stage.

DRAGA1 source history is preserved and is not modified or cleared by this consolidation.

## 40. GAP-05.5 — ENGINE EXECUTION MONITORING & RESPONSE CONTROL

**Status:** Functional model agreed at approximately 90% qualitative readiness. This section consolidates the agreed monitoring, response handling, error classification, retry, recovery/resumption, cancellation/abort, and escalation controls. The percentage is not implementation progress or test coverage. Sequential DRAGA1 reconciliation remains incomplete.

### 40.1. Purpose and boundaries

GAP-05.5 defines how GENERATOR monitors ENGINE execution, receives and validates responses, classifies errors, controls retries, restores interrupted operations, handles cancellation/abort, and escalates unresolved problems.

Mandatory distinctions:
- ENGINE execution, RESPONSE processing, and RESULT lifecycle are separate processes.
- A connection failure does not prove that execution stopped.
- A received response is not automatically an accepted RESULT.
- Recovery does not automatically create a new ATTEMPT.
- Shared events, states, history, correlation, and recovery remain under T-01.C; no parallel history system is introduced.

Responsibility boundary:

- A-01 owns the JOB / GENERATION OPERATION / ATTEMPT lifecycle and decides whether RETRY, RESUMPTION, WAIT, RECONCILE or other lifecycle transitions are permitted.
- A-02 performs technical execution and recovery actions within the admitted operation, obtains technical confirmations and reports execution facts to A-01.
- A-03 handles material RESULT INTAKE and registration after technical response handling.
- A-08 owns actual RESULT VALIDATION / QC.

Technical monitoring and recovery mechanisms do not transfer lifecycle ownership from A-01 to A-02.

### 40.2. ENGINE EXECUTION MONITORING v0.1

Five monitoring areas:
- **EM-01 DISPATCH:** request transmission and transport confirmation.
- **EM-02 EXECUTION STATE:** ENGINE acknowledgement, start, progress, and completion.
- **EM-03 CONNECTION:** connection state and ability to receive a response.
- **EM-04 RESPONSE:** response receipt, structure, and completeness.
- **EM-05 TIME & FAILURE:** timeouts, errors, delays, and missing responses.

Agreed normal monitoring milestones:
DISPATCH_PENDING, DISPATCHED, ENGINE_ACKNOWLEDGED, EXECUTING, ENGINE_COMPLETED, RESPONSE_RECEIVED, RESPONSE_VALIDATED.

Exceptional observations:
DISPATCH_FAILED, EXECUTION_FAILED, TIMEOUT, CONNECTION_LOST, RESPONSE_INVALID, EXECUTION_UNKNOWN.

These are not one simple linear state machine. Connection loss may occur at different execution stages. The terms ENGINE_ACKNOWLEDGED and ACCEPTED are retained as distinct labels pending canonical state-vocabulary reconciliation; they must not be silently treated as synonyms.

Mandatory distinction: ENGINE COMPLETED ≠ RESULT ACCEPTED ≠ QUALITY PASSED.

### 40.3. RESPONSE HANDLING RULES RP-01–RP-05

- **RP-01 PARTIAL RESPONSE:** preserve received material and mark incompleteness. A partial response is not by itself a complete RESULT. Where a discrete output item has reliable correlation and sufficient identity and integrity to satisfy the minimum A-03 intake criteria, A-03 may register it as a RESULT with incomplete ASSET COMPLETENESS. Where those minimum criteria are not met, preserve the material as unregistered or quarantined intake material pending reconciliation. Never present an incomplete RESULT as complete.
- **RP-02 MULTIPLE OUTPUTS:** each distinct output item/variant has its own identity and links to the originating JOB, ATTEMPT, and RESPONSE.
- **RP-03 MULTIPLE FILES:** verify file-set completeness and each file's relationship/purpose; one output item may consist of multiple files.
- **RP-04 LATE RESPONSE:** correlate a late response to its original execution, including after TIMEOUT. Timeout alone neither cancels execution nor creates a new ATTEMPT.
- **RP-05 CONFLICTING RESPONSE:** preserve contradictory facts and route them to reconciliation; do not silently overwrite or arbitrarily select one.

Logical correlation identifiers:
job_id, generation_operation_id, execution_attempt_id, engine_id, engine_version_id, connection_id, request_id, response_id, output_item_id, asset_id.

Response-processing outcomes:
RESPONSE_COMPLETE, RESPONSE_PARTIAL, RESPONSE_INVALID, RESPONSE_CONFLICTED, RESPONSE_UNCORRELATED, RESPONSE_PENDING.

These outcomes do not replace ENGINE EXECUTION state or RESULT lifecycle status. A response without reliable correlation must not automatically enter the user-facing FEED.

#### RESPONSE HANDLING AND RESULT INTAKE BOUNDARY

A-02 owns ENGINE RESPONSE handling at the technical interaction level:
- receipt of the ENGINE response;
- request/response correlation;
- ENGINE interaction-contract and protocol checks;
- technical response structure and transport-level validation;
- identification of missing, late, duplicated or conflicting technical responses;
- reporting of confirmed execution and response facts to A-01 and A-03.

A-03 owns material RESULT INTAKE after technical response handling:
- verification that expected output data and files are present;
- file integrity, availability and readability checks;
- interpretation of output-item and multi-file composition;
- distinction between one RESULT with multiple files and multiple independent RESULT items;
- assignment of RESULT and ASSET identities;
- idempotent registration and duplicate protection;
- preservation of links to JOB, GENERATION OPERATION, ATTEMPT, ENGINE, ENGINE VERSION, exact specification and configuration revisions, and input/reference provenance.

A technically received or protocol-validated response is not automatically a registered RESULT.

A partial, damaged, inaccessible or incomplete payload must not be represented as a complete registered RESULT unless the applicable intake criteria are satisfied. A discrete partial output that meets minimum identity, correlation and integrity criteria may be registered as an incomplete RESULT; material that does not meet those criteria remains unregistered or quarantined pending reconciliation. Registration of a partial RESULT does not imply completeness, QC success or author acceptance.

A-03 does not repeat A-02 protocol handling and does not perform actual output quality assessment.

A-08 RESULT VALIDATION / QC assesses the registered RESULT against the applicable creative, technical and output requirements.

The following stages remain distinct:

ENGINE RESPONSE RECEIVED
≠ RESPONSE TECHNICALLY VALIDATED
≠ RESULT INTAKE COMPLETED
≠ RESULT VALIDATED / QC PASSED
≠ AUTHOR ACCEPTANCE.

### 40.4. ENGINE ERROR CLASSIFICATION v0.1

Error categories:
- **EC-01 ENGINE / PROVIDER ERROR:** error originating in ENGINE or provider operation.
- **EC-02 TRANSPORT / CONNECTION ERROR:** network, transport, endpoint, or connection failure.
- **EC-03 EXECUTION ERROR:** accepted execution could not be completed.
- **EC-04 RESOURCE ERROR:** insufficient resources, quota exhaustion, or resource unavailability.
- **EC-05 CONFIGURATION ERROR:** invalid or incompatible ENGINE/CONNECTION configuration.
- **EC-06 CONTRACT / RESPONSE ERROR:** contract violation, malformed response, missing required fields, or invalid payload.
- **EC-07 AUTHORIZATION / POLICY ERROR:** missing, expired, revoked, or denied authorization; policy block.
- **EC-08 GENERATOR INTERNAL ERROR:** internal GENERATOR failure during preparation, dispatch, intake, or processing.

Each error has three independent characteristics:
- **ERROR CLASS:** one or more applicable error categories.
- **SEVERITY:** CRITICAL, HIGH, MEDIUM, or LOW.
- **EXECUTION STATE:** NOT_STARTED, DISPATCHED, ACCEPTED, EXECUTING, COMPLETED, FAILED, or UNKNOWN.

ERROR CLASS, SEVERITY, and EXECUTION STATE are independent; one must not be inferred from another. In particular, UNKNOWN is not FAILED.

**ERROR RECORD v0.1** logically captures:
error_id; JOB / GENERATION OPERATION / ATTEMPT; request_id / response_id; ENGINE / VERSION / CONNECTION; error_class; reason_code; severity; execution_state; retryability; detection_source; error_timestamp; evidence_reference; diagnostic_message; resolution_status.

These are logical fields, not an approved physical database schema. One operation may have multiple related error records; facts are retained rather than collapsed into a single guessed cause.

### 40.5. RETRY ELIGIBILITY & CONTROL v0.1

Retry eligibility outcomes:
- **RETRY_ALLOWED:** retry is safe and authorized.
- **RETRY_CONDITIONAL:** retry may proceed only after stated conditions are met.
- **RETRY_BLOCKED:** retry is prohibited.
- **RETRY_UNKNOWN:** retry safety has not been established.

Mandatory checks:
- **RT-01:** execution state is known with sufficient confidence.
- **RT-02:** duplicate execution and side-effect risks are controlled.
- **RT-03:** the classified cause permits retry.
- **RT-04:** ENGINE/CONNECTION is available, or an independently assessed permitted fallback is selected.
- **RT-05:** resources and configuration are rechecked.
- **RT-06:** current AUTHORIZATION covers the new ATTEMPT.

Rules:
1. No infinite automatic retry chains.
2. Retry limits and backoff are defined by the applicable ENGINE/provider and operation policy; no universal numeric limit is assumed here.
3. A retry that requires a new technical execution is authorized and registered as a new ATTEMPT by A-01 before the corresponding execution is dispatched. A-02 must not independently create or register ATTEMPTs.
4. A readiness recheck alone does not create an ATTEMPT.
5. Every attempt, cause, engine choice, authorization basis, and outcome is retained.
6. Exhausted retries lead to RECOVERY or ESCALATION, not uncontrolled repetition.
7. A material change to GENERATION SPECIFICATION, STYLE, or OUTPUT PROFILE requires a new specification and JOB under the existing change rules.

#### ATTEMPT LIFECYCLE OWNERSHIP

A-01 evaluates retry eligibility, verifies the applicable authorization and creates the new ATTEMPT when a retry is permitted.

A-02 performs the technical retry only after receiving the admitted execution command and the applicable ATTEMPT identity. It reports dispatch, execution, error and response facts to A-01.

A technical recovery action that continues the same ATTEMPT does not automatically create a new ATTEMPT. A new execution requiring a new ATTEMPT must pass through A-01 lifecycle and authorization controls.

A TIMEOUT or missing response does not itself authorize retry. If execution is UNKNOWN, reconciliation must establish the actual state and duplicate-effect risk first.

### 40.6. RECOVERY & RESUMPTION CONTROL v0.1

Recovery types:
- **RCY-01 CONNECTION RECOVERY:** restore or re-establish ENGINE connection.
- **RCY-02 EXECUTION STATE RECOVERY:** determine the actual execution state.
- **RCY-03 RESPONSE RECOVERY:** retrieve or restore a missing, delayed, or interrupted response.
- **RCY-04 RESULT RECOVERY:** restore correct RESULT / ASSET registration from received evidence.
- **RCY-05 RESOURCE RECOVERY:** restore required resource availability.
- **RCY-06 GENERATOR PROCESS RECOVERY:** restore an interrupted internal GENERATOR process.

**RESUMPTION POINT** records the JOB and ATTEMPT, last confirmed execution stage, confirmed and unfinished actions, received RESPONSE / RESULT / ASSET, checks that must be repeated, and remaining blocking conditions.

A RESUMPTION POINT is a recovery reference, not a new JOB or ATTEMPT.

Possible recovery decisions:
RESUME, RETRY, WAIT, RECONCILE, ABORT, ESCALATE.

#### RECOVERY DECISION OWNERSHIP

A-01 owns the lifecycle decision to RESUME, RETRY, WAIT, RECONCILE or ABORT within its authority and applicable authorization rules.

A-02 performs the corresponding technical recovery actions, including connection recovery, execution-state queries, response retrieval and provider-supported resumption or cancellation. It reports confirmed facts and unresolved uncertainty to A-01.

A-02 must not convert a technical recovery outcome into an independent JOB or ATTEMPT lifecycle transition.

A-03 performs RESULT / ASSET recovery and registration actions within its intake responsibility, preserving idempotency and provenance.

Seven preservation rules:
1. Received data is not discarded merely because execution was interrupted.
2. A partial RESPONSE is not automatically promoted to a complete RESULT.
3. A late RESPONSE is correlated to the original execution.
4. Re-receipt of the same RESPONSE must not create a duplicate RESULT.
5. Conflicting facts are preserved and reconciled.
6. History is append-only for new facts; earlier events are not rewritten.
7. RESUMPTION does not bypass current AUTHORIZATION or renewed resource/readiness checks.

### 40.7. CANCELLATION & ABORT CONTROL v0.1

**CANCELLATION** is a request to stop an operation. **ABORT** is controlled termination of execution where the mechanism supports it and termination is confirmed.

Scenarios:
- **CA-01:** before DISPATCH — prevent launch.
- **CA-02:** after DISPATCH but before acknowledgement — request cancellation and establish actual state.
- **CA-03:** during EXECUTION — request ENGINE stop if supported; verify actual termination.
- **CA-04:** after ENGINE COMPLETED — do not represent completed execution as cancelled.
- **CA-05:** during RESPONSE PROCESSING — preserve material already received.
- **CA-06:** while state is UNKNOWN — do not claim cancellation succeeded without confirmation.

Cancellation/abort states:
CANCELLATION_REQUESTED, CANCELLATION_ACCEPTED, CANCELLATION_REJECTED, ABORT_IN_PROGRESS, ABORTED, CANCELLATION_UNCONFIRMED, CANCELLATION_FAILED, TOO_LATE_TO_CANCEL.

Seven guarantees:
1. Cancellation does not erase JOB or ATTEMPT history.
2. Received RESPONSE, RESULT, and ASSET are preserved.
3. Cancellation does not automatically delete user materials.
4. A subsequent launch follows RETRY CONTROL and applicable authorization.
5. A completed execution remains recorded even if cancellation was requested later.
6. An uncertain cancellation outcome requires reconciliation.
7. The user must not be told execution has stopped until that is confirmed.

Provider acceptance of a cancellation request is not, by itself, proof that execution stopped.

#### CANCELLATION OWNERSHIP

A-01 owns the GENERATOR-side decision and lifecycle recording associated with cancellation or abort of a JOB or ATTEMPT.

A-02 performs the technical cancellation or abort request through the applicable ENGINE interaction contract and obtains or reports confirmation of the actual execution state.

A technical cancellation request or provider acknowledgement does not independently close the JOB or ATTEMPT. A-01 records the lifecycle outcome based on confirmed technical facts.

A-02 must not report successful termination without sufficient confirmation from the ENGINE or execution environment.

### 40.8. ESCALATION CONTROL v0.1

Escalation levels:
- **L0 AUTOMATED HANDLING:** permitted automated diagnosis and handling.
- **L1 GENERATOR OPERATIONS:** GENERATOR operational handling.
- **L2 ENGINE / PROVIDER SUPPORT:** ENGINE, VERSION, CONNECTION, and provider issues.
- **L3 ORCHESTRA / SYSTEM COORDINATION:** cross-system, infrastructure, and shared-resource issues.
- **L4 AUTHORIZATION / GOVERNANCE:** authorization, policy, security, and contested decisions.

Escalation routes to the responsible owner; it need not pass sequentially through every level.

Escalation triggers:
- **ES-01:** repeated errors after permitted retries.
- **ES-02:** EXECUTION STATE remains UNKNOWN.
- **ES-03:** conflicting RESPONSE or RESULT.
- **ES-04:** ENGINE EXECUTION CONTRACT violation.
- **ES-05:** critical error or integrity risk.
- **ES-06:** mandatory resources unavailable.
- **ES-07:** authorization denied or uncertain.
- **ES-08:** recovery deadline exceeded.
- **ES-09:** recurring ENGINE/provider issue.
- **ES-10:** issue exceeds the current owner's authority.

**ESCALATION RECORD** logically captures escalation_id; JOB / GENERATION OPERATION / ATTEMPT; originating error and classification; confirmed execution state; recovery/retry history; related RESPONSE / RESULT / ASSET; actions already taken; unresolved risks and uncertainties; requested decision; responsible recipient; timestamps and evidence.

Escalation states:
ESCALATION_PENDING, ESCALATED, ACKNOWLEDGED, UNDER_REVIEW, ACTION_REQUIRED, RESOLVED, REJECTED, CLOSED.

RESOLVED and CLOSED are distinct: technical resolution does not necessarily mean all verification and closure obligations are complete.

Seven governance rules:
1. Escalation does not create a new JOB or ATTEMPT.
2. Transfer of responsibility does not erase prior history or preservation duties.
3. UNKNOWN and unverified assumptions remain explicit.
4. Critical errors may immediately block further execution.
5. Escalation does not bypass AUTHORIZATION CONTROL.
6. Return to a lower level requires a recorded decision and conditions.
7. Recurring errors feed ENGINE/provider reliability analysis and improvement.

### 40.9. Responsibility and interface boundaries

- A-01 — JOB ORCHESTRATOR: owns JOB and GENERATION OPERATION lifecycle, ATTEMPT creation and lifecycle transitions, admission, Generator Authorization Gate application, RETRY and RESUMPTION decisions, cancellation-related lifecycle decisions and closure. It uses confirmed technical facts from A-02.

- A-02 — ENGINE EXECUTION GATEWAY: owns technical readiness checks, EFFECTIVE EXECUTION CONFIGURATION validation, dispatch, ENGINE interaction, technical response receipt and protocol/correlation validation, execution-side error handling, technical recovery and cancellation actions. It reports confirmed execution and response facts to A-01 and A-03. It does not create ATTEMPTs or independently decide lifecycle transitions.

- A-03 — RESULT INTAKE: owns material payload intake, output completeness and integrity checks, file-set interpretation, RESULT / ASSET identity, idempotent registration, provenance and source linkage. It does not own technical ENGINE protocol handling or quality assessment.

- A-04 — HANDOFF MANAGER: owns subsequent controlled transfer of registered materials and results under the applicable HANDOFF contracts. HANDOFF does not replace RESULT INTAKE or RESULT VALIDATION / QC.

- A-05 — ENGINE REGISTRY: owns ENGINE, VERSION, CONNECTION and CAPABILITY registry information, capability evidence/status, registry history, TEST PROFILE registry and comparative BENCHMARK history.

- A-06 — GENERATION PLANNER: owns TASK SPECIFICATION, PLANNED EXECUTION CONFIGURATION, compatibility assessment, candidate evaluation, ranking, ENGINE selection, execution-mode planning, PRIMARY/FALLBACK planning and reassessment. It does not materialize external infrastructure configuration or execute the ENGINE.

- A-08 — RESULT VALIDATION / QC: owns actual generated-output assessment against applicable creative, technical and output requirements. It does not register incoming ENGINE responses or create RESULT / ASSET identities.

- ORCHESTRA: owns external infrastructure coordination and, where required, materialization of EFFECTIVE EXECUTION CONFIGURATION from BASE CONFIGURATION and A-06 planning requirements. It does not own Generator lifecycle, authorization, ENGINE selection or RESULT registration.

- T-01.C: owns shared EVENT / STATE / HISTORY / RECOVERY / correlation and reconciliation mechanisms; no parallel history system is created.

- T-01.D: owns shared dependency evaluation and resource coordination.

- T-01.E: owns ENGINE interaction contracts, CONNECTION interaction facts and provider-specific request/dispatch/execution/response behavior.

- Authorization Control: owns authorization rules and permission decisions. A-01 applies the mandatory Generator Authorization Gate.

Responsibility invariants:

1. A-01 creates and manages ATTEMPT identities and lifecycle transitions; A-02 executes only an admitted ATTEMPT.
2. A-02 validates and reports technical response facts; A-03 validates and registers material RESULT payloads.
3. A-03 registration does not certify output quality; A-08 owns RESULT VALIDATION / QC.
4. A-06 plans; ORCHESTRA materializes infrastructure configuration where required; A-02 validates the effective technical configuration before dispatch.
5. A-05 supplies engine registry and evidence facts; A-06 consumes them for planning and selection.
6. T-01.C remains the shared event, state, history, correlation, reconciliation and recovery owner.
7. No component may silently transfer ownership of JOB / ATTEMPT lifecycle, authorization, ENGINE selection, RESULT registration or QC to another component.

### 40.10. Cross-model invariants

1. ENGINE CAPABILITY ≠ COMPATIBILITY ≠ RESOURCE SUFFICIENCY ≠ RESULT QUALITY.
2. COMPATIBLE ≠ SELECTED ≠ READY ≠ EXECUTED.
3. ENGINE COMPLETED ≠ RESPONSE VALIDATED ≠ RESULT ACCEPTED ≠ QUALITY PASSED.
4. TIMEOUT ≠ EXECUTION FAILED.
5. CANCELLATION REQUESTED ≠ ABORTED.
6. RECOVERY ≠ RETRY.
7. ESCALATED ≠ RESOLVED.
8. Monitoring and response records do not create a parallel T-01.C history.
9. PLANNED EXECUTION CONFIGURATION ≠ EFFECTIVE EXECUTION CONFIGURATION.
10. ATTEMPT CREATION / LIFECYCLE DECISION ≠ TECHNICAL RETRY ACTION.
11. ENGINE RESPONSE VALIDATION ≠ RESULT INTAKE.
12. RESULT INTAKE ≠ RESULT VALIDATION / QC.
13. RESULT VALIDATION / QC ≠ AUTHOR ACCEPTANCE.
9. A-06 owns PLANNED EXECUTION CONFIGURATION; ORCHESTRA materializes EFFECTIVE EXECUTION CONFIGURATION where required; A-02 validates the effective technical configuration before dispatch.
10. A-01 owns ATTEMPT creation and lifecycle transitions. A-02 reports technical facts and performs technical execution actions but does not independently create ATTEMPTs or decide JOB lifecycle transitions.
11. A-02 owns ENGINE protocol and technical response handling. A-03 owns material RESULT INTAKE and registration. A-08 owns RESULT VALIDATION / QC.
12. ENGINE RESPONSE RECEIVED or technically validated does not mean that a complete RESULT has been registered. RESULT registration does not mean that QC has passed.

### 40.11. Remaining technical work and open questions

The functional model is agreed; the following work remains open and must not be represented as implemented:
- provider-specific reason-code mapping and normalization for EC-01–EC-08;
- numeric retry limits, backoff, timeouts, monitoring deadlines, and provider-specific SLAs;
- actual provider support/guarantees for cancellation, execution-state queries, response retrieval, and resumption;
- detailed event/state mapping into T-01.C;
- detailed contract fields and error scenarios in T-01.E;
- canonical reconciliation of milestone terminology, including ENGINE_ACKNOWLEDGED versus ACCEPTED;
- physical schema, API/adapter contracts, executable tests, and implementation.

### 40.12. Readiness and source reconciliation

GAP-05.5 functional readiness is estimated at **90%**. This is a qualitative assessment of functional-model maturity, not test coverage or implementation progress.

This update consolidates decisions accepted in the working conversation. It does **not** prove that every original DRAGA1 proposition has been reviewed and assigned a destination.

The mandatory sequential DRAGA1 review remains open:
1. Review the complete relevant GENERATOR material, including untagged passages and earlier source wording.
2. Classify each proposition as new, refinement, correction, contradiction, open question, or already covered.
3. Assign each proposition to the Extract, IF-REGISTRY, baseline, functional model, or technical specification as appropriate.
4. Verify that no source meaning, condition, limitation, or historical decision is lost.
5. Record unresolved discrepancies and preserve source traceability.
6. After separately authorized transfers, verify the actual destination content.

DRAGA1 has not been modified. No code, database schema, technical implementation, or test suite has been changed or claimed complete.

## 41. IMAGE INPUT & REFERENCE MANAGEMENT

**Status:** Functional design prepared and accepted in the working discussion. This section reuses the shared DIGITAL ASSET MANAGEMENT, PROVENANCE, RIGHTS and ENGINE CAPABILITY models. Technical schemas, upload implementation, engine-specific limits and tests remain open.

### 41.1. Purpose and responsibility

IMAGE INPUT provides the user-facing and operational workflow for selecting, uploading, previewing, validating, assigning and using images as inputs to a GENERATION SPECIFICATION.

It supports:
- generation of new images using one or more references;
- reuse of images already available to the user;
- preparation of image inputs for a specific generation task;
- recording of the exact images and roles used in each ATTEMPT.

IMAGE INPUT does not establish a separate image-storage system and does not replace shared DIGITAL ASSET MANAGEMENT, PROVENANCE, RIGHTS or ENGINE REGISTRY.

### 41.2. Image sources

Supported source categories:

1. New image uploads from the user's device.
2. Existing GENERATOR FEED materials.
3. MY ARCHIVE materials.
4. Previously registered GENERATION RESULT assets.
5. Other GY-GY Club sources available to the user under applicable access and usage permissions.

Every selected image must resolve to a specific DIGITAL ASSET and exact asset version.

Selecting or uploading an image does not automatically make it an active generation input. The user must explicitly include and confirm it for the relevant specification.

### 41.3. User-facing workflow

The first-version workflow is available directly in the main GENERATOR interface.

The user can:

1. Add one or multiple images.
2. Preview the selected images.
3. Assign or change image roles where needed.
4. Change their order where order is relevant.
5. Replace or remove an image from the current specification.
6. Review validation and ENGINE compatibility feedback.
7. Review the final input set and external-transfer implications.
8. Confirm the selected inputs for execution.

The interface must not require unnecessary technical fields during ordinary upload. Additional information is requested only when required to resolve a material ambiguity, technical limitation, access condition or compatibility issue.

### 41.4. Image roles

The initial role catalogue is:

- **CONTENT REFERENCE** — subject matter, content or visual elements.
- **STYLE REFERENCE** — visual style and appearance.
- **COMPOSITION REFERENCE** — layout, arrangement and composition.
- **OBJECT REFERENCE** — a specific object or its characteristics.
- **EDIT SOURCE** — an image used as the source for an editing operation.
- **INSPIRATION** — a general conceptual or visual source of inspiration.

Rules:

1. A role describes the intended use of an image within a particular GENERATION SPECIFICATION. It does not redefine the image's authorship, ownership or provenance.
2. The same DIGITAL ASSET may be reused in different tasks with different roles.
3. One image may have multiple roles within one specification only where the user explicitly assigns them and the selected ENGINE supports the required combination.
4. Unsupported or unknown role capabilities must not be presented as supported.
5. Role changes are recorded as specification changes and must not rewrite earlier ATTEMPT history.
6. The role catalogue is extensible; adding a role requires compatibility and responsibility review.

### 41.5. IMAGE INPUT ASSIGNMENT

IMAGE INPUT ASSIGNMENT is a logical relationship connecting an image to a specific GENERATION SPECIFICATION revision.

It must support reconstruction of:

- assignment identity;
- DIGITAL ASSET identity and exact version;
- GENERATION SPECIFICATION identity and revision;
- one or more explicitly assigned roles;
- ordering information where relevant;
- usage conditions and user instructions;
- assignment initiator and timestamps;
- confirmation state;
- removal or replacement history;
- links to ATTEMPTs in which the image was actually used.

This is a logical functional structure, not an approved physical database table or API schema.

### 41.6. Validation and ENGINE compatibility

Before execution, each selected image is assessed for applicable requirements:

- actual media type and supported format;
- file integrity and readability;
- file size;
- dimensions and resolution;
- orientation and aspect ratio;
- transparency and color characteristics where relevant;
- preview availability;
- access and usage permissions;
- compatibility with the selected ENGINE and its relevant version.

ENGINE compatibility must be assessed against the actual assigned role or combination of roles, not merely against the generic presence of an image input.

Compatibility outcomes reuse the existing model:
COMPATIBLE, CONDITIONALLY COMPATIBLE, INCOMPATIBLE and UNKNOWN.

UNKNOWN must not be treated as COMPATIBLE. Unsupported mandatory input requirements prevent a COMPATIBLE conclusion.

Exact supported formats, file-size limits, image dimensions, processing rules and provider-specific restrictions remain subject to technical specification and verified ENGINE capability evidence.

### 41.7. IMAGE INPUT MANIFEST

Each ATTEMPT must have an immutable IMAGE INPUT MANIFEST, or an equivalent immutable snapshot reference, sufficient to reconstruct the image inputs actually submitted for execution.

It identifies, as applicable:

- DIGITAL ASSET IDs and exact asset versions;
- assigned roles;
- relevant order and usage instructions;
- exact GENERATION SPECIFICATION revision;
- user confirmation;
- compatibility assessment and its applicable versions;
- the final image set submitted to the ENGINE;
- any approved transformation or derivative used for submission;
- ENGINE and provider context;
- submission outcome and relevant limitations.

The manifest distinguishes:
- images selected by the user;
- images confirmed for the specification;
- images actually submitted to the ENGINE;
- images accepted or rejected by the ENGINE.

A selected or confirmed image must not be reported as actually used unless the execution record supports that conclusion.

Changes to the image set or its material role assignments must follow the existing GENERATION SPECIFICATION revision and authorization rules. A previous ATTEMPT manifest is never silently rewritten.

### 41.8. Upload and assignment states

The workflow distinguishes asset intake from assignment to a generation task.

**Asset intake states:**
SELECTED, UPLOADING, VALIDATING, READY, UPLOAD_FAILED, INVALID, UNSUPPORTED, QUARANTINED.

**Assignment/use states:**
ASSIGNED, CONFIRMED, USED, REMOVED_FROM_SPECIFICATION, RESTRICTED.

These states do not replace the lifecycle of the underlying DIGITAL ASSET. In particular:

- REMOVED_FROM_SPECIFICATION means removal from the current task, not deletion of the original asset.
- UPLOAD_FAILED does not imply creation of a valid DIGITAL ASSET.
- USED requires evidence of actual use in an ATTEMPT.
- RESTRICTED prevents use where the applicable access or authorization rules prohibit it.

### 41.9. FEED, MY ARCHIVE and reuse

IMAGE INPUT may select existing assets through FEED, MY ARCHIVE and other authorized user locations.

Reuse creates or updates an assignment/reference; it does not automatically create a duplicate asset or transfer ownership.

Removing an image from the current specification does not remove its independent FEED or MY ARCHIVE membership.

Changes to the source asset, access rights or usage permissions must be evaluated before reuse. Historical ATTEMPT records retain their original asset-version references.

### 41.10. Generation from reference and image editing

Two distinct functional modes are recognized:

**A. GENERATION FROM REFERENCE**

Creation of a new image using one or more selected reference images. This mode is included in the first functional scope of IMAGE INPUT.

**B. IMAGE EDITING**

Modification of an existing source image, potentially including instructions to preserve, change, remove, add or protect particular elements or regions.

Full IMAGE EDITING is not mandatory for the first working release. The architecture must remain compatible with its later introduction.

EDIT SOURCE is not, by itself, proof that the selected ENGINE supports editing or that a particular editing operation is available.

### 41.11. Rights, access and external ENGINE transfer

The following invariants apply:

1. Uploading an image does not establish authorship or ownership.
2. Uploading or storing an image does not automatically grant GY-GY Club or an ENGINE provider permission to use it.
3. Original assets must not be overwritten by previews, conversions or derivatives.
4. Derivatives retain their relationship to their source assets.
5. Removal from a specification does not delete the original asset.
6. Access and usage permissions must be checked for the intended purpose and current context.
7. External ENGINE transfer is permitted only within applicable rights, consent and authorization boundaries.
8. The user must be informed which selected materials are to be sent to an external ENGINE where such transfer occurs.
9. Upload, generation, publication, commercial use and production authorization remain distinct actions.
10. Historical assignments and ATTEMPT manifests must not be rewritten to reflect later permission or source changes.

The AC-01–AC-04 principles in §36.4 apply to IMAGE INPUT use and external ENGINE transfer. A specific image assignment or upload does not itself grant rights, consent, generation authorization or technical access. The relevant permission/consent scope and current status must be checked for the actual purpose, route and recipient; the common rights, consent and provider-governance records remain authoritative.

### 41.12. Acceptance criteria

| ID | Acceptance criterion |
|---|---|
| II-01 | Upload one image from the user's device |
| II-02 | Upload multiple images |
| II-03 | Preview images before confirmation |
| II-04 | Assign and change supported roles |
| II-05 | Change order and replace an assigned image |
| II-06 | Remove an image from a specification without deleting the original |
| II-07 | Select an image from GENERATOR FEED |
| II-08 | Select an image from MY ARCHIVE |
| II-09 | Assess compatibility for the actual role and ENGINE version |
| II-10 | Record an immutable IMAGE INPUT MANIFEST for each ATTEMPT |
| II-11 | Enforce access, rights and external-transfer restrictions |
| II-12 | Report upload, validation and compatibility failures |
| II-13 | Distinguish selected, confirmed and actually submitted images |
| II-14 | Preserve source identity and version history across reuse |

Full IMAGE EDITING has a separate acceptance and implementation scope.

### 41.13. Responsibility boundaries and shared-model reuse

| Model or component | Responsibility |
|---|---|
| DIGITAL ASSET MANAGEMENT | Asset identity, storage, versions, originals and derivatives |
| IMAGE INPUT | User-facing intake, selection, preview, assignment and input preparation |
| GENERATION SPECIFICATION | Operative creative requirements and their revisions |
| ENGINE CAPABILITY REGISTRY | Verified or declared image and role capabilities |
| ENGINE SELECTION / COMPATIBILITY | Assessment of the selected ENGINE for the actual input requirements |
| ATTEMPT / EXECUTION SNAPSHOT | Exact execution context and actual input usage |
| PROVENANCE | Source identity, contribution and transformation history |
| RIGHTS / AUTHORIZATION | Access, consent and permitted use or transfer |

IMAGE INPUT must not create parallel asset identity, storage, provenance, rights, event-history or ENGINE capability systems.

### 41.14. Functional readiness and implementation boundary

The functional design is prepared for approval.

The following remain open for subsequent technical design and implementation:

- physical representation of IMAGE INPUT ASSIGNMENT;
- physical or embedded representation of IMAGE INPUT MANIFEST;
- upload transport, temporary processing and durable asset registration;
- file-size and format limits;
- preview and derivative-generation policies;
- provider-specific image and role capability evidence;
- external transfer enforcement;
- upload and assignment error recovery;
- executable acceptance tests and user-interface implementation.

This section does not claim that image upload, reference processing, editing, storage changes, ENGINE integrations or tests have been implemented.

**Source and alignment basis:** DRAGA1 §§103, 107–108, 113 and 117; COMMON DATA ARCHITECTURE §§2, 5–6; Extract §§26–27, 30 and 39. The reviewed source passages establish the shared architecture and existing reference-image provisions; this section adds the missing Generator-specific intake and assignment workflow.


## 42. GENERATOR DIAGNOSTICS, SYSTEM STATUS & RECOVERY READINESS

**Status:** Functional Architecture v0.1  
**Scope:** GENERATOR CORE  
**Source:** DRAGA1 §109.1–§109.12; functional boundaries of Extract §§17, 22, 23, 27, 39–41.  
**Purpose:** Define Generator-specific diagnostics, system status, service messages, event analysis, maintenance, recovery requirements and recovery readiness.

### 42.1. PURPOSE AND RESPONSIBILITY

GENERATOR DIAGNOSTICS, SYSTEM STATUS & RECOVERY READINESS defines how GENERATOR CORE detects, classifies, records, communicates and resolves operational problems, and how it determines whether the Generator can safely continue, resume or accept new work.

GENERATOR CORE owns:
- Generator-specific diagnostic semantics, ERROR CLASS and REASON CODE usage;
- DIAGNOSTIC SEVERITY and Generator-specific operational response rules;
- root cause analysis within the Generator domain;
- service-message content and notification policy;
- domain rules for blocking, pausing, resuming and restoring work;
- Generator self-test requirements and alert conditions;
- Generator system-mode restrictions;
- domain recovery plans, data-integrity requirements and recovery readiness criteria;
- requirements for preserving JOB, GENERATION OPERATION, ATTEMPT, RESULT, ASSET and creative continuity records.

This responsibility does not create a second universal event-history, infrastructure-monitoring, storage-backup or recovery-orchestration system.

### 42.2. DIAGNOSTIC MODEL

A diagnostic event records a detected condition that may affect the Generator, a specific operation, a result or the user.

A logical diagnostic record identifies, where applicable:
- unique diagnostic event ID;
- related JOB, GENERATION OPERATION, ATTEMPT, EXECUTION OPERATION, RESULT or ASSET;
- event type and ERROR CLASS;
- REASON CODE;
- DIAGNOSTIC SEVERITY;
- OPERATIONAL IMPACT / PRIORITY;
- current execution or lifecycle state;
- detection source and timestamp;
- evidence and references to technical records;
- diagnostic message;
- resolution status;
- links to related events and RCA records.

Missing or uncertain facts remain UNKNOWN or UNRESOLVED. They must not be inferred or silently replaced by assumptions.

#### 42.2.1. ERROR CLASS

The existing §40.4 error classes remain canonical for Generator execution and response control:
- EC-01 ENGINE / PROVIDER;
- EC-02 TRANSPORT / CONNECTION;
- EC-03 EXECUTION;
- EC-04 RESOURCE;
- EC-05 CONFIGURATION;
- EC-06 CONTRACT / RESPONSE;
- EC-07 AUTHORIZATION / POLICY;
- EC-08 GENERATOR INTERNAL.

ERROR CLASS identifies the broad failure domain, not the complete cause.

#### 42.2.2. REASON CODE

REASON CODE identifies a more specific cause or condition within an ERROR CLASS.

Initial categories:
- AUTHORIZATION;
- ENGINE;
- RESOURCE;
- VALIDATION;
- INPUT;
- NETWORK;
- TIMEOUT;
- POLICY;
- USER_ACTION;
- SYSTEM.

Each code has a unique identifier, category, description, explanation and, where possible, a recommended corrective action. The catalogue is expandable.

One incident may have multiple linked reason codes or error records. Related causes must not be collapsed into one guessed cause.

#### 42.2.3. DIAGNOSTIC SEVERITY AND OPERATIONAL IMPACT

Two independent dimensions are maintained.

**DIAGNOSTIC SEVERITY** describes the urgency and significance of the condition:
- INFO;
- NOTICE;
- WARNING;
- ERROR;
- CRITICAL.

**OPERATIONAL IMPACT / PRIORITY** describes the impact on execution and operational handling, retaining the §40.4 scale:
- CRITICAL;
- HIGH;
- MEDIUM;
- LOW.

These dimensions are not synonyms and have no automatic one-to-one mapping. Their relationship is determined by the actual condition, affected scope, evidence and operational context.

WARNING does not necessarily stop execution. ERROR blocks the affected operation where required by its rules. CRITICAL requires protective handling and may require stopping an affected process or system function.

Severity escalation and reduction must be evidence-based. Repeated warnings may be raised when their cumulative effect is confirmed. ERROR may be raised to CRITICAL when safety, data integrity or the execution chain is threatened. A reduction requires evidence of the changed condition. The history of severity changes is preserved.

#### 42.2.4. ROOT CAUSE ANALYSIS AND RESOLUTION

ROOT CAUSE ANALYSIS (RCA) must:
- distinguish confirmed facts from hypotheses;
- identify a confirmed or suspected primary cause;
- link secondary errors to their primary cause where evidence supports the relationship;
- record confidence or uncertainty;
- preserve unresolved causes as unresolved;
- retain the history of consequences after correction.

DIAGNOSTIC RESOLUTION STATUS:
- OPEN;
- INVESTIGATING;
- IDENTIFIED;
- RESOLVING;
- RESOLVED;
- UNRESOLVED;
- ACCEPTED_RISK.

RESOLVED does not automatically restore a JOB, ATTEMPT or ENGINE to an operational state. ACCEPTED_RISK requires an explicit decision by an authorized person. Unresolved problems remain visible.

Repeated events may be grouped for presentation and analytics, but each actual event remains individually recorded. Grouping must not conceal new consequences or severity changes.

### 42.3. DIAGNOSTIC EVENT HISTORY, AUDIT AND ANALYTICS

Generator diagnostic events use the shared T-01.C event, state, history, correlation and reconciliation mechanisms.

The Generator defines the domain meaning of its events. T-01.C provides the shared mechanisms for recording, correlating and retrieving them.

The event history links the execution chain, where applicable:

`REQUEST → JOB → OPERATION → ATTEMPT → RESULT`

Each event retains its identity, time, type, severity, reason code, affected entity, original state, action taken and resolution outcome. Corrections and subsequent findings are additive events; earlier history is not silently rewritten.

DIAGNOSTIC AUDIT records, for each diagnostic or recovery-related action:
- actor: SYSTEM, USER or ADMIN;
- action and reason;
- timestamp;
- state before and after;
- outcome;
- evidence;
- whether additional authorization was required and obtained.

Diagnostics do not grant the system permission to change user requirements, delete results or make administrative decisions.

History is retained independently of JOB closure under the applicable retention and personal-data policies. Archiving is not physical deletion. Access to user and specialist information is controlled by permissions.

#### 42.3.1. DIAGNOSTIC EXPORT AND ANALYTICS

DIAGNOSTIC EXPORT may provide PDF, JSON, CSV and TECHNICAL REPORT representations.

Exports preserve event relationships, identify their date and scope, respect access permissions and do not disclose secrets, credentials or protected information.

DIAGNOSTIC ANALYTICS may include:
- error frequency by ENGINE and version;
- error frequency by JOB and OPERATION;
- distribution by REASON CODE;
- average resolution time;
- successful recovery rate;
- recurring root causes;
- CRITICAL event frequency;
- reliability trends over time.

Analytics use registered facts only. Insufficient data is reported as INSUFFICIENT DATA rather than replaced by estimates.

#### 42.3.2. DIAGNOSTIC DASHBOARD AND HEALTH SCORE

The diagnostic presentation may contain four functional areas:
- CURRENT STATUS — relevant JOB, OPERATION, ATTEMPT and RESULT states;
- ACTIVE ISSUES — active warnings and failures;
- EVENT HISTORY — event chronology;
- ANALYTICS — statistics and trends.

Extended technical information is available only to appropriately authorized roles.

DIAGNOSTIC HEALTH SCORE may summarize active errors, critical failures, ENGINE stability, recovery success, recurring problems and data freshness.

The score does not replace concrete statuses, must not hide a CRITICAL condition behind an average value, and must disclose its evidence basis and limitations. Insufficient evidence produces INSUFFICIENT DATA.

The dashboard and its visual presentation belong to the Generator interface/workspace responsibility; this section defines diagnostic semantics and required information.

### 42.4. SERVICE MESSAGES AND NOTIFICATION POLICY

A SERVICE MESSAGE identifies, where applicable:
1. what happened;
2. where it happened — JOB, OPERATION, ATTEMPT or RESULT;
3. the REASON CODE;
4. DIAGNOSTIC SEVERITY;
5. consequences and affected scope;
6. recommended action;
7. available technical details.

Technical codes must be accompanied by an understandable explanation.

USER NOTIFICATION POLICY:
- INFO — recorded in history; no mandatory notification;
- NOTICE — displayed in the interface;
- WARNING — user notification;
- ERROR — notification with consequences and recommended actions;
- CRITICAL — immediate notification and required protective handling.

Users may configure non-critical notifications. Mandatory critical notifications cannot be disabled.

Functional delivery channels may include IN_APP, PUSH, EMAIL and MESSAGE_CENTER. CRITICAL messages must be preserved in MESSAGE_CENTER; additional channels are configurable.

Message delivery success and delivery failure are separately recorded. A delivery failure must not silently discard the message.

DIAGNOSTIC ACKNOWLEDGEMENT:
- INFO — not required;
- NOTICE — where appropriate;
- WARNING — when material risk requires confirmation;
- ERROR — when a user decision is required;
- CRITICAL — mandatory acknowledgment of notice.

Acknowledgment of reading does not mean agreement with system action and does not resolve the underlying problem.

The Generator owns notification policy and message meaning. Shared services and the interface layer provide delivery mechanisms and presentation.

### 42.5. SELF-TEST, ALERT RULES, SYSTEM MODE AND MAINTENANCE

DIAGNOSTIC SELF-TEST functionally covers:
- essential Generator components;
- inter-component connections;
- ENGINE availability;
- storage availability and record integrity;
- queues and processes;
- notification channels;
- recovery capability.

Each test result is recorded. Self-tests must not modify user JOBs or RESULTs.

DIAGNOSTIC ALERT RULES may cover ENGINE unavailability, insufficient resources, execution timeouts, repeated errors, integrity failures, fallback ENGINE failure, accumulation of unfinished JOBs and missed recovery targets.

Each alert rule defines its condition, severity, recipient, affected scope and required action. Mandatory protective alerts cannot be disabled.

#### 42.5.1. SYSTEM MODE

Functional system modes:
- NORMAL;
- MAINTENANCE;
- DEGRADED;
- RECOVERY;
- OFFLINE.

The system mode is independent of JOB, ATTEMPT and ENGINE lifecycle states.

Permitted functional transitions:
- NORMAL → MAINTENANCE;
- NORMAL → DEGRADED;
- DEGRADED → RECOVERY;
- RECOVERY → NORMAL;
- RECOVERY → DEGRADED;
- ANY → OFFLINE;
- OFFLINE → RECOVERY.

Every transition records its reason, time, initiator, previous and new mode, and outcome.

Users can see maintenance and availability status. An administrator may initiate planned maintenance. Protective modes may be activated automatically under defined rules.

Leaving OFFLINE requires component checks. Returning to NORMAL is prohibited while mandatory checks fail or unresolved CRITICAL conditions prevent safe operation.

A mode change does not automatically rewrite the state of running operations.

#### 42.5.2. MAINTENANCE CONTROL

Before MAINTENANCE, the Generator assesses active JOBs and ATTEMPTs, affected ENGINEs, blocked operations, safe suspension or completion options, and risks to RESULT integrity.

Where active generation is affected, the user is notified in advance. Safe completion, suspension or controlled stopping is selected and recorded. Silent interruption is prohibited.

Before returning to NORMAL, mandatory components, ENGINE operation, storage integrity, queues, inter-component connections, notification channels and unresolved CRITICAL conditions are checked.

After each maintenance activity, a MAINTENANCE REPORT is generated, identifying:
- reason and initiator;
- start and completion times;
- affected components;
- detected failures;
- actions performed;
- verification results;
- remaining limitations;
- final Generator mode.

The report is linked to DIAGNOSTIC EVENT HISTORY and retained independently of JOB closure.

### 42.6. GENERATOR DOMAIN RECOVERY

The Generator defines recovery priorities, checkpoints, validation requirements and safe-resumption conditions.

**Recovery priority:**
1. integrity and preservation of user data;
2. storage and registries;
3. functional-module relationships;
4. ENGINE availability;
5. queues and processes;
6. user interface;
7. resumption of generation.

Data preservation takes priority over speed of returning the Generator to service.

#### 42.6.1. RECOVERY CHECKPOINT AND VALIDATION

A RECOVERY CHECKPOINT identifies a confirmed state of JOB, active ATTEMPT, received RESULTs, queues, unfinished operations and the last confirmed event.

A checkpoint must be assessed for integrity. It is not automatically equivalent to a complete physical backup.

RECOVERY VALIDATION checks, as applicable:
- JOB and ATTEMPT consistency;
- OPERATION relationships;
- RESULT preservation;
- absence of duplicate effects or registrations;
- event sequence consistency;
- file integrity and availability;
- whether safe continuation is possible.

If the actual state cannot be established, the affected entity is marked accordingly, the user is notified and successful recovery is not claimed.

#### 42.6.2. RECOVERY RESUMPTION POLICY

Functional recovery outcomes:
- RESUME — continue from a confirmed state when safe and authorized;
- RESTART ATTEMPT — create a new ATTEMPT when the previous one cannot safely continue;
- RESTART JOB — create a new JOB when the authorized task has materially changed;
- MANUAL REVIEW — obtain a user or authorized administrator decision when the state or consequences remain ambiguous.

A-01 owns lifecycle and ATTEMPT decisions. A-02 performs technical execution recovery and reports confirmed facts. A-03 handles RESULT and ASSET recovery and registration. A-08 retains QC responsibility.

Technical recovery does not itself create a new ATTEMPT or authorize execution.

Previous JOBs, ATTEMPTs and RESULTs are not silently rewritten or destroyed.

#### 42.6.3. RECOVERY DATA INTEGRITY

Silent correction or substitution of damaged data is prohibited.

The original record is preserved where legally permissible; discrepancies are recorded; evidence and confidence are assessed; automatic correction is allowed only through a verifiable procedure.

Ambiguous cases require MANUAL REVIEW. Corrections retain the state before and after the action, the reason and the responsible actor.

Legal erasure and applicable personal-data requirements take precedence over ordinary retention. Recovery and audit mechanisms must not preserve information that must lawfully be erased.

### 42.7. BACKUP, RESTORE AND RETENTION BOUNDARIES

The Generator defines the domain data that must be covered by backup and restore arrangements, including:
- JOB, ATTEMPT and OPERATION records;
- RESULT and ASSET identities and relationships;
- user settings and preferences;
- ENGINE registry and relevant configuration;
- diagnostic events and entity relationships;
- provenance references and creative continuity records.

Physical backup, replication, storage retention and restore mechanisms belong to the shared storage and infrastructure architecture.

#### 42.7.1. BACKUP POLICY AND RESTORE VALIDATION

Each backup has an identifiable date, version and integrity evidence. Successful creation is confirmed separately; a failed operation must not be marked successful.

Restore validation checks:
- backup integrity and completeness;
- entity relationships;
- version compatibility;
- availability of RESULT files;
- test restoration without overwriting working data;
- ability to restore the required scope.

An untested or unverified backup is not considered a proven recovery capability.

#### 42.7.2. BACKUP RETENTION AND RESTORE PRIORITY

Retention arrangements provide for multiple generations of backups, copies before and after significant changes, protected control copies, deletion protection and recorded retention-policy enforcement.

While recovery of the relevant data remains required, at least one verified backup must be retained under the applicable policy.

Restore priority:
1. data integrity and structure;
2. registries and entity relationships;
3. JOB, ATTEMPT, OPERATION and RESULT;
4. user settings;
5. diagnostic history;
6. version compatibility;
7. permission to resume after successful validation.

More recent confirmed data must not be overwritten without separate authorization.

Restoring a physical copy does not automatically establish RESULT completeness, storage availability, QC success or AUTHOR_ACCEPTANCE.

### 42.8. RECOVERY TESTING AND READINESS

RECOVERY TESTING covers simulated failures, restoration from backup, recovery of unfinished JOBs, RESULT and relationship verification, prevention of data loss and duplication, and recording of test time and outcome.

Tests are isolated from working user data.

#### 42.8.1. RECOVERY TEST SCHEDULE

Functional test policy includes:
- integrity check after each backup;
- periodic test restoration;
- full recovery test after significant architectural change;
- additional test after a serious incident;
- unscheduled test when required by an administrator or a material risk.

#### 42.8.2. RECOVERY READINESS STATUS

- READY — backup and recovery capability have been demonstrated by sufficient evidence;
- PARTIALLY_READY — some capabilities are demonstrated, with known limitations;
- NOT_READY — required recovery capability is not demonstrated or is critically impaired;
- UNKNOWN — insufficient evidence.

The status is independent of SYSTEM MODE and JOB STATUS and should be visible before a failure occurs.

RECOVERY READINESS REPORT includes current status, last successful backup and test-restoration dates, tested and untested components, limitations, available checkpoints and recommended actions.

A failed recovery attempt must be recorded. Original data and diagnostics are preserved; dangerous automatic repetitions are blocked; the cause and scope are assessed; an alternative verified backup may be used where available; ambiguous cases require MANUAL REVIEW and user notification.

Recovery is complete only when data integrity, entity relationships, JOB/ATTEMPT/OPERATION/RESULT consistency, file availability, diagnostic history and mandatory checks are confirmed. Otherwise recovery remains incomplete.

Technical readiness is confirmed through evidence. The administrator confirms recovery of system components where required; the user receives a report. User JOBs resume under their lifecycle and authorization rules, not automatically merely because the system has returned to NORMAL.

RECOVERY AUDIT TRAIL records the initiator, reason, backups and checkpoints, operations, checks, errors, decisions, confirming actor and final status. The history is append-only.

#### 42.8.3. RECOVERY METRICS AND CAPACITY

RECOVERY PERFORMANCE METRICS may include:
- actual RTO;
- potential data loss relative to the last confirmed recovery point (RPO);
- recovery success rate;
- failed recovery attempts;
- proportion of restored JOBs and RESULTs;
- time until generation can resume;
- errors detected after recovery.

Metrics use registered facts. Missing data is not replaced by estimates.

RTO/RPO targets are defined separately by criticality level. Numeric targets remain subject to infrastructure assessment and practical testing. Actual performance is compared with targets; deviations are recorded as diagnostic events.

RECOVERY CAPACITY PLANNING assesses storage, compute resources, backup ENGINE availability, network capacity, backup volume, restoration time for large datasets and safe parallel recovery capacity. Insufficient capacity generates a warning about the risk of missing recovery targets.

RECOVERY DEPENDENCY MAP defines restoration order, component dependencies, safe parallel operations, prerequisites, components that block generation and components that may permit a temporary degraded mode.

The map must be revalidated after relevant module, architecture, ENGINE, storage or network changes, before full recovery testing, and after a recovery-sequence failure. An unvalidated map is not a confirmed basis for full recovery.

### 42.9. RECOVERY ORCHESTRATION AND COORDINATION

The Generator owns its domain recovery plan, domain-specific recovery criteria, safe-resumption conditions and assessment of Generator functional readiness.

A shared ORCHESTRA coordination mechanism provides cross-component recovery coordination, dependency coordination and resource coordination. T-01.C provides shared event, state, history, correlation and reconciliation mechanisms within its contract.

The relevant storage and infrastructure services provide physical restoration and infrastructure recovery capabilities.

The shared coordinator must:
- use the applicable RECOVERY DEPENDENCY MAP;
- control component readiness and restoration order;
- permit parallel operations only where dependencies and safety allow;
- prevent premature start of dependent components;
- record progress, errors and decisions;
- escalate ambiguous decisions to the authorized user or administrator.

The coordinator cannot change user requirements, delete results or bypass mandatory checks.

#### 42.9.1. COORDINATION FAILURE AND AUDIT

If the shared coordinator fails:
- preserve the last confirmed state;
- verify already completed operations before repeating them;
- transfer control to a verified backup coordination capability where one exists;
- otherwise stop safely and notify the responsible parties;
- record cause and consequences;
- resume only after state integrity is checked.

Coordination audit records operations, order and parallelism, dependency checks, continuation or stop decisions, failover, errors, repetitions and stage outcomes. It is linked to the shared RECOVERY AUDIT TRAIL.

#### 42.9.2. COORDINATION TESTING AND READINESS

Isolated tests cover operation order, safe parallel recovery, dependencies, component failure, coordinator failure, transfer to backup coordination capability and recovery after interruption.

RECOVERY ORCHESTRATION READINESS is assessed separately:
- READY;
- PARTIALLY_READY;
- NOT_READY;
- UNKNOWN.

The status is supported by test evidence and reported separately from overall RECOVERY READINESS. Full recovery readiness cannot be claimed when the required coordination capability is not ready.

RECOVERY ORCHESTRATION REPORT identifies status, tested and untested functions, test results, failures, backup coordination capability, limitations and recommendations. It is updated after tests and relevant configuration changes.

The Generator does not create a separate universal recovery coordinator or duplicate ORCHESTRA's cross-system coordination role.

### 42.10. VERSIONING, CHANGE CONTROL, RELEASE AND INCIDENTS

Changes to recovery coordination configuration, sequences or dependencies are versioned and traceable. Tests are linked to the applicable version. Previous verified versions are retained for controlled rollback.

Each change proposal records its reason, content, expected effect and impact on dependencies and safety. Changes are tested in isolation. Changes affecting user data or user requirements require separate authorization.

Rollback records its reason, selects a compatible verified version, preserves current state, validates data and dependency compatibility, and performs control tests. If safe rollback cannot be established, coordination stops and MANUAL REVIEW is required. Rollback does not erase recovery history.

#### 42.10.1. RELEASE CONTROL

A release has a unique ID, change list, test evidence, compatibility confirmation and known limitations.

Release statuses:
- DRAFT;
- TESTING;
- APPROVED;
- RELEASED;
- REJECTED;
- DEPRECATED.

Only RELEASED is permitted for ordinary operation.

APPROVED means that release approval has been granted; it does not mean that publication has occurred. RELEASED records the actual release.

Release approval requires completed technical review, mandatory tests, absence of unresolved critical errors, confirmed compatibility and documented limitations. The responsible administrator and decision are recorded.

#### 42.10.2. RELEASE MONITORING AND INCIDENT CONTROL

Release monitoring covers actual coordination behavior, dependency compliance, operation times, recovery success, deviations from tested behavior and the need to suspend or roll back a release.

A critical deviation requires affected unsafe operations to be stopped, state to be preserved and the responsible administrator to be notified.

Each release incident has a unique ID and records:
- coordinator version and affected components;
- severity and impact scope;
- related JOB, ATTEMPT and RESULT;
- confirmed root cause and hypotheses with confidence;
- temporary protective actions;
- final resolution.

The incident links to the release, diagnostic history and audit. Corrective action does not rewrite the history of the previous release.

### 42.11. RESPONSIBILITY AND INTERFACE MATRIX

| Responsibility | Owner |
|---|---|
| Generator diagnostic semantics, reason codes, RCA and domain rules | GENERATOR CORE |
| Technical ENGINE execution facts and response | A-02 |
| RESULT and ASSET intake, integrity and registration | A-03 |
| ENGINE registry, test evidence and benchmarks | A-05 |
| Output quality assessment | A-08 |
| JOB, GENERATION OPERATION and ATTEMPT lifecycle and recovery decisions | A-01 |
| Shared event, state, history, correlation and reconciliation mechanisms | T-01.C |
| Cross-component infrastructure, dependency and resource coordination | ORCHESTRA / T-01.D |
| Technical interfaces and external execution exchange | A-02 / T-01.E |
| Physical backup, storage retention and restore mechanisms | Shared storage and infrastructure architecture |
| Diagnostic presentation, dashboard and user interaction | Generator interface / workspace under §43; diagnostic semantics and policy remain under §42 |

The matrix identifies functional ownership and does not replace the detailed contracts of referenced components.

### 42.12. CROSS-MODEL INVARIANTS

1. DIAGNOSTIC SEVERITY ≠ OPERATIONAL IMPACT / PRIORITY.
2. ERROR CLASS ≠ REASON CODE ≠ ROOT CAUSE ASSESSMENT.
3. DIAGNOSTIC EVENT HISTORY uses T-01.C; no parallel universal event engine is created.
4. SYSTEM MODE ≠ JOB / GENERATION OPERATION / ATTEMPT lifecycle state.
5. INFRASTRUCTURE AVAILABILITY ≠ GENERATOR FUNCTIONAL READINESS.
6. BACKUP EXISTENCE ≠ VERIFIED RESTORE CAPABILITY.
7. TECHNICAL RECOVERY ≠ AUTHORIZATION TO CREATE A NEW ATTEMPT.
8. RESULT RESTORATION ≠ RESULT VALIDATION / QC ≠ AUTHOR ACCEPTANCE.
9. RECOVERY READINESS must be evidence-based; unknown capability remains UNKNOWN.
10. GENERATOR DOMAIN RECOVERY ≠ UNIVERSAL CROSS-SYSTEM RECOVERY ORCHESTRATION.
11. A diagnostic or recovery action does not grant authority to change user requirements, delete results or bypass authorization.
12. Recovery and reconciliation must prevent silent data loss, duplicate execution and duplicate RESULT registration.

### 42.13. RESULT LIFECYCLE ALIGNMENT AND SOURCE RECONCILIATION

The existing canonical lifecycle definitions for JOB, ATTEMPT and OPERATION remain governed by their applicable sections of this concentrate. §42 does not introduce alternative lifecycle states.

The legacy RESULT status list in DRAGA1 §109.1 is not carried forward as a single RESULT lifecycle. Current §§17.3 and 31 govern the independent RESULT dimensions, including quality, availability, USER SELECTION and AUTHOR_ACCEPTANCE. Archive membership is not a RESULT status.

**Source reconciliation:** §42 v0.1 consolidates DRAGA1 §109.1–§109.12 through targeted source-to-destination reconciliation. The original functional decisions are preserved subject to explicit alignment with the newer canonical models in §§17, 23, 31 and 40. This review is not a complete sequential reconciliation of all DRAGA1.

### 42.14. FUNCTIONAL EXIT CRITERIA

The functional model is considered consolidated when:
- diagnostic events, ERROR CLASS, REASON CODE, RCA and resolution states are defined;
- DIAGNOSTIC SEVERITY and OPERATIONAL IMPACT remain distinct;
- event history and audit use shared T-01.C mechanisms;
- export, analytics, dashboard and health-score boundaries are defined;
- service-message, notification, delivery and acknowledgment responsibilities are allocated;
- self-test, alert, system-mode and maintenance controls are defined;
- Generator domain recovery, checkpoints, validation and resumption boundaries are explicit;
- backup, restore, retention and recovery testing responsibilities are separated from shared infrastructure;
- recovery readiness, metrics, capacity and dependency requirements are defined;
- shared recovery coordination, failover and release responsibilities are allocated without creating a duplicate universal coordinator;
- responsibilities and interfaces are traceable to A-01–A-08, T-01.C/D/E and ORCHESTRA;
- no contradictory or duplicate universal diagnostic, event-history, backup or recovery engine is introduced.

**Exit status:** FUNCTIONALLY DEFINED — v0.1.

This status does not mean that technical schemas, database structures, APIs, alert thresholds, RTO/RPO values, physical backup implementation, recovery algorithms, coordinator implementation, integration tests, deployment or operational readiness are complete.

These items remain subject to subsequent technical design, implementation and validation.

## 43. GENERATOR USER EXPERIENCE, INTERFACE & WORKSPACE

**Status:** Functional model agreed at the architectural level. This section consolidates the user-facing workspace, interaction and recovery requirements derived from targeted reconciliation of DRAGA1 §110.1–§110.13.

### 43.1. WORKSPACE ARCHITECTURE

The Generator workspace consists of four connected but functionally distinct zones:

- **CREATE** — preparation and configuration of a JOB and its GENERATION SPECIFICATION.
- **WORKSPACE** — the current task, its applicable settings, execution progress, statuses, diagnostics and available actions.
- **GENERATOR FEED** — the user's persistent working selection of creative VARIANTs.
- **MY ARCHIVE** — the user's separate collection of saved VARIANTs and/or selected RESULTs or revisions.

The zones provide a coherent workflow but do not merge their data identities or responsibilities. In particular:

- CREATE prepares a task; it does not itself authorize or start execution.
- WORKSPACE presents the current task and its actual execution facts.
- GENERATOR FEED displays VARIANTs in accordance with §§6.1 and 18. Its membership, persistence and presentation rules are governed by those sections. §43 defines workspace interaction and does not establish an alternative FEED model.
- MY ARCHIVE remains distinct from FEED. Adding or removing membership in one collection does not silently change membership in the other.

The interface must make the current zone, selected object and consequences of an action understandable to the user.

### 43.2. CREATE — JOB SETUP AND SETTINGS

The initial task-creation experience exposes the principal settings without overwhelming the user with every technical option.

**Main settings** include, as applicable:
- PROMPT and the user's creative intent;
- STYLE selection;
- requested output format/profile;
- requested number of alternatives or outputs, within the applicable authorization and quantity rules.

**Advanced settings**, available when requested, may include:
- ENGINE preference or permitted engine selection;
- quality and resolution;
- transparency/background requirements;
- technical restrictions and other supported execution parameters.

The interface must distinguish user requirements from system-proposed or automatically selected execution parameters. It must not imply that a requested ENGINE or parameter is guaranteed where capability, authorization, compatibility or resource checks have not confirmed it.

Before execution admission, the system validates the specification, compatibility, applicable authorization and resource availability under the relevant Generator and ORCHESTRA contracts. The user is shown material conflicts, unavailable requirements and permitted alternatives before a consequential decision is required.

### 43.3. SPECIFICATION EDITING AND EXECUTION LOCK

Before execution begins, the user may edit the draft task and its requirements. The interface must make material changes visible and must not silently discard earlier user input.

The following states are distinct:
- an editable user-input draft;
- a draft GENERATION SPECIFICATION;
- a registered JOB;
- an authorized GENERATION OPERATION;
- an ATTEMPT that has been admitted or started.

A visual READY indication is not proof of authorization. Authorization is not proof that execution has actually started.

When an execution cycle is admitted or started, the exact applicable specification revision and execution configuration are fixed for that operation and ATTEMPT in accordance with the canonical snapshot and lifecycle rules. A material change to PROMPT, STYLE, output requirements or other essential creative requirements must not be applied silently to an already admitted execution.

A material change is handled through the appropriate specification revision and authorization path. A new JOB is required where the authorized task itself materially changes. A technical RETRY or RESUMPTION without material change follows §§17 and 23 and does not become a new creative task merely because the interface is reopened.

The interface must show which specification revision is being edited, which revision governs an existing operation, and whether a proposed change will affect a new or existing task.

### 43.4. EXECUTION PROGRESS AND STATUS PRESENTATION

The WORKSPACE presents confirmed execution facts and user-relevant state, including as applicable:
- current processing stage;
- JOB, GENERATION OPERATION and ATTEMPT statuses;
- completed, active, blocked and pending stages;
- estimated remaining time only where a sufficiently reliable estimate exists;
- diagnostics, warnings, errors and service messages;
- actions currently available to the user.

Progress indicators must be based on actual reported state. The interface must not invent, simulate or imply progress when execution state is UNKNOWN or unavailable.

UNKNOWN is distinct from FAILED, CANCELLED, COMPLETED and NOT_STARTED. Loss of connection or absence of a recent update must not be presented as proof that execution has stopped.

Diagnostic semantics, severity, reason codes, event history, service-message policy and recovery status remain governed by §42 and shared T-01.C mechanisms. §43 governs their user-facing presentation, not a second diagnostic model.

### 43.5. VARIANT AND RESULT PRESENTATION

The working FEED card represents a VARIANT, not an independent replacement for the underlying RESULT model.

VARIANT card presentation and access to associated RESULTs implement the normative FEED model defined in §18.1. This section does not introduce an alternative FEED membership model or change RESULT identity, cardinality or lifecycle rules defined in §17.

Opening a VARIANT allows the user to inspect its associated RESULTs and their applicable revisions. The interface presents relevant identifying and contextual information, including where available:
- preview or image;
- RESULT identity and revision;
- originating JOB, GENERATION OPERATION and ATTEMPT;
- creation or registration time;
- completeness, quality and availability information;
- warnings or other material limitations.

Incomplete, partial, invalid, unavailable or technically failed outputs must be visibly distinguished from complete and usable material. A partial or failed output must not be visually represented as an ordinary successful result without an appropriate status indication.

A RESULT and its registered revisions are immutable historical records under §17. A new or transformed output is represented by the appropriate new RESULT or ASSET/derivation record; the interface must not imply that an earlier RESULT has been overwritten.

Image-input assignment, confirmation, submission and IMAGE INPUT MANIFEST requirements remain governed by §41. This section does not duplicate image-input or asset-management rules.

### 43.6. RESULT COMPARISON

The interface supports two complementary comparison modes:

**Visual comparison**
- display multiple selected outputs together;
- allow enlargement and inspection of details;
- support comparison of composition, subject, style, color and other visible characteristics.

**Technical comparison**
- show applicable format, dimensions, resolution, file size and transparency;
- show ENGINE and ENGINE version where available;
- show generation or processing time where reliably recorded;
- show conformity with the applicable JOB and output requirements.

Comparison must preserve the identity and status of each compared RESULT. It does not modify the RESULT, its provenance or its QC record.

User comparison, preference or feedback does not automatically change ENGINE BENCHMARK, ENGINE ranking or capability evidence. Benchmark changes remain subject to the separate registry and testing procedures.

### 43.7. USER RESULT ACTIONS AND MATERIAL MANAGEMENT

The interface may provide the following user actions where they are valid for the selected object and current state:

- **SELECT** — mark one or more VARIANTs or RESULTs for a subsequent action or creative direction.
- **SAVE** — add the selected object to MY ARCHIVE.
- **DOWNLOAD** — request delivery of an available file to the user's device.
- **COMPARE** — open the selected objects in the comparison experience.
- **REMOVE FROM FEED** — remove FEED membership without deleting the VARIANT or its RESULTs.
- **DELETE** — initiate a separately controlled deletion process after explanation and explicit confirmation.

The interface must distinguish collection membership from the underlying material:
- removing a FEED item does not delete the VARIANT, RESULT or ASSET;
- removing an item from MY ARCHIVE does not by itself delete the underlying material;
- SAVE does not imply publication, transfer of ownership or usage permission;
- DOWNLOAD does not imply AUTHOR_ACCEPTANCE or grant rights beyond those already applicable.

SELECT is a user preference or direction for further work. It is not AUTHOR_ACCEPTANCE. USER SELECTION and AUTHOR_ACCEPTANCE remain separate decision dimensions under §31.

Before DELETE, the user is shown known consequences and dependencies to the extent available and is asked for explicit confirmation. Deletion of a RESULT must not silently delete its JOB, ATTEMPT, other RESULTs or dependent objects.

DELETE, retention, access, dependency and physical-erasure consequences remain governed by §§8 and 19 and applicable data-governance rules. This section defines the user-facing action and confirmation requirements; it does not establish a separate deletion or retention mechanism.

### 43.8. USER FEEDBACK

The interface supports three broad feedback categories:

1. **RESULT FEEDBACK** — positive or negative preference, quality impression and optional comment.
2. **PROBLEM REPORT** — suspected image defect, mismatch with PROMPT or requirements, or technical problem.
3. **IMPROVEMENT SUGGESTION** — a proposed change to the result, workflow or a future creative direction.

Where known, feedback is linked to the exact RESULT and revision, JOB, GENERATION OPERATION and ATTEMPT. Feedback records preserve their source and context in accordance with the applicable provenance and evidence rules, including §22.

Feedback does not modify an immutable RESULT, replace A-08 QC, constitute AUTHOR_ACCEPTANCE, automatically change ENGINE BENCHMARK or initiate a new generation. A new generation or other consequential action requires the normal user decision, specification and authorization process.

### 43.9. RESPONSIVE DESIGN AND ACCESSIBILITY

The workspace must support desktop computers, tablets and smartphones. Layout, panels and cards adapt to the available viewport without hiding essential information or consequential controls.

The FEED retains its horizontal navigation model, including scrolling and left/right navigation controls where appropriate to the device and interaction mode.

The interface should support:
- keyboard navigation and operation;
- meaningful control labels and accessible names;
- readable typography and sufficient contrast;
- clear focus and interaction states;
- understandable status and error messages;
- layouts that remain usable at narrower screen widths.

User-selected interface preferences may persist between visits where supported. Responsive breakpoints, detailed component behavior and accessibility conformance criteria remain subject to technical design and validation.

### 43.10. DRAFT PERSISTENCE AND WORKSPACE RECOVERY

The workspace protects unfinished user work through draft persistence and recovery mechanisms.

Draft user input and draft GENERATION SPECIFICATION content should be saved as the user works, subject to the eventual technical persistence policy. After navigation, refresh, closure or an interruption, the system should restore the last reliably saved state where possible.

On recovery, the interface explains what was preserved, what could not be restored and which actions are available. It must not conceal uncertainty or claim that unsaved content was recovered.

Saving or restoring a draft does not itself register a JOB, create an ATTEMPT, grant authorization or initiate a GENERATION OPERATION. Restored draft content remains subject to the normal validation, authorization and execution procedures.

Recovery must not create duplicate JOBs, ATTEMPTs, RESULTs or execution effects. Existing unfinished operations are reconciled under their canonical lifecycle and shared event/history mechanisms. The interface reports confirmed state and routes unresolved or UNKNOWN cases through the diagnostic and recovery controls in §42 and T-01.C.

Autosave frequency, persistence format, conflict resolution, retention and recovery implementation remain technical-design matters. The functional requirements do not prescribe a physical storage schema.

### 43.11. JOB COMPLETION AND RETURN TO WORK

When a JOB or its current work cycle reaches a reportable outcome, the interface presents the confirmed outcome and all available RESULTs, including partial, incomplete, failed or otherwise restricted items where they can safely be shown.

The completion view distinguishes:
- JOB execution outcome;
- GENERATION OPERATION and ATTEMPT outcomes;
- registered RESULTs and their completeness/quality/availability;
- USER SELECTION;
- AUTHOR_ACCEPTANCE, where separately recorded;
- unresolved diagnostics or follow-up actions.

The user may return to existing RESULTs, save selected material, compare outputs, or begin a new task within the applicable authorization rules.

Continuing unfinished work is RESUMPTION of the same GENERATION OPERATION where the canonical conditions permit it. Starting a new creative action based on an existing RESULT creates a new GENERATION OPERATION and references the exact source RESULT/revision; a new JOB is required where the authorized task has changed or the prior JOB execution lifecycle is closed. The interface must not describe this new creative action as a technical RETRY.

The system must not declare a JOB successfully completed merely because an ENGINE stopped or a technical process ended. The reported outcome follows the canonical lifecycle and closure rules.

RETRY, RESUMPTION, GENERATION OPERATION creation and JOB lifecycle consequences are governed by §§17 and 23 and the applicable execution-control rules. This section defines their user-facing presentation and interaction only.

### 43.12. ACTION CLARITY AND SAFE INTERACTION

Every available action must have a clear label and a predictable, accurately described effect.

The interface must:
- explain the reason when an action is unavailable;
- distinguish reversible actions from consequential or irreversible actions;
- request explicit confirmation for deletion and other materially consequential actions;
- display the resulting status or outcome after an action is confirmed;
- avoid offering actions that the system cannot currently perform;
- provide a comprehensible explanation and a safe next step when an action fails.

The following distinctions must remain visible and understandable:
- READY ≠ AUTHORIZED ≠ ACTUAL START;
- SAVE ≠ DOWNLOAD;
- REMOVE FROM FEED ≠ DELETE;
- ENGINE COMPLETED ≠ JOB SUCCESSFULLY CLOSED;
- USER SELECTION ≠ AUTHOR_ACCEPTANCE;
- draft persistence ≠ JOB registration or execution authorization.

A user-interface confirmation must not be represented as proof that a remote or external action succeeded unless the relevant service has returned sufficient confirmation. An UNKNOWN outcome remains UNKNOWN until reconciled.

### 43.13. RESPONSIBILITY BOUNDARIES AND FUNCTIONAL EXIT CRITERIA

The Generator interface is responsible for presenting and collecting user interactions. It does not replace the domain responsibilities of the functional architecture.

- A-01 retains JOB, GENERATION OPERATION and ATTEMPT lifecycle ownership.
- A-02 retains technical ENGINE execution and response handling.
- A-03 retains RESULT INTAKE and registration.
- A-08 retains RESULT validation and QC.
- A-04 retains HANDOFF and transfer control.
- §41 retains IMAGE INPUT and reference-management rules.
- §42 retains diagnostic semantics, service-message policy and Generator recovery requirements.
- §17, §18, §22, §23 and §31 retain their respective RESULT, VARIANT/FEED, provenance, lifecycle and author-control rules.
- T-01.C retains shared event, state, history, correlation and reconciliation mechanisms.
- ORCHESTRA provides shared coordination and infrastructure services within their defined contracts; it does not grant creative authorization or replace Generator domain decisions.

**Functional exit criteria**

The functional model is considered consolidated when:
- the four workspace zones and their distinct purposes are defined;
- CREATE settings and the distinction between main and advanced options are defined;
- specification editing and execution-lock behavior are aligned with the canonical lifecycle;
- progress, status and UNKNOWN presentation rules prohibit fabricated progress;
- VARIANT and RESULT presentation follows the canonical FEED and RESULT models;
- visual and technical comparison are defined without changing benchmark or QC;
- SELECT, SAVE, DOWNLOAD, COMPARE, FEED removal and DELETE remain distinct actions;
- feedback is linked to its source context without silently changing RESULT, QC, benchmark or execution;
- responsive design and accessibility requirements are stated;
- draft persistence and recovery cannot silently create JOBs, ATTEMPTs or execution;
- JOB completion, continuation and new creative work follow §§17 and 23;
- action clarity, confirmation and outcome reporting requirements are defined;
- responsibility boundaries and cross-model references are explicit.

**Source reconciliation:** This section consolidates all thirteen subsections of DRAGA1 §110 through targeted source-to-destination reconciliation.

The reconciliation preserves the original functional intent subject to two explicit corrections:
- DRAGA1 §110.5 individual RESULT-card wording is aligned with the later normative FEED model in §18.1, where FEED contains VARIANTs and associated RESULTs are presented within them.
- DRAGA1 §110.11 continuation wording is aligned with §§17 and 23: RESUMPTION of an unfinished GENERATION OPERATION is distinct from a new creative GENERATION OPERATION based on an existing RESULT.

This is a targeted reconciliation of DRAGA1 §110. It is not a claim that the complete DRAGA1 has undergone sequential source reconciliation. No DRAGA1 source history is modified or cleared by this update.

**Exit status:** FUNCTIONALLY DEFINED — v0.1.

This status does not mean that interface layouts, technical schemas, database structures, responsive breakpoints, accessibility conformance, autosave mechanisms, integrations, implementation or tests are complete. Those matters remain subject to subsequent technical design, implementation and validation.


## 44. T-01.C / T-01.E / MIGRATION TRACEABILITY & ARCHITECTURAL ALIGNMENT

### 44.1. SOURCE DOCUMENTS AND RESPONSIBILITY BOUNDARIES

This section establishes traceability between the Generator Architecture Concentrate and the source and companion documents relevant to event/state/history, ENGINE interaction, migration and recovery.

The documents retain distinct responsibilities:

- **DRAGA1 §§114–115** preserve the source logical models and accepted architectural decisions for T-01.C and T-01.E, including their unresolved technical questions.
- **GY-GY PRINT GENERATOR ARCHITECTURE CONCENTRATE** defines the Generator-specific functional application of those models. Its existing canonical functional rules remain in §§5, 27, 39, 40 and 42; this section provides alignment and traceability rather than replacing or duplicating them.
- **GENERATOR INTERPACKAGE INTERFACE REGISTRY** is authoritative for inter-package interface identifiers, boundaries, maturity and open interface work.
- **GY-GY CLUB COMMON DATA ARCHITECTURE (CDA)** defines common Club-wide migration and controlled transition mechanisms, including the requirements recorded in §§16–18.

A reference in this section does not transfer ownership of a source model, change the maturity assigned by its authoritative document, or establish that a technical mechanism has been implemented or tested.

### 44.2. T-01.C — EVENT, STATE, HISTORY & RECOVERY TRACEABILITY

The Generator applies the shared T-01.C model. It does not introduce a parallel event, state, history or recovery subsystem.

The following history categories must remain distinguishable:

1. **EVENT HISTORY** — records what happened, including event identity, source, correlation and relevant evidence.
2. **STATE TRANSITION HISTORY** — records how and why an entity's state changed, including the before-state, after-state and transition basis.
3. **RECORD HISTORY** — records changes to the record itself, distinct from the business event and the resulting state transition.
4. **RECOVERY HISTORY** — records recovery and reconciliation actions, their authority, basis, evidence, links to the original event or operation, and their outcomes.

RECOVERY HISTORY is a distinct category of recorded information implemented through the shared T-01.C history and audit mechanisms. It is not a competing or independent history subsystem.

Generator functional locations and related contracts include:

- §§5.2–5.3 — UNKNOWN outcome and reconciliation safeguards.
- §§40.1–40.8 — ENGINE execution monitoring, response handling, retry, recovery/resumption, cancellation and escalation.
- §42.3 — diagnostic and recovery-related audit information.
- §42.6 — Generator domain recovery checkpoints, validation and resumption policy.
- §§42.11–42.13 — responsibility boundaries and cross-model invariants.
- Interface Registry IF-AC-02 — identity, causation, event/entity correlation and history.
- Interface Registry IF-CE-06 — EVENT/STATE interaction with ENGINE execution.

The following invariants apply:

- EVENT HISTORY, STATE TRANSITION HISTORY, RECORD HISTORY and RECOVERY HISTORY must not be conflated.
- An UNKNOWN OUTCOME is neither FAILED nor NOT STARTED. Reconciliation against available evidence is required before an action that could duplicate an effect.
- RETRY, RESUMPTION, COMPENSATION and MANUAL RESOLUTION are distinct recovery actions and must retain their own identity, basis, authorization where required, evidence links and outcome.
- Recovery records must use the shared T-01.C mechanisms; this section does not create an alternative event or history engine.

IF-AC-02 covers identity and correlation responsibilities; it does not, by itself, specify every T-01.C delivery, transaction, persistence or recovery mechanism. IF-CE-06 defines the EVENT/STATE-to-ENGINE interface boundary; its remaining technical work is retained in the Interface Registry, including §6.10.

### 44.3. T-01.E — ENGINE INTERACTION & EXECUTION CONTRACT TRACEABILITY

T-01.E defines the logical model for Generator interaction with external and internal execution engines. Its 21 accepted points remain recorded in DRAGA1 §115. This section provides a grouped principal-location crosswalk to the existing Generator functional model; it is not a claim that every point has been independently verified as fully specified, implemented or tested.

| T-01.E points | Principal Generator locations | Related interfaces |
|---|---|---|
| E-01 ENGINE REGISTRY; E-02 ENGINE CONNECTION; E-03 ENGINE CAPABILITIES; E-04 ENGINE COMPATIBILITY CHECK; E-05 ENGINE SELECTION; E-06 ENGINE BINDING TO ATTEMPT | §§27.1–27.5, 39.2–39.4 | IF-AE-03; IF-BE-05 |
| E-07 ENGINE INTERFACE CONTRACT; E-08 ENGINE ADAPTER; E-09 ENGINE REQUEST; E-10 ENGINE REQUEST DELIVERY | §§39.4, 40.2–40.3 | IF-BE-05 |
| E-11 ENGINE ACCEPTANCE; E-12 ENGINE EXECUTION START; E-13 ENGINE EXECUTION STATUS; E-14 ENGINE STATUS ORDERING & CONFLICTS; E-15 ENGINE EXECUTION COMPLETION | §§40.2–40.3 | IF-BE-05; IF-CE-06 |
| E-16 ENGINE RESPONSE NORMALIZATION; E-17 ENGINE ERROR CLASSIFICATION; E-18 ENGINE TIMEOUT | §§40.3–40.5 | IF-BE-05; IF-CE-06 |
| E-19 ENGINE CANCELLATION; E-20 ENGINE UNAVAILABILITY & FAILOVER | §§27.8, 40.6–40.8 | IF-BE-05; IF-CE-06 |
| E-21 ENGINE VERSION | §§27.1, 39.2 | IF-AE-03 |

The crosswalk identifies the principal functional locations and relevant interfaces. It does not replace the detailed source decisions in DRAGA1 §115 or the interface definitions in the Registry.

The following execution distinctions remain normative:

- ENGINE, ENGINE CONNECTION, ENGINE CAPABILITIES and ENGINE VERSION are separate entities or dimensions; ENGINE identity and connection identity must not be conflated.
- Each ATTEMPT remains bound to the ENGINE and CONNECTION selected for it. Silent engine substitution is prohibited.
- Request dispatch, delivery, acceptance, execution start, status updates and completion are distinct facts.
- Raw ENGINE responses must be retained alongside normalized data where required for diagnosis, traceability and reproducibility.
- UNKNOWN OUTCOME must not be converted into an error or an assumption that execution did not start.
- Retry, re-delivery, re-execution, cancellation and failover are distinct actions and must not be treated as interchangeable.

The existing canonical functional model for ENGINE execution monitoring, response handling, retry, recovery/resumption, cancellation/abort and escalation remains §40, as identified in §39.5. This section does not duplicate or supersede it.

### 44.4. INTERPACKAGE INTERFACE REGISTRY — MATURITY ALIGNMENT

The Interface Registry v0.5 remains authoritative for interface status. The following table records its maturity as relevant to the Generator architecture:

| Interface | Responsibility / boundary | Registry maturity |
|---|---|---|
| IF-AB-01 | Functional package boundary and interaction | Functionally agreed; logically cross-checked |
| IF-AC-02 | Identity, causation, event/entity correlation and history | Functionally agreed; logically cross-checked |
| IF-BE-05 | Domain Entities ↔ ENGINE | Functionally agreed; logically checked |
| IF-CE-06 | EVENT/STATE ↔ ENGINE | Functionally agreed; logically checked |
| IF-AE-03 | Identity ↔ ENGINE References | Functional identity boundaries clarified; partially defined |
| IF-DE-09 | Dependency ↔ ENGINE | Functional information boundary clarified; partially defined |
| IF-BC-04 | Domain Entities ↔ EVENT/STATE | Partially defined |
| IF-BD-07 | Domain Entities ↔ Dependency | Partially defined |
| IF-CD-08 | EVENT/STATE ↔ Dependency | Partially defined |

For interpretation:

- **Functionally agreed** records an accepted functional responsibility or boundary.
- **Logically checked / logically cross-checked** records a logical consistency review; it is not a software test or implementation result.
- **Partially defined** means that the interface boundary or direction has been clarified but its complete logical and/or technical definition remains open.
- No maturity status in this table implies implementation, successful integration testing or operational readiness.

Any later change to an interface identifier, boundary or maturity must be made in the Interface Registry and then reflected in this cross-reference through a separately controlled update.

### 44.5. §105 — COMMON MIGRATION, INTEGRITY, OWNERSHIP TRANSFER & RESUMPTION

DRAGA1 §105 records the migration and recovery requirements transferred to the GY-GY CLUB COMMON DATA ARCHITECTURE, §§16–18. Those common requirements govern Club-wide migration and controlled transition. The Generator Concentrate retains only the Generator-specific application of those requirements and must not duplicate the CDA as a second common migration specification.

The relevant CDA responsibilities are:

- **CDA §16 — Implementation & Migration Strategy:** migration planning, scope, classification and controlled sequencing for affected Generator assets and records.
- **CDA §17 — Existing Database Compatibility:** compatibility assessment of existing Generator structures, identifiers, references and retained data.
- **CDA §18 — Controlled Migration Execution, Validation, Acceptance and Closure:** controlled transfer and validation of Generator records and their dependencies, including JOB, GENERATION OPERATION, ATTEMPT, EXECUTION OPERATION, RESULT, STATE and EVENT where applicable.
- **CDA §18.11 — Execution Ownership Transfer:** controlled transfer of execution ownership, with one active owner and exclusion of stale or parallel commands.
- **CDA §18.12 — Post-Migration Resumption:** integrity, state, ownership and authority checks before any permitted resumption.

Generator-specific application remains in:

- §40 — ENGINE execution recovery, reconciliation and resumption.
- §42.6 — Generator domain recovery checkpoints and validation.
- §43.10 — workspace draft persistence and recovery.

The following distinctions are mandatory:

- Successful data transfer does not by itself establish migration acceptance, operational resumption or transfer of execution authority.
- Source retirement or deletion is not implied by the existence of a replacement; it requires the controlled approval and closure process defined by the CDA.
- Conflicting branches or versions must not be silently merged or overwritten.
- Execution ownership transfer must preserve a single active execution owner and prevent stale commands or concurrent execution under superseded ownership.
- Execution ownership transfer does not transfer creative authorization.
- Recovery does not automatically restart execution. Resumption requires separate state, integrity, ownership and authorization checks.
- Fencing, lease and generation-token mechanisms remain technical design requirements for future resolution; this section does not claim that they are implemented.

### 44.6. OPEN TECHNICAL WORK AND MATURITY LIMITS

The logical models for T-01.C and T-01.E are accepted at the architectural level as recorded in DRAGA1 §§114–115. Their acceptance does not close the remaining technical design or implementation work.

The canonical locations for outstanding work remain:

- **T-01.C:** DRAGA1 §114 and Interface Registry IF-CE-06 §6.10, including event and payload structures, source-message retention, normalization and versioning, identity/correlation keys, ordering, delivery and acknowledgement, atomic EVENT/STATE persistence, concurrency, reconciliation evidence, recovery-action records and authorization enforcement.
- **T-01.E:** DRAGA1 §115 and the relevant Interface Registry entries, including IF-AE-03, IF-DE-09, IF-BE-05, IF-BC-04, IF-CD-08 and IF-BD-07; detailed API/request/response schemas, transport, authentication and secrets, adapter functions, webhook/polling/acknowledgement behavior, normalization, status/error mapping, capability freshness, timeout, cancellation and failover behavior remain subject to technical definition.
- **Generator execution:** §40.11 remains the canonical location for ENGINE execution technical open work.
- **Generator domain recovery:** §§42.6–42.14 remain the canonical locations for domain recovery, validation, responsibility and cross-model details.
- **Common migration and transition:** CDA §§16–18 remain authoritative for common migration, validation, acceptance, ownership transfer and post-migration resumption.

This section is an architectural traceability and alignment addition. It does not claim complete sequential reconciliation of all DRAGA1 material, complete synchronization of all companion documents, completion of technical design, implementation, executed tests, deployment or operational readiness. Existing source histories and open questions remain preserved.
