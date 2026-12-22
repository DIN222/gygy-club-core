# GY-GY ORCHESTRA — TASK MANAGEMENT SPECIFICATION

**Document ID:** `ORC-001`  
**Version:** `0.2.7`  
**Date:** `2026-12-21`  
**Status:** `APPROVED ARCHITECTURAL DOCUMENT — USER-AGREED AMENDMENT AND CONTROLLED NORMATIVE ALIGNMENT INCORPORATED; FULL CROSS-DOCUMENT CONSISTENCY AUDIT PENDING`  
**Parent architecture:** `GY-GY_ORCHESTRA_ARCHITECTURE.md` v0.5.1  
**Normative lifecycle contract:** `GY-GY_ORCHESTRA_TRANSITION_CONTRACT.md` v0.2.5  
**Related architectures:** `GY-GY_ORCHESTRA_CAPABILITY_REGISTRY_ARCHITECTURE.md` v0.1.5; `GY-GY_ORCHESTRA_RESOURCE_REGISTRY_ARCHITECTURE.md` v0.3.0

---

## 1. Purpose

ORC-001 defines the task-management domain of GY-GY ORCHESTRA.

It establishes the architectural basis for registration and coordination of tasks, decomposition into executable operations with optional stages, tracking of execution attempts, preservation of task history and results, delivery to requesting systems, and collection of feedback.

ORCHESTRA owns the logical lifecycle of its tasks and maintains its own task-management storage. Functional systems may submit requests and receive statuses and results, but do not independently change ORCHESTRA task lifecycle states.

## 2. Scope and responsibility

ORC-001 is responsible for:

- registering incoming tasks and preserving their originating context;
- maintaining the task hierarchy and execution dependencies;
- coordinating task stages and operations;
- tracking execution attempts and their outcomes;
- preserving the authoritative history of core task lifecycle events;
- associating task inputs, outputs and supporting artifacts;
- recording delivery of results to requesting or consuming systems;
- recording feedback relevant to task quality and subsequent improvement;
- supporting pause, resume, cancellation, recovery and traceability in accordance with the Transition Contract;
- preserving the relationship between task-specific decisions and the authoritative information used to make them;
- owning RESOURCE_ASSIGNMENT as the task-specific record of assigning a selected resource or resource instance to a TASK, TASK_STAGE or TASK_OPERATION, including its decision basis, lifecycle and history.

ORC-001 does not itself define or replace:

- how capabilities are classified, described or governed;
- what resources and resource instances exist or how they are governed;
- how capability bindings and their instances are established and maintained;
- how qualifications, availability, constraints, permissions and other registry-controlled information are administered;
- the normative identity, profile, configuration or lifecycle of RESOURCE and RESOURCE_INSTANCE records;
- the normative definition or lifecycle of CAPABILITY_BINDING and BINDING_INSTANCE records.
- how external information sources are catalogued and governed;
- the internal implementation of a capability or external service;
- the business lifecycle of orders, payments, production jobs or other records owned by functional Club systems;
- the final database technology, physical schema or implementation architecture.

ORCHESTRA makes task-specific execution decisions using authoritative information supplied by the relevant registries. ORC-001 records those decisions and their relationship to the task; it does not become the owner of the underlying registry information. RESOURCE_ASSIGNMENT is owned by ORCHESTRA / ORC-001: it records the task-specific assignment of a selected resource or resource instance to a TASK, TASK_STAGE or TASK_OPERATION. This ownership includes the assignment decision, its lifecycle, cancellation semantics and history, but does not transfer ownership of RESOURCE, RESOURCE_INSTANCE, CAPABILITY_BINDING, BINDING_INSTANCE, QUALIFICATION or AVAILABILITY facts from their authoritative registries.

## 3. Core execution hierarchy

The core execution model consists of four entities with the following ownership and scope relationships:

- TASK_STAGE, when present, belongs directly to one TASK;
- TASK_OPERATION belongs directly to exactly one TASK or to exactly one TASK_STAGE;
- TASK_ATTEMPT belongs directly to exactly one TASK through task_id. Its execution scope is independently identified by scope_type and scope_id and may cover the whole TASK, one TASK_STAGE, one TASK_OPERATION, or a defined subset within one TASK.

TASK_ATTEMPT scope references do not establish a direct parent-child ownership relationship between TASK_ATTEMPT and TASK_OPERATION.

TASK may contain direct TASK_OPERATION records, TASK_STAGE records containing operations, or both. A TASK_OPERATION contained in a TASK_STAGE is not simultaneously a direct child of TASK. TASK_STAGE is an optional grouping level, not a mandatory intermediate parent.

Each entity has its own identity, state, lifecycle and associated history. A parent entity coordinates or aggregates its children but does not erase, replace or retrospectively rewrite their individual execution facts.

### 3.1 TASK

TASK represents the complete logical request accepted by ORCHESTRA.

It preserves the originating request, requester and context, task intent, requirements, acceptance criteria, current coordination state and final outcome.

A TASK may be organized using any of three structures: direct TASK_OPERATION records without stages; one or more TASK_STAGE records containing TASK_OPERATION records; or a mixed structure combining direct operations and stages containing operations. TASK_STAGE is optional, and no artificial stage is required for a single operation. Its decomposition and execution plan may evolve while preserving the original request and significant decision history.

### 3.2 TASK_STAGE

TASK_STAGE represents an optional logical phase or bounded grouping within a task.

When used, it belongs directly to one TASK and may contain one or more TASK_OPERATION records. It expresses dependencies, sequencing or parallelizable work. A TASK may contain no stages, one or more stages, or stages alongside direct TASK_OPERATION records.

A stage is a coordination level; it is not itself an executor or capability. Its presence does not change the lifecycle rules that apply to TASK_OPERATION or TASK_ATTEMPT.

An optional stage may be skipped (`SKIPPED`) without its internal operations blocking completion of TASK. The mandatory status of an operation inside an optional stage does not, by itself, make that stage mandatory for TASK. If a stage is included in execution, its mandatory operations are taken into account when assessing completion of that stage. Dependencies and safety constraints remain applicable regardless of whether an operation belongs directly to TASK or to TASK_STAGE.

### 3.3 TASK_OPERATION

TASK_OPERATION represents a specific executable unit belonging directly to one TASK or to one TASK_STAGE and assigned through ORCHESTRA's execution decision process to a capability and an eligible execution binding or resource under a concrete execution context.

Its lifecycle and execution rules are the same regardless of whether it belongs directly to TASK or is grouped within TASK_STAGE. An operation may have one or more attempts according to the retry and uncertainty rules of the Transition Contract.

An operation is not equivalent to a provider request: technical retries internal to an API interaction do not automatically create a new ORCHESTRA attempt.

### 3.4 TASK_ATTEMPT

TASK_ATTEMPT represents one concrete, bounded attempt to execute a defined scope within one TASK.

Its scope may be a whole TASK, one TASK_STAGE, one TASK_OPERATION, or a defined set of TASK_STAGE and/or TASK_OPERATION records within the same TASK. Every attempt is directly owned by its TASK through task_id and identifies its execution scope through the required scope_type and scope_id. The complete initial scope and applicable conditions are captured in an immutable execution_snapshot.

Actual execution episodes within the attempt are recorded separately through TASK_ATTEMPT_EXECUTION_ITEM records.

It captures the execution conditions applicable to that attempt and the outcome evidence associated with it.

A new attempt is not created merely because configuration or registry data changes after an execution command has been sent. The prior attempt's actual outcome must be established or handled under the Transition Contract's uncertainty rules before a repeat is considered.

The attempt's execution-condition snapshot is immutable in accordance with the Capability Registry architecture and the Transition Contract. Permitted outcome refinement is recorded through additional events and evidence; it does not rewrite the original snapshot or historical facts.

## 4. Supporting records

The ORC-001 model includes supporting records that complement the four core execution entities.

Their detailed field-level schemas, relationships and specific lifecycle requirements remain subject to subsequent design.

### 4.1 TASK_EVENT

TASK_EVENT records significant lifecycle events for the four core execution entities:

- TASK;
- TASK_STAGE;
- TASK_OPERATION;
- TASK_ATTEMPT.

It provides the unified append-only event history required by the Transition Contract.

Each event identifies the affected core entity and its relationship to the parent TASK.

Entity-specific histories are logical views of this common event history; they are not separate authoritative event stores.

The event history must preserve the order and meaning of recorded facts. Later knowledge, corrections, late results and additional evidence must be represented by new events rather than by rewriting historical records.

The detailed event structure and transition requirements are governed by the approved Transition Contract.

### 4.2 TASK_ARTIFACT

TASK_ARTIFACT associates files, data objects, references or other material with a task, stage, operation or attempt.

It records the artifact's role in the execution context and its relationship to the relevant task entity.

The authoritative storage and retention of an artifact remain with the designated storage system. The task record may hold a controlled reference rather than duplicate the artifact.

### 4.3 TASK_DELIVERY

TASK_DELIVERY records the hand-off of a result to the requesting or consuming system, including the target, delivery status and relevant confirmation or error evidence.

Delivery is distinct from successful execution: an operation may succeed while result delivery remains pending or fails.

### 4.4 TASK_FEEDBACK

TASK_FEEDBACK is an independently managed record of feedback received about a task, result or delivery. Its architectural purpose, boundaries and governing principles are consolidated in DRAGA1 §75, which records 27 agreed architectural questions.

Feedback may originate from a user, a functional system, an authorized evaluation mechanism or another permitted source. The record preserves its own identity, feedback_id, provenance, lifecycle and history, and identifies its author, recipient, subject and relevant task/result/delivery context. Feedback content may include observations, assessments, requests, objections or other responses; registration does not establish that the content is true or verified.

TASK_FEEDBACK is distinct from RESULT_REVIEW, EVIDENCE, a complaint or dispute, and DECISION. It is an input to assessment and learning, not a substitute for verification or an authoritative decision. It does not retroactively rewrite execution facts, automatically change task or delivery lifecycle, reopen a decision, authorize a repeat attempt or transfer decision-making authority to ORCHESTRA or AI.

The feedback record's lifecycle is independent of the lifecycle and result of the related task, execution or delivery. Classification, routing, consideration, response, follow-up and closure are separate processing concerns; a feedback outcome is not itself a lifecycle state. Corrections and late feedback are retained with provenance and history rather than silently replacing prior records. Consideration and disposition remain with the designated authorized actors.

The architectural processing flow and preliminary event concepts are recorded in DRAGA1 §75. Exact field-level schema, constraints, relationship cardinalities, transition table, final event catalogue, access/retention enforcement and implementation details remain subject to TD-003. This section does not claim that those functional or technical deliverables are complete.

### 4.5 Supporting record history

Supporting records may maintain their own lifecycle information and history where required by their purpose.

Their relationship to the core task lifecycle must remain traceable through explicit references to the relevant TASK, TASK_STAGE, TASK_OPERATION or TASK_ATTEMPT.

Where a supporting-record event affects or explains a core lifecycle event, the relevant relationship must be reflected in the unified TASK_EVENT history in accordance with the approved Transition Contract.

The detailed event structures and history requirements for supporting records remain separate design matters. They must not create competing authoritative histories or independently alter the lifecycle states of the four core execution entities.

## 5. Lifecycle authority and state transitions

ORCHESTRA is the sole owner of ORCHESTRA TASK lifecycle state changes.

External systems may submit requests, commands, facts, results and feedback through defined interfaces, but do not directly mutate lifecycle state.

The detailed state lists, transition matrices, initiator permissions, invariants, cancellation, pause and resume, idempotency, concurrency and late-result rules are defined by the normative `GY-GY_ORCHESTRA_TRANSITION_CONTRACT.md` v0.2.5.

This specification does not reproduce or override those rules.

In case of conflict, the approved Transition Contract governs lifecycle state transitions until a formally approved successor replaces it.

## 6. Execution and registry relationship

ORCHESTRA coordinates task execution by using authoritative information from the relevant registries and making task-specific execution decisions.

The registries remain authoritative within their respective domains, including capability definitions, resources, resource instances, bindings, qualifications, availability, constraints, permissions and other governed information.

ORCHESTRA evaluates the applicable registry information in the context of a particular TASK or TASK_OPERATION. On that basis, it determines the required execution capability, evaluates eligible execution options, selects resources or bindings and determines the execution route.

ORC-001 records the resulting task-specific decisions, their rationale and the relevant registry references or versions needed for traceability. Where a resource or resource instance is selected for a concrete task execution object, ORC-001 creates and maintains the corresponding RESOURCE_ASSIGNMENT record and its task-specific history.

RESOURCE_ASSIGNMENT does not establish or alter the underlying resource identity, capability binding, qualification or availability. Before assignment, ORCHESTRA evaluates the authoritative facts supplied by the registries: RESOURCE REGISTRY is authoritative for RESOURCE and RESOURCE_INSTANCE facts and their qualification/availability confirmations; CAPABILITY REGISTRY is authoritative for CAPABILITY, CAPABILITY_BINDING and BINDING_INSTANCE and for binding-level qualification/applicability information. The assignment decision and record remain owned by ORC-001.

ORC-001 does not administer, modify or override registry records, and does not replace the governance or lifecycle responsibilities of the registries.

The detailed matching process and the authoritative information requirements remain governed by the relevant registry architectures. Exact field-level integration contracts between ORC-001 and the registries remain separate design matters. RESOURCE_ASSIGNMENT is an ORC-001 task-management record; the registries provide the authoritative facts consumed by the assignment decision.

The task-management flow therefore covers, at the architectural level:

- registration and understanding of the incoming task;
- task decomposition and execution planning;
- task-specific evaluation of authoritative registry information;
- execution selection and recording of the decision;
- preservation of the execution context and applicable snapshot;
- execution observation and outcome assessment;
- result association and delivery;
- preservation of significant events and relevant feedback.

## 7. Error, uncertainty and recovery

A technical timeout is not proof that an external operation failed.

Where the outcome cannot be established, the attempt and operation remain subject to the Transition Contract's uncertainty rules.

Pause, resume and cancellation are controlled lifecycle operations, not simple UI flags.

A cancellation request is not proof that an external execution has physically stopped. Late valid evidence may refine the relevant attempt without reopening a terminal parent task or operation where the Transition Contract prohibits it.

Recovery must preserve the original task identity and history. It must not silently duplicate an operation or create an unsafe repeat.

The rules for `PAUSED`, `CANCEL_REQUESTED`, `CANCELLED`, `OUTCOME_UNKNOWN`, late results and repeat attempts are governed by the Transition Contract and must not be redefined by ORC-001.

## 8. Traceability requirements

The task-management model must allow an authorized reviewer to reconstruct:

- the originating request and relevant clarifications;
- the requirements and acceptance criteria used;
- task decomposition and significant plan changes;
- capability and resource selection decisions and their reasons;
- the authoritative registry information and relevant versions or references used for those decisions;
- the binding and execution conditions used by each attempt;
- significant execution parameters and technical outcomes;
- errors, uncertainty, pause, resume, cancellation and recovery events;
- produced artifacts and result assessment;
- delivery attempts and confirmations;
- feedback associated with the task or result.

Sensitive payloads and secrets must not be copied into general event records. References and controlled evidence should be used where appropriate.

Traceability must preserve the distinction between the authoritative information held by registries, task-specific decisions made by ORCHESTRA and execution facts recorded by the task lifecycle.

## 9. Storage and implementation boundary

ORCHESTRA has its own task-management storage and owns the logical lifecycle of its tasks.

The consistent registration of core lifecycle state changes and their corresponding authoritative TASK_EVENT records is mandatory and must comply with the atomicity and consistency requirements of §9 of the approved Transition Contract.

Technical mechanisms for achieving this requirement are determined during technical design. External event delivery and acknowledgement may be handled separately, provided that they do not compromise the integrity and traceability of authoritative task state and event history.

The concrete database, physical schema, transaction strategy, event delivery mechanism, retention and archival policy, access-control implementation and recovery infrastructure remain open technical decisions.

Approval of this specification would not by itself authorize a Supabase migration, schema change, code deployment or modification of live systems.

## 10. Open design decisions

The following matters remain open for subsequent functional specification and technical design:

1. Final field-level schemas and key relationships for TASK, TASK_STAGE, TASK_OPERATION and TASK_ATTEMPT.
2. Detailed schemas and relationships for TASK_EVENT, TASK_ARTIFACT, TASK_DELIVERY and TASK_FEEDBACK.
3. Exact request and response contracts between ORCHESTRA and each functional system.
4. Physical storage, transaction and event-delivery architecture.
5. Retention, archival, privacy and deletion rules for task data and artifacts.
6. Access-control and authorization model for human, system and external initiators.
7. Exact mapping between task states and user-facing status messages.
8. Detailed field-level schema, relationships, versioning and lifecycle transition contract for RESOURCE_ASSIGNMENT, including its integration with RESOURCE / RESOURCE_INSTANCE, CAPABILITY_BINDING / BINDING_INSTANCE snapshots and execution evidence. Normative ownership of RESOURCE_ASSIGNMENT by ORC-001 is established by this architecture and is not an open decision.
9. Recovery procedures and operational monitoring requirements.

These open decisions do not suspend or weaken the architectural requirements already established in this specification and the approved Transition Contract.

## 11. Architectural scope and subsequent design stages

This specification establishes the architectural purpose, scope, responsibilities, core entities, supporting records, lifecycle authority, registry boundaries and essential traceability requirements of ORC-001.

It does not prematurely prescribe:

- detailed operational workflows or every possible execution scenario;
- physical database structures or implementation schemas;
- API definitions and integration payloads;
- access-control implementation details;
- user-interface layouts or state-to-screen mappings;
- operational procedures and monitoring configurations;
- specific database, infrastructure or event-delivery technologies.

These matters are to be developed in the appropriate subsequent stages.

Functional specifications must define the required observable behavior within the architectural boundaries established here and by the Transition Contract.

Technical design must define implementation mechanisms without weakening or contradicting those requirements.

Deferral of a design decision does not mean that the corresponding architectural responsibility or requirement is optional.

## 12. Consistency and approval status

This specification is intended to complement, not replace:

- `GY-GY_ORCHESTRA_ARCHITECTURE.md` v0.5.1;
- `GY-GY_ORCHESTRA_TRANSITION_CONTRACT.md` v0.2.5;
- `GY-GY_ORCHESTRA_CAPABILITY_REGISTRY_ARCHITECTURE.md` v0.1.5;
- `GY-GY_ORCHESTRA_RESOURCE_REGISTRY_ARCHITECTURE.md` v0.3.0.

The Transition Contract is normative for lifecycle states and permitted transitions of TASK, TASK_STAGE, TASK_OPERATION, TASK_ATTEMPT, TASK_ATTEMPT_EXECUTION_ITEM, TASK_DELIVERY, TASK_DELIVERY_ATTEMPT and TASK_DELIVERY_CONFIRMATION.

The parent architecture v0.5.1 clarifies that the lifecycle of an ORCHESTRA task, the lifecycle of an external interaction and the lifecycle of an external obligation are related but distinct. ORC-001 defines and governs the ORCHESTRA task entities and their lifecycle only. It does not define a separate state machine for external obligations, and completion, cancellation or termination of an ORCHESTRA task does not by itself establish that an external interaction or obligation has ended. Relevant external commitments, evidence and outstanding matters remain associated with the interaction context; follow-up work may be organized through a new task linked to the originating interaction and prior task.

The Capability Registry architecture v0.1.5 remains authoritative for CAPABILITY, CAPABILITY_BINDING and BINDING_INSTANCE, including binding-level execution information and snapshot requirements. The Resource Registry architecture v0.3.0 remains authoritative for RESOURCE and RESOURCE_INSTANCE. ORC-001 is authoritative for task-specific RESOURCE_ASSIGNMENT records and their history.

ORC-001 records task-specific decisions and coordinates execution; it does not replace either document's authority.

This consolidated revision was reviewed and approved as an architectural document on 2026-12-10. Revision 0.2.1 records the subsequently agreed registry ownership boundaries and explicitly assigns RESOURCE_ASSIGNMENT to ORCHESTRA / ORC-001; it does not alter the normative lifecycle rules in the Transition Contract.

**Architecture status:** APPROVED.  
**Implementation status:** not asserted.  
**Database/Supabase changes:** none.  
**GitHub changes:** document revision only.

## 13. Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-12-05 | Reconstructed parent specification for ORC-001; restored core hierarchy, supporting records, lifecycle ownership, traceability and open implementation decisions. |
| 0.2.0 | 2026-12-10 | Consolidated and approved architectural revision: clarified unified TASK_EVENT history for the four core entities; defined supporting-record history boundaries; clarified registry ownership and task-specific execution decisions; aligned atomicity requirements with Transition Contract §9; preserved deferred design decisions. |
| 0.2.1 | 2026-12-12 | Reconciled registry ownership boundaries with CAPABILITY REGISTRY v0.1.4 and RESOURCE REGISTRY v0.2.0; explicitly assigned RESOURCE_ASSIGNMENT ownership, task-specific lifecycle and history to ORCHESTRA / ORC-001; retained field-level schema and detailed lifecycle contract as deferred design work; no change to Transition Contract v0.2.0. |
| 0.2.2 | 2026-12-13 | Synchronized the parent architecture reference to ORCHESTRA v0.5.1 and clarified the boundary between the ORCHESTRA task lifecycle and external interaction/obligation lifecycles. No new external-obligation state machine or change to Transition Contract v0.2.0. |
| 0.2.3 | 2026-12-18 | Aligned the core execution model with Transition Contract v0.2.1: TASK_STAGE is optional; TASK_OPERATION belongs directly to TASK or to TASK_STAGE; clarified direct, staged and mixed task structures and synchronized Capability Registry and Resource Registry references. |
| 0.2.5 | 2026-12-19 | Synchronized TASK_ATTEMPT ownership and execution-scope wording with the user-agreed amendment and Transition Contract v0.2.3; updated normative references to current TASK_EVENT, TASK_ATTEMPT, TASK_OPERATION, TASK_ATTEMPT_EXECUTION_ITEM and TASK_DELIVERY field models; retained the full cross-document consistency audit as open. |
| 0.2.6 | 2026-12-21 | Synchronized TASK_ATTEMPT scope wording with amendment v0.2.4 §2; added the detailed TASK_DELIVERY model and event-catalogue normative boundaries; aligned the Transition Contract reference and lifecycle scope with v0.2.4 and its managed delivery/execution entities; retained the full cross-document consistency audit as open. |
| 0.2.7 | 2026-12-21 | Corrected the remaining detailed-model reference in §11.7 to Transition Contract v0.2.5 after the ATT-020 placement correction; no lifecycle model or delivery semantics changed. |


---

## 11. Amendment v0.2.4 — task execution scope, history and delivery

This section supersedes earlier statements in this specification where they conflict with the user-agreed amendments dated 2026-12-19. In particular, TASK_ATTEMPT is no longer restricted to one TASK_OPERATION. The consolidated amendment is also recorded in GY-GY_ORCHESTRA_ORC001_V024_ARCHITECTURAL_AMENDMENT.md v0.1.0.

### 11.1. TASK_ATTEMPT scope

TASK_ATTEMPT represents one attempt to execute a defined scope: a whole TASK, one TASK_STAGE, one TASK_OPERATION, or a defined set of stages and/or operations within one TASK.

Every attempt has required task_id, scope_type and scope_id. The complete initial scope, mandatory/optional elements, dependencies, permitted alternatives and applicable conditions are captured in an immutable execution_snapshot. Scope amendments are versioned, justified and authorized; they do not rewrite the initial snapshot. A retry is a new TASK_ATTEMPT with a new ID.

### 11.2. Actual execution episodes

TASK_ATTEMPT_EXECUTION_ITEM records one actual execution episode of one original TASK_STAGE or TASK_OPERATION within one TASK_ATTEMPT. A repeated episode receives a new ID. parent_execution_item_id represents execution hierarchy; previous_execution_item_id links a preceding episode for the same source object; attempt_execution_sequence orders episodes. These are distinct relationships and hierarchy is not dependency. Cycles are prohibited.

Resource assignment does not prove actual participation. Expected and actual executor are recorded separately. Discrepancies are preserved. Execution result, evidence assessment and result assessment are separate.

### 11.3. Result ownership and propagation

EXECUTION_ITEM, TASK_ATTEMPT, TASK_OPERATION, TASK_STAGE and TASK each establish their own result. A lower-level success is input to parent assessment and does not automatically change parent state/result. A lower-level review or correction triggers assessment of affected parents but does not rewrite them automatically.

For TASK_OPERATION, result_status remains result-processing status and is not the lifecycle state or actual execution result. PARTIALLY_COMPLETED is a result characteristic, not a lifecycle state. Execution completion, result establishment, result assessment and closure are separate.

### 11.4. TASK_EVENT registry

The managed entity registry contains 27 types:
TASK, TASK_STAGE, TASK_OPERATION, TASK_ATTEMPT, TASK_ATTEMPT_EXECUTION_ITEM, EVIDENCE, EVIDENCE_ASSESSMENT, EVIDENCE_USAGE, EVIDENCE_CONFLICT, RECOVERY, INTEGRITY_CHECK, QUEUED_OPERATION, INTEGRITY_INCIDENT, EVENT_INTAKE, RESOURCE_ASSIGNMENT, RESULT_REVIEW, CONFLICT, DECISION, IMPLEMENTATION, IMPLEMENTATION_ATTEMPT, VERIFICATION, RESOLUTION_CHAIN, DECISION_REOPENING, TASK_DELIVERY, TASK_FEEDBACK, TASK_DELIVERY_ATTEMPT and TASK_DELIVERY_CONFIRMATION.

TASK_ARTIFACT remains outside the TASK_EVENT registry and uses its specialized artifact/storage history. RECOVERY HISTORY and INTEGRITY CHECK HISTORY are not additional entity types. The independent control log is not an alternative entity-state history.

TASK_EVENT is the single authoritative append-only history for these managed entity types. Each event identifies one changed entity. Multi-entity internal transactions produce one event per changed entity and link them with transaction_id. Entity change and corresponding event are atomic within the applicable internal transaction boundary.

The common event structure contains the 24 fields defined in TASK_EVENT FIELD MODEL v0.3.0. Universal event types are ENTITY_REGISTERED, ENTITY_UPDATED, STATE_TRANSITIONED, RELATIONSHIP_ADDED, RELATIONSHIP_REMOVED, CORRECTION_REGISTERED and ENTITY_ARCHIVED. A domain event that already describes a state transition carries that change in change_set; no duplicate STATE_TRANSITIONED is emitted for the same change.

record_version BIGINT increments once per successful transaction changing the record. state_version BIGINT increments only on lifecycle transition. schema_version belongs to the entity record; event_schema_version belongs to the event; event_catalog_version identifies the event catalogue. These versions are independent.

### 11.5. TASK_ARTIFACT

TASK_ARTIFACT is one logically independent material. Its logical identity, content versions and physical storage instances are distinct. Copying does not create a new logical artifact/content version; content changes create a new version. Backup copies are not alternative sources of truth. Temporary unavailability, permission withdrawal, lawful deletion and irreversible loss are handled as distinct cases. Legal requirements prevail over content preservation. TASK_ARTIFACT is not included in the TASK_EVENT entity registry.

### 11.6. TASK_DELIVERY

One TASK_DELIVERY is one logical transfer to one recipient through one agreed logical route. Multiple materials may be included. A different recipient requires a separate TASK_DELIVERY. The initial manifest is immutable after first dispatch. Additions or scope changes after dispatch require separately identified, versioned manifest amendments with hash, basis and authorization. A technical route may change within the same delivery only if recipient and applicable authority/security conditions remain unchanged.

Two supporting records are required:
- TASK_DELIVERY_ATTEMPT — one concrete send attempt, with independent ID, lifecycle, result and history.
- TASK_DELIVERY_CONFIRMATION — one external confirmation, with independent ID, source/provenance, lifecycle and history.

No separate TASK_DELIVERY_ACCEPTANCE entity is created. Substantive acceptance is performed through VERIFICATION against the exact delivered manifest/version and criteria. TASK_FEEDBACK stores recipient feedback; RESULT_REVIEW handles review of an established result.

TASK_DELIVERY lifecycle: PREPARED, DISPATCHED, IN_TRANSIT, DELIVERED, ACKNOWLEDGED, FAILED, OUTCOME_UNKNOWN, CANCELLED.

Allowed transitions:
- PREPARED → DISPATCHED, CANCELLED.
- DISPATCHED → IN_TRANSIT, DELIVERED, FAILED, OUTCOME_UNKNOWN, CANCELLED.
- IN_TRANSIT → DELIVERED, FAILED, OUTCOME_UNKNOWN, CANCELLED.
- OUTCOME_UNKNOWN → IN_TRANSIT, DELIVERED, ACKNOWLEDGED, FAILED, CANCELLED.
- DELIVERED → ACKNOWLEDGED.

DELIVERED requires reliable delivery of all mandatory manifest items. ACKNOWLEDGED requires valid recipient confirmation for the whole mandatory scope. Partial receipt does not establish either overall state. Failure of one attempt does not automatically fail the parent. OUTCOME_UNKNOWN is not failure. CANCELLED requires valid termination and evidence that the transfer cannot continue.

Aggregate delivery result is separate from lifecycle: FULLY_DELIVERED, PARTIALLY_DELIVERED, NOT_DELIVERED, DELIVERY_OUTCOME_UNKNOWN. Partial result may coexist with FAILED or CANCELLED. Delivery/receipt is not substantive acceptance.

TASK_DELIVERY_ATTEMPT lifecycle: CREATED, DISPATCHED, IN_TRANSIT, DELIVERED, FAILED, OUTCOME_UNKNOWN, CANCELLED. Allowed transitions: CREATED → DISPATCHED/CANCELLED; DISPATCHED → IN_TRANSIT/DELIVERED/FAILED/OUTCOME_UNKNOWN/CANCELLED; IN_TRANSIT → DELIVERED/FAILED/OUTCOME_UNKNOWN; OUTCOME_UNKNOWN → DELIVERED/FAILED/CANCELLED. Direct DISPATCHED → DELIVERED is permitted with reliable evidence. No response alone is not failure. A retry is a new attempt.

TASK_DELIVERY_CONFIRMATION lifecycle: REGISTERED, UNDER_VALIDATION, VALIDATED, REJECTED, DISPUTED, WITHDRAWN. Allowed transitions: REGISTERED → UNDER_VALIDATION/WITHDRAWN; UNDER_VALIDATION → VALIDATED/REJECTED/DISPUTED; VALIDATED → DISPUTED/WITHDRAWN; REJECTED → DISPUTED/WITHDRAWN; DISPUTED → VALIDATED/REJECTED/WITHDRAWN. REGISTERED is not trusted merely because it was received. REJECTED means the confirmation cannot substantiate its claim, not that delivery did not occur. DISPUTED is an explicit lifecycle state. WITHDRAWN preserves the original record and history.

Late confirmations are linked to the original delivery/attempt and recorded as new facts/events. Conflicts are not resolved automatically by recency, count or authority. Archiving does not delete history or prohibit late confirmation intake; the physical archival intake mechanism remains for technical design.

**Detailed delivery model and normative boundaries**

The detailed TASK_DELIVERY model is maintained in `GY-GY_ORCHESTRA_TASK_DELIVERY_FIELD_MODEL.md` v0.2.0. It governs manifest versioning and item versions, artifact-version references, mandatory/optional item status, item-level progress, aggregate result derivation, delivery-attempt and confirmation records, confirmation assessments, provenance, timestamps, archival and late-confirmation handling.

The delivery event catalogue and event application rules are maintained in `GY-GY_ORCHESTRA_TASK_EVENT_AND_CONTROL_INTEGRITY_ARCHITECTURE.md` v0.2.0, Sections 13–14.

Within their respective scopes:
- ORC-001 defines TASK_DELIVERY ownership, architectural boundaries and aggregate lifecycle responsibility.
- The Transition Contract governs permitted lifecycle states and transitions.
- The TASK_DELIVERY Field Model governs detailed delivery records, manifest structure and supporting data.
- The TASK Event and Control Integrity Architecture governs delivery event classification, registration and history.

A failure of an individual delivery attempt does not automatically fail the parent delivery. `FAILED` at the TASK_DELIVERY level requires established inability to achieve the mandatory delivery objective and the absence of further permitted or planned attempts.

Optional item failure does not prevent `FULLY_DELIVERED` where all mandatory items are satisfied. Material uncertainty concerning mandatory items prevents a full-delivery conclusion.

Terminal delivery states are not reopened. Later contradictory information or confirmation is preserved as a new fact and routed through controlled review. Archival does not delete delivery history or prevent the registration and assessment of late confirmations.

### 11.7. Related technical models and implementation boundary

The detailed logical models and event catalogue are maintained in:
- TASK EVENT AND CONTROL INTEGRITY ARCHITECTURE v0.2.0;
- TASK_EVENT FIELD MODEL v0.3.0;
- TRANSITION CONTRACT v0.2.5;
- TASK_ATTEMPT FIELD MODEL v0.2.1;
- TASK_OPERATION FIELD MODEL v0.1.3;
- TASK_ATTEMPT_EXECUTION_ITEM FIELD MODEL v0.1.1;
- TASK_DELIVERY FIELD MODEL v0.2.0.

The above documents are logical architecture/technical design. Physical schema, SQL, Supabase, application code, automated tests, deployment, external provider integration and operational recovery are not implied or claimed. The complete 27-entity event applicability matrix, exact field constraints, EVENT_INTAKE lifecycle closure and full cross-document consistency audit remain open.
