# GY-GY ORCHESTRA — TASK_ATTEMPT_EXECUTION_ITEM FIELD MODEL

**Document ID:** TD-003-WM-EXI-001  
**Version:** 0.1.0  
**Date:** 2026-12-19  
**Status:** USER-AGREED LOGICAL TECHNICAL DESIGN — FIELD AUDIT PENDING  
**Parent:** ORC-001 — Task Management  
**Related:** TASK_ATTEMPT FIELD MODEL; TASK_EVENT; RESOURCE_ASSIGNMENT; TASK_ARTIFACT; EVIDENCE.

## 1. Purpose and boundaries

TASK_ATTEMPT_EXECUTION_ITEM records one actual execution episode of one original TASK_STAGE or TASK_OPERATION within one TASK_ATTEMPT. It records actual execution, not the initial plan, resource assignment or aggregate attempt result. A repeated episode receives a new ID. One item cannot represent multiple episodes or multiple source objects.

## 2. Logical fields

### 2.1 Identity and source object

| Field | Requirement | Meaning |
|---|---|---|
| execution_item_id | Required | Unique item ID |
| task_id | Required | Task context |
| task_attempt_id | Required | Parent attempt |
| source_entity_type | Required | TASK_STAGE or TASK_OPERATION |
| source_entity_id | Required | Exact source object |
| source_record_version | Required | Source record version used |
| source_schema_version | Required | Source schema version |
| source_snapshot_ref | Required | Immutable source snapshot reference |
| parent_execution_item_id | Conditional | Execution hierarchy parent |
| previous_execution_item_id | Conditional | Previous episode for same source object |
| attempt_execution_sequence | Required | Non-reused sequence within attempt and source object |

### 2.2 Execution context and alternatives

| Field | Requirement | Meaning |
|---|---|---|
| execution_context_version | Required | Version of execution context |
| execution_context | Conditional | Environment and context |
| execution_conditions | Required | Conditions/constraints applicable to this episode |
| selected_alternative_ref | Conditional | Authorized alternative selected |
| execution_mode | Required | Selected execution mode |
| executor_type | Required | Expected executor category |
| executor_id | Conditional | Expected executor identity |
| resource_assignment_ref | Conditional | Assignment record reference |
| actual_executor_type | Conditional | Actual executor category |
| actual_executor_id | Conditional | Actual executor identity |
| execution_parameters | Conditional | Actual parameters |

Expected executor and actual executor are distinct. RESOURCE_ASSIGNMENT does not prove actual participation.

### 2.3 Lifecycle and timestamps

| Field | Requirement | Meaning |
|---|---|---|
| execution_item_status | Required | Item lifecycle |
| state_version | Required | BIGINT |
| state_updated_at | Required | Last state transition |
| registered_at | Required | Own immutable registration time |
| actual_start_at | Conditional | Actual start |
| interrupted_at | Conditional | Interruption time |
| timeout_at | Conditional | Timeout time |
| actual_end_at | Conditional | Actual end |
| actual_duration | Conditional | Actual duration |
| actual_effort | Conditional | Actual effort |
| result_established_at | Conditional | Time result established |

Lifecycle: CREATED, RUNNING, INTERRUPTED, TIMED_OUT, OUTCOME_UNKNOWN, SUCCEEDED, FAILED, CANCELLED.

### 2.4 Results and evidence references

| Field | Requirement | Meaning |
|---|---|---|
| execution_result | Conditional | Actual episode outcome |
| evidence_assessment | Conditional | Evidence sufficiency/validity assessment reference or structured outcome |
| result_assessment | Conditional | Assessment against applicable criteria |
| result_reference_set | Conditional | References to result records/materials |
| execution_evidence_reference_set | Conditional | References to supporting EVIDENCE |
| correction_reference_set | Conditional | Links to later corrections/reviews |

Execution result, evidence assessment and result assessment are separate. A result is not established by a status alone.

### 2.5 Record control and audit

| Field | Requirement | Meaning |
|---|---|---|
| record_version | Required | BIGINT record version |
| schema_version | Required | Entity structure version |
| updated_at | Required | Last update |
| created_by | Required | Creator/registrant |
| updated_by | Conditional | Last updater |
| archived_at | Conditional | Archive time |
| metadata | Conditional | Non-authoritative extension metadata |

## 3. Relationships and integrity constraints

1. The source entity must exist and its type must match source_entity_type.
2. The source object must belong to the initial or authorized amended scope of the parent TASK_ATTEMPT.
3. task_id must match the task context of the parent attempt and source object.
4. attempt_execution_sequence is unique within the attempt and source object; it is monotonic, never reused and allocated atomically.
5. previous_execution_item_id, when present, references an earlier episode for the same source object and same attempt.
6. parent_execution_item_id, when present, must match the source hierarchy. An operation item may be a child of a stage item only if that operation belongs to that stage.
7. Parent hierarchy must be acyclic. Hierarchy is not a dependency.
8. Parallel episodes require explicit permission and safe concurrency/idempotency controls.
9. Source snapshots identify exact source ID, record/schema version and immutable snapshot reference; if the exact historical version cannot be retrieved, register an integrity/completeness issue rather than reconstructing by assumption.
10. After registration, the original source object and membership are preserved. Actual start, interruption, completion, result and correction are appended through events.
11. Archiving does not break source links, attempt links, evidence links or late-result processing. An active execution item cannot be archived as completed.

## 4. Lifecycle transition rules

- CREATED → RUNNING, FAILED, CANCELLED.
- RUNNING → SUCCEEDED, FAILED, INTERRUPTED, TIMED_OUT, OUTCOME_UNKNOWN.
- TIMED_OUT → SUCCEEDED, FAILED, OUTCOME_UNKNOWN.
- OUTCOME_UNKNOWN → SUCCEEDED, FAILED, CANCELLED.
- INTERRUPTED is not returned to RUNNING. Continuation is a new item linked by previous_execution_item_id.
- Direct CREATED → RUNNING is permitted where actual start is confirmed and the reason is recorded.
- TIMED_OUT is not FAILED. OUTCOME_UNKNOWN is not FAILED, CANCELLED or INTERRUPTED.
- CANCELLED requires confirmed termination and no possibility of resumption. Lack of response alone is insufficient.
- Late results attach to the original item and create new events; they do not create a false new episode.
- Contradictory evidence is retained and not resolved by recency, count or authority alone.
- Closed terminal items are not reopened. Review/correction is separate.

## 5. Version and event rules

record_version BIGINT, state_version BIGINT, schema_version and registered_at are required. record_version increments once per successful transaction changing the record; state_version increments only on lifecycle transition. Every successful change is recorded in TASK_EVENT. A state transition and its event are atomic within the internal transaction boundary.

This model is logical. Physical snapshot storage, parallel sequence allocation, SQL constraints and implementation remain open.
