# GY-GY ORCHESTRA — RESOURCE ASSIGNMENT AND ACTUAL PARTICIPATION ARCHITECTURE

**Document ID:** ORC-RA-001  
**Version:** 0.1.0  
**Date:** 2026-12-20  
**Status:** USER-AGREED ARCHITECTURAL PRINCIPLES — CONSOLIDATED DRAFT  
**Owner:** ORCHESTRA / ORC-001  
**Repository:** `DIN222/gygy-club-core`

---

## 1. Purpose

This document consolidates the architecture of resource assignment and actual resource participation in task execution.

It brings together the responsibilities and relationships of:

- `RESOURCE_ASSIGNMENT` — the task-specific management decision to assign a resource;
- `TASK_ATTEMPT` — the immutable snapshot of the assignment and other execution conditions for a particular attempt;
- `TASK_ATTEMPT_EXECUTION_ITEM` — the record of an actual execution episode;
- `TASK_EVENT` — the managed event history;
- `EVIDENCE` and related assessment records — the evidence supporting claims about assignment, participation, use, condition and outcome;
- `RESOURCE REGISTRY` and `CAPABILITY REGISTRY` — the authoritative sources for resource and capability facts.

The purpose of consolidation is to provide one coherent architectural view without merging independently managed entities or transferring ownership between them.

This is an architectural document. It is not a field-level specification, a database schema, a technical design, an implementation contract or evidence of operational deployment.

## 2. Core architectural principle

**Resource assignment, acceptance of an assignment, actual participation and successful execution are separate facts.**

In particular:

1. A resource assignment records a management decision.
2. Acceptance records the response of the assigned resource or its responsible subject.
3. An attempt snapshot records the assignment state and relevant conditions at the time the attempt is established.
4. An execution item records an actual episode of execution and the executor established for that episode.
5. Evidence supports the assessment of what actually happened.
6. A task or operation result is determined independently under its own result and review rules.

No one of these facts may be inferred automatically from another.

## 3. Responsibility and ownership boundaries

### 3.1 RESOURCE REGISTRY

RESOURCE REGISTRY owns authoritative information about:

- `RESOURCE`;
- `RESOURCE_INSTANCE`;
- resource identity, profiles, roles, state and lifecycle within its remit;
- resource-level and instance-level availability facts within the agreed registry responsibility boundary.

It supplies the facts needed for an assignment decision. It does not own the task-specific assignment decision.

### 3.2 CAPABILITY REGISTRY

CAPABILITY REGISTRY owns authoritative information about:

- `CAPABILITY`;
- `CAPABILITY_BINDING`;
- `BINDING_INSTANCE`;
- capability definitions, binding applicability and relevant qualification requirements or restrictions within its remit.

It supplies capability and binding facts. It does not own the task-specific assignment decision.

### 3.3 ORCHESTRA / ORC-001

ORC-001 owns `RESOURCE_ASSIGNMENT`, including:

- the task-specific assignment decision;
- its basis, lifecycle, history and versions;
- its relationship to the assigned resource and capability binding;
- its relationship to the relevant task, stage or operation;
- the comparison between the assignment and actual participation;
- the registration and follow-up of discrepancies.

ORC-001 does not become the owner of resource identity, registry qualification facts, availability facts, ownership rights or administrative authority over a person or resource.

### 3.4 TASK_ATTEMPT and TASK_ATTEMPT_EXECUTION_ITEM

`TASK_ATTEMPT` owns the context of a particular execution attempt and preserves the relevant immutable execution snapshot.

`TASK_ATTEMPT_EXECUTION_ITEM` owns the record of one actual episode of one source execution object within an attempt. It records actual execution context and actual executor facts where established.

Neither entity replaces `RESOURCE_ASSIGNMENT`.

### 3.5 TASK_EVENT and EVIDENCE

`TASK_EVENT` records managed events and changes under its event contract. It does not replace the lifecycle owner of the affected entity.

`EVIDENCE` and its assessment records support claims and conclusions. Evidence does not silently rewrite the facts or lifecycle of the entity it concerns.

## 4. End-to-end architecture

The integrated flow is:

1. **Execution need is identified.** A TASK, TASK_STAGE or TASK_OPERATION requires a resource.
2. **Authoritative facts are obtained.** ORC-001 uses the relevant resource, instance, capability, binding, qualification, availability, state and restriction facts from their owning registries.
3. **Availability and compatibility are assessed.** Existing assignments, time constraints, capability, technical readiness, compatibility and potential conflicts are checked.
4. **Assignment is proposed and decided.** The assignment basis, initiator, decision-maker, required approval, time and conditions are recorded.
5. **The assignment is accepted, refused or left unanswered.** This response is separate from the assignment decision and from actual use.
6. **An attempt snapshot is established.** When a TASK_ATTEMPT is created, it captures the assignments and relevant conditions applicable to that attempt. Later changes do not rewrite the snapshot.
7. **Actual execution episodes are recorded.** TASK_ATTEMPT_EXECUTION_ITEM records the actual episode, actual executor and relevant execution facts where supported.
8. **Events and evidence are retained.** TASK_EVENT and EVIDENCE support traceability, verification and review.
9. **Assignment and actual use are compared.** ORC-001 identifies deviations, partial use, non-use, substitution, unauthorized use and other discrepancies.
10. **The assignment lifecycle is concluded.** Completion, cancellation, revocation, suspension, resumption or early termination is recorded under the applicable rules. Task outcome remains independently determined.

This flow is an architectural relationship, not a prescribed technical sequence or an assumption that every resource requires every event.

## 5. RESOURCE_ASSIGNMENT — agreed architectural contract

The following 27 principles are consolidated from the user-agreed architectural review.

### 5.1 Identity and scope

1. **Independent management record.** RESOURCE_ASSIGNMENT is a standalone ORC-001 entity with its own identity, lifecycle and history. It records a decision to assign a resource; it does not prove that the resource started or completed work.

2. **One assignment target.** Each assignment applies to exactly one target level: TASK, TASK_STAGE or TASK_OPERATION. Separate assignments are created for distinct targets, with explicit relationships where needed.

3. **Specific resource and capability references.** Each assignment references a RESOURCE or RESOURCE_INSTANCE and, where relevant, the applicable CAPABILITY_BINDING. Resource identity, resource instance and capability binding remain distinct.

4. **Decision basis.** The record preserves the execution need, required capability or qualification, availability constraints, selection criteria and material alternatives considered, as applicable.

5. **Decision authorship and authority.** The initiator, decision-maker, required approver and relevant timestamps are recorded separately. An ORCHESTRA recommendation is not itself an authorized management decision.

6. **Validity period.** The assignment records its effective start, planned end, actual termination and reasons for material changes. An open-ended assignment is permitted. Earlier time values remain in history.

### 5.2 Lifecycle and change control

7. **Assignment statuses.** The agreed vocabulary is PROPOSED, PENDING_APPROVAL, ACTIVE, SUSPENDED, COMPLETED, CANCELLED and REVOKED. Every transition records its time, initiator and basis. ACTIVE means the assignment is in force; it does not mean actual use has begun.

8. **Availability check.** Before a decision is accepted, availability is assessed against current assignments, time constraints, qualifications, capabilities, technical readiness, compatibility and conflicts. Unknown availability is not treated as confirmed availability.

9. **Conflict handling.** Conflicting or overlapping assignments are detected and recorded. A conflict does not automatically cancel or overwrite an earlier assignment. Affected assignment decisions are blocked or held for an authorized decision. Concurrent assignments are permitted only where actual compatibility is established.

10. **Amendment and version history.** A change to the assigned resource, target, period, conditions or decision basis is represented by a new version or a distinct change event. The original values and history remain available; actual execution history is not rewritten.

11. **Resource replacement.** Replacement is a separate management operation. The former assignment is retained, the reason is recorded, a new assignment is created and linked to the former one, and the new resource is checked. Actual use before and after replacement remains distinguishable.

12. **Acceptance response.** Acceptance, refusal and non-response are recorded separately from the assignment decision. Acceptance does not prove that execution started. Refusal or expiry of the response period initiates reassessment.

### 5.3 Actual use and participation

13. **Actual start.** The start of actual use is recorded as a separate event linked to the assignment, resource or instance, relevant attempt or execution context, timestamp and source of confirmation.

14. **Actual end.** The end of actual use is recorded separately, including time, reason, assignment and attempt references, work actually performed, resource condition and unresolved obligations. Ending resource use does not establish task success.

15. **Partial and interrupted use.** The architecture supports partial use, intermittent use, multiple usage intervals and an assignment that was never used. Each actual interval has its own time and relationship to the assignment and execution context.

16. **Measured use.** Where meaningful, actual duration, operation count, processed or produced volume, consumption, load and other resource-specific measures may be recorded. Units and data sources are retained. Planned and actual values remain distinct.

17. **Assignment/use discrepancy.** Use of another resource or instance, use without an assignment, non-use of an assigned resource, or material deviation from the assigned mode or volume is recorded as a discrepancy. The original assignment is not silently corrected.

### 5.4 Ending, sharing and responsibility

18. **Cancellation before actual use.** Cancellation before use requires confirmation that use has not begun and that relevant obligations have been checked. CANCELLED or REVOKED is selected according to the reason and authority. If the start of use is unknown, ordinary pre-use cancellation is not assumed.

19. **Early termination.** Early termination of an active assignment is distinct from cancellation before use. Reasons may include loss of availability, technical failure, changed task requirements, authorized decision, incompatibility, risk or replacement. The actual use state and follow-up needs are retained.

20. **Suspension and resumption.** An assignment may be temporarily suspended without being cancelled. The reason, initiator, start, expected resumption conditions, restrictions and subsequent resumption or termination are recorded. Suspension does not automatically suspend the whole task.

21. **Shared use.** One resource may be assigned to several tasks, stages or operations when its characteristics and availability permit. Concurrent and sequential occupancy, compatibility, load allocation and distinct task relationships are maintained without double-counting the same actual use.

22. **Transfer between tasks.** Transfer is a separate management event. Previous obligations are checked, the former assignment is ended or amended as appropriate, a new assignment is created, and the relationship, time and responsible subjects are recorded. Execution history and results remain separate.

23. **Responsibility roles.** Owner, availability manager, custodian, direct user and receiving subject are distinct roles and may be held by different parties. Assignment does not transfer ownership or automatically grant administrative authority.

24. **Damage and condition incidents.** Damage, failure, deterioration, loss of operability, overload and maintenance needs are recorded and linked to relevant assignments and usage intervals where established. Registration of an incident does not automatically establish user fault.

### 5.5 Evidence and audit

25. **Evidence and reliability.** Supporting sources may include system logs, telemetry, executor reports, responsible-person confirmations, documents, inspection results and other admissible sources. Source, receipt time, author/system and reliability assessment are retained. Conflicting evidence is preserved until separately assessed.

26. **Lifecycle audit.** Creation, approval, availability checks, acceptance or refusal, amendments, replacement, suspension, actual start and end, discrepancies, incidents, cancellation and termination remain traceable. Each event has an identifier, timestamp, initiator, basis and relevant links. History is not overwritten retroactively.

27. **Responsibility boundary.** ORC-001 owns the assignment lifecycle, history and task-specific reconciliation. RESOURCE REGISTRY and CAPABILITY REGISTRY remain authoritative for their respective facts. Evidence sources establish actual-use facts. ORC-001 does not assume registry ownership, resource ownership or automatic fault determination.

## 6. TASK_ATTEMPT snapshot and assignment history

At the creation of a TASK_ATTEMPT, the assignment set applicable to that attempt is captured in its execution snapshot.

The snapshot:

- identifies the relevant RESOURCE_ASSIGNMENT records and their applicable versions;
- preserves the assignment state and relevant resource/capability facts used for the attempt, to the extent defined by the snapshot contract;
- allows the attempt to be interpreted using the conditions applicable when it was established;
- is not rewritten when a later attempt receives a different assignment or when current registry facts change.

A later change to RESOURCE_ASSIGNMENT is a new event/version and does not retroactively alter an earlier attempt snapshot.

The exact snapshot payload, registry fact versioning and technical consistency mechanism remain matters for subsequent design.

## 7. Actual participation through TASK_ATTEMPT_EXECUTION_ITEM

TASK_ATTEMPT_EXECUTION_ITEM represents one actual episode of one source TASK_STAGE or TASK_OPERATION within a TASK_ATTEMPT.

It may reference RESOURCE_ASSIGNMENT, but that reference is not proof of actual participation.

The actual executor and expected/assigned executor are distinct:

- the assignment identifies the resource selected by the management decision;
- the execution item records the actual executor where established;
- evidence supports the actual executor and participation facts;
- discrepancies between assigned and actual executor remain visible and are assessed separately.

An execution item is not a substitute for RESOURCE_ASSIGNMENT, nor does it own registry identity or capability qualification.

## 8. TASK_EVENT and EVIDENCE relationships

TASK_EVENT provides the managed event history for relevant changes and occurrences. It must reference the correct managed entity and execution context where applicable. Event registration does not itself change an entity's state unless the owning lifecycle rules authorize that transition.

EVIDENCE provides support for claims about:

- assignment decisions and approvals;
- resource availability or condition;
- acceptance or refusal;
- actual start, use and end;
- actual executor identity and participation;
- deviations, incidents and measured use.

Evidence receipt, evidence assessment, entity lifecycle and execution result are separate dimensions. Conflicting or incomplete evidence is not silently resolved by assumption.

## 9. Five mandatory consistency controls

The cross-review identified five controls that must remain explicit in any subsequent design.

1. **Assignment state versus actual use:** ACTIVE is an assignment status, not proof of use.
2. **Versions versus events:** changes preserve the original version and append the change history.
3. **Distinct termination semantics:** COMPLETED, CANCELLED, REVOKED and early termination are not interchangeable; exact transition conditions must be specified.
4. **No double-counting:** shared use requires distinct assignment links and non-duplicated actual usage accounting.
5. **Registry ownership:** changes in current registry data do not rewrite the historical basis or snapshot of an accepted assignment.

## 10. Relationship to the technical design package

The existing TD allocation register assigns resource assignment and registry snapshots to **TD-004 — Resource Assignment and Registry Integration Architecture**.

This architecture provides the consolidated conceptual basis for TD-004. TD-004 must subsequently define, without reopening the agreed ownership boundary:

- the field-level RESOURCE_ASSIGNMENT model;
- lifecycle and transition matrix, including cancellation, revocation, completion and early termination;
- registry references and the relevant fact/version snapshots;
- availability and qualification checks across registry-owned levels;
- relationship to TASK_ATTEMPT snapshots and TASK_ATTEMPT_EXECUTION_ITEM;
- actual-use evidence and assignment history;
- cross-document integrity and interface contracts.

This document does not claim that TD-004 is completed. It does not define physical database tables, SQL, Supabase implementation, APIs, code, tests or deployment.

## 11. Source documents and architectural dependencies

The consolidated architecture must be read together with the applicable current revisions of:

- ORC-001 TASK MANAGEMENT SPECIFICATION;
- TASK MANAGEMENT ARCHITECTURE;
- RESOURCE REGISTRY ARCHITECTURE;
- CAPABILITY REGISTRY ARCHITECTURE;
- TASK_ATTEMPT FIELD MODEL;
- TASK_ATTEMPT_EXECUTION_ITEM FIELD MODEL;
- TASK_EVENT FIELD MODEL and TASK EVENT AND CONTROL INTEGRITY ARCHITECTURE;
- TRANSITION CONTRACT;
- TD DOCUMENT ALLOCATION AND GAP REGISTER.

The DRAGA1 accumulator retains the discussion history and the record of the 27-question review. This document consolidates the cross-entity architecture but does not silently supersede or amend the normative source documents listed above.

## 12. Review result and status

- RESOURCE_ASSIGNMENT architectural review: 27/27 questions agreed.
- Cross-review: completed.
- Critical contradictions requiring reversal of the agreed decisions: none identified.
- Additional consistency controls: five, incorporated in §9.
- Consolidation: assignment, attempt snapshot, actual execution episode, event history and evidence are described as one integrated architecture while retaining separate entity ownership.
- Functional specification, technical design, implementation, testing and deployment: not completed or claimed by this document.

**Status: USER-AGREED ARCHITECTURAL PRINCIPLES — CONSOLIDATED DRAFT.**

---

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-12-20 | Initial consolidated architecture based on 27 user-agreed RESOURCE_ASSIGNMENT principles and cross-entity consistency review. |
