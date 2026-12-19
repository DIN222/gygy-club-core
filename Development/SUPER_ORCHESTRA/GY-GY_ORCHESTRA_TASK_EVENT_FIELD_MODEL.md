# GY-GY ORCHESTRA — TASK_EVENT FIELD MODEL

**Document ID:** TD-003-WM-EVT-001  
**Version:** 0.2.0  
**Date:** 2026-12-19  
**Status:** USER-AGREED LOGICAL TECHNICAL MODEL — EXPANDED; FIELD AUDIT PENDING  
**Parent:** TD-003 — Task and Execution Data Architecture  
**Normative sources:** ORC-001 TASK MANAGEMENT SPECIFICATION v0.2.3; TRANSITION CONTRACT v0.2.1  
**Related technical model:** TASK_OPERATION FIELD MODEL v0.1.0  
**Location:** `Development/SUPER_ORCHESTRA/GY-GY_ORCHESTRA_TASK_EVENT_FIELD_MODEL.md`

---

## 1. Purpose and status

This document records the user-agreed working logical technical model for `TASK_EVENT`, the single authoritative append-only event history for the ORCHESTRA task-management entities:

- TASK;
- TASK_STAGE;
- TASK_OPERATION;
- TASK_ATTEMPT.

It is a working technical-design artifact within TD-003. It is not a physical database schema, SQL migration, implementation specification, or evidence of implementation or testing. ORC-001 v0.2.3 and Transition Contract v0.2.1 remain the authoritative normative sources. This document does not amend either source.

## 2. Responsibility and authority

TASK_EVENT records significant facts and lifecycle events affecting the four principal task-management entities. It is the single authoritative append-only history; current entity records hold their current representation and do not create competing histories.

ORCHESTRA is responsible for registering TASK_EVENT records. State Manager validates and performs lifecycle transitions under Transition Contract v0.2.1. A successful state transition and its corresponding TASK_EVENT record must be committed atomically.

TASK_EVENT does not take ownership of external system events, external obligations, resource facts, capability facts, or independent lifecycles owned by other systems and registries. Correlation and causation links do not transfer ownership.

## 3. Logical field model

The following is the agreed logical record. Exact SQL types, physical foreign-key implementation, index syntax and serialization remain subject to physical design.

### 3.1 Identity and affected entity

| Field | Logical type | Requirement | Purpose and rules |
|---|---|---|---|
| `event_id` | UUID reference | Required | Unique event identifier; immutable and never reused. |
| `task_id` | TASK reference / FK | Required | Identifies the parent TASK for context and ownership validation. For an event whose affected entity is TASK, this is also the affected TASK identifier. |
| `entity_type` | Controlled entity-type value | Required | Exactly one of TASK, TASK_STAGE, TASK_OPERATION or TASK_ATTEMPT. |
| `entity_id` | UUID reference | Required | Identifies the exact affected entity; retained as required by Transition Contract §9.2. |
| `task_stage_id` | TASK_STAGE reference / FK | Conditional | Populated only when `entity_type = TASK_STAGE`; must equal `entity_id`. |
| `task_operation_id` | TASK_OPERATION reference / FK | Conditional | Populated only when `entity_type = TASK_OPERATION`; must equal `entity_id`. |
| `task_attempt_id` | TASK_ATTEMPT reference / FK | Conditional | Populated only when `entity_type = TASK_ATTEMPT`; must equal `entity_id`. |
| `event_sequence_number` | Positive BIGINT | Required | Monotonically allocated sequence within the affected entity's event history; unique for the pair `(entity_type, entity_id)`. |

The specialized references supplement, and do not replace, the normative `entity_type` and `entity_id` pair. For TASK events, `task_id` is the affected entity reference; no duplicate `task_id`/TASK-specific FK is introduced.

Exactly one affected-entity reference is represented:
- TASK: `entity_type = TASK`, `entity_id = task_id`, and all three child-entity references are absent.
- TASK_STAGE: `task_stage_id` is populated and equals `entity_id`; the other child-entity references are absent.
- TASK_OPERATION: `task_operation_id` is populated and equals `entity_id`; the other child-entity references are absent.
- TASK_ATTEMPT: `task_attempt_id` is populated and equals `entity_id`; the other child-entity references are absent.

For child-entity events, the referenced entity must belong to the TASK identified by `task_id`, following the actual parentage permitted by ORC-001 v0.2.3: TASK_STAGE belongs to TASK; TASK_OPERATION belongs either directly to TASK or to exactly one TASK_STAGE of that TASK; TASK_ATTEMPT belongs directly to TASK_OPERATION. A TASK_OPERATION must not have both TASK and TASK_STAGE as parents. The ancestry check for a direct TASK_OPERATION therefore resolves through TASK, while the ancestry check for a staged TASK_OPERATION resolves through TASK_STAGE to TASK; TASK_ATTEMPT ancestry resolves through TASK_OPERATION and, when present, its TASK_STAGE. The logical ownership rule is mandatory; the exact physical enforcement mechanism is deferred to physical data design. PostgreSQL CHECK constraints alone must not be treated as cross-table integrity enforcement.

## 4. Event content

| Field | Logical type | Requirement | Purpose and rules |
|---|---|---|---|
| `event_type` | Controlled event-type reference/value | Required | Identifies the kind of event. One field only; no duplicate `event_type_id` is introduced. |
| `from_state` | State reference/value | Conditional | State before a lifecycle transition; absent for creation and events without a state transition. |
| `to_state` | State reference/value | Conditional | State after a lifecycle transition; for a creation event, contains the initial state. |
| `state_version_before` | BIGINT | Conditional | Version before a lifecycle transition; for creation, zero denotes that no prior entity state existed. |
| `state_version_after` | BIGINT | Conditional | Version after a lifecycle transition; for creation, the initial version is 1. |
| `initiator_type` | Controlled actor-type value | Required | Type of actor responsible for initiating the event. |
| `initiator_id` | Identity/actor reference | Conditional | Actor identifier when applicable to the initiator type. |
| `reason_code` | Controlled reason-code reference/value | Conditional | Machine-processable reason for the event or transition when a reason applies. |
| `reason_details` | TEXT / structured detail | Optional | Additional explanation; does not replace the reason code where one is required. |
| `correlation_id` | Correlation identifier | Conditional | Connects events belonging to the same end-to-end process. |
| `causation_id` | TASK_EVENT reference | Conditional | Identifies the event that caused this event, where causation exists. |
| `idempotency_key` | Idempotency key | Conditional | Prevents duplicate registration/processing of the same logical event; scope and uniqueness mechanics are governed by the relevant integration and transaction design. |
| `occurred_at` | TIMESTAMPTZ UTC | Conditional | Time the underlying event occurred, when known. |
| `recorded_at` | TIMESTAMPTZ UTC | Required | Time ORCHESTRA registered the event; immutable. |

No duplicate concepts such as `event_source` plus `event_source_id`, or `event_type` plus `event_type_id`, are introduced as parallel fields.

## 5. Event classes and state-version semantics

Three event cases are distinguished.

### 5.1 Successful lifecycle transition

- `from_state` and `to_state` are both present.
- `state_version_before` and `state_version_after` are both present.
- `state_version_after = state_version_before + 1`.
- The entity's current state and state version are updated in the same transaction as the TASK_EVENT record.
- A rejected transition does not update the entity state or state version and does not create a successful-transition event.

### 5.2 Entity creation

- `from_state` is absent because no prior entity state existed.
- `to_state` contains the entity's initial lifecycle state.
- `state_version_before = 0` denotes non-existence of a prior version.
- `state_version_after = 1` matches the initial version of the created entity.
- Entity creation and its creation event are committed atomically.

### 5.3 Significant event without a lifecycle-state transition

- `from_state` and `to_state` are absent.
- `state_version_before` and `state_version_after` are absent.
- The event still receives its own `event_sequence_number` and is appended to the same authoritative history.
- The event does not imply a state transition or an increment of `state_version`.

These rules prevent a non-transition event from being represented as a fictitious state change.

## 6. Event ordering, uniqueness and transaction integrity

1. Each event receives a monotonically allocated `event_sequence_number` within its affected entity's history.
2. The logical uniqueness key is `(entity_type, entity_id, event_sequence_number)`.
3. To allocate the next number safely, the transaction locks the affected entity row, determines the next sequence number and inserts the event before commit.
4. For a lifecycle transition, state update, `state_version` increment and TASK_EVENT insertion occur in one transaction.
5. For entity creation, entity insertion and the creation TASK_EVENT occur in one transaction.
6. Significant non-transition events are appended to the same sequence without changing the entity's `state_version`.
7. A uniqueness constraint on the logical sequence key is a final duplicate guard; it does not replace transaction-level sequence allocation.
8. An incomplete transaction must not leave the entity changed without its corresponding event, or an event recorded without the associated successful state change.
9. Event records are append-only. Corrections are represented by new corrective records with traceability to the corrected fact; existing events are not silently rewritten or deleted.

The exact locking syntax, indexes, transaction isolation requirements, retry behavior and idempotency uniqueness scope remain coordinated with TD-007 and the physical data design in TD-002.

## 7. Relationship and integrity rules

1. Every TASK_EVENT identifies exactly one affected entity using the normative `entity_type` and `entity_id` pair.
2. The specialized child FK, when present, must match `entity_id` and the selected `entity_type`; no other child FK may be populated.
3. `task_id` is always present. For child events, the affected entity must belong to that TASK through the actual permitted parentage: TASK_STAGE → TASK; TASK_OPERATION → TASK directly or through exactly one TASK_STAGE; TASK_ATTEMPT → TASK_OPERATION → TASK, with TASK_STAGE present only when the operation is staged. A TASK_OPERATION cannot simultaneously have both parent forms.
4. TASK_EVENT does not create a second parent hierarchy or change the ownership of TASK_STAGE, TASK_OPERATION or TASK_ATTEMPT.
5. Event sequence is scoped to the affected entity, not globally across all TASK_EVENT records.
6. Correlation and causation are distinct: `correlation_id` groups a process; `causation_id` identifies a direct causal event.
7. `idempotency_key` on TASK_EVENT remains distinct from TASK registration idempotency (`registration_idempotency_key`).
8. The event's initiator is not inferred from the current entity owner, responsible party or executor.
9. Current entity state is a current projection; TASK_EVENT remains the authoritative append-only history.
10. No separate competing event histories are introduced for TASK, TASK_STAGE, TASK_OPERATION or TASK_ATTEMPT.

## 8. Deliberately excluded from this record

The following are not duplicated as TASK_EVENT fields:
- separate `event_type_id` alongside `event_type`;
- separate `event_source_id` alongside an event-source field;
- duplicated state fields or lifecycle timestamps in the primary entity records;
- a second independent history for each principal entity;
- full copies of resource, capability, qualification, availability or execution-context registry records;
- delivery acknowledgements and external-consumer inbox state, which remain within the allocated event-exchange/integration scope;
- arbitrary unstructured payloads that duplicate normative event fields or bypass governed references.

Supporting delivery/inbox records, event publication and consumer acknowledgement are not fully designed by this document. Their ownership and contracts must be resolved against TD-006 and TD-007 without weakening the local authoritative TASK_EVENT transaction.

## 9. Open physical and integration details

The logical model and event semantics above are agreed. The following remain open for subsequent technical design and do not invalidate the logical agreement:

1. Exact SQL data types and physical FK definitions.
2. Physical enforcement of `entity_type`/FK/`entity_id` correspondence and child-to-parent TASK ownership for both permitted TASK_OPERATION parentage forms (direct TASK parent or TASK_STAGE parent), including TASK_ATTEMPT ancestry and appropriate composite-FK or other database mechanisms.
3. Exact index and constraint definitions for event-sequence uniqueness.
4. Transaction isolation, row-locking and sequence allocation implementation.
5. Idempotency-key scope, uniqueness and conflict response, coordinated with TD-007.
6. Event-type and reason-code vocabularies and governance.
7. Whether and how event payload extensions are required without duplicating normative fields.
8. TASK_EVENT_INBOX ownership and detailed schema under the TD-006/TD-007 boundary.
9. Evidence references and their relationship to TASK_ARTIFACT.
10. Physical retention, privacy and deletion controls under TD-009.

## 10. Completion boundary

The logical TASK_EVENT field model, affected-entity identification, event sequencing and three event-state cases are recorded as agreed at the working technical-design level within TD-003.

This does not complete all TD-003 supporting records (TASK_ARTIFACT, TASK_DELIVERY and TASK_FEEDBACK), does not close the overall TD-003 document, and does not establish physical database implementation, SQL migration, testing or deployment. Related transaction, delivery, inbox and registry integration work remains allocated to the corresponding TD documents.


## 11. Revision history

| Version | Date | Status | Changes |
|---|---|---|---|
| 0.1.1 | 2026-12-18 | WORKING DRAFT — USER-AGREED | Updated normative references to ORC-001 v0.2.3 and Transition Contract v0.2.1; aligned TASK_EVENT ancestry and integrity rules with optional TASK_STAGE and the two permitted TASK_OPERATION parentage forms; clarified TASK_ATTEMPT ancestry and retained physical enforcement as an open design detail. |
| 0.1.0 | 2026-12-17 | USER-AGREED WORKING TECHNICAL DESIGN | Initial logical TASK_EVENT field model. |


---

## 10. Expanded managed entity coverage — 27 types

This amendment expands the earlier four-core-entity field model to the 27 managed entity types in TASK EVENT AND CONTROL INTEGRITY ARCHITECTURE v0.2.0:

TASK, TASK_STAGE, TASK_OPERATION, TASK_ATTEMPT, TASK_ATTEMPT_EXECUTION_ITEM, EVIDENCE, EVIDENCE_ASSESSMENT, EVIDENCE_USAGE, EVIDENCE_CONFLICT, RECOVERY, INTEGRITY_CHECK, QUEUED_OPERATION, INTEGRITY_INCIDENT, EVENT_INTAKE, RESOURCE_ASSIGNMENT, RESULT_REVIEW, CONFLICT, DECISION, IMPLEMENTATION, IMPLEMENTATION_ATTEMPT, VERIFICATION, RESOLUTION_CHAIN, DECISION_REOPENING, TASK_DELIVERY, TASK_FEEDBACK, TASK_DELIVERY_ATTEMPT, TASK_DELIVERY_CONFIRMATION.

TASK_ARTIFACT remains outside this registry and uses its specialized artifact/storage history. RECOVERY HISTORY and INTEGRITY CHECK HISTORY are not additional entity types. The independent control log is not an alternative entity-state history.

This is an expanded logical field-model baseline. Entity-specific field completeness and exact database constraints must be finalized in the corresponding entity field models.

## 11. Common logical event record — 24 fields

1. task_event_id
2. event_type
3. entity_type
4. entity_id
5. global_sequence
6. entity_sequence
7. entity_record_version_before
8. entity_record_version_after
9. entity_state_version_before
10. entity_state_version_after
11. event_schema_version
12. change_set
13. event_actor_type
14. event_actor_id
15. event_reason
16. event_source
17. correlation_id
18. causation_event_id
19. transaction_id
20. occurred_at
21. recorded_at
22. event_hash
23. previous_entity_event_hash
24. event_catalog_version

Always required: task_event_id, event_type, entity_type, entity_id, global_sequence, entity_sequence, event_schema_version, change_set, event_actor_type, event_source, recorded_at, event_hash, event_catalog_version.

Conditional: entity record version before/after when the entity supports record_version; entity state version before/after when it has versioned state; event_actor_id where actor has an ID; event_reason for significant management/correction/authorization/restriction actions; correlation_id where the event belongs to a tracked chain or incident; causation_event_id when caused by another event; transaction_id for events in one atomic internal transaction; occurred_at when a separate factual occurrence time is known.

The first event for an entity requires a defined genesis representation for previous_entity_event_hash. Until that convention is specified, a non-existent previous hash must not be fabricated.

## 12. Change-set requirements

The change_set is structured data, not an unstructured narrative or full-record snapshot. It identifies:
- changed entity and change type;
- changed fields;
- prior and new values where applicable;
- entity record and state versions before/after where applicable;
- basis/authorization references for significant actions;
- supporting evidence/material references where the process requires them.

For initial registration, previous values are absent. For correction, the original value and the correction basis remain traceable. Secrets and protected credentials are never stored in clear text in the event.

A domain-specific event that already describes a state transition carries the state change in the same change_set. Do not create a duplicate STATE_TRANSITIONED event for the same change. ENTITY_UPDATED is not duplicated where the domain event already describes the same data change.

## 13. Delivery entity event applicability

### 13.1 TASK_DELIVERY

Applicable universal events: ENTITY_REGISTERED, ENTITY_UPDATED, STATE_TRANSITIONED, RELATIONSHIP_ADDED, RELATIONSHIP_REMOVED, CORRECTION_REGISTERED and ENTITY_ARCHIVED, only when the corresponding action actually occurs and is permitted.

Domain events:
DELIVERY_PREPARED, DELIVERY_DISPATCHED, DELIVERY_IN_TRANSIT, DELIVERY_RECEIVED, DELIVERY_ACKNOWLEDGED, DELIVERY_FAILED, DELIVERY_OUTCOME_UNKNOWN, DELIVERY_CANCELLED, DELIVERY_ROUTE_CHANGED, DELIVERY_MANIFEST_AMENDED.

DELIVERY_RECEIVED requires sufficient evidence that all mandatory manifest items have been received. DELIVERY_ACKNOWLEDGED requires valid recipient confirmation for the whole mandatory scope. Partial receipt is not overall receipt/acknowledgment. A recipient change creates a new TASK_DELIVERY. A technical route change is event-recorded only when recipient and authority/security conditions remain unchanged.

### 13.2 TASK_DELIVERY_ATTEMPT

Applicable universal events as above, subject to actual changes and archive policy.

Domain events:
DELIVERY_ATTEMPT_DISPATCHED, DELIVERY_ATTEMPT_IN_TRANSIT, DELIVERY_ATTEMPT_DELIVERED, DELIVERY_ATTEMPT_FAILED, DELIVERY_ATTEMPT_OUTCOME_UNKNOWN, DELIVERY_ATTEMPT_CANCELLED.

A failed attempt does not automatically fail its parent TASK_DELIVERY. No response alone does not establish FAILED. A retry is a new attempt record and new ENTITY_REGISTERED event.

### 13.3 TASK_DELIVERY_CONFIRMATION

Applicable universal events as above, subject to actual changes and archive policy.

Domain events:
DELIVERY_CONFIRMATION_VALIDATION_STARTED, DELIVERY_CONFIRMATION_VALIDATED, DELIVERY_CONFIRMATION_REJECTED, DELIVERY_CONFIRMATION_DISPUTED, DELIVERY_CONFIRMATION_WITHDRAWN.

Registration of the external confirmation uses ENTITY_REGISTERED. A received confirmation is not trusted merely because it was registered. VALIDATED records a checked confirmation; REJECTED means the confirmation cannot substantiate its claim, not that delivery did not occur. DISPUTED preserves a challenge; WITHDRAWN preserves the original record and history.

## 14. Versioning and transaction rules

Managed entity records use record_version BIGINT and schema_version; entities with lifecycle state use state_version BIGINT. record_version increments once per successful transaction changing the record. state_version increments only on lifecycle transition. If both data and state change, both versions increment atomically.

Each changed entity receives its own TASK_EVENT. Events in one internal transaction share transaction_id. One event always identifies one entity. External actions are not presumed to share the internal transaction; intent, response, correlation and reconciliation are separately registered.

## 15. Status and remaining work

This v0.2.0 model expands the event structure and delivery applicability. It does not yet provide a fully enumerated 27-by-universal-and-domain event matrix for every entity. The event-to-entity mapping for the other 24 types must be completed from their own lifecycle and field models before the catalogue is declared fully closed. Genesis hash representation, precise event catalog versioning and physical constraints remain technical-design matters.
