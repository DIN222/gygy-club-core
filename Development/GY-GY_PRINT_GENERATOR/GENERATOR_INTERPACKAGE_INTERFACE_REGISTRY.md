# GENERATOR INTERPACKAGE INTERFACE REGISTRY (IF-REGISTRY)

**Version:** 0.5  
**Status:** Working functional registry v0.5; IF-AB-01, IF-AC-02, IF-BE-05 and IF-CE-06 functionally agreed and logically cross-checked; IF-AE-03 and IF-DE-09 functional boundaries clarified but remain partially defined  
**Scope:** T-01.A–T-01.E and cross-package interfaces, including A-04 HANDOFF boundaries  
**Repository:** `DIN222/gygy-club-core`  
**Location:** `Development/GY-GY_PRINT_GENERATOR/`

---

## 1. Purpose and status

This registry defines the logical contracts between the GENERATOR functional models T-01.A–T-01.E. It identifies providers, consumers, responsibilities, exchanged information, control rules, invariants, and unresolved decisions.

Version 0.4 incorporates the agreed detailed contracts for:

- **IF-BE-05 — Domain Entities & ENGINE Interaction**;
- **IF-CE-06 — Event/State & ENGINE Interaction**;
- **IF-AB-01 — Identity & Domain Entities**, including all seven boundaries AB-01–AB-07 and the A-04 HANDOFF crosswalk;
- **IF-AC-02 — Identity & Event Correlation**, including EVENT CORRELATION, ENTITY CORRELATION, causal links, external identity, audit/history, and A-04 HANDOFF mapping.

The remaining five interfaces (IF-AE-03, IF-BC-04, IF-BD-07, IF-CD-08 and IF-DE-09) remain partially defined. Version 0.5 clarifies the functional identity boundary for IF-AE-03 and the ENGINE-facts-to-dependency boundary for IF-DE-09; detailed logical and technical contracts remain open.

This is a functional contract. It does **not** establish physical database schemas, API endpoints, transport protocols, implementation, or passed software tests.

### 1.1 Status vocabulary

- **Agreed** — explicitly accepted functional rule.
- **Logically checked** — examined in the INT-01 end-to-end scenario; not a software test.
- **Partially defined** — purpose and principal boundary are known, but contract details remain.
- **Open** — decision or technical design remains unresolved.

## 2. Package responsibilities

| Package | Domain responsibility |
|---|---|
| T-01.A — IDENTITY & RELATIONSHIPS | Entity identity, ownership, relationships, internal/external references, correlation, relationship history, provenance links |
| T-01.B — DOMAIN ENTITIES & STORAGE | JOB, GENERATION OPERATION, ATTEMPT, DISPATCH, EXECUTION, ENGINE RESPONSE linkage, RESULT, ASSET, STORAGE and RESULT INTAKE domain records |
| T-01.C — EVENT, STATE, HISTORY & RECOVERY | Internal EVENT, STATE, state transitions, history, reconciliation and recovery mechanisms |
| T-01.D — DEPENDENCY | Dependency records, evaluation, external conditions and dependency lifecycle |
| T-01.E — ENGINE INTERACTION | ENGINE registry/connection interaction, request, delivery, acceptance, execution facts, response preservation and ENGINE-specific normalization |
| A-04 — HANDOFF | Handoff-specific contracts, manifest, execution, attempts, recipient delivery, receipt, acceptance and dispute handling |

**Ownership rule:** a consuming package may use another package's contract but does not take ownership of the provider's domain entities or rules. ORCHESTRA may coordinate; it does not own GENERATOR domain rules or bypass Authorization Gate.

## 3. Interface register

| ID | Interface | Provider → consumer | Purpose | Current status |
|---|---|---|---|---|
| IF-AB-01 | Identity & Domain Entities | T-01.A → T-01.B | IDs, ownership, relationships and cardinalities for domain records | Functionally agreed; logical cross-check completed; technical details open |
| IF-AC-02 | Identity & Event Correlation | T-01.A ↔ T-01.C | Event identity, entity references, event/process correlation, entity/external correlation and causation links | Functionally agreed; logical cross-check against DRAGA1 §112/§114 and Extract §38.10 completed; physical design open |
| IF-AE-03 | Identity & ENGINE References | T-01.A → T-01.E | ENGINE, VERSION, CONNECTION and external reference identity | Functional identity boundaries clarified; logical crosswalk and technical details open |
| IF-BC-04 | Domain Entities & Event/State | T-01.B ↔ T-01.C | Mapping domain records to events, states, history and recovery | Partially defined |
| IF-BE-05 | Domain Entities & ENGINE Interaction | T-01.B ↔ T-01.E | DISPATCH, ENGINE REQUEST, delivery, execution, response and RESULT intake | Functionally agreed; logically checked |
| IF-CE-06 | Event/State & ENGINE Interaction | T-01.C ↔ T-01.E | Source message preservation, normalization, EVENT, STATE and reconciliation | Functionally agreed; logically checked |
| IF-BD-07 | Domain Entities & Dependency | T-01.D ↔ T-01.B | Dependencies attached to JOB/OPERATION/ATTEMPT and related domain entities | Partially defined |
| IF-CD-08 | Event/State & Dependency | T-01.C ↔ T-01.D | Dependency state changes, events, history, invalidation and recovery | Partially defined |
| IF-DE-09 | Dependency & ENGINE Interaction | T-01.D ↔ T-01.E | ENGINE availability/capability/resource facts as dependency inputs | Functional information boundary clarified; detailed state/freshness mapping and technical details open |

## 4. Shared cross-package invariants

| ID | Invariant |
|---|---|
| INV-01 | Domain ownership remains with the package that owns the domain entity or rule. |
| INV-02 | An external ID does not replace the corresponding internal ID. |
| INV-03 | EVENT, STATE and HISTORY are distinct concepts and must not be collapsed into one record or competing state models. |
| INV-04 | UNKNOWN does not prove FAILED, NOT STARTED, CANCELLED or successful completion. |
| INV-05 | Repeated delivery does not repeat a business effect. |
| INV-06 | ENGINE EXECUTION COMPLETION does not mean RESULT REGISTRATION has completed. |
| INV-07 | DEPENDENCY evaluates conditions; it does not take ownership of the entity or external telemetry it evaluates. |
| INV-08 | ORCHESTRA coordinates but does not own GENERATOR domain rules. |
| INV-09 | Authorization Gate cannot be bypassed by retry, resumption, reconciliation, recovery, routing or handoff. |
| INV-10 | Correction or reconciliation does not destroy the original event, evidence or history. |

## 5. IF-BE-05 — DOMAIN ENTITIES & ENGINE INTERACTION

### 5.1. Purpose

Define the controlled interaction from an internal GENERATOR ATTEMPT through DISPATCH and ENGINE REQUEST to external delivery/execution, response receipt and RESULT intake. Preserve the identity and history of each logically distinct object and fact.

### 5.2. Responsibility allocation

| Participant | Responsibility |
|---|---|
| T-01.B | ATTEMPT, DISPATCH, EXECUTION OPERATION linkage, RESULT, RESULT ASSET and RESULT INTAKE domain records |
| T-01.E | ENGINE REQUEST, REQUEST DELIVERY ATTEMPT, ENGINE CONNECTION interaction, ENGINE acceptance/status/response facts and ENGINE-specific normalization |
| T-01.A | Shared identity, relationships, correlation and internal/external reference rules |
| T-01.C | Internal EVENT, STATE, HISTORY, RECONCILIATION and RECOVERY mechanisms |
| Authorization Gate | Authorization decisions and enforcement for protected actions |

### 5.3. Logical interaction operations

| Operation | Inputs | Logical output |
|---|---|---|
| Create Dispatch | ATTEMPT, ENGINE binding, authorized execution context | DISPATCH record |
| Prepare Request | DISPATCH, specification revision, execution configuration | Identified ENGINE REQUEST |
| Deliver Request | ENGINE REQUEST, CONNECTION | One REQUEST DELIVERY ATTEMPT record |
| Confirm Acceptance | ENGINE confirmation/evidence | Acceptance evidence linked to request |
| Link Execution | External execution reference and ATTEMPT/request context | Internal/external execution linkage |
| Receive Response | Original ENGINE message | Preserved ENGINE RESPONSE record |
| Intake Result | RESPONSE, received materials, EXPECTED ASSET MANIFEST | RESULT INTAKE record/outcome |
| Register Result | Validated intake and asset records | RESULT and RESULT ASSET registration |

These are logical operations, not prescribed API methods or physical tables.

### 5.4. Agreed delivery rules

The following decisions were explicitly accepted:

- **BE-01:** REQUEST DELIVERY ATTEMPT is a distinct logical record linked to DISPATCH.
- **BE-02:** One DISPATCH may have multiple REQUEST DELIVERY ATTEMPTS.
- **BE-03:** Repeated delivery preserves the identity of the original ENGINE REQUEST.

Consequences:

1. A repeated delivery does not create a new DISPATCH merely because transport is retried.
2. Each delivery attempt has its own identity and history.
3. Multiple delivery attempts do not prove that multiple ENGINE executions occurred.
4. A new GENERATOR ATTEMPT is a separate domain decision, not an automatic consequence of delivery failure.
5. Where execution status is uncertain, reconciliation is required before an action that could cause a duplicate business effect.

### 5.5. Logical object distinctions

The following must remain distinguishable:

1. GENERATOR DISPATCH — internal record of the dispatch decision/action.
2. ENGINE REQUEST — identified content and execution instruction sent to ENGINE.
3. REQUEST DELIVERY ATTEMPT — one transport delivery attempt for that request.
4. ENGINE ACCEPTANCE — ENGINE's acknowledgement that it accepted the request.
5. ENGINE EXECUTION — external execution fact/reference.
6. ENGINE RESPONSE — original response/message from ENGINE.
7. RESULT INTAKE — GENERATOR's controlled intake and validation process.
8. RESULT — registered logical output.
9. RESULT ASSET — an individually identified material/component of a result.

Do not infer that delivery, acceptance, execution start, execution completion and RESULT registration are the same event.

### 5.6. Logical lifecycle

```text
ATTEMPT
  -> DISPATCH
  -> ENGINE REQUEST
  -> REQUEST DELIVERY ATTEMPT(s)
  -> ENGINE ACCEPTANCE
  -> ENGINE EXECUTION START
  -> ENGINE EXECUTION STATUS
  -> ENGINE EXECUTION COMPLETION
  -> ENGINE RESPONSE RECEIVED
  -> ENGINE RESPONSE PRESERVED / REGISTERED
  -> RESULT INTAKE
  -> RESULT REGISTRATION
  -> RESULT ASSET REGISTRATION
```

The sequence is a logical lifecycle. A missing message or uncertain external state may interrupt observation; it must not be silently filled with an assumed fact.

### 5.7. Agreed and required invariants

| ID | Rule |
|---|---|
| BE-01 | REQUEST DELIVERY ATTEMPT is a distinct logical record linked to DISPATCH. |
| BE-02 | One DISPATCH may have multiple REQUEST DELIVERY ATTEMPTS. |
| BE-03 | Repeated delivery preserves the identity of the original ENGINE REQUEST. |
| BE-04 | ENGINE ACCEPTANCE and EXECUTION START are different facts. |
| BE-05 | EXECUTION COMPLETION and RESULT REGISTRATION are different facts. |
| BE-06 | Original ENGINE RESPONSE is preserved separately from any normalized representation. |
| BE-07 | Repeated delivery does not automatically create a new DISPATCH or ATTEMPT. |
| BE-08 | Delivery failure does not prove that ENGINE execution did not start. |
| BE-09 | An already-started ATTEMPT must not be silently redirected to another ENGINE/CONNECTION. |
| BE-10 | RESULT INTAKE does not replace ENGINE EXECUTION or rewrite its history. |

BE-04–BE-10 are registry-level contract requirements derived from the accepted IF-BE-05/IF-CE-06 model and INT-01 checks; they do not define implementation details.

### 5.8. RESULT ASSET completeness contract

Four independent facts must be distinguished:

- ENGINE EXECUTION COMPLETED;
- ENGINE RESPONSE RECEIVED;
- RESULT INTAKE COMPLETED;
- RESULT ASSET COMPLETENESS.

Three manifests have different purposes and must not be conflated:

| Manifest | Meaning |
|---|---|
| EXPECTED ASSET MANIFEST | Components expected from the execution/result contract |
| RESULT ASSET MANIFEST | Components actually received/registered |
| HANDOFF MANIFEST | Components selected for transfer to a recipient |

Each expected component is classified as REQUIRED, OPTIONAL or CONDITIONAL.

Completeness statuses:

- COMPLETE;
- PARTIAL;
- INCOMPLETE;
- UNKNOWN;
- NOT_APPLICABLE.

Agreed Q4 rules:

| ID | Rule |
|---|---|
| Q4-01 | ENGINE EXECUTION COMPLETED does not imply RESULT ASSET COMPLETENESS. |
| Q4-02 | Expected material composition is determined by EXPECTED ASSET MANIFEST. |
| Q4-03 | Each RESULT ASSET is registered with its own identity and provenance. |
| Q4-04 | Missing a REQUIRED component prevents a COMPLETE outcome. |
| Q4-05 | Received components are preserved even when the set is incomplete. |
| Q4-06 | Re-receipt of a missing component must not create a duplicate ASSET. |
| Q4-07 | Completeness checking is separate from integrity and quality checking. |
| Q4-08 | Supplementation/correction preserves the history of previous checks. |

A received file is not automatically complete, intact, readable, correctly formatted or high-quality. Those are distinct assessments.

### 5.9. RESPONSE identity and duplicate handling

Agreed Q1 rules:

| ID | Rule |
|---|---|
| Q1-01 | ENGINE RESPONSE has its own internal identity. |
| Q1-02 | External RESPONSE ID is unique within the scope guaranteed by the ENGINE contract (at minimum, the established ENGINE/CONNECTION scope where no wider guarantee exists). |
| Q1-03 | Content equality alone is insufficient proof of duplicate identity. |
| Q1-04 | Same RESPONSE ID with different content is an identity conflict, not an ordinary update. |
| Q1-05 | If identity remains uncertain, preserve separate evidence and reconcile; do not silently discard it. |

Distinguish:

- DELIVERY DUPLICATE — same delivery/message is received again;
- REPEATED FACT — another message reports an already recorded fact;
- CONFLICTING EVIDENCE — messages or evidence disagree.

Same RESPONSE ID with same payload is strong duplicate evidence. Different IDs with identical payloads must not be automatically merged. Multiple RESPONSE records do not automatically mean multiple RESULT records.

### 5.10. Late RESPONSE handling

Agreed Q2 rules:

| ID | Rule |
|---|---|
| Q2-01 | A late message is not discarded merely because a RECONCILIATION was completed. |
| Q2-02 | The earlier reconciliation decision is not rewritten. |
| Q2-03 | New evidence is registered with its own receipt time and origin. |
| Q2-04 | Reassessment links to the previous RECONCILIATION. |
| Q2-05 | Automatic state change is permitted only under predefined safe conditions; otherwise a separate decision is required. |
| Q2-06 | Already executed actions are not automatically undone because late evidence arrived. |

If a new ATTEMPT was authorized after earlier reconciliation and later evidence shows that the previous execution succeeded, preserve both ATTEMPT histories and assess duplicate-result/side-effect consequences. Do not erase either history.

### 5.11. Concurrent RESULT registration

Agreed Q3 rules:

| ID | Rule |
|---|---|
| Q3-01 | One logical result from one execution is not registered repeatedly due to concurrent processing. |
| Q3-02 | The eligibility check and registration have an atomic boundary. |
| Q3-03 | A repeated process links to the existing RESULT rather than creating another. |
| Q3-04 | Uniqueness is evaluated using execution context (including ATTEMPT and EXECUTION) and logical-result identity, not RESPONSE ID alone. |
| Q3-05 | Partial or failed registration is detectable and safely recoverable. |
| Q3-06 | Conflicting content or provenance is not automatically merged. |

Do not impose a universal rule of “one ATTEMPT = one RESULT”. An ATTEMPT may legitimately produce multiple results or components under its execution contract. RESULT, RESULT ASSET, RESULT REGISTRATION and RESULT INTAKE remain distinct concepts.

### 5.12. Failure and uncertainty handling

| Condition | Required response |
|---|---|
| Delivery failure | Preserve the delivery-attempt record and evidence. |
| Acceptance unknown | Do not assume accepted or rejected without evidence. |
| Execution status unknown | Reconciliation before potentially duplicating action. |
| RESPONSE identity conflict | Preserve evidence and register conflict. |
| RESPONSE correlation failure | Do not automatically attach to an ATTEMPT. |
| RESULT INTAKE failure | Preserve received material and intake history. |
| Incomplete expected set | Do not declare COMPLETE. |
| Duplicate RESPONSE | Do not create a duplicate logical RESULT. |
| Late evidence | Preserve earlier decision and link reassessment. |

### 5.13. Open technical design

The following remain open and must not be represented as settled functional decisions:

- physical schemas and exact ID field names;
- exact cardinalities among ATTEMPT, DISPATCH, REQUEST, EXECUTION, RESPONSE, RESULT and ASSET;
- external RESPONSE ID scope where ENGINE guarantees differ;
- ENGINE REQUEST/EXECUTION correlation mechanism;
- atomic RESULT registration implementation;
- ASSET deduplication and identity mechanism;
- EXPECTED ASSET MANIFEST schema/versioning;
- storage and retention of original ENGINE messages/evidence;
- transport protocol, polling/webhook behavior and adapter implementation.

In particular, this registry does not impose an unapproved universal cardinality such as one REQUEST always producing exactly one EXECUTION or one RESPONSE always producing exactly one RESULT.

## 6. IF-CE-06 — EVENT/STATE & ENGINE INTERACTION

### 6.1. Purpose

Define how external ENGINE messages are preserved, identified and normalized, and how validated information becomes internal EVENT records and controlled STATE transitions, with history, reconciliation and recovery.

### 6.2. Responsibility allocation

| Participant | Responsibility |
|---|---|
| ENGINE / external provider | External facts and messages |
| T-01.E | Preserve original ENGINE message and perform ENGINE-specific normalization |
| T-01.C | Internal EVENT, STATE, HISTORY, RECONCILIATION and RECOVERY |
| T-01.B | Domain records affected by events/transitions: ATTEMPT, EXECUTION, RESPONSE, RESULT and related entities |
| T-01.A | Identity, correlation and relationship integrity |
| Authorization Gate | Authorization for protected actions |

### 6.3. Required processing sequence

```text
ORIGINAL ENGINE MESSAGE
        |
        v
SOURCE PRESERVATION
        |
        v
IDENTITY CHECK
        |
        v
CORRELATION CHECK
        |
        v
ENGINE-SPECIFIC NORMALIZATION
        |
        v
INTERNAL EVENT REGISTRATION
        |
        v
STATE TRANSITION VALIDATION
        |
        +---- VALID ------> STATE UPDATE
        |
        +---- INVALID ----> REJECTED TRANSITION RECORD
        |
        +---- UNCERTAIN --> RECONCILIATION
                              |
                              v
                         RECOVERY DECISION
                              |
                              v
                       AUTHORIZATION CHECK
```

This is a logical processing order. It does not prescribe a physical service topology.

### 6.4. Agreed CE rules

| ID | Rule |
|---|---|
| CE-01 | Original ENGINE message is preserved unchanged. |
| CE-02 | Message normalization is separate from internal EVENT registration. |
| CE-03 | STATE changes only through a validated, permitted transition. |
| CE-04 | UNKNOWN requires RECONCILIATION; automatic conversion to FAILED is prohibited. |

Consequences:

1. Original ENGINE message remains available as evidence.
2. A normalized representation does not replace the original.
3. EVENT records an internal registered fact; STATE represents current domain state.
4. An invalid transition does not change STATE; rejection is recorded separately.
5. Conflicting evidence is preserved for reconciliation.
6. RETRY, RESUMPTION and ENGINE switching remain separate protected actions.

### 6.5. Additional cross-interface requirements

| ID | Rule |
|---|---|
| CE-05 | Duplicate delivery must not repeat a business effect. |
| CE-06 | Late evidence does not destroy earlier history or decisions. |
| CE-07 | Conflicting evidence is preserved until resolved. |
| CE-08 | A rejected transition does not change STATE, but the rejection is recorded. |
| CE-09 | EVENT registration and STATE change require a consistent atomic transaction boundary. |
| CE-10 | RETRY, RESUMPTION, COMPENSATION and MANUAL RESOLUTION are distinct recovery actions with their own history. |
| CE-11 | Recovery does not bypass Authorization Gate. |

### 6.6. Evidence, normalization and internal events

Keep the following concepts separate:

- original source message;
- source identity and origin;
- normalized ENGINE-specific representation;
- correlation result;
- internal EVENT;
- STATE transition decision;
- resulting STATE;
- reconciliation record;
- recovery action and outcome.

Candidate event names may include source receipt/preservation, identity conflict, correlation result, normalization result, transition acceptance/rejection, reconciliation and recovery events. The final event taxonomy and physical event types remain technical design work; candidate names are not a finalized schema.

### 6.7. State and version rules

- STATE is the current state; EVENT is a registered fact.
- Each state transition must be grounded in a valid EVENT or explicitly defined initialization.
- `state_version` and `record_version` are different.
- A metadata-only record change must not silently alter domain STATE.
- Invalid transitions leave STATE unchanged.
- Concurrent updates must not overwrite a newer valid state.

### 6.8. Uncertainty and reconciliation

| Situation | Required behavior |
|---|---|
| Unknown external status | Preserve message; do not invent a transition. |
| Repeated message | Identify duplicate/repeated fact/conflict using evidence. |
| Late message | Register new evidence and reassess without rewriting prior history. |
| Conflicting statuses | Reconciliation. |
| Unreliable correlation | Preserve as unresolved; do not attach by guess. |
| Invalid state transition | Reject and record; preserve current STATE. |
| Execution may still be running | Keep UNKNOWN until evidence resolves it. |
| Recovery not authorized | Do not execute protected action. |

### 6.9. Recovery distinctions

The following actions are not interchangeable:

- RETRY;
- RESUMPTION;
- COMPENSATION;
- MANUAL RESOLUTION.

Each recovery action must have its own identity, reason/basis, links to original evidence/events, authorization where required, and recorded outcome. Recovery must not create a new creative operation automatically, erase an earlier execution, or turn UNKNOWN into FAILED without evidence.

### 6.10. Open technical design

- physical EVENT and payload structures;
- original-message storage, integrity and retention;
- normalization contract/versioning per ENGINE;
- identity/correlation keys and scope;
- event ordering and causality representation;
- event delivery/acknowledgement semantics;
- atomic EVENT + STATE transaction implementation;
- state persistence and concurrency controls;
- reconciliation algorithm and evidence model;
- recovery-action records and authorization enforcement;
- legal deletion and retention behavior.

## 7. INT-01 — End-to-end logical verification

### 7.1. Scenario

An ENGINE accepts a request, starts execution, the connection is lost while the ENGINE continues working, the ENGINE completes, and GENERATOR receives the response late and more than once. The received asset set is initially incomplete and is supplemented later.

### 7.2. Logical sequence

1. Create JOB, GENERATION OPERATION, ATTEMPT, DISPATCH and ENGINE REQUEST.
2. Create first REQUEST DELIVERY ATTEMPT.
3. Record ENGINE acceptance and execution-start evidence.
4. Connection is lost; internal execution observation becomes UNKNOWN.
5. Reconcile using available evidence; do not blindly create another ATTEMPT.
6. Receive late ENGINE completion evidence; preserve the original message.
7. Receive repeated RESPONSE; identify duplicate or conflict using response identity rules.
8. Run concurrent RESULT INTAKE attempts; atomic registration prevents duplicate logical RESULT.
9. Receive an incomplete set of expected assets; preserve received components but do not declare completeness.
10. Receive missing required assets; register without duplicate ASSET creation.
11. Reassess completeness and integrity while preserving earlier assessments.
12. Complete intake only when required checks have passed.

### 7.3. Expected logical identity outcome

For the specific INT-01 scenario:

| Object | Expected outcome |
|---|---|
| JOB | One |
| GENERATION OPERATION | One |
| ATTEMPT | One |
| DISPATCH | One |
| ENGINE REQUEST | One |
| REQUEST DELIVERY ATTEMPT | One or more, each separately identified |
| ENGINE EXECUTION | One logical execution in this scenario |
| ENGINE RESPONSE | One logical response; repeated deliveries/messages remain evidenced |
| RESULT | One logical result |
| RESULT ASSET | One record per distinct expected/received component, subject to the asset identity contract |

This is a scenario expectation, not a universal cardinality rule for every ENGINE.

### 7.4. Negative branches checked

- no acceptance evidence;
- acceptance without known execution start;
- completion evidence without response;
- same RESPONSE ID with different content;
- different RESPONSE IDs with equal content;
- response not correlated to the request/execution;
- incomplete RESULT;
- conflicting ENGINE messages;
- ENGINE becomes unavailable;
- late evidence arrives after reconciliation;
- parallel intake attempts race;
- a required asset is corrupt or unreadable;
- a missing asset arrives after an earlier partial assessment.

### 7.5. Verification result and limitation

The combined BE/CE and Q1–Q4 rules were logically checked against this scenario. The model was internally consistent for the examined branches.

**Result:** logical scenario check passed.  
**Not established:** implementation correctness, executable test results, production readiness, physical schema completeness or external ENGINE conformance.

## 8. A-04 HANDOFF cross-package boundary

A-04 uses the shared T-01.A–T-01.E contracts without taking ownership of them.

### 8.1. Confirmed distinctions

- HANDOFF EXECUTION ≠ GENERATOR EXECUTION OPERATION.
- HANDOFF ATTEMPT ≠ GENERATOR ATTEMPT.
- HANDOFF DELIVERY ≠ ENGINE REQUEST DELIVERY.
- HANDOFF MANIFEST ≠ EXPECTED ASSET MANIFEST.
- RECEIVED ≠ INTEGRITY VERIFIED ≠ ACCEPTED.
- Shared EVENT/STATE mechanisms may be used, while HANDOFF-specific state semantics remain owned by A-04.
- ENGINE delivery and recipient delivery are different interactions.
- A return transfer is a distinct HANDOFF; incoming material receives its own identity/provenance and may require RESULT INTAKE.

### 8.2. Open A-04 crosswalk decisions

1. **HANDOFF identity crosswalk:** align `handoff_id`, `handoff_item_id`, `handoff_attempt_id`, `handoff_receipt_id`, `destination_id` with the A-04 entities for receipt confirmation and receipt evidence. These must not be conflated.
2. **DEPENDENCY → HANDOFF lifecycle:** clarify HANDOFF creation before dependency satisfaction, admission to execution, dependency re-evaluation, dependency history and ownership of re-check.

The RESULT ↔ HANDOFF logical relationship is resolved by IF-AB-01 §11.7: many-to-many through HANDOFF MANIFEST / HANDOFF ITEM. Physical link structure and manifest versioning remain open.

### 8.3. Manifest boundary

EXPECTED ASSET MANIFEST defines what the GENERATOR result is expected to contain. HANDOFF MANIFEST defines what is intended for a recipient. Neither substitutes for the other.

## 9. Remaining interface work

The following interfaces are not closed by v0.5:

- **IF-AB-01:** functionally agreed and logically cross-checked in §11; physical identity mapping, exact implementation fields and selected technical cardinalities remain open.
- **IF-AC-02:** event identity, entity references, correlation scope, causation and HANDOFF-specific event mapping.
- **IF-AE-03:** functional identity distinctions for ENGINE, VERSION, CONNECTION and external provider references are clarified. Detailed logical crosswalk, exact cardinalities, physical identity mapping and implementation remain open.
- **IF-BC-04:** event-to-domain-record mapping, state ownership and atomic transition boundaries.
- **IF-BD-07:** DEPENDENCY links to JOB/OPERATION/ATTEMPT and HANDOFF prerequisites/admission.
- **IF-CD-08:** dependency state/event/history mapping, invalidation, resource-lock lifecycle and usage reconciliation.
- **IF-DE-09:** functional responsibility for exposing ENGINE availability, capability and resource-related facts from T-01.E to T-01.D is clarified. Detailed payload, freshness rules, state mapping, correlation and technical implementation remain open.

### 9.1. Cross-package duplication risks to resolve

1. DISPATCH vs REQUEST DELIVERY — establish whether request delivery is a subtype/record associated with DISPATCH or a separate domain entity; v0.2 requires separate delivery-attempt identity.
2. ENGINE RESPONSE vs EVENT — an ENGINE response may cause internal events, but is not automatically itself an internal EVENT.
3. EXECUTION STATUS vs STATE — avoid two competing authoritative state models.
4. RESULT REGISTRATION vs RESULT INTAKE — distinguish the intake process from the registered domain object.
5. ENGINE CONNECTION vs EXTERNAL REFERENCE — external provider ID does not replace internal CONNECTION identity.
6. DEPENDENCY vs RECOVERY — recovery of an external condition does not rewrite dependency history.
7. PROVENANCE vs HISTORY — provenance and action history are related but are not one universal record.

## 10. Overall status

| Area | Status |
|---|---|
| IF-BE-05 functional contract | Agreed; logically checked in INT-01 |
| IF-CE-06 functional contract | Agreed; logically checked in INT-01 |
| Q1–Q4 decisions | Agreed |
| INT-01 logical scenario | Passed for examined branches; not software testing |
| A-04 cross-package boundary | Functional crosswalk agreed in IF-AB-01 §11.7; DEPENDENCY → HANDOFF lifecycle remains open |
| IF-AB-01 | Functionally agreed; logical cross-check completed; technical details remain open |
| IF-AE-03, IF-BC-04, IF-BD-07, IF-CD-08, IF-DE-09 | Partially defined; IF-AE-03 and IF-DE-09 have clarified functional boundaries; further contract work required |
| Physical schemas/API/transport/implementation | Open |
| Full T-01.A–T-01.E integration | Not complete |

**Conclusion:** IF-REGISTRY v0.5 consolidates the agreed logical contracts for IF-AB-01, IF-AC-02, IF-BE-05 and IF-CE-06. IF-AE-03 and IF-DE-09 now have clarified functional responsibility boundaries, but their detailed logical and technical contracts remain open. The five interfaces IF-AE-03, IF-BC-04, IF-BD-07, IF-CD-08 and IF-DE-09 remain partially defined. This registry does not claim that all package integration is complete.


## 11. IF-AB-01 — IDENTITY & DOMAIN ENTITIES

### 11.1. Scope and verification status

IF-AB-01 defines the logical identity, ownership, relationships, history and cardinality boundaries between T-01.A (IDENTITY & RELATIONSHIPS) and T-01.B (DOMAIN ENTITIES & STORAGE), including the cross-package boundary to A-04 HANDOFF.

**Status:** Functional model agreed in dialogue and cross-checked against the current Extract §38 and DRAGA1 §§113.20–113.21. The logical decisions below supersede earlier open or provisional statements only for the specific relationships they resolve. This does not close unrelated T-01.A/T-01.B questions, define physical schemas, or establish implementation/test readiness.

### 11.2. AB-01 — DISPATCH / ENGINE REQUEST DELIVERY ATTEMPT

Agreed rules:

1. DISPATCH RECORD and REQUEST DELIVERY ATTEMPT are distinct logical records.
2. One DISPATCH may have multiple REQUEST DELIVERY ATTEMPTS.
3. Each REQUEST DELIVERY ATTEMPT records one distinct delivery attempt and has its own identity/history.
4. Repeated delivery preserves the identity of the ENGINE REQUEST.
5. Repeated delivery does not automatically create a new DISPATCH, GENERATOR ATTEMPT or GENERATION OPERATION.
6. DELIVERY UNKNOWN requires reconciliation before a potentially duplicative retry.
7. DISPATCH, DELIVERY, ENGINE ACCEPTANCE and EXECUTION START are four distinct facts.

Open technical details: exact DISPATCH ↔ ENGINE REQUEST cardinality, physical relationship structure, and field-level identity mapping.

### 11.3. AB-02 — ENGINE RESPONSE

Agreed rules:

1. ENGINE RESPONSE is a separately identifiable internal record preserving an original ENGINE message.
2. Each logically distinct message is preserved with its own identity and origin.
3. Re-delivery of an already identified message does not automatically create another logical RESPONSE; receipt/delivery observations may be recorded separately.
4. Normalization and aggregation do not replace or rewrite original messages.
5. ENGINE RESPONSE is not the same object as RESULT.

Open technical details: OBSERVATION structure, grouping rules for messages, aggregated-response representation, and physical RESPONSE/OBSERVATION/NORMALIZED RESPONSE cardinalities.

### 11.4. AB-03 — RESULT / RESULT REGISTRATION / RESULT PROVENANCE

Agreed rules:

1. RESULT has its own `result_id`; a registration identifier does not replace RESULT identity.
2. Reprocessing or repeating registration for the same logical result does not create a second RESULT.
3. RESULT may be registered before all expected ASSET have arrived.
4. RESULT registration does not imply asset completeness, successful QC or USER ACCEPTANCE.
5. RESULT PROVENANCE is not required to be a separate entity; exact source relationships and history must permit provenance reconstruction.
6. Provenance must preserve links to exact source objects and revisions, including applicable JOB, GENERATION OPERATION, ATTEMPT, SPECIFICATION REVISION, ENGINE/version, EXECUTION OPERATION, source RESULT, VARIANT/ITERATION, RESULT ASSET and subsequent HANDOFF.
7. A derived RESULT does not overwrite its source RESULT.
8. Multiple source RESULTs may contribute to one derived RESULT, including a Creative MERGE.
9. Provenance corrections preserve the original information and record the correction historically.
10. `result_registration_id` identifies a registration fact/record, not the RESULT. One RESULT may have a registration history. Re-delivery does not automatically create a new registration; later ASSET supplementation updates the composition with history; corrections preserve history; a new independent result receives a new `result_id` and its own registration.

Open technical details: idempotency scope, registration-event structure and physical provenance/relationship implementation.

### 11.5. AB-04 — RESULT ASSET / STORAGE RECORD

Agreed rules:

1. RESULT ASSET and STORAGE RECORD have different identities and lifecycles.
2. One RESULT ASSET may have multiple STORAGE RECORDs.
3. Each STORAGE RECORD refers to one specific RESULT ASSET.
4. Creating a backup or temporary copy does not automatically create a new RESULT ASSET.
5. Moving an ASSET between storage locations does not change its identity.
6. Closing or replacing a STORAGE RECORD preserves the history of prior placement.
7. Losing one stored copy does not automatically mean that all copies or the domain RESULT ASSET are lost.
8. A content change creates a new ASSET with provenance to the source, not a new STORAGE RECORD version.
9. Matching checksums alone do not justify merging two independently identified ASSETs.
10. Deleting a domain ASSET and deleting a physical stored copy are distinct operations; mandatory legal deletion overrides ordinary history-retention rules where applicable.

Open technical details: storage states, physical-copy identity, recovery, retention, external storage and technical idempotency.

### 11.6. AB-05 — VARIANT / ITERATION

**VARIANT**

1. VARIANT has its own immutable `variant_id`.
2. VARIANT is a creative branch, not a technical execution attempt.
3. One VARIANT may include multiple RESULTs.
4. A new GENERATION OPERATION does not automatically create a new VARIANT.
5. Returning to an existing VARIANT does not create a new VARIANT or imply regeneration.
6. Changing PROMPT or STYLE alone does not determine whether a new VARIANT is created; creative intent and user choice govern that decision.

**ITERATION**

7. ITERATION has its own immutable `iteration_id`.
8. ITERATION is a distinct development step in creative continuity.
9. One ITERATION may include multiple GENERATION OPERATIONs.
10. A GENERATION OPERATION may be associated with an ITERATION but is not itself an ITERATION.
11. A new ITERATION does not automatically create a new VARIANT.
12. A new GENERATION OPERATION does not automatically create a new ITERATION.

**Separation and preservation**

13. VARIANT and ITERATION are independent concepts and must not be collapsed into one linear hierarchy.
14. Creating a new operation, result or iteration does not rewrite prior objects or history.
15. Relationships among VARIANT, ITERATION, GENERATION OPERATION and RESULT must reconstruct creative history without duplicating the objects themselves.

Open technical/functional details: whether one GENERATION OPERATION may produce RESULTs for multiple VARIANTs; whether an operation may participate in multiple ITERATIONs; whether a VARIANT may develop through multiple ITERATIONs; how transitions between VARIANTs are represented; how user choice to continue/create a branch is recorded; and whether a separate VARIANT↔ITERATION link entity is needed.

### 11.7. AB-06 — FEED / MY ARCHIVE

Agreed model, aligned with the later and more specific Extract §18:

1. FEED membership refers to a VARIANT.
2. MY ARCHIVE membership may refer to a VARIANT or to a separately selected RESULT/revision.
3. FEED and MY ARCHIVE memberships are independent.
4. Membership records have distinct identities: `feed_membership_id` and `archive_membership_id`.
5. Adding or removing membership does not create or delete a copy of the source object.
6. Removing membership does not delete the underlying VARIANT or RESULT.
7. Membership changes do not alter ownership, provenance, quality, authorization or physical storage.
8. Membership history is preserved.

**Source discrepancy:** DRAGA1 §113.17 contains an earlier interpretation treating both collections as RESULT membership. Extract §18 contains the later VARIANT / selected RESULT-revision model. For the interface contract, the later Extract §18 model is adopted. DRAGA1 is not edited by this registry update; its earlier statement remains historical source material pending the broader DRAGA1 reconciliation.

### 11.8. AB-07 — HANDOFF / RECEIPT / ACCEPTANCE / CLOSURE

#### 11.8.1. RESULT ↔ HANDOFF

Agreed logical relationship:

1. A RESULT may never be transferred.
2. One RESULT may participate in multiple HANDOFFs.
3. Each HANDOFF identifies the exact RESULT revision and associated ASSET included.
4. One HANDOFF may include material originating from multiple RESULTs.
5. Each HANDOFF has its own identity and history.
6. Reuse of a RESULT in another transfer does not create a copy of the domain RESULT.

**Logical cardinality:** many-to-many, represented through HANDOFF MANIFEST / HANDOFF ITEM membership. The physical association structure and MANIFEST versioning remain technical-design work.

This resolves the former open/provisional RESULT → HANDOFF statement in Extract §38.3 and the corresponding open question in DRAGA1 §113.21 for the logical interface contract. The source documents are not modified by this registry update.

#### 11.8.2. HANDOFF / EXECUTION / ATTEMPT

1. One HANDOFF may have 0..N HANDOFF EXECUTION records.
2. Each HANDOFF EXECUTION has its own `handoff_execution_id`.
3. Re-sending does not automatically create a new HANDOFF.
4. Each EXECUTION retains its own history.
5. One HANDOFF EXECUTION may have 0..N HANDOFF ATTEMPT records.
6. Each ATTEMPT has its own `handoff_attempt_id` and belongs to one specific EXECUTION.
7. A repeated delivery attempt within the same process may create a new ATTEMPT.
8. An independently initiated new execution process creates a new EXECUTION.
9. An uncertain outcome requires RECONCILIATION before a potentially duplicative launch.

#### 11.8.3. HANDOFF ATTEMPT outcomes

The agreed outcome vocabulary is:

- `STARTED`
- `DELIVERY_CONFIRMED`
- `DELIVERY_REJECTED`
- `DELIVERY_UNKNOWN`
- `FAILED`

Invariants:

- `DELIVERY_UNKNOWN` is not `FAILED`.
- `DELIVERY_CONFIRMED` is not RECEIPT ACCEPTANCE.
- `DELIVERY_REJECTED` does not automatically close the HANDOFF.
- Each ATTEMPT preserves its history; a later attempt does not erase an earlier outcome.
- The initially recorded ATTEMPT outcome is not overwritten. Later facts are recorded as separate events and/or RECONCILIATION.
- A `DELIVERY_UNKNOWN` outcome may be resolved later, while its original record remains intact.

#### 11.8.4. DELIVERY / RECEIPT / ACCEPTANCE

These are separate facts:

- **DELIVERY** — the transport/channel reports that delivery occurred.
- **RECEIPT** — the receiving party confirms receipt.
- **RECEIPT EVIDENCE** — evidence supporting receipt.
- **ACCEPTANCE** — a separate decision by the receiving party to accept the materials.

Delivery does not prove receipt; receipt does not imply acceptance; missing receipt confirmation does not prove that delivery did not occur. ACCEPTANCE is bound to the exact HANDOFF and MANIFEST version.

#### 11.8.5. RECEIPT identity and partial receipt

1. One HANDOFF may have 0..N RECEIPT CONFIRMATION records.
2. Each confirmation has its own `receipt_confirmation_id`.
3. One confirmation may have 0..N RECEIPT EVIDENCE records.
4. Each evidence record has its own `receipt_evidence_id`.
5. Evidence may link to a confirmation or directly to the HANDOFF when a confirmation has not yet arrived.
6. Repeated or contradictory confirmations are preserved, not overwritten.
7. A RECEIPT CONFIRMATION may cover the whole MANIFEST or only specified items.
8. Partial receipt identifies exact MANIFEST items; unreceived items remain explicitly unresolved.
9. Later receipt of missing components is recorded in a separate confirmation.
10. Partial receipt does not mean partial ACCEPTANCE.
11. HANDOFF receipt completeness is determined by the status of each mandatory MANIFEST item.

#### 11.8.6. ACCEPTANCE

1. ACCEPTANCE applies to a specific HANDOFF and exact MANIFEST version.
2. One HANDOFF may have multiple ACCEPTANCE records, each with its own `acceptance_id`.
3. Allowed overall decisions are `ACCEPTED`, `PARTIALLY_ACCEPTED` and `REJECTED`.
4. Partial acceptance is permitted only where the HANDOFF CONTRACT allows independent component acceptance and the agreed A-04 conditions are satisfied.
5. A revised decision creates a new record; the earlier decision is not overwritten. The reason and link to the previous decision are retained.
6. `ACCEPTED` means the complete MANIFEST is accepted.
7. `PARTIALLY_ACCEPTED` means only a subset is accepted.
8. `REJECTED` may apply to the entire HANDOFF or to specified items, with the decision scope explicit.
9. Component decisions link to exact MANIFEST items. Acceptance of one component does not imply acceptance of the whole HANDOFF; rejection of one component does not automatically reject unrelated components.
10. A new MANIFEST version does not automatically inherit earlier ACCEPTANCE. Reuse of decisions for unchanged items requires an explicit applicability confirmation; changed or added items require a new decision; excluded items remain historical but are not part of the new version.
11. The final HANDOFF outcome is evaluated against the current MANIFEST version and applicable HANDOFF CONTRACT obligations.

#### 11.8.7. HANDOFF CLOSURE

A HANDOFF may close only when all required conditions are satisfied, or a specific exception is explicitly permitted by the HANDOFF CONTRACT:

1. All mandatory MANIFEST items have a final status.
2. All mandatory ACCEPTANCE decisions are recorded.
3. No blocking EXCEPTION or DISPUTE remains open.
4. All mandatory RECONCILIATION work is complete.
5. HANDOFF CONTRACT obligations are fulfilled or explicitly waived as permitted by the contract.
6. A HANDOFF CLOSURE RECORD is created with the decision basis, authority and evidence links.

DELIVERY or RECEIPT alone does not close a HANDOFF. PARTIALLY_ACCEPTED does not automatically mean CLOSED. Unresolved obligations, exceptions or disputes block closure unless the contract expressly provides otherwise.

The CLOSURE RECORD includes:

- `handoff_closure_record_id`;
- `handoff_id`;
- exact MANIFEST and HANDOFF CONTRACT versions;
- final closure status;
- decision basis and date;
- decision-making subject and evidence of authority;
- links to ACCEPTANCE, EXCEPTION, DISPUTE and RECONCILIATION records;
- list of obligations fulfilled or contractually permitted to remain unresolved at closure;
- link to the preceding CLOSURE RECORD where closure is being revised.

Closure history is immutable. Reopening and subsequent closure create new records; earlier closure records are not overwritten.

Agreed final closure statuses:

| Status | Meaning |
|---|---|
| `CLOSED_ACCEPTED` | All mandatory components are accepted. |
| `CLOSED_PARTIALLY_ACCEPTED` | Some components are accepted; remaining items are contractually resolved for closure without acceptance. |
| `CLOSED_REJECTED` | The transfer is concluded with a final rejection. |
| `CLOSED_CANCELLED` | The transfer is terminated before reaching its ordinary outcome. |

Each status requires a documented basis and HANDOFF CONTRACT check. Cancellation must not conceal delivery or receipt that already occurred. Partial acceptance must not be represented as full acceptance.

#### 11.8.8. HANDOFF REOPEN

1. A closed HANDOFF is not silently returned to an earlier state.
2. Reopening creates a separate `HANDOFF REOPEN RECORD`.
3. The record contains reason, authority, basis and a link to the prior CLOSURE RECORD.
4. The original CLOSURE RECORD remains unchanged.
5. The reopened scope is identified: the entire HANDOFF or specified MANIFEST items.
6. Before resumption, current contract applicability, authorization and the need for a new MANIFEST version are checked.
7. A subsequent closure creates a new CLOSURE RECORD linked to the prior closure and the REOPEN record.

#### 11.8.9. HANDOFF identity after reopening

1. Reopening preserves the original `handoff_id`.
2. Reopening alone does not create a new HANDOFF.
3. Subsequent executions, attempts, receipts and acceptance decisions remain linked to that HANDOFF.
4. A transfer for a different purpose or to a different recipient creates a new HANDOFF.
5. A new HANDOFF may reference the previous one as source, continuation or replacement, but does not automatically inherit its authorization or acceptance.

### 11.9. Cross-check against A-04 and source documents

The agreed IF-AB-01 model is compatible with the A-04 responsibility boundaries in Extract §38:

- A-04 remains the functional owner of HANDOFF subject-matter lifecycle; it does not take ownership of T-01.A identity or T-01.B RESULT/ASSET entities.
- HANDOFF EXECUTION and HANDOFF ATTEMPT remain distinct from GENERATOR EXECUTION OPERATION and GENERATOR ATTEMPT.
- HANDOFF delivery is distinct from ENGINE REQUEST delivery.
- HANDOFF MANIFEST is distinct from EXPECTED ASSET MANIFEST and RESULT ASSET MANIFEST.
- RECEIPT, integrity verification and ACCEPTANCE remain separate.
- Partial receipt is not partial acceptance; partial acceptance does not automatically close HANDOFF.
- Authorization, contract preflight, reconciliation, exception/dispute handling and closure remain required A-04 controls.
- The logical many-to-many RESULT ↔ HANDOFF rule resolves the earlier provisional/open cardinality in Extract §38.3 and DRAGA1 §113.21; physical association and MANIFEST versioning remain open.
- The earlier DRAGA1 §113.17 FEED/ARCHIVE interpretation conflicts with the later Extract §18 model; IF-AB-01 adopts Extract §18 and records the source discrepancy rather than silently rewriting DRAGA1.

The DRAGA1 §§113.20–113.21 material is T-01.B cross-check/open-question context, not a complete A-04 lifecycle specification. A-04 detailed controls are cross-checked against Extract §38. The broader DRAGA1 reconciliation remains incomplete and is not claimed by this registry revision.

### 11.10. Remaining open items after IF-AB-01 agreement

The following remain open and must not be inferred as decided:

- exact physical schema, foreign-key structure and field naming for the relationships above;
- exact DISPATCH ↔ ENGINE REQUEST cardinality and physical structure;
- RESPONSE/OBSERVATION/NORMALIZED RESPONSE structures and cardinalities;
- RESULT registration idempotency scope and registration-event structure;
- VARIANT/ITERATION association model and the listed creative-continuity questions;
- STORAGE RECORD states, physical-copy identity, recovery, retention and external storage;
- HANDOFF MANIFEST / HANDOFF ITEM physical association and versioning;
- detailed mapping of `receipt_confirmation_id`, `receipt_evidence_id`, `handoff_execution_id`, `handoff_attempt_id` and other A-04 identifiers to the universal T-01.A identity model;
- detailed canonical HANDOFF state machine and event taxonomy;
- DEPENDENCY → HANDOFF lifecycle, including creation before dependency satisfaction, admission to execution, re-evaluation, history and ownership of re-check;
- implementation, API, transport, executable tests and production readiness.

**IF-AB-01 conclusion:** all seven logical boundaries AB-01–AB-07 are functionally agreed and cross-checked at the logical level. This does not mean all physical cardinalities, schemas or implementation details are complete.


## 12. IF-AC-02 — IDENTITY & EVENT CORRELATION

### 12.1. Purpose and scope

IF-AC-02 defines the logical boundary between T-01.A identity/relationship/correlation services and T-01.C EVENT, STATE, HISTORY and RECOVERY mechanisms. It establishes how an individual EVENT is identified, how events are grouped into process contexts, how internal entities are matched to external objects, and how an EVENT may explicitly reference an external-identity correspondence record.

The contract distinguishes three separate concerns:

1. **EVENT identity** — which specific fact/event is recorded;
2. **EVENT CORRELATION** — which logical process or interaction context an event belongs to;
3. **ENTITY CORRELATION** — which external object corresponds to an internal GENERATOR entity.

These concerns may be connected by explicit relationships, but none substitutes for another. IF-AC-02 is a logical functional contract. Physical tables, foreign keys, indexes, API shapes, transport, transaction boundaries and executable tests remain technical-design/implementation work.

### 12.2. Responsibility allocation

| Participant | Responsibility |
|---|---|
| T-01.A | Internal identity, relationship integrity, CORRELATION RECORD, external-system/object identity, correlation lifecycle, uniqueness/cardinality rules and provenance of entity correspondence |
| T-01.C | EVENT identity and registration, causation, EVENT CORRELATION membership, STATE/HISTORY semantics, reconciliation and recovery |
| T-01.B | Ownership and lifecycle of GENERATOR domain entities referenced by events or correlation records |
| T-01.E | ENGINE-specific external identifiers, messages and execution evidence supplied to shared identity/event mechanisms |
| A-04 | HANDOFF-specific lifecycle and semantics; uses shared identity, correlation and EVENT mechanisms without duplicating or owning them |
| ORCHESTRA | May coordinate cross-component processes and provide external context; does not rewrite GENERATOR identity or event history |

**Ownership rule:** the package that owns a domain entity or lifecycle retains that ownership. T-01.A supplies shared identity/correlation mechanisms; T-01.C supplies generic event mechanisms; A-04 owns HANDOFF-specific business semantics.

### 12.3. EVENT identity and causation

An EVENT is an independently identified, immutable record of a registered fact.

The logical EVENT identity/context includes:

- `event_id` — unique identity of one specific event;
- `event_type` — semantic type of the event;
- `subject_entity_type` and `subject_entity_id` — the entity to which the event relates, where applicable;
- `occurred_at` — when the fact occurred, if known;
- `recorded_at` — when GENERATOR registered it;
- actor/source and origin/provenance;
- `payload` — event-specific information;
- `causation_event_id` — reference to the direct causal event, if established.

Agreed rules:

1. `event_id` identifies one event and is never replaced by `correlation_id`.
2. Each distinct event receives its own `event_id`, even where payloads are identical.
3. Re-delivery of the same EVENT preserves its original `event_id`; a delivery attempt has its own identity.
4. An EVENT is not rewritten in place. Correction or reassessment is recorded as a new event or separately identified historical fact linked to the original.
5. `occurred_at` and `recorded_at` are distinct; unknown timestamps are not invented.
6. One EVENT has at most one primary `causation_event_id` where a direct causal relationship is established. Absence of a causal link remains absence of proof, not an inferred link.
7. Temporal proximity, matching payloads or shared correlation context do not by themselves establish causation.
8. EVENT identity, source/origin, ownership, delivery and processing are separate facts.

The EVENT origin categories recorded in T-01.C remain distinct: `OBSERVED`, `REPORTED`, `INFERRED` and `RECONCILED`. Reconciliation does not erase the original source or provenance.

### 12.4. EVENT CORRELATION and EVENT_CORRELATION_LINK

`correlation_id` identifies one logical process or interaction context. It does not identify an EVENT, JOB, GENERATION OPERATION, ATTEMPT or HANDOFF.

Agreed rules:

1. One `correlation_id` may group multiple events from GENERATOR, ENGINE, ORCHESTRA or other participating systems.
2. One EVENT may participate in multiple independent correlation contexts.
3. Multiple contexts are represented by separate logical links, not by overwriting a single `correlation_id` value on EVENT.
4. The logical relationship is named `EVENT_CORRELATION_LINK` and links `event_id` to a `correlation_id`.
5. `causation_event_id` remains a separate causal reference and is not replaced by EVENT CORRELATION.
6. A correlation context may continue across multiple events and systems; its completion does not delete its history.
7. Absence of an external correlation identifier does not prevent GENERATOR from registering its own EVENT and, where useful, its own correlation context.
8. Correlation is not proof of common ownership, identical lifecycle or causation.
9. Changing or closing an EVENT CORRELATION relationship does not delete or rewrite the EVENT.
10. The legacy preliminary single `correlation_id` field in DRAGA1 §114 must not constrain the agreed logical model to one context per EVENT. DRAGA1 remains unchanged by this registry revision.

The logical relationship does not prescribe whether implementation uses a join table, an event-link collection or another physical structure.

### 12.5. ENTITY CORRELATION and CORRELATION RECORD

ENTITY CORRELATION links an internal GENERATOR entity to an external object or operation. It is separate from EVENT CORRELATION.

A CORRELATION RECORD has its own identity, `correlation_record_id`, and logically identifies one internal entity ↔ one external object correspondence in a defined external-system context.

The preliminary logical field set is:

- `correlation_record_id`;
- `correlation_type`;
- `internal_entity_type`, `internal_entity_id`;
- `external_system_id`;
- `external_object_id`;
- `external_object_type`, where applicable;
- `external_namespace` and/or `external_account_id`, where required by the external system's identity scope;
- `external_object_version`, where the external system exposes version identity;
- `external_operation_id`, where applicable;
- purpose and correspondence context;
- lifecycle status and verification status;
- `valid_from`, `valid_to`, `recorded_at`;
- `supersedes_correlation_record_id`, where a new record supersedes a prior record;
- creator/source, evidence and decision provenance.

Four extensible correlation types are adopted as the baseline classification:

| Type | Meaning |
|---|---|
| `SYSTEM CORRELATION` | Correspondence with an object or operation in an external system |
| `EXECUTION CORRELATION` | Correspondence with an external ENGINE execution |
| `HANDOFF CORRELATION` | Correspondence with a transfer/receipt object at a recipient system |
| `RESOURCE CORRELATION` | Correspondence with an external resource or supplier-side record |

The list may be extended when functional need is established. Type expresses the purpose of the relationship, not merely the format of an external ID.

### 12.6. External identity scope and uniqueness

Agreed rules:

1. `external_object_id` is not assumed to be globally unique by itself.
2. Its interpretation requires at least `external_system_id`.
3. If the external system scopes identifiers by object type, namespace, account or another partition, the relevant scope must also be represented.
4. Where the external system guarantees uniqueness across its entire system, additional scope fields may remain empty.
5. Equal external ID strings in different systems or namespaces are not automatically the same object.
6. An external object version is distinct from the external object's identity. A version change alone does not automatically create a new CORRELATION RECORD.
7. If an external ID is reused for a different object, the identity change is recorded as a new correspondence; the old record is preserved.
8. Preliminary uniqueness candidates from DRAGA1 §112.6 are not treated as final database constraints. Exact uniqueness scopes and exclusions are defined per `correlation_type` and external-system contract during technical design.

### 12.7. CORRELATION RECORD lifecycle and verification

The lifecycle of a record and the confidence in its asserted correspondence are independent dimensions.

**Lifecycle/history rules:**

1. A CORRELATION RECORD is not silently rewritten retrospectively.
2. A changed external correspondence creates a new record.
3. A replacement may reference the previous record through `supersedes_correlation_record_id`.
4. Termination is recorded through the applicable end of validity and a separately recorded reason/basis.
5. An erroneous correspondence is retained and marked as rejected/erroneous; it is not silently deleted.
6. Re-establishing a previously used correspondence creates a new historical record rather than reactivating the old one.
7. Archiving does not itself terminate a correspondence.
8. Ordinary operations do not physically delete CORRELATION RECORD history. Mandatory legal deletion requirements, where applicable, take precedence over ordinary retention rules.

**Verification dimension:**

| Status | Meaning |
|---|---|
| `UNVERIFIED` | Record exists, but correspondence has not been adequately confirmed |
| `CONFIRMED` | Correspondence is supported by an adequate, recorded basis |
| `DISPUTED` | Conflicting evidence or an explicit challenge requires resolution |
| `REJECTED` | Correspondence was determined to be incorrect or inapplicable |

Agreed verification rules:

1. Creating a CORRELATION RECORD does not prove that the asserted correspondence is correct.
2. Each record must retain the basis/source: external confirmation, API response, document, authorized user decision or RECONCILIATION result, as applicable.
3. `UNVERIFIED` is not treated as a confirmed relationship for critical operations.
4. `DISPUTED` requires reconciliation; the system must not silently choose one candidate.
5. Confirmation preserves evidence, source and verification time.
6. A changed verification decision is recorded historically; the previous decision is not erased.

### 12.8. Multiple correspondences, cardinality and conflicts

Agreed rules:

1. One internal entity may have multiple external correspondences.
2. Each correspondence has its own type, purpose and external-system context.
3. Multiple correspondences do not automatically constitute a conflict.
4. A conflict exists where two or more records claim the same exclusive role within the same applicable context.
5. Exclusivity and cardinality are defined for each `correlation_type` and external-system contract.
6. A single external object may correspond to multiple internal entities where the semantics of that type explicitly permit it.
7. No universal one-to-one assumption is imposed. Permitted `1:1`, `1:N`, `N:1` or `N:N` relationships depend on type and context.
8. Cardinality violations are recorded as conflicts; competing records are not deleted to force apparent consistency.
9. Conflict resolution is a separate recorded decision with basis, actor/time and references to affected records.
10. Creation/change operations validate uniqueness and cardinality, including concurrent operations.

### 12.9. Discovery, matching and resolution

1. A search may use `external_system_id`, `external_object_id`, object type, namespace, account and other supported attributes.
2. A match produces a candidate; it is not automatically a confirmed correspondence.
3. Multiple candidates remain explicitly ambiguous. The system does not select one arbitrarily.
4. Automatic confirmation is permitted only where the basis is unambiguous and verifiable under the external-system contract.
5. Manual resolution records the responsible actor, decision basis and time.
6. Repeated searches do not create duplicate CORRELATION RECORDs without a distinct correspondence or justified new historical fact.
7. Search results, the resolution decision and the resulting CORRELATION RECORD are separate facts and concepts.

### 12.10. External-system unavailability and recovery

1. Temporary external-system unavailability does not terminate an existing correspondence.
2. Inability to verify a correspondence does not automatically change `CONFIRMED` to `REJECTED`.
3. The system distinguishes no response, access failure, object not found and externally confirmed object deletion.
4. Confirmed external deletion is recorded as a separate event and corresponding lifecycle update.
5. If the external system cannot establish the object's fate, the state remains unknown.
6. Recovery of the external system may trigger reconciliation without rewriting earlier history.
7. External-system unavailability does not block internal GENERATOR identity or erase its event/correlation history.
8. Repeated processing of the same EVENT preserves `event_id` and must not create duplicate correspondence records or rewrite the causal chain.
9. If the external system creates a new object during recovery, a new CORRELATION RECORD is created.
10. If the same external object and correspondence remain valid, the existing record may be reconfirmed with new evidence; a new record is not required merely because verification was repeated.

### 12.11. EVENT ↔ CORRELATION RECORD relationship

An EVENT may need to refer to one or more particular ENTITY CORRELATION records that were relevant to the fact being recorded. This is distinct from grouping the EVENT into a process context.

The logical relationship is named `EVENT_CORRELATION_RECORD_LINK` and links `event_id` to `correlation_record_id`.

Agreed rules:

1. One EVENT may link to one or more CORRELATION RECORDs where relevant.
2. The link is explicit; it is not inferred merely from a shared `correlation_id`.
3. An EVENT may have a `correlation_id` context without any CORRELATION RECORD link.
4. A CORRELATION RECORD may exist without every event concerning its internal entity being linked to it.
5. The relationship does not change EVENT identity or CORRELATION RECORD identity.
6. Termination or supersession of a CORRELATION RECORD does not erase historical EVENT links.
7. The physical structure, cardinality constraints and transaction rules for this relationship remain technical-design work.

Thus the contract keeps separate:
- `EVENT` — the registered fact;
- `EVENT_CORRELATION_LINK` — membership in one or more process contexts;
- `CORRELATION RECORD` — internal entity ↔ external object correspondence;
- `EVENT_CORRELATION_RECORD_LINK` — explicit reference from an event to a correspondence record;
- `causation_event_id` — direct causal reference, where established.

### 12.12. HANDOFF-specific mapping and A-04 boundary

A-04 uses the shared T-01.A and T-01.C mechanisms without duplicating or taking ownership of them.

Agreed rules:

1. HANDOFF uses the universal identity and correlation model supplied by T-01.A.
2. `handoff_id` is the identity of the HANDOFF domain entity; it is not a `correlation_id`.
3. A recipient-side transfer/receipt object is linked to the internal HANDOFF through a separate CORRELATION RECORD of type `HANDOFF CORRELATION`, where such an external object exists.
4. HANDOFF events use the generic EVENT model supplied by T-01.C.
5. HANDOFF-related events may participate in one or more process contexts through `EVENT_CORRELATION_LINK`.
6. Delivery, receipt, acceptance and closure remain distinct A-04 facts and are not collapsed into a generic correlation or event status.
7. A-04 retains ownership of HANDOFF purpose, recipient, MANIFEST, contract, authorization, execution, attempts, delivery, receipt, acceptance, exceptions/disputes and closure.
8. T-01.A does not take ownership of HANDOFF lifecycle; T-01.C does not define HANDOFF-specific business semantics.
9. HANDOFF-specific event types and state meanings are defined by A-04 while using the shared EVENT/STATE/HISTORY mechanisms.

### 12.13. Authority, audit and provenance

1. GENERATOR may create internal CORRELATION RECORDs for its own entities.
2. Creating a record does not imply that the external system has confirmed it.
3. An external system is a confirmation source only within the information and authority it actually provides.
4. Confirmation may be automatic or supplied by an authorized user.
5. Creation, confirmation, dispute, rejection, correction and termination permissions are checked separately.
6. An external participant cannot rewrite GENERATOR's internal identity.
7. Every record retains its creator/system, creation time and source of initial information.
8. Confirmation, challenge, rejection and termination are preserved as separate historical facts.
9. Decisions retain their basis and available evidence.
10. Audit history must allow reconstruction of why GENERATOR considered two objects corresponding at a particular time.
11. History must not be silently altered retrospectively. Access restrictions on sensitive external data do not justify erasing the internal fact that a correspondence decision was made.

### 12.14. Concurrency and idempotency

1. Parallel processes may attempt to register the same correspondence.
2. Uniqueness and cardinality checks must remain correct under concurrent creation.
3. Validation and registration require a consistency boundary that prevents race-created duplicates or invalid exclusive links.
4. Repetition with the same idempotency key does not create a duplicate record.
5. Different requests with identical parameters are not assumed to be the same request without an idempotency basis.
6. A concurrency conflict preserves the validation outcome and is surfaced for resolution; it does not overwrite existing records.
7. A failed attempt does not modify or destroy prior correspondence records.
8. The exact idempotency key, locking/constraint strategy and transaction implementation remain open technical decisions.

### 12.15. Cross-check against source models and unresolved technical work

The IF-AC-02 contract incorporates and refines the relevant source material:

- DRAGA1 §112.6 supplies the purpose, four baseline correlation types, preliminary CORRELATION RECORD fields, multiple external correspondences, uniqueness considerations and temporal fields.
- DRAGA1 §112.7 supplies relationship integrity, concurrency and the prohibition on silent overwrite.
- DRAGA1 §114 supplies EVENT identity, source/origin, delivery distinction, idempotency, causation, timestamps and separation of EVENT, STATE and HISTORY.
- The later agreed logical rule allowing one EVENT to participate in multiple correlation contexts is represented by `EVENT_CORRELATION_LINK`; the earlier single-field `correlation_id` wording in DRAGA1 §114 remains unchanged as historical source material.
- Extract §38.10 assigns universal identity/correlation to T-01.A, generic EVENT/STATE/HISTORY/RECOVERY to T-01.C and HANDOFF-specific semantics to A-04. This allocation is preserved.
- IF-AB-01 remains the domain-entity identity contract; IF-AC-02 does not reopen or replace it.

The following remain open and must not be inferred as decided:

- physical schemas, table/entity names, foreign keys and exact field types;
- physical implementation of `EVENT_CORRELATION_LINK` and `EVENT_CORRELATION_RECORD_LINK`;
- exact uniqueness scopes and database constraints for each correlation type/external system;
- exact cardinalities and permitted exclusivity rules for each type;
- idempotency-key design, locking, isolation and transaction boundaries;
- external-system-specific identity guarantees and adapter contracts;
- canonical event taxonomy, payload schema/versioning and event sequence implementation;
- retention, privacy, access-control and legally required deletion implementation;
- API/transport, observability and operational reconciliation workflows;
- executable tests, implementation and production readiness.

**IF-AC-02 conclusion:** the functional/logical contract is agreed and cross-checked against the identified DRAGA1 §§112/114 and Extract §38.10 source boundaries. It does not establish a physical schema, completed implementation, passed software tests or production readiness. The broader DRAGA1 reconciliation remains incomplete and is not claimed by this registry revision.


## 13. IF-AE-03 — IDENTITY & ENGINE REFERENCES

**Provider / consumer:** T-01.A → T-01.E, with A-05 as the ENGINE-domain consumer of identity services.

**Purpose:** establish a consistent internal/external identity crosswalk for ENGINE, ENGINE VERSION, ENGINE CONNECTION and provider references.

Functional rules:

1. Internal ENGINE identity is stable and is not replaced by an external provider identifier.
2. ENGINE VERSION has its own internal identity and is linked to its parent ENGINE.
3. ENGINE CONNECTION has its own internal identity and is linked to the applicable ENGINE.
4. External provider identifiers are retained as references with their provider/source context.
5. API VERSION and ENGINE INTERFACE CONTRACT VERSION are distinct from ENGINE VERSION.
6. A change in an external identifier does not silently rewrite internal identity or historical records.
7. Historical mappings remain traceable so that prior ATTEMPTs, TEST RUNs, capability evidence and ENGINE SELECTION RECORDs retain their original references.
8. A-05 consumes and maintains ENGINE-domain registry references but does not replace T-01.A identity ownership.

**Logical information exchanged:**

- internal ENGINE ID;
- internal ENGINE VERSION ID;
- internal ENGINE CONNECTION ID;
- external provider ID and provider namespace;
- API VERSION reference, where applicable;
- ENGINE INTERFACE CONTRACT VERSION reference;
- mapping validity and history;
- source and timestamp of mapping changes.

**Boundary:** this is a functional identity contract. Physical key formats, database cardinalities, uniqueness constraints, API fields and migration mechanics remain technical design items.

**Status:** functional responsibility and identity distinctions clarified; detailed logical crosswalk and technical implementation remain open.

## 14. IF-DE-09 — DEPENDENCY & ENGINE INTERACTION

**Provider / consumer:** T-01.E → T-01.D.

**Purpose:** expose ENGINE-related facts required by T-01.D to evaluate dependencies and resource sufficiency for a specific operation.

T-01.E may expose:

- ENGINE and ENGINE VERSION references;
- ENGINE CONNECTION reference;
- observed connection state;
- observed provider/route availability;
- relevant capability facts and their applicability scope;
- resource-related facts available through the interaction boundary;
- observation timestamp, source and freshness/validity information;
- known restrictions, errors or unavailable facts.

T-01.D evaluates these facts as inputs to dependency and resource-sufficiency assessment.

Functional rules:

1. T-01.E remains responsible for ENGINE interaction facts and external connection/response handling.
2. A-05 remains responsible for registered ENGINE identity, versions, capability records and supporting evidence.
3. T-01.D consumes relevant facts but does not take ownership of ENGINE registry data or external telemetry.
4. T-01.D does not perform ENGINE SELECTION or modify ENGINE REGISTRY.
5. Capability evidence and current operational availability remain separate inputs.
6. A declared or previously tested capability does not prove that the ENGINE is currently available.
7. A currently available ENGINE does not prove that it supports the mandatory requirements of a particular GENERATION SPECIFICATION.
8. Resource sufficiency is evaluated for the relevant operation and execution conditions; it is not a permanent ENGINE capability.
9. Missing, stale or UNKNOWN information must remain explicitly identifiable and must not be silently converted into a positive dependency result.
10. The interface must preserve source and observation time so that dependency decisions can be reviewed and reconciled.

**Logical information exchanged:**

- ENGINE / VERSION / CONNECTION references;
- capability references and applicable conditions;
- connection and provider availability facts;
- resource facts relevant to the operation;
- observation timestamp and source;
- freshness/validity information;
- restrictions and uncertainty;
- dependency evaluation correlation reference.

**Boundary:** IF-DE-09 provides facts for dependency evaluation. It does not transfer ENGINE registry, telemetry, selection, execution or resource ownership to T-01.D.

**Status:** functional direction and ownership boundaries clarified; detailed payload, state/freshness mapping and technical implementation remain open.
