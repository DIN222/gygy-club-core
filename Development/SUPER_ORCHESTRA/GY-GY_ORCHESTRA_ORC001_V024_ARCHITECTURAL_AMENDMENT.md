# GY-GY ORCHESTRA — ORC-001 v0.2.4 ARCHITECTURAL AMENDMENT

**Document ID:** TD-003-ARCH-ORC-001-AM-001  
**Version:** 0.1.0  
**Date:** 2026-12-19  
**Status:** USER-AGREED ARCHITECTURAL AMENDMENT — NORMATIVE DOCUMENT SYNCHRONIZATION PENDING

## 1. Purpose and status

This amendment consolidates the user-agreed architectural results developed after the ORC-001 v0.2.4 draft checkpoint preserved in DRAGA1 §68. It is the controlled architectural basis for subsequent revisions of ORC-001 and related technical models. It is not a physical database schema, SQL migration, implementation specification, or evidence that mechanisms have been implemented, tested or deployed. Physical storage, external transaction boundaries, cryptographic implementation, backup parameters and deployment remain technical-design matters.

The original DRAGA1 §68 checkpoint remains a historical control point. This amendment supplements it and does not erase its audit findings.

## 2. Core task and execution model

TASK_STAGE is optional and belongs to exactly one TASK. TASK_OPERATION belongs directly to exactly one TASK or exactly one TASK_STAGE. A TASK may contain direct operations, stages containing operations, or a mixed structure. Stage sequence is planned order, not a dependency. Dependencies are explicit and cycles are prohibited.

TASK_ATTEMPT represents one attempt to execute a defined scope: a whole TASK, one TASK_STAGE, one TASK_OPERATION, or a defined set of stages and/or operations within one TASK. Every attempt has required task_id and scope_type/scope_id. Its complete initial scope, required elements, dependencies, permitted alternatives and applicable conditions are captured in an immutable execution_snapshot. It is not restricted to one TASK_OPERATION. A retry is a new TASK_ATTEMPT with a new ID. Scope amendments are versioned, justified and authorized; they do not rewrite the initial snapshot.

TASK_ATTEMPT_EXECUTION_ITEM records one actual execution episode of one original TASK_STAGE or TASK_OPERATION within one TASK_ATTEMPT. One item represents one episode for one source object. A repeated episode receives a new ID and sequence. parent_execution_item_id represents execution hierarchy; previous_execution_item_id links a preceding episode for the same source object; attempt_execution_sequence orders episodes within the attempt and source object. These relationships are distinct; hierarchy is not dependency. An operation item may be nested under a stage item only where the source operation belongs to that stage. Cycles and duplicate episode identities are prohibited. Source type, ID, record version, schema version and snapshot reference identify the exact source context. Actual execution facts, interruptions, late results and corrections are appended; original source object and initial membership are not rewritten.

RESOURCE_ASSIGNMENT is a record of assignment, not proof that the resource was available, qualified at execution time or actually participated. TASK_ATTEMPT and EXECUTION_ITEM record actual execution context and participation. Discrepancies are preserved and reviewed, not corrected retroactively by assumption.

## 3. Result semantics and propagation

Lifecycle state, actual execution result, result-processing status, evidence assessment, result assessment, result references/materials, delivery result and recipient feedback are distinct.

For TASK_OPERATION, result_status denotes result-processing status; it is not the operation lifecycle state or actual execution result.

Result responsibility is layered: EXECUTION_ITEM records the actual episode result; TASK_ATTEMPT establishes the result of the entire attempt scope; TASK_OPERATION establishes its own operation result and result-processing status; TASK_STAGE establishes its own stage result and assessment; TASK establishes the overall task result and assessment.

A lower-level success is input to, not an automatic state transition or success of, its parent. A review or correction at a lower level triggers assessment of affected parents; it does not rewrite parent results automatically. TASK_ATTEMPT outcome considers mandatory elements, dependencies, permitted alternatives, evidence sufficiency and the initial snapshot plus authorized amendments. PARTIALLY_COMPLETED is a result characteristic, not a lifecycle state. Uncertainty about a mandatory element prevents declaring the whole attempt successful where the mandatory result cannot be established. Execution completion, result establishment, result assessment and closure are separate.

## 4. TASK_EVENT — authoritative entity history

TASK_EVENT is the single authoritative append-only event history for the managed entity types below. Each event identifies exactly one changed entity. A multi-entity internal transaction creates one event per changed entity and links those events with a common transaction_id. A successful entity change and its TASK_EVENT registration are atomic within the applicable internal transaction boundary. External actions require intent registration, correlation, confirmation/reconciliation and explicit uncertainty handling; no shared transaction with an external system is assumed.

### 4.1 Current managed entity type registry — 27 types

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

TASK_ARTIFACT is outside this TASK_EVENT entity registry. Its content versions, storage instances, integrity, access rights, retention and lawful deletion are managed by its specialized artifact/storage history, not as an alternative TASK_EVENT entity-state history. RECOVERY HISTORY and INTEGRITY CHECK HISTORY are histories of RECOVERY and INTEGRITY_CHECK, not additional entity types. The independent control log stores integrity checkpoints and control facts; it is not an alternative entity-state journal.

### 4.2 Common TASK_EVENT record

The common logical structure contains: task_event_id, event_type, entity_type, entity_id, global_sequence, entity_sequence, entity_record_version_before, entity_record_version_after, entity_state_version_before, entity_state_version_after, event_schema_version, change_set, event_actor_type, event_actor_id, event_reason, event_source, correlation_id, causation_event_id, transaction_id, occurred_at, recorded_at, event_hash, previous_entity_event_hash, event_catalog_version.

Always required: event ID/type, entity type/ID, global and entity sequence, event schema version, change set, actor type, event source, recorded time, event hash and event catalog version. Record-version before/after are required where the entity has record_version. State-version before/after are required where it has versioned state. Actor ID is conditional on an identified actor. Event reason is mandatory for management, correction, authorization, restriction and other significant actions. Correlation ID is required where the event belongs to a tracked delivery, incident, recovery or resolution chain. Causation event ID, transaction ID and occurred_at are conditional on causal, transactional and externally observed facts. The first event's previous hash requires an explicitly defined genesis representation; it must not be fabricated.

### 4.3 Event semantics and versions

Universal event types: ENTITY_REGISTERED, ENTITY_UPDATED, STATE_TRANSITIONED, RELATIONSHIP_ADDED, RELATIONSHIP_REMOVED, CORRECTION_REGISTERED, ENTITY_ARCHIVED.

A domain-specific event that already describes a state transition carries the state change in its change_set; no duplicate STATE_TRANSITIONED is created for the same change. ENTITY_UPDATED is not duplicated when a domain event already describes the same data change. Relationship events are for independently managed relationships, not every foreign-key update. Archiving is not a lifecycle state or physical deletion.

For every managed entity, record_version BIGINT increments once per successful transaction changing that entity; state_version BIGINT increments only on lifecycle transition. If both data and state change, both versions increment atomically. schema_version identifies the entity structure; event_schema_version identifies the event structure; event_catalog_version identifies event types, combinations and conditions. These are independent. Optimistic locking uses record_version. Entity and global event sequences have distinct meanings and must be concurrency-safe and non-reusable.

## 5. TASK_ARTIFACT

TASK_ARTIFACT represents one logically independent material. A set of materials uses separate artifact records and relationships; one material may be reused without duplicating logical identity. Separate logical artifact identity, immutable content versions, physical storage instances, provenance, ownership, consent, usage rights, confidentiality and retention metadata, and links to tasks, stages, operations, attempts, execution items, evidence and deliveries.

Copying a file to another storage location does not create a new logical artifact or content version. Changing content creates a new content version. A backup copy is not an alternative source of truth. Divergent copies require integrity assessment. Temporary unavailability, withdrawal of permission, lawful deletion and irreversible loss are different cases. Legal requirements prevail over content preservation. Where lawful, retain only permitted metadata/history and assess affected EVIDENCE and procedures; never substitute assumptions for missing facts.

## 6. TASK_DELIVERY

One TASK_DELIVERY is one logical transfer to one recipient through one agreed logical route. Multiple materials may be included. Different recipients require separate deliveries; changing recipient creates a new TASK_DELIVERY. The parent owns overall lifecycle, immutable initial manifest, route context and aggregate delivery result, not the detailed history of every send attempt or external confirmation.

### 6.1 Manifest

The initial manifest is immutable after first dispatch. Before first dispatch, preparation changes are recorded and versioned. After dispatch, additions or other permitted scope changes are separately identified, versioned manifest amendments with hash, basis, initiator, authorization and effective time. Original manifest and hash remain available. Each item identifies a specific TASK_ARTIFACT and content version, expected hash, mandatory/optional status and delivery progress. Existing items and history are not rewritten when an amendment adds items. Changes to mandatory status require separate basis and authorization.

A technical route may change within the same delivery only if recipient and applicable authority/security conditions remain unchanged; the change is recorded. Recipient change requires a new delivery.

### 6.2 Supporting records

TASK_DELIVERY_ATTEMPT is one concrete send attempt, with own ID, lifecycle, result, idempotency key, external delivery reference, timestamps and history. TASK_DELIVERY_CONFIRMATION is one concrete external confirmation, with own ID, source/provenance, external identity, applicable attempt and manifest item references, timestamps, lifecycle and history.

TASK_DELIVERY_ACCEPTANCE is not created as a separate entity. Substantive acceptance is performed through VERIFICATION against the exact delivered manifest/version and acceptance criteria. TASK_FEEDBACK stores recipient comments and does not replace verification. RESULT_REVIEW handles review of an established result.

### 6.3 TASK_DELIVERY lifecycle

States: PREPARED, DISPATCHED, IN_TRANSIT, DELIVERED, ACKNOWLEDGED, FAILED, OUTCOME_UNKNOWN, CANCELLED.

Transitions:
- PREPARED → DISPATCHED, CANCELLED.
- DISPATCHED → IN_TRANSIT, DELIVERED, FAILED, OUTCOME_UNKNOWN, CANCELLED.
- IN_TRANSIT → DELIVERED, FAILED, OUTCOME_UNKNOWN, CANCELLED.
- OUTCOME_UNKNOWN → IN_TRANSIT, DELIVERED, ACKNOWLEDGED, FAILED, CANCELLED.
- DELIVERED → ACKNOWLEDGED.

DELIVERED means all mandatory manifest items are established as delivered. ACKNOWLEDGED means valid recipient confirmation for the whole mandatory scope. Partial receipt cannot establish overall DELIVERED or ACKNOWLEDGED. Optional items may remain undelivered without blocking full delivery where the mandatory objective is met.

FAILED means the mandatory delivery objective is established as unattainable and no further attempt is planned/permitted. Failure of one attempt does not automatically fail the parent. OUTCOME_UNKNOWN is not failure. CANCELLED requires valid termination and evidence that transfer cannot continue. Closed states are not reopened; later contradictory information initiates review and a new event/procedure.

### 6.4 Result separate from lifecycle

Aggregate result characteristics: FULLY_DELIVERED, PARTIALLY_DELIVERED, NOT_DELIVERED, DELIVERY_OUTCOME_UNKNOWN. Each manifest item has its own result/progress. The overall result is derived from mandatory scope, item outcomes, attempts and validated confirmations. Optional item failure does not block FULLY_DELIVERED when all mandatory items are delivered. Material uncertainty about mandatory items prevents a full-delivery conclusion. A partial result can coexist with FAILED or CANCELLED. Delivery/receipt is not substantive acceptance.

### 6.5 TASK_DELIVERY_ATTEMPT lifecycle

States: CREATED, DISPATCHED, IN_TRANSIT, DELIVERED, FAILED, OUTCOME_UNKNOWN, CANCELLED.

Transitions:
- CREATED → DISPATCHED, CANCELLED.
- DISPATCHED → IN_TRANSIT, DELIVERED, FAILED, OUTCOME_UNKNOWN, CANCELLED.
- IN_TRANSIT → DELIVERED, FAILED, OUTCOME_UNKNOWN.
- OUTCOME_UNKNOWN → DELIVERED, FAILED, CANCELLED.

Direct DISPATCHED → DELIVERED is permitted where reliable evidence establishes receipt without an intermediate transport state. No response alone is not FAILED. CANCELLED requires confirmed termination and no possibility of continuation. Terminal attempts are not reopened; another send is a new attempt.

### 6.6 TASK_DELIVERY_CONFIRMATION lifecycle

States: REGISTERED, UNDER_VALIDATION, VALIDATED, REJECTED, DISPUTED, WITHDRAWN.

Transitions:
- REGISTERED → UNDER_VALIDATION, WITHDRAWN.
- UNDER_VALIDATION → VALIDATED, REJECTED, DISPUTED.
- VALIDATED → DISPUTED, WITHDRAWN.
- REJECTED → DISPUTED, WITHDRAWN.
- DISPUTED → VALIDATED, REJECTED, WITHDRAWN.

REGISTERED means received and stored, not trusted. VALIDATED means provenance, authenticity and applicability have been checked. REJECTED means the confirmation cannot substantiate the claimed fact; it does not prove delivery did not occur. DISPUTED is an explicit lifecycle state preserving the challenge without erasing original confirmation or assessment. WITHDRAWN preserves original record and usage history. Re-assessment is a new check/assessment, not rewriting the earlier assessment. Multiple confirmations are not automatically independent if they share a source. Conflicts are not resolved by recency, authority label or majority.

### 6.7 Delivery events

TASK_DELIVERY: DELIVERY_PREPARED, DELIVERY_DISPATCHED, DELIVERY_IN_TRANSIT, DELIVERY_RECEIVED, DELIVERY_ACKNOWLEDGED, DELIVERY_FAILED, DELIVERY_OUTCOME_UNKNOWN, DELIVERY_CANCELLED, DELIVERY_ROUTE_CHANGED, DELIVERY_MANIFEST_AMENDED.

TASK_DELIVERY_ATTEMPT: DELIVERY_ATTEMPT_DISPATCHED, DELIVERY_ATTEMPT_IN_TRANSIT, DELIVERY_ATTEMPT_DELIVERED, DELIVERY_ATTEMPT_FAILED, DELIVERY_ATTEMPT_OUTCOME_UNKNOWN, DELIVERY_ATTEMPT_CANCELLED.

TASK_DELIVERY_CONFIRMATION: DELIVERY_CONFIRMATION_VALIDATION_STARTED, DELIVERY_CONFIRMATION_VALIDATED, DELIVERY_CONFIRMATION_REJECTED, DELIVERY_CONFIRMATION_DISPUTED, DELIVERY_CONFIRMATION_WITHDRAWN.

Initial creation uses ENTITY_REGISTERED; no redundant domain-specific registered event is created. Domain events that capture a state transition include the state change in change_set; no duplicate STATE_TRANSITIONED is emitted.

### 6.8 Archive and late evidence

Archiving is not lifecycle state and does not delete records, links, event history, manifest versions, attempts or confirmations. Active transfers and unresolved mandatory attempts/contradictions must not be archived as normally completed. Archiving does not prohibit late confirmation intake.

Late confirmation after archival is linked to the original delivery and attempt, registered as a new record/event and assessed. It may trigger controlled review of the aggregate result. Archival is not automatically undone. Technical late-event intake and archival read/write boundaries remain open.

## 7. Common history rules

All TASK_EVENT-managed entities use unique non-reused IDs, record_version BIGINT, schema_version, own immutable registered_at (TIMESTAMPTZ UTC), state_version BIGINT where they have lifecycle state, updated_at and actor attribution as appropriate, append-only event history, corrections rather than retroactive rewriting, archival without breaking links, and no ordinary physical deletion. Parent and child states do not propagate automatically.

## 8. Open technical design matters

Open: physical normalization of manifest versions/items/amendments; atomic manifest amendment and per-item outcome registration; confirmation provenance/cryptographic validation; idempotency/reconciliation across external providers; safe sequence allocation and locking; genesis representation for previous_entity_event_hash; archival late-event intake; retention and lawful deletion details; exact field types/constraints; concrete RPO/RTO and backup parameters.

## 9. Synchronization boundary

This amendment is the consolidated user-agreed architectural basis for these topics. It requires synchronization into ORC-001, Transition Contract, TASK_EVENT architecture/catalogue and individual field models. Older published documents remain historical published baselines until controlled revisions are completed and reviewed. No implementation, Supabase modification, SQL migration, code change or deployment is implied.
