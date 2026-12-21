# GY-GY ORCHESTRA — TD TRACEABILITY MATRIX

**Document ID:** TD-TRACEABILITY-001  
**Version:** 0.1.0  
**Date:** 2026-12-21  
**Status:** REVIEW DRAFT — NOT APPROVED  
**Parent document:** TD-001 — Technical Architecture of ORCHESTRA v0.2.4  
**Repository target:** Development/SUPER_ORCHESTRA/GY-GY_ORCHESTRA_TD_TRACEABILITY_MATRIX.md

---

## 1. Purpose

This document establishes traceability between:

- the architectural requirements and coverage criteria of TD-001;
- the eight logical ORCHESTRA components;
- the fourteen technical design areas;
- GAP-01–GAP-14 and DEC-01–DEC-16;
- cross-cutting mechanisms M1–M5;
- the eight normative end-to-end flow families;
- the technical documents responsible for further detailing.

Its purpose is to make the relationship between architectural coverage, technical design work, evidence, and unresolved decisions explicit.

This document is a traceability instrument. It does not replace TD-001, TD-ALLOCATION-001, TD-GAP-001, TD-PROGRESS-001, the Transition Contract, or the applicable functional and registry documents.

## 2. Source authority and interpretation

### 2.1. Document roles

| Document | Version / status | Role in this matrix |
|---|---|---|
| ORCHESTRA Architecture | v0.5.1 — APPROVED | Normative architectural foundation |
| TD-001 | v0.2.4 — DRAFT | Overall technical architecture and §16 review criteria |
| ORC-001 Task Management Specification | v0.2.7 — APPROVED ARCHITECTURAL DOCUMENT | Task management responsibility and lifecycle model |
| ORCHESTRA Transition Contract | v0.2.5 — approved baseline with user-agreed amendments | Authoritative task transition constraints |
| TD-ALLOCATION-001 | v0.1.0 — APPROVED | Primary ownership of the fourteen technical design areas |
| TD-GAP-001 | v0.1.0 — WORKING DRAFT — NOT APPROVED | Working register of technical gaps and open decisions |
| TD-PROGRESS-001 | v0.1.2 — WORKING REGISTER — DRAFT | Work sequence, progress and historical checkpoints |
| E2E-REVIEW-001 | v0.1.0 | Analytical evidence from end-to-end scenario review |
| TD-002 | v0.1.0 — APPROVED | Common data model and storage architecture |
| Capability Registry Architecture | v0.1.5 | Capability and binding authority boundaries |
| Resource Registry Architecture | v0.3.0 | Resource and resource-instance authority boundaries |
| Source Registry Architecture | v1.0.0 | Source registry authority boundaries |

### 2.2. Interpretation rules

1. Approved architectural and functional documents retain their established authority.
2. TD-001 v0.2.4 is a DRAFT. Its coverage can be assessed, but its draft status must not be presented as approval.
3. TD-ALLOCATION-001 determines primary TD ownership for the fourteen technical design areas. This matrix does not reallocate that ownership.
4. TD-GAP-001 is a working draft. Its GAP and DEC records are working-register content, not independently approved architectural decisions.
5. E2E-REVIEW-001 supplies analytical evidence. It does not close technical gaps or open decisions.
6. A traceability relationship does not mean that the referenced technical work is complete.
7. Historical records and dated checkpoints must remain identifiable and must not be silently rewritten as current decisions.

## 3. Traceability of the eight logical components

The following table maps the eight TD-001 components to their architectural foundation. It is not a reassignment of technical document ownership.

| TD-001 component | Architectural foundation |
|---|---|
| C1 — Central Interaction Core | Central interaction contour, §3.1 |
| C2 — Communication Contour | Communication channels, §3.4 |
| C3 — Intellectual Processing | Intellectual processing, §3.5 |
| C4 — Routing and Coordination | Task coordination, §3.6; routing, §4 |
| C5 — Integration Contour | Integration with functional systems, §3.8 |
| C6 — Resource-Operational Contour | Resource provision, §3.7 |
| C7 — Obligations Management Contour | Obligations management across the interaction lifecycle, §§1.3 and 3.1 |
| C8 — Data, History and Observability Contour | Traceability, cross-cutting controls, feedback, §§2.8, 3.9 and 9 |

The eight components represent logical responsibility areas. They do not require eight independent services, servers, or software modules.

The mapping above describes architectural correspondence only. Primary ownership of technical design areas remains governed by TD-ALLOCATION-001.

## 4. Traceability of the fourteen technical design areas

The fourteen areas below are taken from TD-001 §15.3 and allocated in TD-ALLOCATION-001 §4.

| No. | Technical design area | Primary TD owner | GAP record |
|---:|---|---|---|
| 1 | Physical data model and storage structures | TD-002 | GAP-01 |
| 2 | TASK, TASK_STAGE, TASK_OPERATION and TASK_ATTEMPT schemas | TD-003 | GAP-02 |
| 3 | TASK_EVENT, TASK_ARTIFACT, TASK_DELIVERY and TASK_FEEDBACK schemas and relationships | TD-003 | GAP-03 |
| 4 | RESOURCE_ASSIGNMENT schema and registry snapshots | TD-004 | GAP-04 |
| 5 | Technical interfaces and integration contracts | TD-005 | GAP-05 |
| 6 | Event exchange and result delivery | TD-006 | GAP-06 |
| 7 | Transaction integrity and consistency | TD-007 | GAP-07 |
| 8 | Idempotency, retries and duplicate protection | TD-007 | GAP-08 |
| 9 | Execution environment and compute resources | TD-008 | GAP-09 |
| 10 | Routing and coordination | TD-010 | GAP-10 |
| 11 | Authorization, access control and secrets management | TD-009 | GAP-11 |
| 12 | Storage, archiving, retention, privacy and deletion | TD-009 | GAP-12 |
| 13 | Recovery, monitoring and operational control | TD-010 | GAP-13 |
| 14 | Communication channels and external integration implementation | TD-010 | GAP-14 |

### 4.1. Ownership boundary

The primary TD owner is responsible for the normative technical design of the assigned area.

Other TD documents may provide dependencies, interfaces, constraints, or supporting detail. Such participation does not transfer primary ownership.

### 4.2. GAP-12 responsibility clarification

TD-009 remains the primary owner of retention, privacy, and deletion policy and controls.

Related responsibilities remain distributed as follows:

- TD-002 — physical storage and archive structures;
- TD-009 — policy, privacy, retention and deletion controls;
- TD-010 — operational restoration and recovery.

This clarification does not change the allocation in TD-ALLOCATION-001.

## 5. Traceability of DEC-01–DEC-16

The titles, primary owners and dependencies below reproduce TD-GAP-001 §5. They remain working-register entries and all decisions remain OPEN.

| Decision | Decision subject | Primary TD owner | Dependencies |
|---|---|---|---|
| DEC-01 | Database and storage technology | TD-002 | TD-003, TD-004, TD-007 |
| DEC-02 | Physical schemas, keys and identifier formats | TD-002 | TD-003, TD-004 |
| DEC-03 | Indexing, search, partitioning and data placement | TD-002 | TD-003, TD-009 |
| DEC-04 | Migration, synchronization and backup technology | TD-002 | TD-007, TD-009, TD-010 |
| DEC-05 | TASK and supporting-record field models | TD-003 | TD-002, TD-007 |
| DEC-06 | TASK_EVENT applicability and supporting history model | TD-003 | TD-002, TD-006, TD-007 |
| DEC-07 | RESOURCE_ASSIGNMENT snapshot structure and lifecycle | TD-004 | TD-002, TD-003 |
| DEC-08 | Interface protocol and contract versioning | TD-005 | TD-006, TD-009, TD-010 |
| DEC-09 | Event exchange topology and delivery guarantees | TD-006 | TD-005, TD-007 |
| DEC-10 | Transaction boundaries and concurrency strategy | TD-007 | TD-002, TD-003, TD-006 |
| DEC-11 | Idempotency keys and retry policy | TD-007 | TD-003, TD-006 |
| DEC-12 | Execution topology and compute placement | TD-008 | TD-004, TD-009, TD-010 |
| DEC-13 | Authorization model and enforcement points | TD-009 | TD-003, TD-004, TD-005, TD-008, TD-010 |
| DEC-14 | Retention, archive and deletion rules | TD-009 | TD-002, TD-010 |
| DEC-15 | Operational monitoring and recovery model | TD-010 | TD-007, TD-008, TD-009 |
| DEC-16 | Channel adapters and external connection lifecycle | TD-010 | TD-005, TD-006, TD-009 |

### 5.1. Decision closure evidence

A DEC item may be closed only when its responsible TD document records:

1. The selected technical solution.
2. The rationale and relevant selection criteria.
3. Alternatives considered, where applicable.
4. Dependencies and affected documents.
5. Consequences for component boundaries and cross-cutting mechanisms.
6. The required approval or decision reference.
7. Evidence that the solution is consistent with normative architecture and contracts.

Analytical discussion or scenario coverage alone does not close a DEC item.

## 6. Cross-cutting mechanisms M1–M5

All five mechanisms apply to all eight logical components. Their architectural application is established in TD-001 §§3.7 and 12.

### 6.1. M1 — Authority & Permissions

**Primary technical owner:** TD-009.

Relevant dependencies include TD-003, TD-004, TD-005, TD-006, TD-008 and TD-010.

The technical design must preserve distinctions between identity, source of authority, scope, conditions, revalidation, revocation, refusal and escalation.

Technical availability does not establish permission to act.

### 6.2. M2 — Security & Information Protection

**Primary technical owner:** TD-009.

Technical detailing must cover identity and trust, authorization, least privilege, data protection, secrets, untrusted inputs, incident handling and recovery.

All eight components must apply the relevant controls.

### 6.3. M3 — Provenance & Reliability

**Primary technical areas:** TD-002 and TD-003.

Supporting dependencies include TD-004, TD-006, TD-007 and TD-009.

Technical design must preserve source, original material, transformations, uncertainty, independent confirmation and links to authoritative records.

Repeated or copied information does not become more reliable merely through repetition.

Reliability, identity and authority remain separate concepts.

### 6.4. M4 — Errors & Recovery

**Primary technical areas:** TD-007 and TD-010.

The technical design must preserve Transition Contract semantics, including unknown outcomes, retry restrictions, HOLD, STOP and CONTAIN.

A missing confirmation must not automatically be treated as proof that an operation did not occur.

Recovery must be followed by verification of actual state, history, links and possible duplicate consequences.

### 6.5. M5 — Audit & Evidence

**Primary architectural component:** C8 — Data, History and Observability Contour.

**Technical responsibility:** distributed across TD-002, TD-003, TD-004, TD-006, TD-007, TD-009 and TD-010.

| Technical document | Responsibility relevant to M5 |
|---|---|
| TD-002 | Data storage, integrity, preservation and common references |
| TD-003 | TASK_EVENT and task execution history |
| TD-004 | RESOURCE_ASSIGNMENT history and registry snapshots |
| TD-006 | Event and result delivery records and acknowledgements |
| TD-007 | Transaction integrity and consistency of authoritative events |
| TD-009 | Evidence protection, access, retention and deletion |
| TD-010 | Operational observability, diagnostics and recovery evidence |

C8 is the primary architectural component for data, history and observability. This does not make C8 the exclusive technical owner of all audit records or evidence.

Each TD document retains responsibility for evidence and history within its allocated technical scope.

The following must remain distinct:

- an authoritative event;
- an evidence item;
- a delivery acknowledgement;
- a confirmed outcome.

The 40 intersections of five mechanisms and eight components have been reviewed analytically: 26 have direct component-level coverage, while 14 require component-specific technical detailing of universal requirements.

This classification is analytical only. It does not establish implementation or technical closure.

## 7. End-to-end scenario traceability

E2E-REVIEW-001 v0.1.0 records ten working scenarios mapped to eight normative flow families.

The eight normative flow families are:

1. Inbound external interaction.
2. Outbound external interaction.
3. Task creation, assignment and execution.
4. Registry interaction.
5. Event exchange and result delivery.
6. Errors, uncertainty, incidents and recovery.
7. Data lifecycle.
8. Authorized human decision and confirmation.

The working scenarios are review instruments, not additional normative flow families.

Scenario 7 is a cross-cutting review of authority, security, evidence and audit. Scenario 8 is an integrated system-cycle review, not a ninth flow family.

Scenarios 9 and 10 separately examine data lifecycle and authorized human decision flows.

### 7.1. Analytical result

The review considered participating components, data and authority ownership, M1–M5 application, state and event transitions, failure and unknown-outcome behavior, evidence continuity, TD ownership and unresolved decisions.

All fourteen GAP areas and all sixteen DEC items were considered in the analytical review.

This does not mean that technical closure requirements have been met.

The scenario review identified no additional DEC-17.

### 7.2. GAP and DEC status

- GAP-01–GAP-14 remain subject to technical closure requirements.
- DEC-01–DEC-16 remain OPEN.
- The scenario review does not change primary TD ownership.
- Analytical coverage does not constitute implementation, testing or operational readiness.

## 8. Document and version alignment

### 8.1. Current baseline references

The current normative baselines identified in TD-PROGRESS-001 include:

- ORC-001 v0.2.7;
- Transition Contract v0.2.5;
- TD-001 v0.2.4;
- TD-002 v0.1.0;
- TD-ALLOCATION-001 v0.1.0.

The applicable Capability Registry, Resource Registry and Source Registry versions must remain traceable to their authoritative documents.

### 8.2. Stale references requiring reconciliation

The following older references were identified:

| Document | Older reference | Treatment |
|---|---|---|
| TD-ALLOCATION-001 v0.1.0 | Parent TD-001 v0.2.0 | Historical metadata/reference alignment |
| TD-ALLOCATION-001 v0.1.0 | ORC-001 v0.2.2 and Transition Contract v0.2.0 in existing-basis descriptions | Historical basis descriptions; review separately |
| TD-GAP-001 v0.1.0 | Parent TD-001 v0.2.2 | Reference alignment |
| TD-PROGRESS-001 v0.1.2 | Parent TD-001 v0.2.2 | Reference alignment |
| E2E-REVIEW-001 v0.1.0 | Parent TD-001 v0.2.2 | Reference alignment |

These references are stale relative to the current TD-001 v0.2.4 baseline.

They are not, by themselves, evidence of an architectural contradiction or a reason to change technical ownership.

Historical checkpoints and dated records must be preserved. Any correction to these documents requires a separate review and explicit authorization.

### 8.3. Reference rebaseline boundary

TD-PROGRESS-001 §3.8 identifies the reference rebaseline as a controlled work item.

The current ORC-001 and Transition Contract baselines are identified there as v0.2.7 and v0.2.5 respectively.

The broader reference review must verify remaining registry and source baselines without silently replacing historical references.

## 9. Responsibility integrity

The following boundaries are established by TD-001 and the applicable normative documents.

| Subject | Responsible component or system | Boundary |
|---|---|---|
| Participant identity records | C8 | Does not own communication channel or external-system identities |
| Communication channels and endpoints | C2 | Does not confirm participant identity or authority |
| External system and integration records | C5 | Does not acquire ownership of external system subject-matter data |
| Resource and resource-instance authority | Resource Registry | C6 uses authoritative information but does not replace the registry |
| Capability and binding authority | Capability Registry | C6 uses authoritative information but does not replace the registry |
| Source authority | Source Registry | ORCHESTRA does not independently replace source authority |
| Task-specific RESOURCE_ASSIGNMENT | ORC-001 | C6 may assess and propose resources but does not own the assignment record or lifecycle |
| Relationship history | FS-003 | C8 provides technical links and history support, not subject-matter ownership |
| Accumulated experience | FS-010 | C8 does not own the functional evaluation of experience |
| Club management analytics | FS-014 | C8 provides traceability and observability support |
| ORCHESTRA monitoring and evaluation | FS-016 | C8 provides technical monitoring data and evidence |
| Negotiation and agreement content | FS-015 | C7 does not take over negotiation responsibility |
| Obligation lifecycle | C7 | Task state changes do not independently settle or alter obligations |
| Financial and logistics processes | FS-012 | C6 does not take over financial or logistics authority |
| Production process and quality | FS-011 | C8 does not take over production or quality responsibility |

Receiving information does not transfer ownership of its source record or authority over its subject matter.

### 9.1. Integrity findings

The architectural review found no need to create a ninth logical component or change the allocation of the eight components.

The identified wording overlap concerning RESOURCE_ASSIGNMENT ownership was corrected in TD-001 v0.2.4.

Other reviewed boundaries remain as established in TD-001 §§9–13 and §16.3.

## 10. Individual traceability of TD-001 §16.2 criteria

### 10.1. Architectural coverage assessment

The following table uses the exact criteria from TD-001 §16.2.

The status evaluates architectural coverage. The separate technical-detailing column identifies work that remains necessary and must not be confused with the architectural status.

| No. | TD-001 §16.2 criterion | Architectural basis | §16.4 status | Remaining technical detailing |
|---:|---|---|---|---|
| 1 | The purpose and boundaries of ORCHESTRA. | §§1–2 | Defined | No further work required for this architectural criterion |
| 2 | All eight logical components. | §§3.2–3.3 | Defined | Physical decomposition is not prescribed |
| 3 | The responsibility and limitations of each component. | §§4–13 | Defined | Component-specific technical contracts |
| 4 | Component interaction and transfer of results. | §13 | Defined | TD-005, TD-006, TD-010 |
| 5 | All five cross-cutting mechanisms. | §§3.7, 12 | Defined | Component-specific technical application of M1–M5 |
| 6 | Data management, history, and information provenance. | §11 | Defined | TD-002, TD-003, TD-004, TD-006, TD-007, TD-009 and TD-010 |
| 7 | Authority, security, and action control. | §§12.2–12.3 | Defined | TD-009 and related technical mechanisms |
| 8 | Errors, uncertainty, and recovery. | §§12.5, 14 | Defined | TD-007, TD-010 |
| 9 | Integration with internal and external systems. | §§8, 13 | Defined | TD-005, TD-006, TD-010 |
| 10 | Links to approved architectural and functional documents. | §§2.1–2.3 | Defined | Document and version-reference reconciliation |
| 11 | External participant identity management and its separation from communication channel and external system identities. | §§4.4, 5.3, 8.5, 11.4 | Defined | TD-002 and TD-009 for data and control models; TD-005 and TD-010 for relevant interface and integration procedures |
| 12 | Separation of participant identity confirmation, information reliability, and action authority. | §§6.5, 11.3, 12.2, 12.4 | Defined | TD-002 and TD-009 for evidence, identity and authorization models; TD-005 and TD-010 where interface or routing enforcement is required |
| 13 | Clear responsibility boundaries between resource provision, production, financial operations, and logistics. | §§9.2–9.6, 16.3 | Defined | TD-004 and relevant functional-document alignment |
| 14 | Separation of negotiation management, obligation lifecycle management, and financial operations. | §§10.2–10.5, 16.3 | Defined | Preservation of integration and responsibility boundaries |
| 15 | Separation of relationship history, accumulated experience, Club management analytics, and ORCHESTRA monitoring. | §§11.5, 16.3 | Defined | TD-002, TD-003, TD-004, TD-006, TD-007, TD-009 and TD-010 |
| 16 | Provision of ORCHESTRA capabilities through Club functional interfaces without requiring a separate mandatory user-facing ORCHESTRA entry point. | §3.4 | Defined | Technical implementation of interface connections |
| 17 | Monitoring and recovery requirements that distinguish confirmed normal operation, missing or delayed information, unknown outcomes, and confirmed deviations. | §§11.7, 14.2–14.7 | Defined | TD-007 and TD-010 |

### 10.2. Meaning of the classification

All seventeen criteria are classified as **Defined** because the architectural requirements, intended boundaries, and governing principles are established in TD-001.

This classification confirms architectural coverage only.

It does not establish:

- completion of the technical design;
- closure of GAP-01–GAP-14;
- resolution or approval of DEC-01–DEC-16;
- completion of physical schemas, protocols, or enforcement mechanisms;
- implementation, integration testing, or operational readiness.

The remaining technical work is identified separately in the final column and in the relevant TD documents and registers.

### 10.3. Status integrity

The three statuses defined by TD-001 §16.4 retain their original meanings:

- **Defined** — the decision is confirmed by an existing normative document or separately agreed in TD-001.
- **Requires detailing** — the requirement is established, but the specific technical mechanism remains to be selected.
- **Open question** — no decision exists yet and separate work is required.

The seventeen Defined classifications in this section do not eliminate the need to use Requires detailing or Open question for individual technical requirements and decisions elsewhere in the TD document set.

A status must never be upgraded solely because a subject is mentioned in a document. It must have a traceable architectural basis or an applicable decision record.

## 11. Completion evidence requirements

A technical area or decision may be considered complete only when its assigned TD document contains sufficient evidence, including as applicable:

1. A defined technical model, schema, protocol, or mechanism.
2. Identified ownership and responsibility boundaries.
3. Dependencies and affected documents.
4. Handling of errors, uncertainty, retries, and recovery.
5. Security, permission, and audit implications.
6. Compatibility with the Transition Contract and authoritative specifications.
7. Explicit treatment of unresolved assumptions and limitations.
8. Approval or decision reference where approval is required.

A discussion, analytical scenario, or reference to a future mechanism is not sufficient completion evidence.

## 12. Current determination

The traceability review establishes the following:

1. All seventeen architectural coverage criteria in TD-001 §16.2 are classified as Defined.
2. The eight logical components and their architectural correspondence are traceable.
3. The fourteen technical design areas retain the primary TD ownership established by TD-ALLOCATION-001.
4. GAP-01–GAP-14 remain subject to technical detailing and closure evidence.
5. DEC-01–DEC-16 remain OPEN.
6. M1–M5 have been reviewed across all eight components at the analytical level.
7. The eight normative end-to-end flow families have been analytically reviewed.
8. The analytical review does not constitute technical closure, implementation, testing, or operational readiness.
9. Stale document references have been identified for controlled reconciliation.
10. No change to component allocation or creation of an additional component is proposed by this matrix.

TD-001 remains DRAFT. Stage 4 — Technical Realization Design remains IN PROGRESS.

## 13. Change control and source verification

### 13.1. Change control

This matrix does not authorize changes to:

- TD-001 or other normative documents;
- TD ownership allocation;
- functional specifications or approved contracts;
- GitHub repository contents;
- Supabase, SQL, code, infrastructure, deployment or live systems.

Any such change requires separate review and explicit authorization.

### 13.2. Source verification record

The following source versions and repository blob identifiers were checked for this review:

| Source | Version / role | Verified blob SHA |
|---|---|---|
| TD-001 | v0.2.4 | eafcf0f45feec632e68852f2d9aca61e6ca0baae |
| TD-GAP-001 | v0.1.0 WORKING DRAFT | 1cf6d81ef5edb14b360a741a72f7df46144b3514 |
| TD-ALLOCATION-001 | v0.1.0 APPROVED | 22af2d40ea74f467cfa8c4cb6fc2628682baac42 |
| TD-PROGRESS-001 | v0.1.2 WORKING REGISTER | 98702bda8fbd317934c3cafd19023b452b0f9bd1 |
| E2E-REVIEW-001 | v0.1.0 | 8370641077e3cd3fb25458201cca421f319ff060 |
| TD-002 | v0.1.0 APPROVED | 37541522acb4edf485ac23710c47366ae481034e |
| ORCHESTRA Architecture | v0.5.1 APPROVED | 97136663be96fd76b8f7ac0ea490f17fc85ca1f8 |
| Capability Registry Architecture | v0.1.5 | 79708d49f99f50e5e0513e612eff341ba1d29e72 |
| Resource Registry Architecture | v0.3.0 | 04bf3f02e20b5f7ec387ba8dc6e1496942b2c166 |
| Source Registry Architecture | v1.0.0 | e98c91ad9678a11fc27008e3fb4cfb4b1b844192 |

The blob identifiers identify the exact source revisions inspected. They are not approval references for this matrix.

---

**End of TD-TRACEABILITY-001 v0.1.0 — REVIEW DRAFT — NOT APPROVED.**
