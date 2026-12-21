# GY-GY ORCHESTRA — TASK_ATTEMPT_EXECUTION_ITEM FIELD MODEL

**Document ID:** TD-003-WM-EXI-001  
**Version:** 0.1.2  
**Date:** 2026-12-21  
**Status:** APPROVED WORKING FIELD MODEL — LOGICAL CROSS-MODEL CONSOLIDATION  
**Parent:** TD-003 — Task and Execution Data Architecture  
**Normative sources:** ORC-001 TASK MANAGEMENT SPECIFICATION v0.2.7; TRANSITION CONTRACT v0.2.5  
**Related models:** TASK_ATTEMPT FIELD MODEL v0.2.2; TASK_OPERATION FIELD MODEL v0.1.4; TASK_EVENT; RESOURCE_ASSIGNMENT; TASK_ARTIFACT; EVIDENCE.

---

## 1. Purpose and boundaries

TASK_ATTEMPT_EXECUTION_ITEM records one actual execution episode of one original TASK_STAGE or TASK_OPERATION within one TASK_ATTEMPT.

One item represents exactly one episode of exactly one source object. A repeated episode receives a new execution_item_id and a new sequence value. One TASK_ATTEMPT may contain multiple execution items and may cover multiple stages and operations.

The item records actual execution, not the initial attempt plan, resource assignment or aggregate attempt result. It is not a separate TASK_ATTEMPT and does not create a new attempt when an episode is resumed or repeated.

## 2. Logical fields

The logical record contains **47 fields**.

### 2.1 Identity, source object and attempt-scope binding

| Field | Logical type | Requirement | Meaning |
|---|---|---|---|
| `execution_item_id` | UUID v7 | Required | Unique item ID; immutable and never reused. |
| `task_id` | TASK reference / FK | Required | TASK context; must match the parent attempt and source object. |
| `task_attempt_id` | TASK_ATTEMPT reference / FK | Required | Parent attempt. |
| `source_entity_type` | Managed reference | Required | Exact source type: TASK_STAGE or TASK_OPERATION. |
| `source_entity_id` | Entity reference | Required | Exact source object ID corresponding to source_entity_type. |
| `source_record_version` | BIGINT | Required | Exact source record version used for this episode. |
| `source_schema_version` | Schema version identifier | Required | Exact source schema version used for this episode. |
| `source_snapshot_ref` | Immutable snapshot reference | Required | Reference to the exact source snapshot used for the episode. |
| `attempt_scope_version` | BIGINT | Required | The current_scope_version of the parent TASK_ATTEMPT against which this execution item was registered. It is immutable for this episode and is not execution_context_version. |
| `parent_execution_item_id` | TASK_ATTEMPT_EXECUTION_ITEM self-reference | Conditional | Structural parent episode. For a TASK_OPERATION episode, may reference the corresponding TASK_STAGE episode only when the source hierarchy matches. |
| `previous_execution_item_id` | TASK_ATTEMPT_EXECUTION_ITEM self-reference | Conditional | Previous episode of the same source object within the same attempt. It is not the structural parent. |
| `attempt_execution_sequence` | Positive INTEGER | Required | Non-reused episode sequence, unique within the attempt and source entity type/ID. |

### 2.2 Execution context, conditions and executor

| Field | Logical type | Requirement | Meaning |
|---|---|---|---|
| `execution_context_version` | Version identifier | Required | Version of the execution context applicable to this episode; distinct from attempt_scope_version. |
| `execution_context` | Structured data/reference | Conditional | Actual environment and execution context for this episode. |
| `execution_conditions` | Structured condition set | Required | Conditions and constraints applicable to this episode. |
| `selected_alternative_ref` | Controlled reference | Conditional | Authorized alternative selected from those permitted by the attempt snapshot or a valid scope amendment. |
| `execution_mode` | Managed reference | Required | Actual execution mode selected for this episode. |
| `executor_type` | Managed reference | Required | Expected executor category for this episode. |
| `executor_id` | Subject/executor reference | Conditional | Expected executor identity, where applicable. |
| `resource_assignment_ref` | RESOURCE_ASSIGNMENT reference | Conditional | Reference to the relevant task-specific assignment record; does not prove actual participation. |
| `actual_executor_type` | Managed reference | Conditional | Actual executor category established by evidence. |
| `actual_executor_id` | Subject/executor reference | Conditional | Actual executor identity established by evidence. |
| `execution_parameters` | Structured data | Conditional | Actual episode-specific parameters and measurements. |

Expected executor and actual executor are distinct. RESOURCE_ASSIGNMENT is not proof of actual participation. Any discrepancy is preserved and assessed, not silently backfilled.

### 2.3 Lifecycle and timestamps

| Field | Logical type | Requirement | Meaning |
|---|---|---|---|
| `execution_item_status` | Contract-governed state reference | Required | Item lifecycle: CREATED, RUNNING, INTERRUPTED, TIMED_OUT, OUTCOME_UNKNOWN, SUCCEEDED, FAILED or CANCELLED. |
| `state_version` | BIGINT | Required | Initial value 1; increments only on a successful lifecycle transition. |
| `state_updated_at` | TIMESTAMPTZ UTC | Required | Time of the latest successful state transition. |
| `registered_at` | TIMESTAMPTZ UTC | Required | Immutable registration time of this item in ORCHESTRA; not inherited from TASK_ATTEMPT. |
| `actual_start_at` | TIMESTAMPTZ UTC | Conditional | Actual start supported by reliable evidence. |
| `interrupted_at` | TIMESTAMPTZ UTC | Conditional | Time the episode was interrupted. |
| `timeout_at` | TIMESTAMPTZ UTC | Conditional | Time the applicable timeout condition was reached. |
| `actual_end_at` | TIMESTAMPTZ UTC | Conditional | Actual end supported by reliable evidence. |
| `actual_duration` | INTERVAL | Conditional | Actual duration of this individual episode, not the aggregate attempt duration. |
| `actual_effort` | Structured quantity + unit | Conditional | Actual effort consumed by this episode, where measurable. |
| `result_established_at` | TIMESTAMPTZ UTC | Conditional | Time the episode result was established to the required evidence standard. |

### 2.4 Results and evidence references

| Field | Logical type | Requirement | Meaning |
|---|---|---|---|
| `execution_result` | Structured result | Conditional | Actual outcome of this individual episode. |
| `evidence_assessment` | Structured assessment/reference | Conditional | Assessment of sufficiency, reliability and applicability of evidence for this episode. |
| `result_assessment` | Structured assessment/reference | Conditional | Assessment of the episode result against the applicable requirements and criteria. |
| `result_reference_set` | Structured relation set | Conditional | References to result records and materials for this episode. |
| `execution_evidence_reference_set` | Structured relation set | Conditional | References to EVIDENCE supporting this episode's execution or result. |
| `correction_reference_set` | Structured relation set | Conditional | References to later corrections or reviews; does not overwrite the original episode result or history. |

Execution result, evidence assessment and result assessment are separate. A lifecycle status alone does not establish the result.

### 2.5 Record control and audit

| Field | Logical type | Requirement | Meaning |
|---|---|---|---|
| `record_version` | BIGINT | Required | Initial value 1; increments once per successful transaction changing the record. |
| `schema_version` | Schema version identifier | Required | Entity structure version; distinct from state_version, record_version and attempt_scope_version. |
| `updated_at` | TIMESTAMPTZ UTC | Required | Time of the latest successful record change. |
| `created_by` | Identity Management subject reference | Required | Creator/registrant. |
| `updated_by` | Identity Management subject reference | Conditional | Subject/system responsible for the latest successful record change. |
| `archived_at` | TIMESTAMPTZ UTC | Conditional | Archive time; archiving does not delete history or break references. |
| `metadata` | JSONB | Conditional | Non-authoritative extension metadata; cannot override normative fields or relationships. |

## 3. Relationships and integrity constraints

1. The source entity must exist and its type must match source_entity_type.
2. The source object must belong to the exact initial or authorized amended scope version identified by task_attempt_id and attempt_scope_version.
3. task_id must match the TASK context of the parent attempt and source object.
4. attempt_scope_version must equal the parent attempt's current_scope_version at item registration. Once registered, the item's attempt_scope_version is immutable; later amendments do not rewrite it.
5. The source object must be a member of the recorded scope version. A source added by a later amendment cannot be executed under an earlier scope version.
6. source_record_version, source_schema_version and source_snapshot_ref identify the exact source version used; if it cannot be retrieved or verified, record an integrity/completeness issue rather than reconstructing by assumption.
7. attempt_execution_sequence is unique within the attempt and source entity type/ID; it is monotonic, never reused and allocated atomically.
8. previous_execution_item_id, when present, references an earlier episode for the same source object and same attempt.
9. parent_execution_item_id, when present, must match the source hierarchy. An operation item may be a child of a stage item only if that operation belongs to that stage.
10. Parent hierarchy must be acyclic. Hierarchy is not a dependency.
11. Parallel episodes require explicit permission and safe concurrency/idempotency controls.
12. One execution item represents one episode of one source object. A repeated episode receives a new ID and sequence; it is not represented by overwriting the earlier item.
13. Archiving does not break source links, attempt links, evidence links or late-result processing. An active execution item cannot be archived as completed.
14. RESOURCE_ASSIGNMENT does not establish actual participation; actual executor facts require their own evidence.
15. TASK_ATTEMPT aggregate result and metrics do not replace the episode-level facts stored here.

## 4. Lifecycle transition rules

The lifecycle is governed by TRANSITION CONTRACT v0.2.5. The state set is:

`CREATED`, `RUNNING`, `INTERRUPTED`, `TIMED_OUT`, `OUTCOME_UNKNOWN`, `SUCCEEDED`, `FAILED`, `CANCELLED`.

The applicable transition rules are:
- CREATED → RUNNING, FAILED, CANCELLED.
- RUNNING → SUCCEEDED, FAILED, INTERRUPTED, TIMED_OUT, OUTCOME_UNKNOWN.
- TIMED_OUT → SUCCEEDED, FAILED, OUTCOME_UNKNOWN.
- OUTCOME_UNKNOWN → SUCCEEDED, FAILED, CANCELLED.
- INTERRUPTED is not returned to RUNNING. Continuation is a new item linked by previous_execution_item_id.
- Direct CREATED → RUNNING is permitted where actual start is confirmed and the reason is recorded.
- TIMED_OUT is not FAILED. OUTCOME_UNKNOWN is not FAILED, CANCELLED or INTERRUPTED.
- CANCELLED requires reliable confirmation that execution either never started or has terminated and cannot resume. For an episode with OUTCOME_UNKNOWN, sufficient evidence of actual termination is required. Lack of response alone is insufficient.
- Late results attach to the original item and create new events; they do not create a false new episode.
- Contradictory evidence is retained and not resolved by recency, count or authority alone.
- Closed terminal items are not reopened. Review/correction is separate.

No automatic parent-state transition follows from an execution-item state.

## 5. Version and event rules

`record_version`, `state_version`, `schema_version`, `attempt_scope_version` and `execution_context_version` are distinct:
- record_version increments once per successful transaction changing the item record;
- state_version increments only on a successful lifecycle transition;
- schema_version identifies the entity structure;
- attempt_scope_version binds the item to the exact parent attempt scope version;
- execution_context_version identifies the execution-context version.

Every successful change is recorded in TASK_EVENT. A state transition and its corresponding event are atomic within the internal transaction boundary. registered_at is this item's own immutable registration time.

## 6. Completion boundary

This document defines the consolidated 47-field logical model for TASK_ATTEMPT_EXECUTION_ITEM v0.1.2, aligned with TASK_ATTEMPT v0.2.1, TASK_OPERATION v0.1.3, ORC-001 v0.2.7 and TRANSITION CONTRACT v0.2.5.

Physical snapshot storage, SQL constraints, sequence allocation, parallel locking, implementation, automated tests and deployment remain separate technical tasks. No implementation or database changes are implied.

## 7. Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-12-19 | Initial logical field model for actual execution episodes, source snapshots, hierarchy, previous episode, lifecycle, result/evidence and record audit. |
| 0.1.1 | 2026-12-19 | Added required attempt_scope_version; distinguished it from execution_context_version; consolidated 47 fields; formalized exact scope-version membership, source snapshot and cross-model relationships. |
| 0.1.2 | 2026-12-21 | Synchronized normative and related-model references; clarified CANCELLED evidence requirements for never-started, terminated and OUTCOME_UNKNOWN execution episodes. |

**Document status:** APPROVED WORKING FIELD MODEL — logical cross-model consolidation.  
**Implementation/database changes:** none.
