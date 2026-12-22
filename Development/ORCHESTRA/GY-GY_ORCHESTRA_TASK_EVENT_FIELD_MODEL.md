# GY-GY ORCHESTRA — TASK_EVENT FIELD MODEL

**Document ID:** TD-003-WM-EVT-001  
**Version:** 0.3.4  
**Date:** 2026-12-22  
**Status:** CONSOLIDATED LOGICAL TECHNICAL MODEL  
**Parent:** TD-003 — Task and Execution Data Architecture  
**Normative sources:** ORC-001 TASK MANAGEMENT SPECIFICATION v0.2.8; TRANSITION CONTRACT v0.2.7; ORC-001 v0.2.4 ARCHITECTURAL AMENDMENT; TASK EVENT AND CONTROL INTEGRITY ARCHITECTURE v0.2.0

## 1. Purpose and authority

TASK_EVENT is the single authoritative append-only history for the managed entities in §2. Current entity records represent current state and do not create competing histories. A successful managed-entity change and its corresponding TASK_EVENT registration are atomic. Corrections are appended as new facts; existing events are not silently overwritten or deleted.

ORCHESTRA detects, analyzes and recommends. Authorized actors decide where approval is required. Technical mechanisms validate authority and execute approved changes. AI has no automatic governance authority. This is a logical field model, not a physical database schema or evidence of implementation, testing or deployment.

## 2. Managed entity registry

TASK_EVENT manages exactly these 27 entity types:

1. TASK
2. TASK_STAGE
3. TASK_OPERATION
4. TASK_ATTEMPT
5. TASK_ATTEMPT_EXECUTION_ITEM
6. EVIDENCE
7. EVIDENCE_ASSESSMENT
8. EVIDENCE_USAGE
9. EVIDENCE_CONFLICT
10. RECOVERY
11. INTEGRITY_CHECK
12. QUEUED_OPERATION
13. INTEGRITY_INCIDENT
14. EVENT_INTAKE
15. RESOURCE_ASSIGNMENT
16. RESULT_REVIEW
17. CONFLICT
18. DECISION
19. IMPLEMENTATION
20. IMPLEMENTATION_ATTEMPT
21. VERIFICATION
22. RESOLUTION_CHAIN
23. DECISION_REOPENING
24. TASK_DELIVERY
25. TASK_FEEDBACK
26. TASK_DELIVERY_ATTEMPT
27. TASK_DELIVERY_CONFIRMATION

TASK_ARTIFACT is deliberately outside this registry and uses specialized artifact/storage history. RECOVERY HISTORY and INTEGRITY CHECK HISTORY are histories of their respective entities, not additional entity types. The independent control log is not an alternative entity-state history.

TASK_FEEDBACK is included as entity type 25 of the 27-type registry. This registry entry confirms its managed-entity classification only; it does not by itself constitute a completed individual field model, relationship specification, lifecycle transition matrix or event-applicability mapping. The architectural design of TASK_FEEDBACK is complete at the agreed level in DRAGA1 §75 (27 agreed architectural questions). Its detailed field-level and technical model remains allocated to TD-003 and must be reconciled with ORC-001 §4.4 and the approved architectural boundaries without reopening the agreed architectural questions.

## 3. Common logical event record — 24 fields

| # | Field | Logical type | Requirement |
|---:|---|---|---|
| 1 | task_event_id | UUID | Required, unique, immutable |
| 2 | event_type | Controlled catalogue value | Required |
| 3 | entity_type | One of the 27 registered types | Required |
| 4 | entity_id | UUID/reference | Required |
| 5 | global_sequence | BIGINT | Required |
| 6 | entity_sequence | BIGINT | Required |
| 7 | entity_record_version_before | BIGINT | Conditional |
| 8 | entity_record_version_after | BIGINT | Conditional |
| 9 | entity_state_version_before | BIGINT | Conditional |
| 10 | entity_state_version_after | BIGINT | Conditional |
| 11 | event_schema_version | Controlled version | Required |
| 12 | change_set | Structured object | Required |
| 13 | event_actor_type | Controlled actor type | Required |
| 14 | event_actor_id | Actor reference | Conditional |
| 15 | event_reason | Text/controlled reference | Conditional |
| 16 | event_source | Controlled source reference | Required |
| 17 | correlation_id | UUID/reference | Conditional |
| 18 | causation_event_id | TASK_EVENT reference | Conditional |
| 19 | transaction_id | UUID/reference | Conditional |
| 20 | occurred_at | TIMESTAMPTZ UTC | Conditional |
| 21 | recorded_at | TIMESTAMPTZ UTC | Required |
| 22 | event_hash | Hash value | Required |
| 23 | previous_entity_event_hash | Hash value/reference | Required for every non-genesis event; genesis follows a separately approved genesis convention |
| 24 | event_catalog_version | Controlled version | Required |

The pair entity_type + entity_id identifies exactly one affected entity. The common record does not impose a fixed set of entity-specific foreign-key columns. Ownership and parentage are validated against the field model of the affected entity.

## 4. Version and sequence semantics

- record_version increments once per successful transaction changing an entity record.
- state_version increments only on a successful lifecycle transition.
- If record data and state change together, both increments and event registration are atomic.
- Before/after version fields are populated only when the affected entity supports the corresponding version.
- Creation has no prior record or state. Initial version values follow the affected entity model; a fictitious prior record must not be created.
- global_sequence orders registration in the global stream; it does not establish causality.
- entity_sequence orders events for one entity.
- Causality is represented by causation_event_id; process correlation by correlation_id.
- Both sequence allocations must be concurrency-safe. Gaps or version discontinuities are investigated, not silently repaired.

## 5. Event classification and event types

Three concepts remain distinct: event classification (governance/analytical class), universal event type (reusable type where the action occurs), and domain event type (specific to an entity/process).

Seven universal event types are recognized: ENTITY_REGISTERED, ENTITY_UPDATED, STATE_TRANSITIONED, RELATIONSHIP_ADDED, RELATIONSHIP_REMOVED, CORRECTION_REGISTERED and ENTITY_ARCHIVED.

They apply conditionally, not automatically to every entity. ENTITY_REGISTERED is used for initial registration. ENTITY_UPDATED is not duplicated where a domain event already describes the same data change. STATE_TRANSITIONED is not duplicated where the domain event already captures the transition. Relationship events apply only to independently managed relationships. ENTITY_ARCHIVED applies only where archiving is permitted.

The seven event types do not replace the event-classification taxonomy. Mapping between classification values and event types remains governed by the controlled event catalogue.

## 6. Change-set and actor requirements

change_set is structured data, not a free-form narrative and not a full-record snapshot. It identifies, as applicable: affected entity type/ID; change type and changed fields; prior/new values; record/state versions before/after; relationship identifiers; exact manifest, manifest-item and artifact-version references for delivery changes; basis, authorization and supporting evidence references.

Initiating actor, executing actor, represented/principal actor and authority basis remain distinguishable. They must not be inferred from one another or collapsed into a single identity. Where more than one role participates, the structured change set or governed actor/authority references preserve the distinctions. Secrets and protected credentials must never be stored in clear text.

## 7. Hash-chain integrity

event_hash and previous_entity_event_hash support per-entity tamper-evident chaining. Independent protected control hashes/checkpoints remain outside the primary event history.

previous_entity_event_hash is required for every non-genesis event in the entity hash chain. The genesis event follows a separately approved genesis convention. No arbitrary predecessor hash or fabricated event may be introduced.

The genesis representation details, hash algorithm, canonical serialization, key management and independent checkpoint procedure are not prescribed here. They remain open architecture/physical-design decisions. Snapshots may support recovery but do not replace event history.

## 8. Delivery event applicability

The three delivery entities remain within the existing 27-type registry. The following mapping preserves the 13 semantic event meanings agreed for TASK_DELIVERY_ATTEMPT in DRAGA1 §76. It does not add a managed entity type or require 13 separate physical event tables.

### 8.1. TASK_DELIVERY events

TASK_DELIVERY events: DELIVERY_PREPARED, DELIVERY_DISPATCHED, DELIVERY_IN_TRANSIT, DELIVERY_RECEIVED, DELIVERY_ACKNOWLEDGED, DELIVERY_FAILED, DELIVERY_OUTCOME_UNKNOWN, DELIVERY_CANCELLED, DELIVERY_ROUTE_CHANGED, DELIVERY_MANIFEST_AMENDED.

DELIVERY_RECEIVED may record an item-level receipt fact or overall receipt. For an item-level fact, change_set identifies the exact manifest_item_id and manifest_item_version_id. Overall DELIVERED requires evidence for all mandatory items. DELIVERY_ACKNOWLEDGED requires valid confirmation for the whole mandatory scope. Substantive acceptance remains separate and is established through VERIFICATION where required.

### 8.2. TASK_DELIVERY_ATTEMPT — 13 semantic event meanings

| # | Semantic event meaning | TASK_EVENT representation | Entity affected | State effect |
|---:|---|---|---|---|
| 1 | DELIVERY_ATTEMPT_CREATED | ENTITY_REGISTERED | TASK_DELIVERY_ATTEMPT | Registration only; does not establish PREPARED or another lifecycle state |
| 2 | DELIVERY_ATTEMPT_PREPARED | DELIVERY_ATTEMPT_PREPARED (domain event) | TASK_DELIVERY_ATTEMPT | Records preparation; lifecycle state is PREPARED when its entry criteria are met |
| 3 | DELIVERY_ATTEMPT_STARTED | DELIVERY_ATTEMPT_STARTED (domain event) | TASK_DELIVERY_ATTEMPT | Records start and entry into IN_PROGRESS when the start is established |
| 4 | DELIVERY_ATTEMPT_STATUS_CHANGED | STATE_TRANSITIONED (universal event) | TASK_DELIVERY_ATTEMPT | Records a lifecycle transition only where a domain event does not already represent that same transition |
| 5 | TRANSMISSION_CONFIRMED | ENTITY_REGISTERED on the related TASK_DELIVERY_CONFIRMATION; confirmation_type = TRANSMISSION_CONFIRMED | TASK_DELIVERY_CONFIRMATION | Records the transmission fact; no automatic attempt or parent state change |
| 6 | RECEIPT_CONFIRMED | ENTITY_REGISTERED on the related TASK_DELIVERY_CONFIRMATION; confirmation_type = RECEIPT_CONFIRMED | TASK_DELIVERY_CONFIRMATION | Records the receipt fact; contributes to delivery assessment only within its verified scope |
| 7 | ACCESS_CONFIRMED | ENTITY_REGISTERED on the related TASK_DELIVERY_CONFIRMATION; confirmation_type = ACCESS_CONFIRMED | TASK_DELIVERY_CONFIRMATION | Records the access fact; does not imply receipt or acceptance |
| 8 | ACCEPTANCE_CONFIRMED | ENTITY_REGISTERED on the related TASK_DELIVERY_CONFIRMATION; confirmation_type = ACCEPTANCE_CONFIRMED | TASK_DELIVERY_CONFIRMATION | Records the acceptance fact; does not automatically change delivery or acknowledgment state and does not bypass VERIFICATION |
| 9 | DELIVERY_ATTEMPT_FAILED | DELIVERY_ATTEMPT_FAILED (domain event) | TASK_DELIVERY_ATTEMPT | Records established failure and the corresponding transition when its conditions are met |
| 10 | DELIVERY_ATTEMPT_OUTCOME_UNKNOWN | DELIVERY_ATTEMPT_OUTCOME_UNKNOWN (domain event) | TASK_DELIVERY_ATTEMPT | Records unresolved outcome and the corresponding transition when its conditions are met |
| 11 | DELIVERY_ATTEMPT_ERROR_RECORDED | DELIVERY_ATTEMPT_ERROR_RECORDED (domain event) | TASK_DELIVERY_ATTEMPT | History-only unless a separate, explicitly recorded lifecycle transition is established |
| 12 | DELIVERY_ATTEMPT_CANCELLED | DELIVERY_ATTEMPT_CANCELLED (domain event) | TASK_DELIVERY_ATTEMPT | Records confirmed termination and the corresponding transition when its conditions are met |
| 13 | DELIVERY_ATTEMPT_EXPIRED | DELIVERY_ATTEMPT_EXPIRED (domain event) | TASK_DELIVERY_ATTEMPT | Records expiry; does not by itself establish failure or a particular outcome |

A domain event that already describes a lifecycle transition carries the transition in its change_set; a duplicate STATE_TRANSITIONED event is not created for the same fact. ENTITY_UPDATED may be used for non-state data changes only where no domain event already captures that change. Each independently changed managed entity receives its own TASK_EVENT.

The four confirmation types — TRANSMISSION_CONFIRMED, RECEIPT_CONFIRMED, ACCESS_CONFIRMED and ACCEPTANCE_CONFIRMED — are distinct facts. One does not imply another. Each confirmation record retains its source, provenance, scope, occurrence/registration times and validation lifecycle. The parent TASK_DELIVERY state is assessed against its own mandatory manifest criteria; attempt-level confirmation does not automatically set the parent state.



### 8.2.1. TASK_DELIVERY_ATTEMPT transition-to-event mapping

The approved lifecycle transition matrix is defined in Transition Contract v0.2.7 and the TASK_DELIVERY_ATTEMPT field model v0.2.3. This section maps transition facts to TASK_EVENT without creating duplicate events:

| Lifecycle fact / transition | Event representation | State effect |
|---|---|---|
| Attempt record created | ENTITY_REGISTERED | Registration only; no lifecycle state is inferred |
| PREPARED established | DELIVERY_ATTEMPT_PREPARED | Establishes initial lifecycle state PREPARED |
| PREPARED → READY | STATE_TRANSITIONED | Lifecycle transition after all mandatory checks and authorized readiness confirmation |
| READY → IN_PROGRESS | DELIVERY_ATTEMPT_STARTED | Lifecycle transition only when execution actually begins |
| DISPATCHED / IN_TRANSIT phase refinement | Typed phase fact in a domain event or ENTITY_UPDATED; use STATE_TRANSITIONED only if a separately governed phase transition is defined | Record/history update only; no lifecycle state_version increment |
| IN_PROGRESS → DELIVERED | STATE_TRANSITIONED, unless a dedicated domain event already records the same transition | Lifecycle transition supported by delivery evidence |
| IN_PROGRESS → FAILED | DELIVERY_ATTEMPT_FAILED | Lifecycle transition supported by established failure evidence |
| IN_PROGRESS → OUTCOME_UNKNOWN | DELIVERY_ATTEMPT_OUTCOME_UNKNOWN | Lifecycle transition preserving unresolved outcome |
| IN_PROGRESS → CANCELLED / OUTCOME_UNKNOWN → CANCELLED / pre-launch cancellation | DELIVERY_ATTEMPT_CANCELLED | Lifecycle transition only after confirmed termination and impossibility of continuation |
| PREPARED / READY / IN_PROGRESS → EXPIRED | DELIVERY_ATTEMPT_EXPIRED | Lifecycle transition recording expiry, not a failure conclusion |
| OUTCOME_UNKNOWN → DELIVERED / FAILED | Corresponding delivery/failure domain event or STATE_TRANSITIONED with typed evidence reference | Lifecycle transition based on new evidence; no duplicate event for the same fact |
| Error recorded without lifecycle change | DELIVERY_ATTEMPT_ERROR_RECORDED | History-only; lifecycle state unchanged |
| Late evidence or correction after a closed state | CORRECTION_REGISTERED or a dedicated evidence/confirmation event, linked to the original attempt | Append-only; does not reopen or rewrite the closed attempt |

A domain event that already records a lifecycle transition is authoritative for that transition; do not also create a duplicate STATE_TRANSITIONED event. Where a universal event represents a transition, its change_set identifies prior/new lifecycle values, evidence/basis, actor/authority, timestamps and before/after state_version and record_version as applicable. A record-only phase refinement changes record_version but not state_version. A lifecycle transition changes both versions atomically. ENTITY_REGISTERED does not itself set PREPARED; PREPARED is established by its own domain event/recorded lifecycle fact.

The mapping does not change the existing 27-type registry and does not require a separate physical event table for each semantic fact. The controlled event catalogue remains the source for final event-type registration and classification.

### 8.3. TASK_DELIVERY_CONFIRMATION event applicability

TASK_DELIVERY_CONFIRMATION events: DELIVERY_CONFIRMATION_VALIDATION_STARTED, DELIVERY_CONFIRMATION_VALIDATED, DELIVERY_CONFIRMATION_REJECTED, DELIVERY_CONFIRMATION_DISPUTED, DELIVERY_CONFIRMATION_WITHDRAWN. Its lifecycle remains REGISTERED, UNDER_VALIDATION, VALIDATED, REJECTED, DISPUTED, WITHDRAWN. Allowed transitions are defined by Transition Contract v0.2.7.

## 9. Entity-specific integrity

- entity_type must be one of the 27 registered values; entity_id must resolve to an entity of that exact type.
- Entity-specific ownership and parentage are validated against the relevant field model.
- TASK_ATTEMPT may cover TASK, TASK_STAGE, TASK_OPERATION or a set of stages/operations within one TASK; the obsolete single-operation parent assumption must not be imposed.
- TASK_DELIVERY context references must resolve to the same TASK and respect broad TASK_ATTEMPT scope.
- Manifest-item events reference exact manifest and artifact versions.
- Cross-entity changes create separate events and use transaction/correlation/causation references as applicable.

## 10. Deliberately excluded

TASK_EVENT does not own TASK_ARTIFACT content/storage history, external provider histories, external consumer inbox/acknowledgment state, resource/capability registry histories, full copies of entity records or competing entity-state histories.

## 11. Open design matters

The following remain open and must be resolved before physical implementation: complete event-type/classification catalogue and mapping; per-entity event applicability matrix for all 27 entity types; SQL types, indexes, constraints and FK enforcement; sequence allocation and concurrency control; hash algorithm, canonical serialization, genesis convention and key management; event publication, inbox and consumer acknowledgment contracts; retention, privacy, lawful deletion and independent checkpoints.

This version consolidates the common event record and the 27-type registry. It does not claim that the 27-entity applicability matrix is complete.

## 12. Revision history

| Version | Date | Status | Changes |
|---|---|---|---|
| 0.1.0 | 2026-12-17 | Working logical model | Initial field model |
| 0.1.1 | 2026-12-18 | User-agreed working model | Clarified parentage and TASK_OPERATION relationship variants |
| 0.2.0 | 2026-12-19 | Expanded working model | Added 27 entity types and delivery event applicability |
| 0.3.0 | 2026-12-19 | Consolidated logical technical model | Replaced obsolete four-entity common model with 24-field record; clarified event classes/types, actor roles, sequencing, hash-chain boundary and item-level delivery events |
| 0.3.1 | 2026-12-21 | Synchronized normative references with ORC-001 v0.2.7 and Transition Contract v0.2.5; clarified non-genesis predecessor-hash requirement and reserved genesis handling. |
| 0.3.2 | 2026-12-22 | Clarified that TASK_FEEDBACK's registry entry is not a completed individual field model; recorded the agreed architectural baseline in DRAGA1 §75 and aligned the normative reference to ORC-001 v0.2.8. |
| 0.3.3 | 2026-12-22 | Synchronized the 13 TASK_DELIVERY_ATTEMPT event meanings with DRAGA1 §76; mapped registration, lifecycle/domain events, generic state transitions and four distinct confirmation facts without duplicating events or changing the 27-entity registry. |\n| 0.3.4 | 2026-12-22 | Added transition-to-event mapping for the approved TASK_DELIVERY_ATTEMPT matrix, including state-changing versus history-only facts, late corrections, and record_version/state_version semantics; retained the 27-entity registry. |
