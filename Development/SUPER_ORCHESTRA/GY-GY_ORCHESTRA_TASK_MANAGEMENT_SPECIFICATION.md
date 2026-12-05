# GY-GY ORCHESTRA — TASK MANAGEMENT SPECIFICATION

**Document ID:** `ORC-001`  
**Version:** `0.1.0`  
**Date:** `2026-12-05`  
**Status:** `DRAFT — RECONSTRUCTED ARCHITECTURAL BASELINE`  
**Parent architecture:** `GY-GY_ORCHESTRA_ARCHITECTURE.md`  
**Normative lifecycle contract:** `GY-GY_ORCHESTRA_TRANSITION_CONTRACT.md` v0.2.0

> This document restores the missing parent specification referenced by Transition Contract v0.2.0. It consolidates the recoverable ORC-001 task-management model. It is a design document, not a database schema or implementation claim. Details not established by the approved Transition Contract remain explicitly open.

---

## 1. Purpose

ORC-001 defines the task-management domain of GY-GY ORCHESTRA: registration and coordination of tasks, decomposition into executable stages and operations, tracking of execution attempts, preservation of history and results, delivery to the requesting system, and collection of feedback.

ORCHESTRA is the owner of its task lifecycle and maintains its own task-management storage. Functional systems submit requests and receive statuses/results, but do not independently change ORCHESTRA task states.

## 2. Scope and responsibility

ORC-001 is responsible for:
- registering an incoming task and its originating context;
- maintaining the task hierarchy and execution dependencies;
- coordinating task stages and operations;
- tracking execution attempts and their outcomes;
- preserving an immutable history of significant lifecycle events;
- associating task inputs, outputs and supporting artifacts;
- recording delivery of results to the requesting system;
- recording feedback relevant to task quality and subsequent improvement;
- supporting pause, resume, cancellation, recovery and traceability under the Transition Contract.

ORC-001 does not itself define:
- how a capability is classified or described (CAPABILITY REGISTRY);
- what resources exist or how they are qualified (RESOURCE REGISTRY / Capability Registry);
- how external information sources are catalogued (SOURCE REGISTRY);
- which provider or executor is selected for a specific operation;
- the internal implementation of a capability;
- the business lifecycle of orders, payments, production jobs or other records owned by club systems;
- the final database technology or physical schema.

## 3. Core execution hierarchy

The core execution hierarchy is:

`TASK → TASK_STAGE → TASK_OPERATION → TASK_ATTEMPT`

Each level has its own identity, state, lifecycle and history. A parent entity coordinates or aggregates its children but does not erase their individual execution facts.

### 3.1 TASK

TASK represents the complete logical request accepted by ORCHESTRA. It preserves the originating request, requester/context, task intent, requirements, acceptance criteria, current coordination state and final outcome.

A TASK may be decomposed into one or more TASK_STAGE records. The decomposition and execution plan may evolve while preserving the original request and significant decision history.

### 3.2 TASK_STAGE

TASK_STAGE represents a logical phase or bounded part of a task. It may contain one or more TASK_OPERATION records and expresses dependencies, sequencing or parallelizable work.

A stage is a coordination level; it is not itself an executor or capability.

### 3.3 TASK_OPERATION

TASK_OPERATION represents a specific executable unit assigned to a capability and an eligible execution binding/resource under a concrete execution contract.

An operation may have one or more attempts according to the retry and uncertainty rules of the Transition Contract. An operation is not equivalent to a provider request: technical retries internal to an API interaction do not automatically create a new ORCHESTRA attempt.

### 3.4 TASK_ATTEMPT

TASK_ATTEMPT represents one concrete attempt to execute an operation. It captures the actual execution conditions and the outcome evidence for that attempt.

A new attempt is not created merely because configuration or registry data changes after a command has been sent. The prior attempt's actual outcome must be established or handled under the `OUTCOME_UNKNOWN` rules before a repeat is considered.

The attempt's execution-condition snapshot is immutable once the execution command has been sent, except for permitted outcome refinement through the event history and the explicit state transitions defined by the Transition Contract.

## 4. Supporting records

The recoverable ORC-001 model also identifies supporting records. Their detailed field-level schemas remain open.

### 4.1 TASK_EVENT

TASK_EVENT records significant events in the task lifecycle, including state transitions, routing decisions, clarifications, execution decisions, errors, recovery actions, result confirmations and other traceable facts.

The event history is append-oriented and must not be rewritten to make later knowledge appear as if it were known earlier.

### 4.2 TASK_ARTIFACT

TASK_ARTIFACT associates files, data objects, references or other material with a task, stage, operation or attempt. It records the artifact's role in the execution context and its relationship to the relevant task entity.

The authoritative storage and retention of an artifact remain with the designated storage system; the task record may hold a controlled reference rather than duplicate the artifact.

### 4.3 TASK_DELIVERY

TASK_DELIVERY records the hand-off of a result to the requesting or consuming system, including the target, delivery status and relevant confirmation/error evidence.

Delivery is distinct from successful execution: an operation may succeed while result delivery remains pending or fails.

### 4.4 TASK_FEEDBACK

TASK_FEEDBACK records feedback received about a task, result or delivery. Feedback may originate from a user, a functional system or an authorized evaluation mechanism.

Feedback is evidence for assessment and learning; it does not retroactively rewrite the original execution history or automatically change governance decisions.

## 5. Lifecycle authority and state transitions

ORCHESTRA is the sole owner of ORCHESTRA TASK lifecycle state changes. External systems may submit requests, commands, facts, results and feedback through defined interfaces, but do not directly mutate lifecycle state.

The detailed state lists, transition matrices, initiator permissions, invariants, cancellation, pause/resume, idempotency, concurrency and late-result rules are defined by the normative `GY-GY_ORCHESTRA_TRANSITION_CONTRACT.md` v0.2.0.

This document does not reproduce or override those matrices. In case of conflict, the approved Transition Contract governs state transitions until a formally approved successor replaces it.

## 6. Execution and registry relationship

The task-management flow consumes information from the registries but does not own those registries.

1. TASK is registered from a request received through the Club Block or another authorized entry point.
2. ORCHESTRA analyses the task and determines required capabilities.
3. Task decomposition and execution planning define the stages and operations.
4. Capability/resource matching identifies eligible execution options.
5. The selected binding, resource instance, constraints, permissions and execution conditions are checked.
6. The execution snapshot is recorded before the external command is sent.
7. The attempt is executed and observed.
8. The result is assessed and associated with the operation/task.
9. The result is delivered to the requesting system.
10. Significant events and permitted feedback are preserved.

The exact field-level contract between ORC-001 and the registries remains a separate design task.

## 7. Error, uncertainty and recovery

A technical timeout is not proof that an external operation failed. Where the outcome cannot be established, the attempt/operation must remain subject to the Transition Contract's uncertainty rules.

Pause, resume and cancellation are controlled lifecycle operations, not simple UI flags. A cancellation request is not proof that an external execution has physically stopped. Late valid evidence may refine the relevant attempt without reopening a terminal parent task or operation where the Transition Contract prohibits it.

Recovery must preserve the original task identity and history. It must not silently duplicate an operation or create an unsafe repeat.

## 8. Traceability requirements

The task-management model must allow an authorized reviewer to reconstruct:
- the originating request and relevant clarifications;
- the requirements and acceptance criteria used;
- task decomposition and significant plan changes;
- capability and resource selection decisions and their reasons;
- the binding and execution conditions used by each attempt;
- significant execution parameters and technical outcomes;
- errors, uncertainty, pause, resume, cancellation and recovery events;
- produced artifacts and result assessment;
- delivery attempts and confirmations;
- feedback associated with the task/result.

Sensitive payloads and secrets must not be copied into general event records. References and controlled evidence should be used where appropriate.

## 9. Storage and implementation boundary

ORCHESTRA has its own task storage and owns the logical lifecycle of its tasks. The concrete database, physical schema, transaction strategy, event delivery mechanism, retention/archival policy, access-control implementation and recovery infrastructure remain open technical decisions.

Approval of this specification would not by itself authorize a Supabase migration, schema change, code deployment or modification of live systems.

## 10. Open design decisions

1. Final field-level schemas and key relationships for TASK, TASK_STAGE, TASK_OPERATION and TASK_ATTEMPT.
2. Detailed schemas for TASK_EVENT, TASK_ARTIFACT, TASK_DELIVERY and TASK_FEEDBACK.
3. Exact request/response contracts between ORCHESTRA and each functional system.
4. Physical storage, transaction and event-delivery architecture.
5. Retention, archival, privacy and deletion rules for task data and artifacts.
6. Access control and authorization model for human, system and external initiators.
7. Exact mapping between task states and user-facing status messages.
8. Formal integration of RESOURCE_ASSIGNMENT, RESOURCE/CAPABILITY snapshots and execution evidence.
9. Recovery procedures and operational monitoring requirements.

## 11. Consistency and approval status

This draft is intended to complement, not replace:
- `GY-GY_ORCHESTRA_ARCHITECTURE.md` v0.4.0;
- `GY-GY_ORCHESTRA_TRANSITION_CONTRACT.md` v0.2.0;
- `GY-GY_ORCHESTRA_CAPABILITY_REGISTRY_ARCHITECTURE.md` v0.1.3.

The transition rules are referenced as normative. The task-management parent specification remains DRAFT pending review of the complete entity model and supporting records.

**Architecture status:** DRAFT.  
**Implementation status:** not asserted.  
**Database/Supabase changes:** none.

---

## 12. Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-12-05 | Reconstructed parent specification for ORC-001; restored core hierarchy, supporting records, lifecycle ownership, traceability and open implementation decisions |
