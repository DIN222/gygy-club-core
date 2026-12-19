# GY-GY ORCHESTRA — TASK_DELIVERY FIELD MODEL

**Document ID:** TD-003-WM-DLV-001  
**Version:** 0.1.0  
**Date:** 2026-12-19  
**Status:** USER-AGREED LOGICAL TECHNICAL DESIGN — FIELD AUDIT AND NORMATIVE SYNCHRONIZATION PENDING  
**Parent:** ORC-001 — Task Management  
**Related:** TASK_EVENT; TASK_ARTIFACT; TASK_FEEDBACK; VERIFICATION; RESULT_REVIEW

## 1. Purpose and boundaries

This document defines the logical field model for one logical delivery and its two supporting records. It is not a physical database schema, SQL migration or implementation record.

One TASK_DELIVERY is one logical transfer to one recipient through one agreed logical route. Multiple materials may be included. A different recipient requires a separate TASK_DELIVERY.

Substantive acceptance is not a delivery entity or delivery lifecycle state. Where required, it is performed through VERIFICATION against the exact delivered manifest and criteria. TASK_FEEDBACK stores recipient feedback; RESULT_REVIEW handles review of an established result.

## 2. TASK_DELIVERY — main record

### 2.1 Identity and relationships

| Field | Requirement | Meaning |
|---|---|---|
| task_delivery_id | Required | Unique delivery ID |
| task_id | Required | Parent task |
| task_stage_id | Conditional | Related stage |
| task_operation_id | Conditional | Related operation |
| task_attempt_id | Conditional | Related attempt |
| execution_item_id | Conditional | Related execution item |
| delivery_sequence | Required | Sequence within task scope; uniqueness scope to be enforced |
| previous_delivery_id | Conditional | Related preceding delivery |
| delivery_type | Required | Delivery purpose/type |

### 2.2 Sender, recipient and route

| Field | Requirement | Meaning |
|---|---|---|
| sender_type | Required | Sender category |
| sender_id | Conditional | Sender identity |
| recipient_type | Required | Recipient category |
| recipient_id | Conditional | Recipient identity |
| recipient_endpoint_ref | Conditional | Controlled endpoint reference |
| delivery_channel | Required | Channel |
| delivery_destination | Required | Logical destination |
| delivery_authority_ref | Conditional | Authorization reference |
| delivery_route_version | Required | Version of route definition |

Recipient identity is fixed for the delivery. A recipient change creates a new TASK_DELIVERY. A technical route change may remain within the same delivery only where recipient and applicable authorization/security conditions remain unchanged; it is event-recorded.

### 2.3 Manifest and payload

| Field | Requirement | Meaning |
|---|---|---|
| delivery_manifest_id | Required | Stable manifest identity |
| delivery_manifest_version | Required | Version of manifest |
| delivery_payload_reference_set | Required | References to artifact versions/items |
| delivery_manifest_hash | Required | Hash of exact manifest |
| delivery_hash_algorithm | Required | Hash algorithm identifier |
| delivery_requirements | Conditional | Delivery requirements |
| delivery_acceptance_criteria | Conditional | Criteria for separate VERIFICATION |

Each manifest item identifies manifest_item_id, task_artifact_id, artifact_version_id, expected content hash, mandatory/optional flag, item sequence and its own delivery progress/result. The manifest item set and exact artifact versions are preserved. The initial manifest is immutable after first dispatch. Later additions are separate versioned amendments with their own ID, hash, basis, initiator, authorization and effective time.

### 2.4 Lifecycle, aggregate result and timestamps

| Field | Requirement | Meaning |
|---|---|---|
| delivery_status | Required | Lifecycle state |
| delivery_result | Required after assessment; otherwise pending/unknown | Aggregate delivery result characteristic |
| registered_at | Required | Immutable registration time |
| prepared_at | Conditional | Preparation time |
| dispatched_at | Conditional | First dispatch time |
| delivered_at | Conditional | Time mandatory scope became delivered |
| acknowledged_at | Conditional | Time whole mandatory scope was acknowledged |
| delivery_deadline_at | Conditional | Deadline |
| last_status_check_at | Conditional | Last status check |

Lifecycle values: PREPARED, DISPATCHED, IN_TRANSIT, DELIVERED, ACKNOWLEDGED, FAILED, OUTCOME_UNKNOWN, CANCELLED.

Aggregate result characteristics: FULLY_DELIVERED, PARTIALLY_DELIVERED, NOT_DELIVERED, DELIVERY_OUTCOME_UNKNOWN.

Lifecycle and result are distinct. Partial delivery can coexist with FAILED or CANCELLED. DELIVERED requires all mandatory items to be reliably established as delivered. ACKNOWLEDGED requires recipient confirmation for the whole mandatory scope. Neither means substantive acceptance.

### 2.5 Correlation, versions and audit

| Field | Requirement | Meaning |
|---|---|---|
| correlation_id | Conditional | End-to-end correlation |
| state_version | Required | BIGINT lifecycle version |
| record_version | Required | BIGINT record version |
| schema_version | Required | Entity structure version |
| updated_at | Required | Last update time |
| created_by | Required | Creator/registrant |
| updated_by | Conditional | Last updater |
| archived_at | Conditional | Archive time |

All timestamps are TIMESTAMPTZ UTC. registered_at is the delivery's own immutable registration time and is not inherited from TASK. Record and state version rules follow the common ORC-001 contract.

## 3. TASK_DELIVERY_ATTEMPT — one send attempt

One record represents one concrete attempt to send a defined manifest version. A retry is a new record with a new ID.

| Field | Requirement | Meaning |
|---|---|---|
| delivery_attempt_id | Required | Unique attempt ID |
| task_delivery_id | Required | Parent delivery |
| attempt_sequence | Required | Unique, non-reused sequence within delivery |
| delivery_manifest_id | Required | Manifest identity |
| delivery_manifest_version | Required | Exact manifest version sent |
| delivery_manifest_hash | Required | Exact manifest hash |
| delivery_route_version | Required | Route version used |
| attempt_status | Required | Attempt lifecycle |
| attempt_result | Conditional | Attempt outcome characteristic/details |
| dispatch_idempotency_key | Required before dispatch | Duplicate-send protection |
| external_delivery_id | Conditional | External provider ID |
| external_request_reference | Conditional | External request reference |
| error_code | Conditional | Provider/transport error |
| error_description | Conditional | Safe error description |
| error_reference | Conditional | Supporting error record/reference |
| started_at | Conditional | Dispatch start |
| in_transit_at | Conditional | Confirmed transfer start |
| delivered_at | Conditional | Confirmed receipt time |
| failed_at | Conditional | Established failure time |
| timeout_at | Conditional | Timeout threshold/time |
| occurred_at | Conditional | External event time |
| registered_at | Required | Own immutable registration time |
| state_version | Required | BIGINT |
| record_version | Required | BIGINT |
| schema_version | Required | Entity schema version |
| updated_at | Required | Last update |
| created_by | Required | Creator |
| updated_by | Conditional | Updater |
| archived_at | Conditional | Archive time |
| correlation_id | Conditional | Shared delivery correlation |

Lifecycle: CREATED, DISPATCHED, IN_TRANSIT, DELIVERED, FAILED, OUTCOME_UNKNOWN, CANCELLED.

Allowed transitions:
- CREATED → DISPATCHED, CANCELLED.
- DISPATCHED → IN_TRANSIT, DELIVERED, FAILED, OUTCOME_UNKNOWN, CANCELLED.
- IN_TRANSIT → DELIVERED, FAILED, OUTCOME_UNKNOWN.
- OUTCOME_UNKNOWN → DELIVERED, FAILED, CANCELLED.

Direct DISPATCHED → DELIVERED is allowed where reliable evidence establishes receipt without an intermediate status. No response alone is not FAILED. CANCELLED requires confirmed termination and no possibility of continuation. Terminal attempts are not reopened; retries create new records.

## 4. TASK_DELIVERY_CONFIRMATION — one external confirmation

One record represents one received confirmation from one source. Multiple confirmations are preserved independently; they are not collapsed into a mutable latest-confirmation field.

| Field | Requirement | Meaning |
|---|---|---|
| delivery_confirmation_id | Required | Unique confirmation ID |
| task_delivery_id | Required | Parent delivery |
| delivery_attempt_id | Conditional | Related send attempt |
| confirmation_type | Required | Confirmation kind |
| confirmation_source | Required | Source category/identity |
| external_confirmation_id | Conditional | External confirmation ID |
| confirmed_payload_reference_set | Required | Manifest items/material versions covered |
| confirmation_status | Required | Confirmation lifecycle |
| provenance_reference | Required | Provenance record/reference |
| source_message_reference | Conditional | Original message/response reference |
| occurred_at | Required when supplied by source | External occurrence time |
| registered_at | Required | Immutable ORCHESTRA registration time |
| validation_reference | Conditional | Validation/assessment record |
| dispute_reference_set | Conditional | Related conflicting confirmations/claims |
| withdrawal_reference | Conditional | Withdrawal basis/source |
| state_version | Required | BIGINT |
| record_version | Required | BIGINT |
| schema_version | Required | Entity schema version |
| updated_at | Required | Last update |
| created_by | Required | Registrar |
| updated_by | Conditional | Updater |
| archived_at | Conditional | Archive time |
| correlation_id | Conditional | Delivery/incident correlation |

Lifecycle: REGISTERED, UNDER_VALIDATION, VALIDATED, REJECTED, DISPUTED, WITHDRAWN.

Allowed transitions:
- REGISTERED → UNDER_VALIDATION, WITHDRAWN.
- UNDER_VALIDATION → VALIDATED, REJECTED, DISPUTED.
- VALIDATED → DISPUTED, WITHDRAWN.
- REJECTED → DISPUTED, WITHDRAWN.
- DISPUTED → VALIDATED, REJECTED, WITHDRAWN.

REGISTERED means received and retained, not trusted. VALIDATED means provenance, authenticity and applicability have been assessed. REJECTED means the confirmation is not usable to substantiate its claim; it does not prove non-delivery. DISPUTED preserves an explicit challenge without erasing prior assessment. WITHDRAWN retains the original record and history. Re-assessment is recorded separately; prior assessment is not overwritten.

## 5. Item-level progress and aggregate delivery result

Each manifest item is tracked independently and identifies its artifact/version, expected hash, mandatory/optional flag, delivery progress/result, related attempt and confirmation references, and event lineage.

Proposed item progress values: NOT_STARTED, IN_PROGRESS, DELIVERED, FAILED, OUTCOME_UNKNOWN, CANCELLED.

Aggregate rules:
- all mandatory items delivered → FULLY_DELIVERED;
- some items delivered but mandatory delivery objective not met → PARTIALLY_DELIVERED;
- no mandatory item delivered and delivery definitively did not occur → NOT_DELIVERED;
- material uncertainty about mandatory items → DELIVERY_OUTCOME_UNKNOWN.
- Failure of one attempt does not fail the whole delivery if another attempt remains possible.
- A partial confirmation does not establish full delivery or full acknowledgment.
- Optional item failure does not prevent FULLY_DELIVERED if mandatory scope is satisfied.
- Substantive acceptance is a separate VERIFICATION, not a delivery result.

## 6. TASK_EVENT integration

All three entity types have their own TASK_EVENT history. Initial creation uses ENTITY_REGISTERED; no redundant domain-specific registered event is created.

TASK_DELIVERY events: DELIVERY_PREPARED, DELIVERY_DISPATCHED, DELIVERY_IN_TRANSIT, DELIVERY_RECEIVED, DELIVERY_ACKNOWLEDGED, DELIVERY_FAILED, DELIVERY_OUTCOME_UNKNOWN, DELIVERY_CANCELLED, DELIVERY_ROUTE_CHANGED, DELIVERY_MANIFEST_AMENDED.

TASK_DELIVERY_ATTEMPT events: DELIVERY_ATTEMPT_DISPATCHED, DELIVERY_ATTEMPT_IN_TRANSIT, DELIVERY_ATTEMPT_DELIVERED, DELIVERY_ATTEMPT_FAILED, DELIVERY_ATTEMPT_OUTCOME_UNKNOWN, DELIVERY_ATTEMPT_CANCELLED.

TASK_DELIVERY_CONFIRMATION events: DELIVERY_CONFIRMATION_VALIDATION_STARTED, DELIVERY_CONFIRMATION_VALIDATED, DELIVERY_CONFIRMATION_REJECTED, DELIVERY_CONFIRMATION_DISPUTED, DELIVERY_CONFIRMATION_WITHDRAWN.

Each event change_set identifies changed fields, prior/new values where applicable, entity record/state versions before and after, basis and supporting references when required. One event identifies one changed entity. Multi-entity internal transactions produce separate events linked by transaction_id.

## 7. Integrity, retries, conflicts and archive

A repeated idempotency key with identical request content must not execute a duplicate send. Same key with different content is an idempotency conflict and must be retained for reconciliation. Late confirmations link to the original delivery/attempt; they do not create a false new attempt. Conflicting confirmations are preserved and assessed; recency, count or source authority alone does not resolve them.

Archive is not a lifecycle state and does not delete history, manifest versions, attempts, confirmations or links. A delivery with unresolved mandatory work or material contradictions must not be archived as normally completed. Late confirmation may be received after archival and can initiate a controlled review; archive status is not automatically undone.

## 8. Open technical matters

Open technical matters: physical manifest/item normalization; atomic amendment and per-item outcome updates; exact SQL types/constraints; provider idempotency/reconciliation; provenance and cryptographic verification; concurrency and sequence allocation; archival late-event intake. This field model does not imply implementation.
