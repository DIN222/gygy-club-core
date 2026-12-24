# GY-GY ORCHESTRA — TASK_EVENT APPLICABILITY MATRIX

**Document ID:** TD-003-WM-EVT-002  
**Version:** 0.1.0  
**Date:** 2026-12-24  
**Status:** ANALYTICAL DRAFT — REGISTRY-ALIGNED; TECHNICAL VERIFICATION OPEN  
**Parent:** TD-003 — Task and Execution Data Architecture  
**Related model:** TASK_EVENT FIELD MODEL v0.3.4  
**Related architecture:** TASK EVENT AND CONTROL INTEGRITY ARCHITECTURE v0.2.0  
**Scope note:** The matrix covers the 27 managed entity types in the TASK_EVENT registry. RESOURCE_ASSIGNMENT is included because it is explicitly present in that registry, although its entity ownership and detailed design are allocated to ORC-001 / TD-004. TASK_EVENT is the event-history mechanism, not one of the managed entity types.

---

## 1. Purpose and status

This document consolidates the analytical applicability review of seven universal event types against the managed entity registry defined in TASK_EVENT FIELD MODEL §2.

This revision corrects the scope error in the earlier working matrix:
- TASK_EVENT is removed from the entity rows because it is the event-history mechanism, not an entity managed by its own TASK_EVENT records.
- RESOURCE_ASSIGNMENT is included as registry item 15 of 27. Its task-specific ownership is ORC-001; its detailed architecture is allocated to TD-004.
- TASK_ARTIFACT remains outside the TASK_EVENT registry and retains specialized artifact/storage history.

The seven event types and the 27-entity registry are source-aligned. The applicability classifications below preserve the previously agreed analytical review, with the RESOURCE_ASSIGNMENT row added from ORC-RA-001. This document does **not** claim that all 189 cells have completed field-level and specialized-event verification.

## 2. Controlled scope: 27 managed entity types

The registry order is reproduced from TASK_EVENT FIELD MODEL v0.3.4 §2:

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

**Scope control:** TASK_EVENT itself is not a row in this matrix. It is the authoritative append-only event history. TASK_ARTIFACT is excluded by the registry and uses specialized artifact/storage history. RECOVERY HISTORY and INTEGRITY CHECK HISTORY are not additional entity types. The independent control log is not an alternative entity-state history.

## 3. Universal event types

The TASK_EVENT FIELD MODEL recognizes these seven universal event types:

1. `ENTITY_REGISTERED`
2. `ENTITY_UPDATED`
3. `STATE_TRANSITIONED`
4. `RELATIONSHIP_ADDED`
5. `RELATIONSHIP_REMOVED`
6. `CORRECTION_REGISTERED`
7. `ENTITY_ARCHIVED`

They apply conditionally, not automatically to every entity. A universal event must not duplicate a domain event that already records the same fact or transition.

## 4. Applicability matrix — 27 × 7

| Managed entity | ENTITY_REGISTERED | ENTITY_UPDATED | STATE_TRANSITIONED | RELATIONSHIP_ADDED | RELATIONSHIP_REMOVED | CORRECTION_REGISTERED | ENTITY_ARCHIVED |
|---|---|---|---|---|---|---|---|
| TASK | Да | Огр. | Огр. | Связь | Связь | Да | Откр. |
| TASK_STAGE | Да | Огр. | Огр. | Связь | Связь | Да | Откр. |
| TASK_OPERATION | Да | Огр. | Огр. | Связь | Связь | Да | Откр. |
| TASK_ATTEMPT | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| TASK_ATTEMPT_EXECUTION_ITEM | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| EVIDENCE | Да | Огр. | Усл. | Связь | Связь | Да | Откр. |
| EVIDENCE_ASSESSMENT | Да | Огр. | Усл. | Связь | Связь | Да | Откр. |
| EVIDENCE_USAGE | Да | Огр. | Усл. | Связь | Связь | Да | Откр. |
| EVIDENCE_CONFLICT | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| RECOVERY | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| INTEGRITY_CHECK | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| QUEUED_OPERATION | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| INTEGRITY_INCIDENT | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| EVENT_INTAKE | Да | Огр. | Усл. | Связь | Связь | Да | Откр. |
| RESOURCE_ASSIGNMENT | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| RESULT_REVIEW | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| CONFLICT | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| DECISION | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| IMPLEMENTATION | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| IMPLEMENTATION_ATTEMPT | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| VERIFICATION | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| RESOLUTION_CHAIN | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| DECISION_REOPENING | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| TASK_DELIVERY | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| TASK_FEEDBACK | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| TASK_DELIVERY_ATTEMPT | Да | Огр. | Да | Связь | Связь | Да | Откр. |
| TASK_DELIVERY_CONFIRMATION | Да | Огр. | Усл. | Связь | Связь | Да | Откр. |

**Count check:** 27 managed entities × 7 universal event types = 189 applicability cells.

### 4.1 Legend

- **Да** — applicable in principle, subject to the entity's rules and the prohibition on duplicating a specialized event.
- **Огр.** — applicable only to permitted mutable attributes; it must not replace specialized changes, lifecycle transitions, new attempts, new versions or result records.
- **Усл.** — conditional; use only if the entity has a separately established lifecycle transition to record and no specialized event already captures that transition.
- **Связь** — only for independently managed relationships with their own identity, state or lifecycle. Ordinary foreign keys, mandatory ownership and simple references do not qualify.
- **Откр.** — entity-specific archival permission and policy remain unresolved; this is not approval to archive.

## 5. Entity-specific note: RESOURCE_ASSIGNMENT

RESOURCE_ASSIGNMENT is included because TASK_EVENT FIELD MODEL v0.3.4 and ORC-001's managed-entity registry explicitly include it among the 27 managed types.

Its ownership boundary remains:
- ORC-001 owns the task-specific assignment decision, lifecycle, history and versions.
- RESOURCE REGISTRY and CAPABILITY REGISTRY remain authoritative for resource and capability facts.
- TASK_ATTEMPT preserves the applicable assignment snapshot for an attempt.
- TASK_ATTEMPT_EXECUTION_ITEM records actual execution episodes and actual executor facts where established.
- Assignment, acceptance, actual participation and successful execution are separate facts.

The RESOURCE_ASSIGNMENT lifecycle vocabulary consolidated in ORC-RA-001 §5.2 is PROPOSED, PENDING_APPROVAL, ACTIVE, SUSPENDED, COMPLETED, CANCELLED and REVOKED. Therefore a lifecycle-transition event is applicable in principle, subject to the specialized event catalogue and the no-duplicate rule. A change to assignment target, resource, period, conditions or decision basis must preserve version/history; it must not be treated as an unrestricted generic update. Archive policy remains open.

The detailed RESOURCE_ASSIGNMENT field model and transition contract are allocated to TD-004 and are not claimed complete by this matrix.

## 6. General rules governing all rows

### 6.1 No duplication of specialized events

A universal event is not emitted again when the same domain fact is already represented by a specialized event. It is used only for a distinct fact not otherwise covered. One action must not create semantically duplicate events.

### 6.2 ENTITY_UPDATED

ENTITY_UPDATED records a change to permitted mutable attributes. It:
- does not replace a lifecycle-transition event;
- does not bypass entity-specific change controls;
- does not replace registration of a new attempt, version or result;
- does not rewrite historical facts;
- does not replace CORRECTION_REGISTERED when previously registered erroneous information is being corrected.

### 6.3 STATE_TRANSITIONED

STATE_TRANSITIONED records only a permitted lifecycle transition. It must not be inferred from a changed result, assessment, confirmation, decision content or another independent dimension. If a domain event already captures the transition, a duplicate universal transition event is not emitted.

### 6.4 RELATIONSHIP_ADDED and RELATIONSHIP_REMOVED

These apply only to independently managed relationships that have their own identity, state or lifecycle. A foreign key, required ownership or ordinary reference alone is not a relationship event.

### 6.5 CORRECTION_REGISTERED

A correction preserves the original information and traceable history. Its basis, author and time are retained where required by the model. A correction does not automatically reverse earlier decisions, assessments or verification results; affected procedures require separate review.

### 6.6 ENTITY_ARCHIVED

ENTITY_ARCHIVED is not presumed applicable to every entity. Archiving requires an explicit entity-specific policy and checks of unfinished processes and dependencies. It is not physical deletion, does not erase history and does not cascade automatically to child or related entities. ENTITY_RESTORED is not part of the current seven-event catalogue.

### 6.7 Confirmed facts and idempotency

Universal events represent confirmed domain facts, not merely technical activity. Repeated signal delivery, command retries or technical failure must not create duplicate events or false claims of successful change. Idempotency and reliable registration must preserve consistency between entity changes and their authoritative TASK_EVENT records.

## 7. Cross-entity invariants to preserve

The detailed verification must preserve at least these boundaries:

- A child entity's result does not automatically make its parent TASK successful.
- Queueing does not mean execution has started.
- Sending a delivery does not prove receipt or acceptance.
- EVIDENCE registration does not establish its credibility or acceptance.
- Registering an assessment does not rewrite evidence history.
- A DECISION is distinct from an AI/ORCHESTRA recommendation.
- IMPLEMENTATION is distinct from each IMPLEMENTATION_ATTEMPT.
- A VERIFICATION result is distinct from the lifecycle of the entity being verified.
- Closing conflict handling or a resolution chain does not by itself prove that the underlying cause was removed.
- Late information and corrections remain linked to the original attempt, delivery, check or decision; terminal history is not rewritten.
- RESOURCE_ASSIGNMENT is distinct from acceptance, actual use and successful execution.

## 8. Verification status and remaining work

### 8.1 Completed in this revision

- The managed-entity list has been aligned to the exact 27-type registry in TASK_EVENT FIELD MODEL v0.3.4 §2.
- TASK_EVENT has been removed as a matrix row.
- RESOURCE_ASSIGNMENT has been included as registry item 15, with its ownership boundary and lifecycle basis checked against ORC-RA-001 v0.1.0.
- The arithmetic scope is 27 × 7 = 189 cells.
- The seven universal event names and their conditional nature are aligned to TASK_EVENT FIELD MODEL §5.

### 8.2 Still open — do not treat as technically closed

- Verify each of the 189 cells against the current detailed field model and lifecycle contract of its entity.
- Cross-check each cell against the complete specialized event catalogue, including the delivery and evidence event catalogues, to eliminate semantic duplication.
- Confirm which entities have a formally established lifecycle and whether each transition is already represented by domain events.
- Verify independently managed relationships against each entity's relationship model.
- Confirm correction, provenance, versioning and immutability rules for every entity.
- Establish an explicit archive policy or prohibition for each entity.
- Complete TASK_FEEDBACK's field-level model and reconcile its lifecycle/event applicability; its inclusion in the registry does not itself establish a complete entity model.
- Complete RESOURCE_ASSIGNMENT's TD-004 field-level model and transition contract; ORC-RA-001 is an architectural consolidation, not the completed technical model.
- Resolve EVENT_INTAKE lifecycle and processing-state boundaries where still open.
- Verify transaction atomicity, idempotency, retries, event ordering and late/duplicate delivery handling against the final technical contracts.
- Record discrepancies and proposed source-document changes separately. This matrix does not authorize silent amendments to normative source documents.

**Not asserted:** completion of the full 189-cell technical audit; approval as a normative catalogue; implementation, automated testing, deployment or live database changes.

## 9. Readiness and next gate

**Current status:** ANALYTICAL DRAFT — REGISTRY-ALIGNED; TECHNICAL VERIFICATION OPEN.

The scope error in the prior working matrix is corrected. The matrix is now placed in the permanent repository as a traceable work product, but it is not represented as a fully verified or approved technical standard.

The next gate is a cell-by-cell technical reconciliation against the current entity models, lifecycle contracts and specialized event catalogue. Any resulting normative changes require their own review and authorization.

---

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-12-24 | Initial repository consolidation. Corrected the registry scope by removing TASK_EVENT as a managed-entity row and including RESOURCE_ASSIGNMENT; retained explicit open status for the 189-cell technical verification. |
