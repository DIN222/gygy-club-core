# GY-GY PRINT GENERATOR — DOMAIN MODEL v0.1.4-R
**Traceability-Aligned Reconstruction**

**Status:** Reconstructed Working Draft — user-confirmed for publication  
**Source baseline:** Generator Architecture Concentrate v0.9.8; Interface Registry v0.5; Execution Coordination Functional Model v0.1.0; Authorization Control Specification v0.1.2; relevant DRAGA1 records.  
**Document purpose:** Consolidate the Generator domain entities, their responsibilities, relationships, lifecycle distinctions and cross-system boundaries. This is a conceptual domain model, not a physical database schema or implementation specification.

## 1. Purpose and Scope

The Domain Model defines the principal entities and relationships of GY-GY PRINT GENERATOR.

It describes the creative request, specification, authorization, execution, results, creative continuity, user collections, assets, production handoff, event history and recovery.

It does not replace the Generator Architecture Concentrate, Interface Registry, Authorization Control Specification, Execution Coordination Model or ORCHESTRA common services.

## 2. Core Architectural Principles

1. Generator is an independent creative functional system of GY-GY Club.
2. Generator retains its own domain logic and lifecycle.
3. ORCHESTRA provides shared club services and coordination but does not replace Generator domain decisions.
4. Creative intent, authorization, technical execution, result quality and user acceptance are separate dimensions.
5. Original requests, specifications, execution records and results remain traceable.
6. Existing results are not silently overwritten by later creative or technical work.
7. Collection membership is not ownership or storage.
8. Transfer is not publication, manufacturing permission or acceptance.
9. Unknown execution outcomes must be reconciled before a potentially duplicating action.
10. The conceptual model does not claim that its entities, state machines or interfaces have already been implemented.

## 3. Domain Groups

The domain is organized into six functional groups:

- **A. Creative Input:** ORIGINAL REQUEST, INTERPRETED REQUEST, GENERATION SPECIFICATION, STYLE PROFILE.
- **B. Creative Execution:** JOB, GENERATION OPERATION, ATTEMPT, EXECUTION OPERATION.
- **C. Result Management:** ENGINE RESPONSE, RESULT, DIGITAL ASSET, ASSET STORAGE RECORD, provenance and quality records.
- **D. Creative Continuity:** VARIANT, ITERATION and their explicit relationships.
- **E. User Collections:** GENERATOR FEED, GENERATOR FEED ITEM, MY ARCHIVE, MY ARCHIVE ITEM.
- **F. Execution Environment:** GENERATOR CORE, AUTHORIZATION GATE, EXECUTION GATEWAY, ENGINE ADAPTER, ENGINE, CONNECTION, capability and resource records.

This grouping is a functional map, not an ER diagram. Relationships and cardinalities are specified separately.

## 4. Primary Creative and Execution Hierarchy

The primary execution hierarchy is:

**JOB → GENERATION OPERATION → ATTEMPT → EXECUTION OPERATION → RESULT**

- ORIGINAL REQUEST preserves the originating user intent, references, constraints and context.
- INTERPRETED REQUEST records the interpretation of that input.
- GENERATION SPECIFICATION fixes the creative, output and execution requirements.
- JOB is the authorized work package bound to an exact specification revision.
- GENERATION OPERATION is one independently authorized logical creative action and the creative quantity accounting unit.
- ATTEMPT is one technical attempt to execute a GENERATION OPERATION.
- EXECUTION OPERATION is a concrete technical action within an ATTEMPT.
- RESULT is an independently registered output.
- DIGITAL ASSET is a file or technical representation associated with a RESULT.

One JOB may contain multiple GENERATION OPERATIONs within its authorized scope. One GENERATION OPERATION may have multiple ATTEMPTs. One ATTEMPT may contain multiple EXECUTION OPERATIONs. An EXECUTION OPERATION may produce zero or multiple RESULTs.

## 5. Creative Operation Identity and Lifecycle

A new independent creative realization is a new GENERATION OPERATION, even if PROMPT and STYLE are unchanged.

A technical RETRY creates a new ATTEMPT within the same GENERATION OPERATION.

RESUMPTION continues the same unfinished GENERATION OPERATION, subject to reconciliation, authorization, JOB lifecycle and execution checks.

A material change to creative requirements requires a new specification revision and separately authorized creative operation. A new JOB is required where the authorized task itself materially changes.

Equivalent ENGINE/provider substitution within the authorization boundary is a new ATTEMPT, not a new creative operation.

REPRODUCE is a technical reproduction action. RE-GENERATION is new creative work and requires a new GENERATION OPERATION.

### 5.3 RESULT input during RESUMPTION — clarified rule

Where a RESULT is used as input to continue the same unfinished GENERATION OPERATION, the continuation is represented by a new ATTEMPT within that same operation and JOB.

The record must identify the exact source RESULT ID and revision. The source RESULT remains immutable, and the relationship must be traceable through provenance.

If the original GENERATION OPERATION has already had a reliably confirmed ACTUAL START, this continuation does not consume another creative quantity unit.

This is a user-confirmed clarification for this edition. It is not represented as a historically recovered wording of an earlier source decision.

A new independent creative development based on an existing RESULT is a new GENERATION OPERATION, not RESUMPTION.

## 6. Authorization and Creative Quantity

Authorization is bound to the JOB, exact GENERATION SPECIFICATION revision, authorized GENERATION OPERATIONs and applicable scope.

Creative quantity is consumed once, on the first reliably confirmed ACTUAL START of a GENERATION OPERATION.

- JOB creation, operation creation, reservation, admission and READY TO START do not consume quantity.
- Confirmed NON-START releases the applicable reservation.
- A pre-start retry requires a new reservation.
- After confirmed ACTUAL START, retry or resumption of the same operation does not consume another creative quantity unit.
- UNKNOWN retains the reservation pending reconciliation.
- QUANTITY SCOPE EXHAUSTED prevents admission of new creative operations but does not, by itself, close the JOB or prevent an otherwise valid continuation of an already-started operation.
- Authorization expiry, revocation, independent blocks and JOB execution closure remain separate restrictions.
- Technical resources are assessed independently for each ATTEMPT.

Historical source wording for Authorization Control Specification decisions 2.10–2.12 remains a source gap. It must not be reconstructed by assumption.

## 7. Creative Continuity

VARIANT represents a creative branch or alternative. ITERATION represents a development step.

Neither is an execution attempt or a creative quantity unit.

Creating a GENERATION OPERATION does not automatically create a VARIANT or ITERATION. Creating a new branch requires an explicit creative intention or user action under the applicable interaction rules.

VARIANT and ITERATION may have a many-to-many relationship. Every RESULT-to-VARIANT association must be explicit and traceable.

A new independent creative operation developing an existing VARIANT remains a new GENERATION OPERATION.

Returning to a branch, selecting an existing RESULT or changing collection membership does not itself consume creative quantity.

### MERGE

A creative MERGE combines characteristics or content from multiple source RESULTs and is a separate GENERATION OPERATION. It records exact source RESULT IDs/revisions and their contributions.

A technical file merge that does not create new creative content is not automatically a creative operation.

## 8. Result Identity, Status and Immutability

RESULT is an independently registered output with a stable identity and provenance.

RESULT itself is not assigned the execution status of an ATTEMPT. Execution state belongs to JOB, GENERATION OPERATION, ATTEMPT and EXECUTION OPERATION.

A RESULT may be generated or derived. Its source, producing execution records, specification revision and relevant lineage must be traceable.

A RESULT is not silently overwritten by later editing, reproduction, transfer or production activity. Corrections and new versions are recorded as distinct records or revisions under controlled rules.

## 9. Result Asset and Asset Derivation

A RESULT may have zero or multiple DIGITAL ASSET representations.

Examples include different file formats, resolutions or technical representations of the same independently selectable image.

Each DIGITAL ASSET belongs to one RESULT. Derived assets preserve their source and transformation provenance.

An ASSET DERIVATION records the source asset/result, transformation, responsible process, relevant parameters and resulting asset.

A new independently selectable creative output is a new RESULT, not merely another asset representation.

## 10. Expected Asset Manifest and Completeness

The expected output set is recorded separately from actual asset registration.

An EXPECTED ASSET MANIFEST identifies the required output components and their expected properties.

Completeness assessment compares expected outputs with registered actual outputs.

Completeness, quality, storage availability and user acceptance are independent assessments. A technically incomplete output set must not be reported as complete merely because one file is available.

## 11. Asset Storage and Availability

ASSET STORAGE RECORD represents a stored copy or location of an asset.

Storage identity and availability are separate from RESULT identity and asset identity.

An asset may have multiple storage records or replicas. Loss or unavailability of one stored copy does not automatically mean that the RESULT itself has been deleted.

Storage operations must preserve access control, integrity checks, version identity, retention and recovery evidence.

## 12. Quality Control, User Selection and Author Acceptance

QC RECORD captures an assessment of an exact RESULT or asset version against applicable criteria.

Quality assessment does not establish user acceptance.

USER SELECTION identifies a user's choice among available results. AUTHOR ACCEPTANCE is a separate explicit decision concerning an exact RESULT/version.

Availability, successful generation, technical quality, user selection and author acceptance must not be treated as equivalent.

Partial results may be presented, but acceptance of partial results must be an explicit user decision.

## 13. Feed and My Archive

GENERATOR FEED is a persistent working collection displaying VARIANTs. Opening a VARIANT exposes its associated RESULTs.

GENERATOR FEED ITEM records membership of a VARIANT in FEED.

MY ARCHIVE is independent of FEED. MY ARCHIVE ITEM records membership of a VARIANT or a specifically selected RESULT/revision.

Removing an item from FEED does not remove it from MY ARCHIVE and does not delete the underlying VARIANT or RESULT. The same applies in the opposite direction.

Selecting a RESULT does not automatically create a new VARIANT.

The initial FEED presentation may use one chronological feed with approximately four to five visible horizontal cards on a wide screen. Advanced grouping, filtering and sorting remain future extensions.

## 14. Style System

STYLE LIBRARY is the expandable catalogue of visual styles.

STYLE PROFILE contains structured style characteristics and instructions.

STYLE ENGINE interprets a selected style and prepares engine-usable instructions. It is not necessarily a separate hand-built program for every style.

ENGINE CAPABILITY REGISTRY describes supported styles and relevant engine capabilities.

GENERATION ENGINES may include AI and specialized algorithmic engines, including potential vector or procedural engines.

For the first version, one selected style is used per generation execution. Style combinations are deferred.

## 15. Engine Execution Environment

ENGINE, CONNECTION, ENGINE CAPABILITY and ENGINE ADAPTER are distinct domain concepts.

ENGINE identifies the execution engine/provider. CONNECTION identifies the configured communication/access path. CAPABILITY describes supported operations and constraints. ENGINE ADAPTER translates the internal request into the engine-specific contract and normalizes its response.

The adapter must not silently change the meaning of the authorized creative specification.

Each ATTEMPT is bound to its actual ENGINE and CONNECTION, including relevant version and execution parameters. Substitution is recorded and must remain within the applicable authorization.

## 16. Execution Evidence and Result Intake

The system preserves the original ENGINE response and its source identity.

ENGINE-specific normalization is separate from internal event registration and state transition.

Result intake validates response identity, correlation, expected outputs, duplicate delivery, provenance and asset completeness.

Late or conflicting responses are retained as evidence and reconciled; they must not silently overwrite an earlier result or state.

Duplicate delivery must not repeat a business effect.

## 17. Generator Core and ORCHESTRA Boundaries

GENERATOR CORE owns Generator domain logic, including specification, creative operations, continuity, result management, collections and HANDOFF MANAGER responsibilities.

AUTHORIZATION GATE enforces applicable permission and scope.

EXECUTION GATEWAY controls technical execution admission and dispatch.

ENGINE ADAPTER manages engine-specific translation and response normalization.

ORCHESTRA provides shared club services, including identity/passport, access and rights, context, routing, provenance, experience and governance.

ORCHESTRA does not replace Generator creative logic or issue creative authorization merely by coordinating technical work.

## 18. Event, State and History

EVENT, STATE, STATE TRANSITION and RECORD are distinct concepts.

EVENT LOG preserves the sequence of recorded events. CURRENT STATE is a projection of the current status. State transitions must be validated against permitted transition rules.

The original external ENGINE message remains unchanged. Normalized internal events retain source identity and correlation.

EVENT registration and the corresponding STATE change require a consistent atomic transaction boundary.

`state_version` and `record_version` represent different version dimensions.

An invalid transition must not change the current state; its rejection is separately recorded.

## 19. State Model

The model distinguishes lifecycle state from quality, authorization, admission, start, resource, storage, acceptance and closure dimensions.

ATTEMPT functional labels include CREATED, VALIDATING, READY, SUBMITTED, RUNNING, SUCCEEDED, FAILED, REJECTED, CANCELLED, TIMED OUT, UNKNOWN OUTCOME and RECONCILING.

These labels do not constitute a complete approved state machine. Permitted transitions, guards, terminal states and concurrency behavior remain technical-design work.

UNKNOWN OUTCOME is not equivalent to FAILED or NOT STARTED.

## 20. Error Recovery and Reconciliation

Recovery does not rewrite history and does not automatically restart execution.

Recovery actions remain distinct:

- RECONCILE — establish actual state from available evidence.
- RETRY — create a new ATTEMPT under the same operation where permitted.
- RESUMPTION — continue the same unfinished operation.
- RESTORE — restore data or system state from a verified recovery point.
- COMPENSATE — perform an authorized corrective action.
- MANUAL REVIEW — resolve cases requiring human assessment.
- TERMINATE — explicitly end further execution under applicable authority.

Before a potentially duplicating retry, UNKNOWN outcomes must be reconciled.

Idempotency keys and external execution references support duplicate prevention and reconciliation. They do not guarantee exactly-once behavior where an external engine does not support it.

## 21. Editor and Print Master

EDITOR receives a selected RESULT and exact revision. It maintains its own editable project and must not overwrite the source RESULT.

Editing may create a derived DIGITAL ASSET, a new RESULT, or a new/revised PRINT MASTER, depending on the nature and purpose of the operation.

PRINT MASTER is a separate production-domain object with its own identity and revision. It retains the exact source RESULT/revision or derivative provenance.

The source RESULT remains unchanged.

## 22. Placement and Production Model

PLACEMENT CONFIGURATION defines placement of a specific PRINT MASTER revision on a product/model and production zone, including size, orientation, position, scale and applicable constraints.

PRINT PRODUCTION FILE is the production-ready output prepared for the production system.

ATELIER is responsible for product placement and preparation within its defined boundary. PRINT CORE owns production execution and its production records.

The logical production chain is:

**GENERATOR → EDITOR → PRINT MASTER → ATELIER → PRINT PRODUCTION FILE → PRINT CORE**

A placement preview is not automatically a production file. A transfer is not production acceptance or authorization to manufacture.

## 23. Handoff Model

HANDOFF MANAGER is an internal Generator Core responsibility. It controls the transfer of registered results and materials to internal or external recipients.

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

RESULT and HANDOFF have a many-to-many relationship through manifest items. A HANDOFF binds the exact version of the applicable destination contract.

Transfer does not change ownership, grant usage rights, authorize publication or manufacture, or establish recipient acceptance. Source RESULTs remain unchanged.

Precheck is advisory. Mandatory final validation occurs before execution. Unknown delivery outcome is distinct from failure and requires reconciliation before a potentially duplicating transfer.

### Production-related HANDOFF references

Where a HANDOFF concerns production, its manifest must identify the exact production objects and revisions involved:

- PRINT MASTER ID and revision;
- PLACEMENT CONFIGURATION ID and revision;
- PRINT PRODUCTION FILE ID and revision;
- relevant production requirements/specification references;
- quantity/order context where required by the recipient contract.

These references supplement, and do not replace, the exact source RESULT and provenance references.

Their inclusion in a manifest does not authorize manufacture, transfer ownership or imply recipient acceptance.

## 24. Deletion, Retention and Dependent Objects

The model distinguishes:

- REMOVE FROM COLLECTION;
- LOGICAL DELETE;
- PERMANENT ERASURE.

Removing a collection item does not delete its underlying material.

Deletion must assess dependent EDITOR projects, production configurations, PRINT MASTER versions, HANDOFF records and other linked objects. Deletion of a source does not automatically authorize deletion of every dependent object.

Mandatory legal erasure takes priority over ordinary retention and provenance where legally required. Only legally permissible metadata may remain.

## 25. Working Relationships and Cardinalities

The following are logical relationships, not a physical database schema:

| Relationship | Working cardinality / rule |
|---|---|
| ORIGINAL REQUEST → specification revisions | 1:N |
| JOB → GENERATION OPERATION | 1:N |
| GENERATION OPERATION → ATTEMPT | 1:N |
| ATTEMPT → EXECUTION OPERATION | 1:N |
| EXECUTION OPERATION → RESULT | 0:N |
| ATTEMPT → RESULT | 0:N, provenance relationship |
| RESULT → DIGITAL ASSET | 0:N |
| DIGITAL ASSET → ASSET STORAGE RECORD | 0:N |
| VARIANT ↔ ITERATION | Potential M:N |
| RESULT ↔ VARIANT | Explicit traceable association |
| VARIANT → FEED ITEM | 0:N membership history |
| VARIANT/RESULT revision → ARCHIVE ITEM | 0:N membership history |
| RESULT ↔ HANDOFF | M:N through HANDOFF ITEM |
| HANDOFF → HANDOFF EXECUTION | 0:N |
| HANDOFF EXECUTION → HANDOFF ATTEMPT | 0:N |

Further cardinalities and ownership constraints remain subject to technical design and validation.

## 26. Open Domain and Technical Decisions Register

| ID | Open issue | Status |
|---|---|---|
| DM-01 | Physical identity and key strategy | Technical design |
| DM-02 | Exact JOB/specification revision binding | Technical design |
| DM-03 | Complete state-transition tables | Open |
| DM-04 | Event and state atomicity implementation | Open |
| DM-05 | Idempotency and external correlation strategy | Open |
| DM-06 | RESULT registration and concurrent intake | Open |
| DM-07 | Asset storage, replication and availability | Open |
| DM-08 | Expected Asset Manifest validation | Open |
| DM-09 | RESULT quality and author acceptance records | Open |
| DM-10 | VARIANT/ITERATION relationship constraints | Open |
| DM-11 | FEED and MY ARCHIVE membership lifecycle | Open |
| DM-12 | ENGINE/CONNECTION/CAPABILITY identity mapping | Open |
| DM-13 | ENGINE substitution and execution snapshots | Open |
| DM-14 | PRINT MASTER and production revision traceability | Open |
| DM-15 | HANDOFF contract and manifest technical model | Open |
| DM-16 | Deletion, retention and dependent-object enforcement | Open |
| DM-17 | Recovery and reconciliation implementation | Open |
| DM-22 | DEPENDENCY → HANDOFF lifecycle: dependency ownership, admission checks, final revalidation, execution blocking and reconciliation responsibilities | Open — Functional/Technical Design |

DM-22 remains open. Dependency evaluation, admission, final revalidation and execution blocking must be allocated to the responsible components and coordinated with the existing Execution Coordination Model.

Dependencies must be evaluated before HANDOFF admission and revalidated immediately before execution. A material dependency change or failure may block or interrupt execution. The resulting status and evidence must be recorded and reconciled. RETRY and RESUMPTION require the applicable dependency revalidation.

This clarification does not close DM-22 or replace the detailed technical design.

## 27. End-to-End Validation Scenarios

The conceptual model must be validated against at least the following scenarios:

1. Normal generation from request to registered RESULT.
2. Technical failure followed by RETRY.
3. Confirmed NON-START and pre-start retry.
4. Retry after confirmed ACTUAL START with no additional creative quantity.
5. UNKNOWN start outcome and reconciliation.
6. Multiple RESULTs from one execution operation.
7. New creative work with unchanged PROMPT and STYLE.
8. Material specification change.
9. RESUMPTION using an existing RESULT as input to the same unfinished operation.
10. New creative operation based on an existing RESULT.
11. Creation and development of a VARIANT.
12. Multiple ITERATIONs and VARIANT associations.
13. Creative MERGE from multiple source RESULTs.
14. Technical file merge without new creative content.
15. RESULT asset derivation and storage replication.
16. Incomplete expected asset set.
17. Quality failure and separate user acceptance.
18. FEED removal without deletion of the underlying material.
19. MY ARCHIVE membership independent of FEED.
20. EDITOR derivative and PRINT MASTER revision.
21. Placement configuration tied to an exact PRINT MASTER revision.
22. Production handoff with exact manifest references.
23. Multiple RESULTs and HANDOFFs with M:N manifest mapping.
24. HANDOFF dependency failure and revalidation.
25. HANDOFF unknown delivery outcome and reconciliation.
26. Recipient receipt without acceptance.
27. Partial acceptance and controlled correction.
28. Authorization expiry or revocation before retry/resumption.
29. JOB execution closure with unresolved UNKNOWN outcome.
30. Deletion of a source with dependent objects.
31. Mandatory legal erasure across internal and external copies.
32. Recovery without rewriting the event history.
33. Engine substitution within authorized scope.
34. Duplicate ENGINE response delivery.
35. Concurrent result registration and state transition conflict.

These scenarios are validation requirements, not evidence that tests have already been executed.

## 28. Architectural Completeness and Limitations

This model consolidates the logical domain structure and the major cross-system boundaries.

It does not define:

- physical database tables or migrations;
- final API schemas;
- complete state machines and transition guards;
- final ownership and dependency enforcement implementation;
- cryptographic identity or token formats;
- storage-provider implementation;
- engine-specific protocols;
- deployment architecture;
- executed integration or recovery tests.

The model is therefore a conceptual baseline for subsequent technical design. Its maturity must not be confused with implementation or operational readiness.

## 29. Next Steps

1. Review this reconstructed edition against the original v0.1.4 wording where recoverable.
2. Verify all source traceability and open issues.
3. Confirm the three integrated refinements:
   - §5.3 RESULT input during RESUMPTION;
   - §23 production-related HANDOFF references;
   - §26 DM-22.
4. Preserve unresolved source gaps and working cardinalities explicitly.
5. After content verification, publish the approved document at the authorized path:
   `Development/GY-GY_PRINT_GENERATOR/GENERATOR_DOMAIN_MODEL.md`.

No implementation, schema migration or changes to companion documents are authorized by this conceptual model alone.
