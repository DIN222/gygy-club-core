# GY-GY ORCHESTRA — TASK_DELIVERY FIELD MODEL

**Document ID:** TD-003-WM-DLV-001  
**Version:** 0.2.3  
**Date:** 2026-12-22  
**Status:** CONSOLIDATED LOGICAL TECHNICAL MODEL  
**Parent:** TD-003 — Task and Execution Data Architecture  
**Normative sources:** ORC-001 TASK MANAGEMENT SPECIFICATION v0.2.8; TRANSITION CONTRACT v0.2.7; ORC-001 v0.2.4 ARCHITECTURAL AMENDMENT; TASK_EVENT FIELD MODEL v0.3.4; TASK_ARTIFACT FIELD MODEL v0.1.1

## 1. Purpose and boundaries

One TASK_DELIVERY represents one logical transfer to one recipient through one agreed logical route. Multiple materials may be included. A different recipient requires a separate TASK_DELIVERY. A retry is a new TASK_DELIVERY_ATTEMPT.

Delivery, acknowledgment and substantive acceptance are separate: DELIVERED means all mandatory manifest items are established as received; ACKNOWLEDGED means the recipient validly confirmed the complete mandatory scope; substantive acceptance is established through VERIFICATION, not a TASK_DELIVERY state.

TASK_FEEDBACK does not rewrite delivery history. The managed delivery entities are TASK_DELIVERY, TASK_DELIVERY_ATTEMPT and TASK_DELIVERY_CONFIRMATION. Manifest versions, manifest items and confirmation assessments are supporting structures, not additional TASK_EVENT entity types.

## 2. TASK_DELIVERY — main record

### 2.1 Identity and context

| Field | Logical type | Requirement |
|---|---|---|
| task_delivery_id | UUID | Required, PK |
| task_id | UUID/FK | Required |
| task_stage_id | UUID/FK | Conditional |
| task_operation_id | UUID/FK | Conditional |
| task_attempt_id | UUID/FK | Conditional |
| execution_item_id | UUID/FK | Conditional |
| delivery_sequence | BIGINT | Required |
| previous_delivery_id | UUID/FK | Conditional |
| delivery_type | Controlled value | Required |

All populated context references must belong to the same TASK. TASK_ATTEMPT must cover the referenced stage/operation under its immutable scope. EXECUTION_ITEM must belong to the referenced attempt. If both stage and operation are specified, the operation must belong to that stage. delivery_sequence is unique within TASK and never reused. previous_delivery_id must reference another delivery in the same TASK; cycles are prohibited.

### 2.2 Sender, recipient and route

| Field | Logical type | Requirement |
|---|---|---|
| sender_type | Controlled value | Required |
| sender_id | Actor/reference | Conditional |
| recipient_type | Controlled value | Required |
| recipient_id | Actor/reference | Conditional |
| recipient_endpoint_ref | Controlled reference | Conditional |
| delivery_channel | Controlled value | Required |
| delivery_destination | Structured object | Required |
| delivery_authority_ref | Controlled reference | Conditional |
| delivery_route_version | Version/reference | Required |

Recipient identity is immutable after creation. A recipient change requires a new TASK_DELIVERY. A route change may remain within the same delivery only where recipient identity and authority/security conditions remain unchanged; it is recorded with basis, actor, time and route version.

### 2.3 Manifest and requirements

| Field | Logical type | Requirement |
|---|---|---|
| delivery_manifest_id | UUID | Required |
| current_manifest_version_id | UUID/FK | Required |
| delivery_requirements | Structured object/versioned reference | Conditional |
| delivery_acceptance_criteria | Structured object/versioned reference | Conditional |

The main delivery record does not duplicate manifest items, hash or version number. Those are resolved through current_manifest_version_id.

### 2.4 Lifecycle, result and timestamps

| Field | Logical type | Requirement |
|---|---|---|
| delivery_status | Controlled value | Required |
| delivery_result | Controlled value | Pending until established |
| registered_at | TIMESTAMPTZ UTC | Required, immutable |
| prepared_at | TIMESTAMPTZ UTC | Conditional |
| dispatched_at | TIMESTAMPTZ UTC | Conditional |
| delivered_at | TIMESTAMPTZ UTC | Conditional |
| acknowledged_at | TIMESTAMPTZ UTC | Conditional |
| delivery_deadline_at | TIMESTAMPTZ UTC | Conditional |
| last_status_check_at | TIMESTAMPTZ UTC | Conditional |

Lifecycle values: PREPARED, DISPATCHED, IN_TRANSIT, DELIVERED, ACKNOWLEDGED, FAILED, OUTCOME_UNKNOWN, CANCELLED.

Allowed transitions, exactly as defined by Transition Contract v0.2.2:
- PREPARED → DISPATCHED, CANCELLED.
- DISPATCHED → IN_TRANSIT, DELIVERED, FAILED, OUTCOME_UNKNOWN, CANCELLED.
- IN_TRANSIT → DELIVERED, FAILED, OUTCOME_UNKNOWN, CANCELLED.
- OUTCOME_UNKNOWN → IN_TRANSIT, DELIVERED, ACKNOWLEDGED, FAILED, CANCELLED.
- DELIVERED → ACKNOWLEDGED.

Direct OUTCOME_UNKNOWN → ACKNOWLEDGED is permitted only where sufficient evidence establishes both delivery and acknowledgment for the complete mandatory scope. One event records the established facts and transition; no synthetic intermediate event is created.

DELIVERED requires reliable evidence for every mandatory manifest item. ACKNOWLEDGED requires valid recipient confirmation for the complete mandatory scope. Partial receipt does not establish either overall state.

FAILED requires established inability to achieve the mandatory delivery objective and no further permitted/planned attempt. Failure of one attempt does not automatically fail the parent delivery. OUTCOME_UNKNOWN is not FAILED. CANCELLED requires permitted termination and confirmation that continuation is not possible. Terminal states are not reopened; late contradictory information is reviewed separately.

delivery_result values: FULLY_DELIVERED, PARTIALLY_DELIVERED, NOT_DELIVERED, DELIVERY_OUTCOME_UNKNOWN. The result is a separate dimension, not a lifecycle state. It may remain pending until sufficient assessment exists. PARTIALLY_DELIVERED may coexist with FAILED or CANCELLED. Optional item failure does not prevent full delivery if all mandatory items are satisfied.

### 2.5 Correlation and audit

| Field | Logical type | Requirement |
|---|---|---|
| correlation_id | UUID/reference | Conditional |
| state_version | BIGINT | Required |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |
| updated_at | TIMESTAMPTZ UTC | Required |
| created_by | Actor reference | Required |
| updated_by | Actor reference | Conditional |
| archived_at | TIMESTAMPTZ UTC | Conditional |

record_version increments once per successful transaction changing the record. state_version increments only on a lifecycle transition. If both data and state change, both increments are atomic.

## 3. DELIVERY_MANIFEST_VERSION

A manifest version is an immutable complete representation of intended composition. Versions may be created and amended during preparation before first dispatch. Each registered version is immutable; any change creates a new sequential version. The exact version selected for a dispatch attempt is captured by that attempt and cannot be changed retrospectively.

After first dispatch, any permitted composition amendment requires a new version with reason, basis and authorization where required. A previously dispatched version remains immutable and addressable.

A manifest version used by a dispatch attempt is immutable and remains permanently addressable. Any permitted composition amendment creates a new manifest version with its own hash, basis and required authorization. The amendment does not modify the manifest version captured by any existing delivery attempt.

| Field | Logical type | Requirement |
|---|---|---|
| manifest_version_id | UUID | Required, PK |
| delivery_manifest_id | UUID | Required |
| task_delivery_id | UUID/FK | Required |
| manifest_version | BIGINT | Required |
| previous_manifest_version_id | UUID/FK | Conditional |
| manifest_hash | Hash value | Required |
| hash_algorithm | Controlled value | Required |
| change_reason | Text/reference | Conditional |
| change_basis_ref | Controlled reference | Conditional |
| authorization_ref | Controlled reference | Conditional |
| created_at | TIMESTAMPTZ UTC | Required |
| created_by | Actor reference | Required |
| effective_at | TIMESTAMPTZ UTC | Conditional |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |

Unique: manifest_version_id and (delivery_manifest_id, manifest_version). Versions are sequential, never reused, belong to one delivery and cannot form cycles. Hash is calculated from deterministic representation of the version and complete item-version set.

## 4. DELIVERY_MANIFEST_ITEM_VERSION

A logical manifest item has a stable manifest_item_id. Its inclusion and attributes in each manifest version are represented by a separate immutable item-version record.

| Field | Logical type | Requirement |
|---|---|---|
| manifest_item_version_id | UUID | Required, PK |
| manifest_item_id | UUID | Required, stable logical identity |
| manifest_version_id | UUID/FK | Required |
| item_sequence | BIGINT | Required |
| task_artifact_id | UUID/FK | Required |
| artifact_version_id | UUID/FK | Required |
| expected_content_hash | Hash value | Required |
| hash_algorithm | Controlled value | Required |
| is_mandatory | BOOLEAN | Required |
| item_description | Text | Conditional |
| item_requirements | Structured object | Conditional |
| created_at | TIMESTAMPTZ UTC | Required |
| created_by | Actor reference | Required |

Unique: manifest_item_version_id; (manifest_version_id, manifest_item_id); (manifest_version_id, item_sequence). The artifact version must belong to the referenced TASK_ARTIFACT and its hash must match. A later manifest version creates new item-version records for included items. Previous item-version records are never overwritten. A mandatory-status change requires basis and authorization.

## 5. TASK_DELIVERY_ATTEMPT

One record represents one concrete attempt to send one exact manifest version through one exact route version. A retry is a new record and sequence.

| Field | Logical type | Requirement |
|---|---|---|
| delivery_attempt_id | UUID | Required, PK |
| task_delivery_id | UUID/FK | Required |
| attempt_sequence | BIGINT | Required |
| manifest_version_id | UUID/FK | Required |
| delivery_route_version | Version/reference | Required |
| attempt_status | Controlled lifecycle value | Required once the lifecycle begins; null only during the registration-only phase |
| attempt_result | Controlled result | Conditional |
| dispatch_idempotency_key | Text/key | Required before dispatch |
| dispatch_request_hash | Hash value | Required before dispatch |
| external_provider_namespace | Controlled reference | Required before external dispatch |
| external_delivery_id | External reference | Conditional |
| external_request_reference | External reference | Conditional |
| error_code | Text/controlled value | Conditional |
| error_description | Safe text | Conditional |
| error_reference | Controlled reference | Conditional |
| prepared_at | TIMESTAMPTZ UTC | Conditional |
| ready_at | TIMESTAMPTZ UTC | Conditional |
| started_at | TIMESTAMPTZ UTC | Conditional |
| dispatched_at | TIMESTAMPTZ UTC | Conditional |
| in_transit_at | TIMESTAMPTZ UTC | Conditional |
| delivered_at | TIMESTAMPTZ UTC | Conditional |
| failed_at | TIMESTAMPTZ UTC | Conditional |
| timeout_at | TIMESTAMPTZ UTC | Conditional |
| expired_at | TIMESTAMPTZ UTC | Conditional |
| occurred_at | TIMESTAMPTZ UTC | Conditional |
| registered_at | TIMESTAMPTZ UTC | Required |
| state_version | BIGINT | Required |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |
| updated_at | TIMESTAMPTZ UTC | Required |
| created_by | Actor reference | Required |
| updated_by | Actor reference | Conditional |
| archived_at | TIMESTAMPTZ UTC | Conditional |
| correlation_id | UUID/reference | Conditional |

Unique: delivery_attempt_id and (task_delivery_id, attempt_sequence). Provider external IDs and idempotency keys require provider/channel-specific uniqueness scopes to be explicitly defined before physical implementation; no universal scope is invented here.

The agreed lifecycle structure is:

- `PREPARED` — the attempt has been prepared.
- `READY` — required pre-launch checks are complete and the attempt is ready to start.
- `IN_PROGRESS` — execution/transfer has started.
- `DELIVERED` — reliable evidence establishes delivery for the exact manifest scope of this attempt under the applicable delivery criteria.
- `FAILED` — failure has been established under the applicable criteria.
- `OUTCOME_UNKNOWN` — the outcome cannot be established from available evidence.
- `CANCELLED` — termination has been confirmed and continuation is not possible.
- `EXPIRED` — the applicable deadline has expired; this does not by itself establish failure or non-delivery.

`CREATED` is the fact that the attempt record was registered. It is not a lifecycle state and does not replace `PREPARED`. Registration is recorded through `ENTITY_REGISTERED`; a registration-only record may therefore exist before `attempt_status` receives its first lifecycle value. `attempt_status` is null only during that registration-only phase and becomes required when the lifecycle begins.

Within `IN_PROGRESS`, `DISPATCHED` (dispatch command sent) and `IN_TRANSIT` (transfer in progress) are technical execution-phase refinements. They do not replace the architectural `IN_PROGRESS` state. Their timestamps and phase details may be recorded without creating additional lifecycle states.

`EXPIRED` is a lifecycle fact, not an outcome conclusion. Any remaining uncertainty is preserved independently in `attempt_result` and its supporting evidence; it must not be collapsed into `FAILED` or relabelled as `OUTCOME_UNKNOWN` solely because the deadline expired. `attempt_status` and `attempt_result` remain separate dimensions.

The approved allowed transition matrix is:

| From | To | Required guard |
|---|---|---|
| PREPARED | READY | All mandatory recipient, route, payload/version, authorization, security and integrity checks have passed; readiness is confirmed by an authorized mechanism or actor |
| PREPARED | CANCELLED | Preparation is confirmed terminated and continuation is not possible |
| PREPARED | EXPIRED | The preparation deadline has expired and continuation within this attempt is no longer permitted |
| READY | IN_PROGRESS | Execution has actually started; a launch request alone is insufficient |
| READY | CANCELLED | Launch is confirmed stopped before execution; continuation is not possible |
| READY | EXPIRED | The launch window has expired and this attempt may no longer be started |
| IN_PROGRESS | DELIVERED | Reliable evidence establishes delivery for the exact manifest scope under the applicable criteria |
| IN_PROGRESS | FAILED | Failure is established by sufficient evidence under the applicable criteria |
| IN_PROGRESS | OUTCOME_UNKNOWN | Available evidence cannot establish the outcome; absence of response alone does not establish FAILED |
| IN_PROGRESS | CANCELLED | Execution is confirmed terminated and continuation is not possible |
| IN_PROGRESS | EXPIRED | The attempt deadline has expired and continuation within this attempt is no longer permitted; expiry does not itself prove that the external operation stopped or establish its outcome |
| OUTCOME_UNKNOWN | DELIVERED | New, sufficient evidence establishes delivery |
| OUTCOME_UNKNOWN | FAILED | New, sufficient evidence establishes failure |
| OUTCOME_UNKNOWN | CANCELLED | Termination and impossibility of continuation are confirmed |

No other lifecycle transitions are permitted by this matrix. `CREATED` is registration, not a lifecycle state. `DISPATCHED` and `IN_TRANSIT` are execution-phase refinements within `IN_PROGRESS`, not lifecycle states. The first lifecycle state after registration is `PREPARED`.

Transition guards and evidence are mandatory. `PREPARED → READY` requires all mandatory checks to pass and readiness to be confirmed by an authorized mechanism or actor. ORCHESTRA/AI may analyze and recommend but do not independently authorize readiness, launch, cancellation or retry. `READY → IN_PROGRESS` requires evidence that execution actually began. A launch command alone does not establish this transition.

`FAILED` requires sufficient evidence of established failure. No response, a timeout while awaiting a response, or temporary external unavailability alone is insufficient. Where execution may still be continuing, retain `IN_PROGRESS`; where the outcome cannot be established, use `OUTCOME_UNKNOWN`.

`DELIVERED` requires reliable evidence sufficient for the applicable delivery criteria and exact manifest scope. Transmission, receipt, access and acceptance are four distinct confirmation facts; none automatically implies another. The required evidence combination depends on the delivery criteria. Acceptance does not bypass substantive `VERIFICATION` where required.

`OUTCOME_UNKNOWN` is not proof that execution stopped. No blind retry is permitted. A retry is a new `TASK_DELIVERY_ATTEMPT`, with its own identifier and sequence, a reference to the previous attempt and a recorded reason. A retry after `OUTCOME_UNKNOWN` requires an authorized decision and a check that duplicate or conflicting delivery will not result. ORCHESTRA/AI may recommend but may not independently authorize or launch the retry.

`CANCELLED` requires confirmed termination and impossibility of continuation. A cancellation request alone does not change lifecycle state. Before launch, the same confirmation requirement applies to transitions from `PREPARED` or `READY`.

`EXPIRED` is a closed lifecycle state. Expiry means the attempt's applicable time window has ended and continuation within that attempt is no longer permitted; it does not prove failure, non-delivery or that an external operation physically stopped. Any remaining uncertainty is preserved independently in `attempt_result`. Late evidence is appended to the original attempt and assessed without reopening or changing `EXPIRED`; contradictory evidence requires separate review/correction.

`DELIVERED`, `FAILED` and `CANCELLED` are also closed states. Late evidence does not reopen them or rewrite history; it is appended and, where contradictory, referred for separate review/correction. No transition out of any closed state is allowed.

Within `IN_PROGRESS`, `DISPATCHED` means the dispatch command was actually sent; `IN_TRANSIT` means transfer in progress is evidenced. These phase refinements update the attempt record and its event history, but do not create lifecycle transitions or increment `state_version` unless the lifecycle state itself changes. A record-only change increments `record_version`. A lifecycle transition increments both `record_version` and `state_version` atomically.

Every accepted lifecycle transition must be validated by State Manager and recorded atomically with its corresponding TASK_EVENT. A child attempt transition does not automatically change the parent `TASK_DELIVERY` state.

No response alone does not establish `FAILED`. `CANCELLED` requires confirmed termination and no possibility of continuation. Closed attempts are not reopened; late evidence is appended and assessed against the original attempt.

Idempotency: same key + same request hash is a duplicate request and must not trigger another send; same key + different request hash is a conflict. The uniqueness scope and provider-specific behavior must be fixed before implementation. Late responses remain linked to the original attempt.

## 6. TASK_DELIVERY_CONFIRMATION

One record represents one received external confirmation. Multiple confirmations are preserved independently. The `confirmation_type` values include four distinct facts: `TRANSMISSION_CONFIRMED`, `RECEIPT_CONFIRMED`, `ACCESS_CONFIRMED`, and `ACCEPTANCE_CONFIRMED`. These facts are not interchangeable and none automatically implies another. Each confirmation is linked to the relevant delivery and, where known, the exact attempt.

`TRANSMISSION_CONFIRMED` establishes that transmission was confirmed; `RECEIPT_CONFIRMED` establishes receipt; `ACCESS_CONFIRMED` establishes access; `ACCEPTANCE_CONFIRMED` establishes acceptance under the applicable acceptance basis. Acceptance remains distinct from delivery and acknowledgment and does not bypass substantive `VERIFICATION` where that is required.

| Field | Logical type | Requirement |
|---|---|---|
| delivery_confirmation_id | UUID | Required, PK |
| task_delivery_id | UUID/FK | Required |
| delivery_attempt_id | UUID/FK | Conditional |
| confirmation_type | Controlled value | Required |
| confirmation_source | Structured source reference | Required |
| external_confirmation_id | External reference | Conditional |
| confirmed_payload_reference_set | Structured reference set | Required |
| confirmation_status | Controlled lifecycle value | Required |
| provenance_reference | Controlled reference | Required |
| source_message_reference | Controlled reference | Conditional |
| occurred_at | TIMESTAMPTZ UTC | Conditional |
| registered_at | TIMESTAMPTZ UTC | Required |
| validation_reference | Assessment reference | Conditional |
| dispute_reference_set | Structured reference set | Conditional |
| withdrawal_reference | Controlled reference | Conditional |
| state_version | BIGINT | Required |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |
| updated_at | TIMESTAMPTZ UTC | Required |
| created_by | Actor reference | Required |
| updated_by | Actor reference | Conditional |
| archived_at | TIMESTAMPTZ UTC | Conditional |
| correlation_id | UUID/reference | Conditional |

Lifecycle values, exactly as established by ORC-001 v0.2.7 and Transition Contract v0.2.5: REGISTERED, UNDER_VALIDATION, VALIDATED, REJECTED, DISPUTED, WITHDRAWN.

Allowed transitions:
- REGISTERED → UNDER_VALIDATION, WITHDRAWN.
- UNDER_VALIDATION → VALIDATED, REJECTED, DISPUTED.
- VALIDATED → DISPUTED, WITHDRAWN.
- REJECTED → DISPUTED, WITHDRAWN.
- DISPUTED → VALIDATED, REJECTED, WITHDRAWN.

REGISTERED means received and retained, not trusted. VALIDATED means provenance, authenticity and applicability have been checked. REJECTED means the confirmation cannot substantiate the claimed fact; it does not prove that delivery did not occur. DISPUTED preserves a challenge. WITHDRAWN does not delete the original record or prior assessments.

## 7. CONFIRMATION_ASSESSMENT

CONFIRMATION_ASSESSMENT is a versioned supporting structure, not an additional TASK_EVENT entity type. Each assessment applies to one exact confirmation. Reassessment creates a new immutable record.

| Field | Logical type | Requirement |
|---|---|---|
| confirmation_assessment_id | UUID | Required, PK |
| delivery_confirmation_id | UUID/FK | Required |
| assessment_sequence | BIGINT | Required |
| assessment_result | VERIFIED / REJECTED / INCONCLUSIVE | Required |
| provenance_assessment | Structured result | Required |
| authenticity_assessment | Structured result | Required |
| scope_applicability | Structured result | Required |
| completeness_assessment | Structured result | Required |
| timeliness_assessment | Structured result | Conditional |
| independence_assessment | Structured result | Conditional |
| assessment_reason | Text | Required |
| evidence_reference_set | Structured reference set | Conditional |
| assessor | Actor reference | Required |
| assessed_at | TIMESTAMPTZ UTC | Required |
| previous_assessment_id | UUID/FK | Conditional |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |

Unique: assessment ID and (delivery_confirmation_id, assessment_sequence). Previous assessments are immutable. Assessment result and confirmation lifecycle are separate dimensions. A new assessment does not silently rewrite lifecycle state.

## 8. Item-level progress and aggregate result

Item progress is reconstructed from TASK_EVENT records and change sets. A read projection may be maintained for performance, but it is non-authoritative and must be fully reconstructible and reconcilable.

Every item-level change identifies task_delivery_id, manifest_version_id, manifest_item_id, manifest_item_version_id, exact task_artifact_id and artifact_version_id, relevant attempt/confirmation IDs and supporting evidence/assessment references.

The existing DELIVERY_RECEIVED event may record item-level receipt or overall receipt. Its change set makes the scope explicit. No new managed entity type or duplicate event type is created solely for item progress.

Derived item progress may include NOT_STARTED, IN_PROGRESS, DELIVERED, FAILED, OUTCOME_UNKNOWN and CANCELLED. These are projection values, not TASK_DELIVERY lifecycle states.

Aggregate result:
- FULLY_DELIVERED: all mandatory items established as delivered.
- PARTIALLY_DELIVERED: at least one item delivered but mandatory scope incomplete.
- NOT_DELIVERED: non-delivery established.
- DELIVERY_OUTCOME_UNKNOWN: material uncertainty remains.

Optional item failure does not block full delivery where all mandatory items are satisfied. Partial receipt does not establish overall DELIVERED or ACKNOWLEDGED. Contradictory confirmations are not resolved by recency, majority or authority label alone.

## 9. TASK_EVENT integration

The three delivery entities remain within the existing 27-type TASK_EVENT registry.

TASK_DELIVERY events: DELIVERY_PREPARED, DELIVERY_DISPATCHED, DELIVERY_IN_TRANSIT, DELIVERY_RECEIVED, DELIVERY_ACKNOWLEDGED, DELIVERY_FAILED, DELIVERY_OUTCOME_UNKNOWN, DELIVERY_CANCELLED, DELIVERY_ROUTE_CHANGED, DELIVERY_MANIFEST_AMENDED.

TASK_DELIVERY_ATTEMPT events: DELIVERY_ATTEMPT_DISPATCHED, DELIVERY_ATTEMPT_IN_TRANSIT, DELIVERY_ATTEMPT_DELIVERED, DELIVERY_ATTEMPT_FAILED, DELIVERY_ATTEMPT_OUTCOME_UNKNOWN, DELIVERY_ATTEMPT_CANCELLED.

TASK_DELIVERY_CONFIRMATION events: DELIVERY_CONFIRMATION_VALIDATION_STARTED, DELIVERY_CONFIRMATION_VALIDATED, DELIVERY_CONFIRMATION_REJECTED, DELIVERY_CONFIRMATION_DISPUTED, DELIVERY_CONFIRMATION_WITHDRAWN.

Initial registration uses ENTITY_REGISTERED. A domain event that already describes a state transition carries the transition in its change set; a duplicate STATE_TRANSITIONED event is not created. Each changed managed entity receives its own TASK_EVENT.

## 10. Referential integrity and immutability

IDs are unique and never reused. All foreign references resolve. Contextual references in TASK_DELIVERY belong to the same TASK. Manifest versions belong to one delivery; item versions belong to one manifest version. Artifact versions belong to the referenced TASK_ARTIFACT. Attempts reference a manifest version belonging to their parent delivery. Confirmations reference the correct delivery and, where applicable, attempt. Assessments reference the exact confirmation being assessed. Sequence and predecessor relationships cannot form cycles. A manifest version used by a dispatch attempt is immutable. Item-version records, received confirmation content and completed assessments are immutable. Corrections and changes create new records or events.

## 11. Time, archive and late confirmation

All timestamps use UTC. External occurrence, dispatch, delivery, confirmation occurrence, ORCHESTRA registration, assessment and update times are distinct. registered_at is immutable ORCHESTRA registration time. occurred_at is external occurrence time where supplied and attributable. Delivery time is not inferred from confirmation receipt/registration time.

Archiving is not a lifecycle state and does not delete TASK_EVENT history, manifest versions/items, attempts, confirmations, assessments or permitted references. A late confirmation is linked to the original delivery/attempt, registered as a new record/event and assessed. Archival is not automatically undone.

Lawful deletion requirements override ordinary content preservation to the extent required by law; only permitted metadata/history may be retained.

## 12. Open physical-design matters

SQL types, indexes, FK constraints, atomic manifest registration/dispatch snapshot, item-progress projection, provider-specific idempotency and external-ID scopes, hash/provenance implementation, concurrency, late confirmation intake after archival, retention, privacy, lawful deletion and backup parameters remain for physical design. They must be resolved before implementation; no technical value is invented here.

## 13. Revision history

| Version | Date | Status | Changes |
|---|---|---|---|
| 0.1.0 | 2026-12-19 | Initial logical field model | Initial delivery, attempt and confirmation structures |
| 0.2.0 | 2026-12-19 | Consolidated logical technical model | Adds immutable manifest versions and item-version records; permits preparation-time manifest revisions; preserves normative confirmation lifecycle; separates confirmation assessments; defines item-progress reconstruction and leaves provider-specific uniqueness scope open |
| 0.2.1 | 2026-12-21 | Synchronized current normative and related-model references; clarified immutability and permanent addressability of manifest versions captured by dispatch attempts. |
| 0.2.2 | 2026-12-22 | Synchronized TASK_DELIVERY_ATTEMPT lifecycle structure with DRAGA1 §76: separated registration from lifecycle, added PREPARED/READY/IN_PROGRESS/EXPIRED, represented DISPATCHED/IN_TRANSIT as execution-phase refinements, preserved independent outcome uncertainty, and defined four distinct confirmation facts. |\n| 0.2.3 | 2026-12-22 | Added the approved allowed transition matrix and guards; defined readiness, launch, failure, delivery, uncertainty, cancellation, expiry, terminal-state, late-evidence, retry, authority and versioning rules. |
