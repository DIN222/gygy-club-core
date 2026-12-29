# GENERATOR INTERPACKAGE INTERFACE REGISTRY (IF-REGISTRY)

**Version:** 0.2  
**Status:** Working functional registry; IF-BE-05 and IF-CE-06 functionally agreed and logically checked  
**Scope:** T-01.A–T-01.E and cross-package interfaces, including A-04 HANDOFF boundaries  
**Repository:** `DIN222/gygy-club-core`  
**Location:** `Development/GY-GY_PRINT_GENERATOR/`

---

## 1. Purpose and status

This registry defines the logical contracts between the GENERATOR functional models T-01.A–T-01.E. It identifies providers, consumers, responsibilities, exchanged information, control rules, invariants, and unresolved decisions.

Version 0.2 incorporates the agreed detailed contracts for:

- **IF-BE-05 — Domain Entities & ENGINE Interaction**;
- **IF-CE-06 — Event/State & ENGINE Interaction**.

The other seven interfaces remain at the working definition established in v0.1 and are not declared complete.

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
| IF-AB-01 | Identity & Domain Entities | T-01.A → T-01.B | IDs, ownership, relationships and cardinalities for domain records | Partially defined |
| IF-AC-02 | Identity & Event Correlation | T-01.A → T-01.C | Event identity, entity references, correlation and causation links | Partially defined |
| IF-AE-03 | Identity & ENGINE References | T-01.A → T-01.E | ENGINE, VERSION, CONNECTION and external reference identity | Partially defined |
| IF-BC-04 | Domain Entities & Event/State | T-01.B ↔ T-01.C | Mapping domain records to events, states, history and recovery | Partially defined |
| IF-BE-05 | Domain Entities & ENGINE Interaction | T-01.B ↔ T-01.E | DISPATCH, ENGINE REQUEST, delivery, execution, response and RESULT intake | Functionally agreed; logically checked |
| IF-CE-06 | Event/State & ENGINE Interaction | T-01.C ↔ T-01.E | Source message preservation, normalization, EVENT, STATE and reconciliation | Functionally agreed; logically checked |
| IF-BD-07 | Domain Entities & Dependency | T-01.D ↔ T-01.B | Dependencies attached to JOB/OPERATION/ATTEMPT and related domain entities | Partially defined |
| IF-CD-08 | Event/State & Dependency | T-01.C ↔ T-01.D | Dependency state changes, events, history, invalidation and recovery | Partially defined |
| IF-DE-09 | Dependency & ENGINE Interaction | T-01.D ↔ T-01.E | ENGINE availability/capability/resource facts as dependency inputs | Partially defined |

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
2. **RESULT → HANDOFF cardinality:** 0:N remains a preliminary assumption, not a final decision.
3. **DEPENDENCY → HANDOFF lifecycle:** clarify HANDOFF creation before dependency satisfaction, admission to execution, dependency re-evaluation, dependency history and ownership of re-check.

### 8.3. Manifest boundary

EXPECTED ASSET MANIFEST defines what the GENERATOR result is expected to contain. HANDOFF MANIFEST defines what is intended for a recipient. Neither substitutes for the other.

## 9. Remaining interface work

The following interfaces are not closed by v0.2:

- **IF-AB-01:** identity and domain-entity crosswalk, ownership, cardinalities and relationship history.
- **IF-AC-02:** event identity, entity references, correlation scope, causation and HANDOFF-specific event mapping.
- **IF-AE-03:** internal/external ID crosswalk for ENGINE, VERSION, CONNECTION and provider references.
- **IF-BC-04:** event-to-domain-record mapping, state ownership and atomic transition boundaries.
- **IF-BD-07:** DEPENDENCY links to JOB/OPERATION/ATTEMPT and HANDOFF prerequisites/admission.
- **IF-CD-08:** dependency state/event/history mapping, invalidation, resource-lock lifecycle and usage reconciliation.
- **IF-DE-09:** interface by which T-01.E exposes ENGINE availability/capability/resource facts to T-01.D for evaluation, without transferring ENGINE telemetry/selection ownership to T-01.D.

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
| A-04 cross-package boundary | No direct contradiction found; three crosswalk decisions remain open |
| IF-AB-01, IF-AC-02, IF-AE-03, IF-BC-04, IF-BD-07, IF-CD-08, IF-DE-09 | Partially defined; further contract work required |
| Physical schemas/API/transport/implementation | Open |
| Full T-01.A–T-01.E integration | Not complete |

**Conclusion:** IF-REGISTRY v0.2 consolidates the agreed logical contracts for IF-BE-05 and IF-CE-06 and preserves the seven other interfaces as open/partially defined. It does not claim that all package integration is complete.
