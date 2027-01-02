# GY-GY PRINT GENERATOR — DOMAIN MODEL v0.1.5

**Status:** Functional Domain Model — approved for publication  
**Source baseline:** Generator Architecture Concentrate v0.9.8; Generator Interpackage Interface Registry v0.5; Generator Execution Coordination Functional Model v0.1.0; Authorization Control Specification v0.1.2; Generator TD-009; DRAGA1 §113 and related records.  
**Document purpose:** Define the principal Generator domain entities, responsibilities, relationships, lifecycle distinctions, execution evidence, provenance, collections and cross-system boundaries.

---

## 1. Purpose and Scope

The Domain Model defines the principal entities and relationships of GY-GY PRINT GENERATOR.

It describes:

- creative requests and specifications;
- JOB and creative operation identity;
- ATTEMPT and technical execution;
- authorization and admission;
- ENGINE interaction and execution evidence;
- RESULT, RESULT ASSET and provenance;
- creative continuity;
- FEED and MY ARCHIVE;
- quality, selection and acceptance;
- event history and recovery;
- production and HANDOFF boundaries.

This is a conceptual domain model. It is not a physical database schema, API specification, implementation design or evidence of completed software testing.

It complements, and does not replace, the Architecture Concentrate, Interface Registry, Execution Coordination Model, Authorization Control Specification or shared ORCHESTRA services.

## 2. Core Architectural Principles

1. GENERATOR is an independent creative functional system of GY-GY Club.
2. GENERATOR retains its own domain logic and lifecycle.
3. ORCHESTRA provides shared club services and coordination but does not replace Generator domain decisions.
4. Creative intent, authorization, admission, technical execution, result quality and user acceptance are separate dimensions.
5. Every independently authorized creative realization has its own GENERATION OPERATION identity.
6. Technical RETRY and RESUMPTION do not automatically create new creative operations.
7. Original requests, specification revisions, execution records, results and provenance remain traceable.
8. Existing results and source assets are not silently overwritten.
9. Collection membership is not ownership, storage, publication or deletion.
10. Transfer is not publication, manufacturing permission or recipient acceptance.
11. UNKNOWN execution outcomes must be reconciled before a potentially duplicating action.
12. Recovery and reconciliation preserve history; they do not silently rewrite earlier facts or decisions.
13. A technical admission decision does not itself prove that execution started.
14. The conceptual model does not claim that its entities, state machines, interfaces or controls have already been implemented.

## 3. Domain Groups

The domain is organized into six functional groups.

**A. Creative Input**
- ORIGINAL REQUEST
- INTERPRETED REQUEST
- GENERATION SPECIFICATION
- SPECIFICATION REVISION
- STYLE PROFILE

**B. Creative Execution**
- JOB
- GENERATION OPERATION
- ATTEMPT
- DISPATCH
- EXECUTION OPERATION
- ADMISSION SNAPSHOT
- EXECUTION SNAPSHOT

**C. Result Management**
- ENGINE REQUEST
- REQUEST DELIVERY ATTEMPT
- ENGINE ACCEPTANCE
- ENGINE RESPONSE
- RESULT
- RESULT ASSET
- ASSET DERIVATION
- EXPECTED ASSET MANIFEST
- ASSET STORAGE RECORD
- QC RECORD
- USER SELECTION
- AUTHOR ACCEPTANCE

**D. Creative Continuity**
- VARIANT
- ITERATION
- CREATIVE CONTINUITY MANAGEMENT

**E. User Collections**
- GENERATOR FEED
- GENERATOR FEED ITEM
- MY ARCHIVE
- MY ARCHIVE ITEM

**F. Execution Environment**
- GENERATOR CORE
- AUTHORIZATION GATE
- EXECUTION ADMISSION GATE
- EXECUTION GATEWAY
- ENGINE ADAPTER
- ENGINE
- CONNECTION
- CAPABILITY
- RESOURCE
- DEPENDENCY

This grouping is a functional map, not an ER diagram. Relationships and cardinalities are specified separately.

## 4. Primary Creative and Execution Hierarchy

The primary hierarchy is:

**JOB → GENERATION OPERATION → ATTEMPT → EXECUTION OPERATION → RESULT**

The entities have distinct meanings:

- **JOB** — an authorized work package bound to an exact GENERATION SPECIFICATION revision and applicable authorization scope.
- **GENERATION OPERATION** — one independently authorized logical creative action and the creative quantity accounting unit.
- **ATTEMPT** — one technical attempt to execute a GENERATION OPERATION.
- **EXECUTION OPERATION** — a concrete technical execution operation associated with an ATTEMPT.
- **RESULT** — an independently registered generated or derived output.

The hierarchy does not require every downstream entity to exist.

An ATTEMPT may be created and rejected, blocked or stopped before any EXECUTION OPERATION exists. An EXECUTION OPERATION may exist without producing an ENGINE RESPONSE or RESULT. A RESULT may be registered before all expected RESULT ASSET components have arrived.

One JOB may contain multiple GENERATION OPERATIONs within its applicable authorization and specification scope.

Each GENERATION OPERATION belongs to exactly one JOB.

A JOB may exist before its first GENERATION OPERATION is created. Whether that zero-operation condition is permitted at every JOB lifecycle stage, and what conditions must be satisfied before the JOB is considered execution-ready or complete, remains an open lifecycle question.

## 5. Creative Operation Identity and Lifecycle

A new independent creative realization is a new GENERATION OPERATION, even if PROMPT and STYLE are unchanged.

A technical RETRY creates a new ATTEMPT within the same GENERATION OPERATION.

RESUMPTION continues the same unfinished GENERATION OPERATION, subject to reconciliation, authorization, JOB lifecycle and execution checks.

Any material change to GENERATION requirements—including PROMPT, STYLE, OUTPUT PROFILE or another requirement that affects the requested creative realization—creates a new SPECIFICATION REVISION and a new JOB. The changed task requires a separately authorized GENERATION OPERATION under that new JOB. ENGINE/provider substitution within an already authorized EXECUTION SCOPE does not constitute a material change to creative requirements; it creates a new ATTEMPT within the existing GENERATION OPERATION and JOB.

Equivalent ENGINE/provider substitution within the authorization boundary creates a new ATTEMPT, not a new GENERATION OPERATION.

REPRODUCE is a technical reproduction action. RE-GENERATION is new creative work and requires a new GENERATION OPERATION.

### 5.1. RESULT as input to RESUMPTION

Where a RESULT is used as input to continue the same unfinished GENERATION OPERATION, the continuation is represented by a new ATTEMPT within that same operation and JOB.

The record identifies the exact source RESULT ID and revision. The source RESULT remains immutable, and the relationship is traceable through provenance.

If the original GENERATION OPERATION has already had a reliably confirmed ACTUAL START, this continuation does not consume another creative quantity unit.

A new independent creative development based on an existing RESULT is a new GENERATION OPERATION, not RESUMPTION.

## 6. Authorization, Admission and Creative Quantity

Authorization is bound to the JOB, exact GENERATION SPECIFICATION revision, authorized GENERATION OPERATIONs and applicable scope.

GENERATION OPERATION is the creative quantity accounting unit.

Creative quantity is consumed once, on the first reliably confirmed ACTUAL START of a GENERATION OPERATION.

The following do not themselves consume creative quantity:

- JOB creation;
- GENERATION OPERATION creation;
- ATTEMPT creation;
- reservation;
- admission;
- READY TO START;
- technical resource reservation.

Three admission paths must remain distinct.

### 6.1. NEW GENERATION OPERATION

A new creative operation requires:

- valid authorization;
- applicable quantity scope;
- a valid specification revision;
- successful admission;
- required dependency and resource checks.

Creative quantity is consumed on the first reliably confirmed ACTUAL START.

### 6.2. PRE-START RETRY

This path applies only when the previous ATTEMPT is reliably confirmed as NON-START.

The applicable previous reservation is released and a new creative quantity reservation is required before the next launch.

An uncertain or UNKNOWN outcome cannot be treated as confirmed NON-START.

### 6.3. POST-START RETRY / RESUMPTION

This path applies only after the first ACTUAL START for the same GENERATION OPERATION has been reliably confirmed.

A subsequent ATTEMPT within that operation does not require another creative quantity reservation or consumption.

The system must still recheck:

- authorization validity and authority;
- applicable scope;
- blocks and revocation;
- JOB execution lifecycle;
- exact specification revision and unchanged material requirements;
- technical resources and execution eligibility.

### 6.4. UNKNOWN

UNKNOWN retains the applicable reservation and requires reconciliation before another potentially duplicating launch.

UNKNOWN is neither confirmed NON-START nor confirmed ACTUAL START.

### 6.5. Independent restrictions

The following conditions remain separate:

- QUANTITY SCOPE EXHAUSTED;
- AUTHORIZATION EXPIRED;
- AUTHORIZATION REVOKED;
- SYSTEM-IMPOSED BLOCK;
- JOB EXECUTION CLOSED;
- technical resource unavailability.

Quantity scope exhaustion prevents admission of additional new creative operations under that scope. It does not by itself close the JOB or prohibit a valid continuation of an already-started operation.

Authorization expiry, revocation, independent blocks and JOB execution closure remain separate restrictions.

Technical resources are assessed independently for every ATTEMPT.

## 7. Creative Continuity

VARIANT represents a creative branch or alternative.

ITERATION represents a development step in creative continuity.

Neither is an execution attempt or a creative quantity unit.

Creating a GENERATION OPERATION does not automatically create a VARIANT or ITERATION. Creating a new branch requires an explicit creative intention or user action under the applicable interaction rules.

A VARIANT may have multiple ITERATIONs, and an ITERATION may contribute to multiple VARIANTs. The conceptual relationship may be many-to-many.

Every RESULT-to-VARIANT association must be explicit and traceable.

A new independent creative operation developing an existing VARIANT remains a new GENERATION OPERATION.

Returning to a branch, selecting an existing RESULT or changing collection membership does not itself consume creative quantity.

The following detailed relationship constraints remain open:

- whether one GENERATION OPERATION may produce RESULTs associated with multiple VARIANTs;
- whether one GENERATION OPERATION may participate in multiple ITERATIONs;
- how transitions between VARIANTs are represented;
- how user decisions to continue an existing branch or create a new branch are recorded;
- whether a dedicated relationship record is required.

### 7.1. CREATIVE CONTINUITY MANAGEMENT

CREATIVE CONTINUITY MANAGEMENT is an internal functional responsibility of GENERATOR CORE.

It is not a new A-block and does not establish a separate software module.

Its responsibilities include:

- maintaining explicit links between VARIANTs, ITERATIONs, GENERATION OPERATIONs and RESULTs;
- preserving the history of creative branches and their development;
- allowing selection of an exact existing RESULT/version as a source for further creative work;
- recording which characteristics are intended to continue, change, combine or be excluded;
- supporting parallel branches and returns to earlier branches without rewriting their history.

CREATIVE CONTINUITY MANAGEMENT does not itself create authorization, JOBs, GENERATION OPERATIONs or ATTEMPTs.

A new creative realization based on an existing RESULT is admitted and lifecycle-managed by A-01 under applicable authorization and quantity rules.

Planning remains with A-06. RESULT intake remains with A-03. Quality assessment remains with A-08.

The responsibility may use shared identity, event, state and history mechanisms. It must not create a parallel identity or history system.

### 7.2. MERGE

**CREATIVE MERGE** combines selected characteristics or content from multiple source RESULTs to create a new composition.

It is a distinct GENERATION OPERATION with its own ATTEMPT and EXECUTION OPERATION history.

It records exact source RESULT IDs/revisions and their contributions.

A successful MERGE creates a new independent RESULT. Source RESULTs remain unchanged.

**TECHNICAL FILE MERGE** combines, packages, converts or assembles files without creative synthesis. It does not create a GENERATION OPERATION solely because files were combined.

## 8. ENGINE Interaction and Execution Evidence

The following logical objects must remain distinct:

1. ATTEMPT;
2. DISPATCH;
3. ENGINE REQUEST;
4. REQUEST DELIVERY ATTEMPT;
5. ENGINE ACCEPTANCE;
6. ENGINE EXECUTION / EXECUTION OPERATION;
7. ENGINE RESPONSE;
8. RESULT INTAKE;
9. RESULT;
10. RESULT ASSET registration.

Their logical sequence is:

**ATTEMPT → DISPATCH → ENGINE REQUEST → REQUEST DELIVERY ATTEMPT(s) → ENGINE ACCEPTANCE → EXECUTION START → EXECUTION STATUS / COMPLETION → ENGINE RESPONSE → RESULT INTAKE → RESULT REGISTRATION → RESULT ASSET REGISTRATION**

The sequence describes distinct facts, not an assertion that every stage must be observed in every execution.

Rules:

- One ATTEMPT may have zero or multiple DISPATCH records.
- Repeated delivery does not automatically create a new DISPATCH or ATTEMPT.
- Repeated delivery preserves the identity of the original ENGINE REQUEST.
- ENGINE ACCEPTANCE does not prove EXECUTION START.
- Delivery failure does not prove that execution did not start.
- EXECUTION COMPLETION does not mean RESULT REGISTRATION has completed.
- ENGINE RESPONSE is not automatically a RESULT.
- Original ENGINE messages are preserved separately from normalized internal representations.
- Late or conflicting evidence is retained and reconciled; it does not silently overwrite earlier facts.
- Repeated delivery must not repeat a business effect.

An ATTEMPT may contain zero or multiple EXECUTION OPERATIONs. An EXECUTION OPERATION may produce zero or multiple RESULTs, subject to its applicable execution contract.

The model does not impose a universal one-ATTEMPT-to-one-RESULT rule.

## 9. RESULT Identity, Ownership and Provenance

RESULT is an independently registered output with a stable identity and provenance.

Each RESULT:

- has its own immutable `result_id`;
- belongs to exactly one ATTEMPT;
- may be one of zero or multiple RESULTs produced by that ATTEMPT;
- links to the originating JOB and GENERATION OPERATION;
- links to the exact GENERATION SPECIFICATION revision;
- records ENGINE and ENGINE VERSION;
- links to the exact EXECUTION OPERATION where the source is established;
- retains an explicit UNRESOLVED provenance state where the source cannot yet be reliably established.

A RESULT derived from an earlier RESULT identifies the exact source RESULT/version and the derivation or creative operation.

ENGINE RESPONSE does not become RESULT automatically.

A RESULT may be registered before all expected RESULT ASSETs arrive.

Registration does not establish:

- asset completeness;
- storage availability;
- successful QC;
- USER SELECTION;
- AUTHOR ACCEPTANCE;
- production readiness;
- usage permission.

A RESULT is not silently overwritten by later editing, reproduction, transfer or production activity.

Corrections, new versions and derivative outputs are separately identifiable and traceable.

## 10. RESULT ASSET and Asset Derivation

**RESULT ASSET** is a separately identifiable material component belonging to a RESULT.

- Each RESULT ASSET has its own `result_asset_id`.
- One RESULT may have zero or multiple RESULT ASSETs.
- Each RESULT ASSET belongs to exactly one RESULT.
- A RESULT may exist before any RESULT ASSET is registered.
- RESULT ASSET identity is independent of filename, storage location or physical copy.
- A checksum match does not by itself establish identity of domain objects or authorship.
- A content-changing transformation creates a new ASSET identity linked to its source.
- Removal or loss of one RESULT ASSET does not automatically delete the RESULT.

ASSET DERIVATION is a directed acyclic graph:

- one source ASSET may produce multiple derived ASSETs;
- one derived ASSET may have multiple source ASSETs;
- each derivation records the transformation and responsible operation/tool where known;
- source ASSETs remain unchanged;
- derivation relationships must be acyclic.

### 10.1. Shared DIGITAL ASSET / AMS boundary

RESULT ASSET is the Generator domain role for a material component of a RESULT.

It must not be silently treated as identical to a shared DIGITAL ASSET identity or to an AMS storage record.

Where the common DIGITAL ASSET MANAGEMENT system supplies global asset identity and lifecycle management, Generator must use an explicit cross-system identity and integration contract.

Generator retains responsibility for the relationship between RESULT and its material components, creative provenance and user-facing result lifecycle.

The shared asset-management system retains its own asset identity, storage and lifecycle responsibilities.

The following details remain open for the integration contract:

- mapping between `result_asset_id` and shared DIGITAL ASSET identity;
- version and derivative identity;
- ownership of metadata and provenance fields;
- registration and update responsibilities;
- storage availability and retrieval references;
- deletion, retention and legal-erasure coordination.

Generator must not duplicate the internal storage or asset-management system of AMS.

## 11. EXPECTED ASSET MANIFEST and Completeness

EXPECTED ASSET MANIFEST describes the expected material composition of an execution result.

It identifies:

- expected output-item and ASSET types;
- expected multiplicity where relevant;
- MANDATORY and OPTIONAL components;
- applicable format, dimension, resolution, transparency or other output constraints.

Rules:

- Absence of an OPTIONAL component does not make the RESULT incomplete.
- Absence of a MANDATORY component means the expected ASSET set is incomplete.
- The manifest applicable to an execution is fixed and traceable to its planning/configuration snapshot.
- Later changes in requirements do not rewrite the earlier manifest.
- A RESULT may be registered while ASSET COMPLETENESS remains INCOMPLETE or unassessed.
- ASSET COMPLETENESS is independent of QUALITY STATUS and STORAGE AVAILABILITY.

The logical manifest and applicable revision must be identifiable.

Whether EXPECTED ASSET MANIFEST is a separately versioned domain object or an immutable part of EXECUTION SNAPSHOT remains open for technical design.

## 12. Asset Storage and Availability

ASSET STORAGE RECORD represents a stored copy or location of an ASSET.

Storage identity and availability are separate from RESULT identity and RESULT ASSET identity.

One RESULT ASSET may have multiple storage records or replicas.

Loss or unavailability of one stored copy does not automatically mean that the RESULT ASSET itself has been deleted or lost.

Storage operations must preserve access control, integrity checks, version identity, retention and recovery evidence.

Moving or copying an ASSET does not change its domain identity.

Deleting a physical copy does not automatically delete the domain RESULT ASSET or RESULT.

Deletion of the last available copy is a controlled lifecycle action subject to applicable retention, authorization and recovery rules.

## 13. Quality Control, User Selection and Author Acceptance

QC RECORD captures an assessment of an exact RESULT/version against applicable criteria.

One RESULT may have multiple QC RECORDs. Each new assessment creates a new record; it does not overwrite previous assessments.

QUALITY STATUS values:

- PENDING;
- PASSED;
- PASSED WITH WARNINGS;
- FAILED;
- NOT REQUIRED.

NOT REQUIRED is not equivalent to PASSED.

Quality assessment does not establish user acceptance.

USER SELECTION identifies a user's choice among available results or creative branches.

AUTHOR ACCEPTANCE is a separate explicit decision concerning an exact RESULT/version.

The two decision paths may occur close together or in either order where the workflow permits.

Availability, successful generation, technical quality, USER SELECTION and AUTHOR ACCEPTANCE are independent dimensions.

Partial results may be presented, but acceptance of partial results must be an explicit user decision.

## 14. FEED and MY ARCHIVE

GENERATOR FEED is a persistent working collection displaying VARIANTs.

Opening a VARIANT exposes its associated RESULTs.

GENERATOR FEED ITEM records membership of a VARIANT in FEED.

MY ARCHIVE is independent of FEED.

MY ARCHIVE ITEM may record membership of:

- a VARIANT; or
- a specifically selected RESULT/revision.

FEED and MY ARCHIVE memberships are independent.

Removing an item from FEED does not remove it from MY ARCHIVE and does not delete the underlying VARIANT or RESULT.

The same applies in the opposite direction.

Selecting a RESULT does not automatically create a new VARIANT.

Adding or removing membership does not change ownership, provenance, quality, authorization or physical storage.

Membership history is preserved.

The initial FEED presentation may use one chronological feed with approximately four to five visible horizontal cards on a wide screen. Advanced grouping, filtering and sorting remain future extensions.

## 15. Style System

STYLE LIBRARY is the expandable catalogue of visual styles.

STYLE PROFILE contains structured style characteristics and instructions.

STYLE ENGINE interprets a selected style and prepares engine-usable instructions. It is not necessarily a separate hand-built program for every style.

ENGINE CAPABILITY REGISTRY describes supported styles and relevant engine capabilities.

GENERATION ENGINES may include AI and specialized algorithmic engines, including potential vector or procedural engines.

For the first version, one selected style is used per generation execution. Style combinations are deferred.

## 16. Engine Execution Environment and Fallback

ENGINE, CONNECTION, ENGINE CAPABILITY and ENGINE ADAPTER are distinct domain concepts.

- ENGINE identifies the execution engine/provider.
- CONNECTION identifies the configured communication/access path.
- CAPABILITY describes supported operations and constraints.
- ENGINE ADAPTER translates the internal request into the engine-specific contract and normalizes its response.

The adapter must not silently change the meaning of the authorized creative specification.

Each ATTEMPT is bound to its actual ENGINE and CONNECTION, including relevant version and execution parameters.

### 16.1. ENGINE fallback

Automatic ENGINE substitution is permitted only within a predefined and pre-authorized EXECUTION SCOPE.

Failure or unavailability of one ENGINE does not automatically authorize selection of another.

Fallback rules:

- a fallback candidate must be independently assessed;
- compatibility does not by itself establish equivalence;
- substitution creates a new ATTEMPT, not a new GENERATION OPERATION;
- the substitution and its reason are recorded in ATTEMPT history and provenance;
- the user is informed before substitution;
- original and fallback ENGINE identities and known capability differences are disclosed;
- if the impact is unknown or potentially material, execution pauses for a user decision;
- fallback chain length is limited by the authorized scope;
- infinite switching is prohibited;
- each prior attempt's outcome is recorded before the next fallback is used.

A fallback RESULT receives its own RESULT ID.

Fallback success does not establish QC success, USER SELECTION or AUTHOR ACCEPTANCE.

## 17. Admission Snapshots and Execution Snapshots

ADMISSION SNAPSHOT and EXECUTION SNAPSHOT are distinct records with different purposes.

### 17.1. ADMISSION SNAPSHOT

ADMISSION SNAPSHOT records why an ATTEMPT was permitted to proceed.

It contains or references, as applicable:

- ATTEMPT identity;
- exact specification revision;
- authorization decision and scope;
- dependency states and evaluations;
- GENERATION OPERATION state;
- ATTEMPT constraints;
- resource availability and reservation evidence;
- admission-rule version;
- admission outcome and timestamp.

Each admitted ATTEMPT must be linked to the applicable admission decision and its immutable snapshot.

ADMISSION SNAPSHOT does not prove that execution started.

### 17.2. EXECUTION SNAPSHOT

EXECUTION SNAPSHOT records the actual conditions and parameters of a specific ATTEMPT.

It contains or references, as applicable:

- exact GENERATION SPECIFICATION revision;
- exact PROMPT, STYLE and OUTPUT PROFILE versions;
- TASK SPECIFICATION;
- EXECUTION CONFIGURATION;
- ENGINE and ENGINE VERSION;
- CONNECTION;
- relevant technical parameters and resources;
- material environment information;
- applicable authorization and admission references.

The execution snapshot is immutable.

A later ATTEMPT receives its own traceable execution context. Historical conditions are not silently updated.

The exact physical representation, version storage and whether the snapshot is one record or a composite of immutable references remain technical-design questions.

## 18. Generator Core and ORCHESTRA Boundaries

GENERATOR CORE owns Generator domain logic, including:

- specification and creative operation management;
- creative continuity;
- RESULT management;
- FEED and MY ARCHIVE;
- internal HANDOFF MANAGER responsibilities.

AUTHORIZATION GATE enforces applicable permission and scope.

EXECUTION ADMISSION GATE evaluates authorization, specification, dependencies, operation state, ATTEMPT constraints, resources and execution eligibility.

EXECUTION GATEWAY controls technical execution admission and dispatch.

ENGINE ADAPTER manages engine-specific translation and response normalization.

ORCHESTRA provides shared club services, including identity/passport, access and rights, context, routing, provenance, experience and governance.

ORCHESTRA may coordinate technical work and supply shared infrastructure, but it does not replace Generator creative logic or issue creative authorization merely by coordinating execution.

The Generator Authorization Gate remains a mandatory Generator-owned control.

## 19. Event, State and History

EVENT, STATE, STATE TRANSITION and RECORD are distinct concepts.

- EVENT LOG preserves recorded facts and their sequence.
- CURRENT STATE represents the current status of an entity.
- STATE TRANSITION represents a validated change from one state to another.
- RECORD preserves the relevant entity data and version history.

The original external ENGINE message remains unchanged.

Normalized internal events retain source identity and correlation.

EVENT registration and the corresponding STATE change require a consistent atomic transaction boundary at the functional level.

The physical transaction, concurrency and persistence implementation remains technical design.

`state_version` and `record_version` represent different version dimensions.

An invalid transition must not change the current state; its rejection is separately recorded.

Event origin must remain distinguishable, including OBSERVED, REPORTED, INFERRED and RECONCILED where applicable.

## 20. State Model

The model distinguishes lifecycle state from quality, authorization, admission, start, resource, storage, acceptance and closure dimensions.

ATTEMPT functional labels include:

- CREATED;
- VALIDATING;
- READY;
- SUBMITTED;
- RUNNING;
- SUCCEEDED;
- FAILED;
- REJECTED;
- CANCELLED;
- TIMED OUT;
- UNKNOWN OUTCOME;
- RECONCILING.

These labels do not constitute a complete approved state machine.

Permitted transitions, guards, terminal states, concurrency behavior and exact responsibility for transition decisions remain open for functional/technical design.

UNKNOWN OUTCOME is not equivalent to FAILED or NOT STARTED.

The following facts must remain distinct:

- DISPATCHED;
- ENGINE ACCEPTED;
- ACTUAL START confirmed;
- EXECUTION COMPLETED;
- ENGINE RESPONSE received;
- RESULT registered.

One fact must not be inferred automatically from another.

## 21. Error Recovery and Reconciliation

Recovery does not rewrite history and does not automatically restart execution.

Recovery actions remain distinct:

- **RECONCILE** — establish actual state from available evidence.
- **RETRY** — create a new ATTEMPT under the same operation where permitted.
- **RESUMPTION** — continue the same unfinished operation.
- **RESTORE** — restore data or system state from a verified recovery point.
- **COMPENSATE** — perform an authorized corrective action.
- **MANUAL REVIEW** — resolve cases requiring human assessment.
- **TERMINATE** — explicitly end further execution under applicable authority.

Before a potentially duplicating retry, UNKNOWN outcomes must be reconciled.

Reconciliation preserves:

- original source evidence;
- original event and state history;
- the initial decision;
- subsequent evidence;
- the reconciliation basis and conclusion;
- any corrective action and its authorization.

Late evidence does not erase the earlier reconciliation. It creates a new evidence record and, where required, a linked reassessment.

Idempotency keys and external execution references support duplicate prevention and reconciliation. They do not guarantee exactly-once behavior where an external engine does not support it.

The precise transition guards for UNKNOWN, conflicting evidence, late evidence and post-closure reconciliation remain open.

## 22. Editor and Print Master

EDITOR receives a selected RESULT and exact revision.

It maintains its own editable project and must not overwrite the source RESULT.

Editing may create a derived RESULT ASSET, a new RESULT or a new/revised PRINT MASTER, depending on the nature and purpose of the operation.

PRINT MASTER is a separate production-domain object with its own identity and revision.

It retains the exact source RESULT/revision or derivative provenance.

The source RESULT remains unchanged.

## 23. Placement and Production Model

PLACEMENT CONFIGURATION defines placement of a specific PRINT MASTER revision on a product/model and production zone, including size, orientation, position, scale and applicable constraints.

PRINT PRODUCTION FILE is the production-ready output prepared for the production system.

ATELIER is responsible for product placement and preparation within its defined boundary.

PRINT CORE owns production execution and its production records.

The logical production chain is:

**GENERATOR → EDITOR → PRINT MASTER → ATELIER → PRINT PRODUCTION FILE → PRINT CORE**

A placement preview is not automatically a production file.

A transfer is not production acceptance or authorization to manufacture.

## 24. Handoff Model

HANDOFF MANAGER is an internal Generator Core responsibility.

It controls the transfer of registered results and materials to internal or external recipients.

Core records remain distinct:

- HANDOFF;
- HANDOFF MANIFEST and HANDOFF ITEM;
- versioned HANDOFF CONTRACT;
- CONTRACT SELECTION TRACE;
- HANDOFF EXECUTION and HANDOFF ATTEMPT;
- RECEIPT CONFIRMATION and evidence;
- COMPONENT ACCEPTANCE;
- RECONCILIATION RECORD;
- HANDOFF EXCEPTION or DISPUTE;
- CLOSURE RECORD.

RESULT and HANDOFF have a many-to-many relationship through manifest items, subject to the applicable interface contract.

A HANDOFF binds the exact version of the applicable destination contract.

Transfer does not change ownership, grant usage rights, authorize publication or manufacture, or establish recipient acceptance.

Source RESULTs remain unchanged.

Precheck is advisory. Mandatory final validation occurs before execution.

Unknown delivery outcome is distinct from failure and requires reconciliation before a potentially duplicating transfer.

Where a HANDOFF concerns production, its manifest identifies the exact production objects and revisions involved, including PRINT MASTER, PLACEMENT CONFIGURATION and PRINT PRODUCTION FILE where applicable.

Their inclusion in a manifest does not authorize manufacture or imply recipient acceptance.

## 25. Deletion, Retention and Dependent Objects

The model distinguishes:

- REMOVE FROM COLLECTION;
- LOGICAL DELETE;
- PERMANENT ERASURE.

Removing a collection item does not delete its underlying material.

Deletion must assess dependent EDITOR projects, production configurations, PRINT MASTER versions, HANDOFF records and other linked objects.

Deletion of a source does not automatically authorize deletion of every dependent object.

Mandatory legal erasure takes priority over ordinary retention and provenance where legally required. Only legally permissible metadata may remain.

## 26. Working Relationships and Cardinalities

The following are logical relationships, not a physical database schema.

| Relationship | Working cardinality / rule |
|---|---|
| ORIGINAL REQUEST → INTERPRETED REQUEST | OPEN; one or more interpretations may be associated with an ORIGINAL REQUEST; exact cardinality and lifecycle require validation |
| INTERPRETED REQUEST → GENERATION SPECIFICATION | 1:N |
| GENERATION SPECIFICATION → SPECIFICATION REVISION | 1:N |
| SPECIFICATION REVISION → JOB | 1:N |
| JOB → GENERATION OPERATION | 0:N while JOB may be awaiting its first operation; each GENERATION OPERATION belongs to exactly one JOB |
| GENERATION OPERATION → ATTEMPT | 0:N during lifecycle; a GENERATION OPERATION may exist before its first ATTEMPT; each ATTEMPT belongs to exactly one GENERATION OPERATION |
| ATTEMPT → DISPATCH | 0:N |
| ATTEMPT → EXECUTION OPERATION | 0:N |
| DISPATCH → ENGINE REQUEST | Logical association; exact multiplicity follows the request contract |
| ENGINE REQUEST → REQUEST DELIVERY ATTEMPT | 1:N where delivery is attempted |
| EXECUTION OPERATION → ENGINE RESPONSE | 0:N |
| ATTEMPT → RESULT | 0:N; every RESULT belongs to exactly one ATTEMPT |
| EXECUTION OPERATION → RESULT | 0:N where source execution is established |
| RESULT → RESULT ASSET | 0:N |
| RESULT ASSET → ASSET STORAGE RECORD | 0:N |
| RESULT → QC RECORD | 0:N |
| RESULT → USER SELECTION | 0:N; decision history is preserved |
| RESULT → AUTHOR ACCEPTANCE | 0:N; exact decision lifecycle remains open |
| VARIANT ↔ ITERATION | M:N at conceptual level |
| RESULT ↔ VARIANT | Explicit traceable association |
| ITERATION → GENERATION OPERATION | 0:N; detailed association constraints remain open |
| VARIANT → FEED ITEM | 0:N membership history |
| VARIANT/RESULT revision → ARCHIVE ITEM | 0:N membership history |
| RESULT ↔ HANDOFF | M:N through HANDOFF ITEM |
| HANDOFF → HANDOFF EXECUTION | 0:N |
| HANDOFF EXECUTION → HANDOFF ATTEMPT | 0:N |

Further cardinalities and ownership constraints remain subject to technical design and validation.

## 27. Open Domain and Technical Decisions Register

| ID | Open issue | Status |
|---|---|---|
| DM-01 | Physical identity and key strategy | Technical design |
| DM-02 | Exact JOB/specification revision binding | Technical design |
| DM-03 | Complete state-transition tables and guards | Open |
| DM-04 | Event and state atomicity implementation | Open |
| DM-05 | Idempotency and external correlation strategy | Open |
| DM-06 | RESULT registration and concurrent intake | Open |
| DM-07 | Asset storage, replication and availability | Open |
| DM-08 | EXPECTED ASSET MANIFEST physical representation | Open |
| DM-09 | RESULT quality and author acceptance records | Open |
| DM-10 | Detailed VARIANT/ITERATION association constraints | Open |
| DM-11 | FEED and MY ARCHIVE membership lifecycle implementation | Open |
| DM-12 | ENGINE/CONNECTION/CAPABILITY identity mapping | Open |
| DM-13 | ENGINE substitution and execution snapshots | Open |
| DM-14 | PRINT MASTER and production revision traceability | Open |
| DM-15 | HANDOFF contract and manifest technical model | Open |
| DM-16 | Deletion, retention and dependent-object enforcement | Open |
| DM-17 | Recovery and reconciliation implementation | Open |
| DM-18 | JOB lifecycle before first GENERATION OPERATION | Open |
| DM-19 | RESULT ASSET to shared DIGITAL ASSET / AMS identity mapping | Open |
| DM-20 | Detailed VARIANT/ITERATION/GENERATION OPERATION link constraints | Open |
| DM-21 | UNKNOWN transition guards, conflicting evidence and decision responsibility | Open |
| DM-22 | DEPENDENCY → HANDOFF lifecycle and final revalidation | Open — Functional/Technical Design |
| DM-23 | ADMISSION SNAPSHOT and EXECUTION SNAPSHOT physical representation | Technical design |
| DM-24 | ENGINE fallback state and exhaustion representation | Technical design |

Open issues do not invalidate the agreed functional principles already recorded in the source documents.

## 28. End-to-End Validation Scenarios

The conceptual model must be validated against at least the following scenarios:

1. Normal generation: User Request → GENERATION SPECIFICATION → JOB → GENERATION OPERATION → ATTEMPT → Mock/real ENGINE → RESULT → VARIANT association → GENERATOR FEED membership → user opens VARIANT → user selects RESULT/revision → registered user decision. Collection membership and user selection remain separate from RESULT registration and author acceptance.
2. ATTEMPT rejected before any EXECUTION OPERATION exists.
3. Technical failure followed by RETRY.
4. Confirmed NON-START and pre-start retry.
5. Retry after confirmed ACTUAL START with no additional creative quantity.
6. UNKNOWN start outcome and reconciliation.
7. Multiple EXECUTION OPERATIONs within one ATTEMPT.
8. Multiple RESULTs from one ATTEMPT or execution contract.
9. New creative work with unchanged PROMPT and STYLE.
10. Material specification change.
11. RESUMPTION using an existing RESULT as input to the same unfinished operation.
12. New creative operation based on an existing RESULT.
13. Creation and development of a VARIANT.
14. Multiple ITERATIONs and VARIANT associations.
15. Creative MERGE from multiple source RESULTs.
16. Technical file merge without new creative content.
17. RESULT ASSET derivation and storage replication.
18. Incomplete expected asset set.
19. Quality failure and separate user acceptance.
20. FEED removal without deletion of the underlying VARIANT.
21. MY ARCHIVE membership independent of FEED.
22. ENGINE fallback within authorized scope.
23. ENGINE fallback requiring user decision because impact is material or unknown.
24. EDITOR derivative and PRINT MASTER revision.
25. Placement configuration tied to an exact PRINT MASTER revision.
26. Production handoff with exact manifest references.
27. Multiple RESULTs and HANDOFFs with M:N manifest mapping.
28. HANDOFF dependency failure and revalidation.
29. HANDOFF unknown delivery outcome and reconciliation.
30. Recipient receipt without acceptance.
31. Partial acceptance and controlled correction.
32. Authorization expiry or revocation before retry/resumption.
33. JOB execution closure with unresolved UNKNOWN outcome.
34. Deletion of a source with dependent objects.
35. Mandatory legal erasure across internal and external copies.

## 29. Status Boundary and Next Practical Step

This Domain Model consolidates the Generator's logical entities, relationships, creative continuity, execution evidence, result provenance, collection membership and cross-system responsibilities.

The following distinctions remain mandatory:

- architectural agreement is not technical design;
- technical design is not implementation;
- implementation is not verified operation;
- RESULT registration is not asset completeness;
- asset completeness is not QC success;
- QC success is not author acceptance;
- ENGINE acceptance is not execution start;
- dispatch is not execution;
- UNKNOWN is not failure or non-start;
- collection removal is not deletion;
- transfer is not acceptance or production authorization.

The next practical stage is to close only the domain questions that block the first executable vertical slice, then prepare a minimal Mock Engine and run the first end-to-end cycle:

**User Request → GENERATION SPECIFICATION → JOB → GENERATION OPERATION → ATTEMPT → Mock Engine → RESULT → RESULT ASSET → FEED / user selection**

The first E2E must verify identity, cardinality, admission, status, history, provenance, retry behavior and failure diagnostics—not merely the appearance of an output.

Further technical details should be developed from the evidence of that first cycle rather than expanding the conceptual model prematurely.

**Document status:** v0.1.5. Published in GitHub main. No implementation or test completion is claimed.