# GY-GY ORCHESTRA — CONSOLIDATED TECHNICAL GAPS AND OPEN DECISIONS REGISTER

**Document ID:** TD-GAP-001  
**Version:** 0.1.1  
**Date:** 2026-12-21  
**Status:** WORKING DRAFT — NOT APPROVED  
**Parent:** TD-001 — Technical Architecture v0.2.4
**Related control register:** TD-PROGRESS-001 v0.1.4
**Allocation authority:** TD-ALLOCATION-001 v0.1.0  
**Scope:** TD-001–TD-010, including cross-cutting mechanisms M1–M5  
**Location:** `Development/SUPER_ORCHESTRA/GY-GY_ORCHESTRA_CONSOLIDATED_TECHNICAL_GAPS_AND_OPEN_DECISIONS_REGISTER.md`

---

## 1. Purpose and document hierarchy

This register consolidates detailed technical gaps and unresolved design decisions identified during the review of TD-001–TD-010, including the review of five cross-cutting mechanisms M1–M5 across eight logical components.

It complements, and does not replace, the existing control documents.

| Document | Control purpose |
|---|---|
| TD-001 | Overall technical architecture, requirements and completion criteria |
| TD-ALLOCATION-001 | Primary ownership of the fourteen technical design areas, dependencies and responsibility boundaries |
| TD-PROGRESS-001 | Overall TD progress, source baselines, work sequence and Stage 4 completion control |
| TD-GAP-001 | Detailed gaps, open technical decisions, closure evidence and traceability |

The primary TD owner for each area is determined by TD-ALLOCATION-001 §4. This register does not reassign ownership or replace the allocation authority.

The existence of a gap record does not establish approval of a proposed technical solution.

## 2. Status vocabulary

- **DEFINED** — architectural requirement is established by an authoritative source.
- **REQUIRES DETAILING** — the requirement is established, but the technical model or enforcement mechanism is incomplete.
- **OPEN** — a technical decision or required design element remains unresolved.
- **IN REVIEW** — evidence, source alignment or cross-document consistency is being checked.
- **CLOSED** — required technical content and closure evidence have been reviewed and accepted.

No item is CLOSED merely because it appears in an architecture document.

## 3. Consolidated register of fourteen technical areas

| ID | Area from TD-001 §15.3 | Primary TD owner | Status | Detailed closure subject |
|---|---|---|---|---|
| GAP-01 | Physical data model and storage structures | TD-002 | REQUIRES DETAILING | Physical schemas, storage technology, identifiers, indexes, partitioning, migration, synchronization, backup and recovery |
| GAP-02 | TASK, TASK_STAGE, TASK_OPERATION, TASK_ATTEMPT | TD-003 | REQUIRES DETAILING | Field models, types, constraints, timestamps, state_version, concurrency, immutable snapshots and cross-model consistency |
| GAP-03 | TASK_EVENT, TASK_ARTIFACT, TASK_DELIVERY, TASK_FEEDBACK | TD-003 | REQUIRES DETAILING | Supporting schemas, relationships, event applicability, artifact/evidence history, delivery lifecycle and feedback |
| GAP-04 | RESOURCE_ASSIGNMENT and registry snapshots | TD-004 | REQUIRES DETAILING | Field model, lifecycle, snapshot composition, temporal interpretation, conflicts and actual-participation evidence |
| GAP-05 | Technical interfaces and integration contracts | TD-005 | REQUIRES DETAILING | Interface catalogue, request/response/error contracts, identity and authority context, versioning and compatibility |
| GAP-06 | Event exchange and result delivery | TD-006 | REQUIRES DETAILING | Exchange topology, delivery guarantees, acknowledgements, ordering, correlation, durable delivery and recovery |
| GAP-07 | Transaction integrity and consistency | TD-007 | REQUIRES DETAILING | Transaction boundaries, atomic entity-state and TASK_EVENT persistence, concurrency, consistency and recovery |
| GAP-08 | Idempotency, retries and duplicate protection | TD-007 | REQUIRES DETAILING | Idempotency scopes and keys, retry classification, limits, duplicate detection and unknown outcomes |
| GAP-09 | Execution environment and compute resources | TD-008 | REQUIRES DETAILING | Execution topology, isolation, runtime dependencies, capacity, workload placement, portability and recovery |
| GAP-10 | Routing and coordination | TD-010 | REQUIRES DETAILING | Routing decision model, sequential/parallel coordination, handoff, fallback, recipient failure and observability |
| GAP-11 | Authorization, access and secrets management | TD-009 | REQUIRES DETAILING | Authorization model, enforcement points, context propagation, service identities, secrets lifecycle and revocation |
| GAP-12 | Storage, archiving, retention, privacy and deletion | TD-009 | REQUIRES DETAILING | Policy, privacy, retention and deletion controls, coordinated with TD-002 physical storage and archive structures |
| GAP-13 | Recovery, monitoring and operational control | TD-010 | REQUIRES DETAILING | Failure classification, diagnostics, containment, recovery scenarios, integrity verification and return-to-service |
| GAP-14 | Communication channels and external integration implementation | TD-010 | REQUIRES DETAILING | Channel adapters, connection lifecycle, provider independence, failover and external error handling |

### 3.1. GAP-12 responsibility clarification

TD-ALLOCATION-001 §4 identifies TD-009 as the primary owner of Area 12. This allocation remains unchanged.

The technical responsibility is divided as follows:

- **TD-002:** physical data structures, storage organization, archive structures, migration and storage integrity.
- **TD-009:** retention policy, privacy, access protection, deletion conditions and mechanisms.
- **TD-010:** operational recovery, restoration process and confirmation of restored service.

This is a responsibility split, not an allocation error. No change to TD-ALLOCATION-001 is required solely because of this clarification.

## 4. Cross-cutting mechanisms M1–M5

All five mechanisms apply to all eight logical components under TD-001 §12.7.

The 40 intersections have been examined in the analytical review. The review identified 26 intersections with direct component-level coverage and 14 where the universal requirement applies but the component-specific technical application requires further detailing.

These figures are analytical classifications, not approved implementation results or normative requirements. Direct architectural coverage does not mean technical implementation is complete.

### 4.1. M1 — Authority & Permissions

**Primary owner:** TD-009.  
**Related TD documents:** TD-003, TD-004, TD-005, TD-006, TD-008, TD-010.

Outstanding technical requirements:

- distinguish identification, identity confirmation and authorization;
- define permission scope, conditions, restrictions and expiry;
- define enforcement points before critical actions;
- propagate authority context between components;
- revalidate permissions after handoff or material context change;
- define service identities and delegated representation;
- define revocation, suspension and expiry;
- preserve evidence of the permission used for an action.

**Boundary:** technical availability, participant registration, channel identity or analytical recommendation does not create authority.

### 4.2. M2 — Security & Information Protection

**Primary owner:** TD-009.  
**Related TD documents:** TD-002, TD-005, TD-006, TD-007, TD-008, TD-010.

Outstanding technical requirements:

- identity and trust boundaries;
- authorization enforcement and least privilege;
- protection of data in storage, transit and execution;
- secrets, credentials, tokens and key lifecycle;
- trusted/untrusted input separation;
- protection of derived structures, caches, replicas, exports and backups;
- incident detection, containment and secure recovery;
- security evidence and controlled audit access.

**Boundary:** fallback, recovery or integration must not bypass security controls.

### 4.3. M3 — Provenance & Reliability

**Primary technical owners:** TD-002 and TD-003.  
**Related TD documents:** TD-004, TD-005, TD-006, TD-009, TD-010.

Outstanding technical requirements:

- source identity and source version;
- creation, receipt, confirmation and modification timestamps;
- preservation of original material;
- transformation lineage, including translation, extraction and summarization;
- distinction between independent sources and repeated copies;
- representation of conflicting and incomplete information;
- preservation of uncertainty and correction history;
- links between evidence, task context, registry snapshots and results.

**Boundary:** repeated statements do not become independent confirmation; reliability does not establish identity or authority.

### 4.4. M4 — Errors & Recovery

**Primary technical owners:** TD-007 and TD-010.  
**Related TD documents:** TD-003, TD-006, TD-008, TD-009, TD-002.

Outstanding technical requirements:

- classify transient errors, refusals, partial completion and unknown outcomes;
- distinguish retrying a message from repeating an operation;
- define safe retry and stop conditions;
- preserve Transition Contract semantics;
- define HOLD, STOP and CONTAIN handling;
- define component and system recovery;
- verify actual operation state after recovery;
- preserve event history and prevent duplicate or unintended execution.

**Boundary:** timeout, silence or missing acknowledgement does not prove that execution did not occur.

### 4.5. M5 — Audit & Evidence

**Primary architectural component:** C8 Data, History and Observability.  
**Related TD documents:** TD-002, TD-003, TD-004, TD-006, TD-007, TD-009, TD-010.

Outstanding technical requirements:

- record actor, time, object, action and grounds;
- preserve permission context and source/input references;
- link outcomes to evidence and confirmations;
- record errors, cancellations, corrections and recovery;
- distinguish task, communication, obligation and registry histories;
- preserve authoritative TASK_EVENT integrity;
- define audit access, retention and protection;
- enable reconstruction of significant action sequences.

**Boundary:** an event, an evidence item and a confirmed outcome are distinct things.

## 5. Open technical decisions

The following decisions form the consolidated decision register. All remain OPEN until the responsible TD document records the selected solution and the required closure evidence. Primary ownership remains governed by TD-ALLOCATION-001 §4.

| Decision | Decision subject | Primary TD owner | Primary dependencies |
|---|---|---|---|
| DEC-01 | Database and storage technology | TD-002 | TD-003, TD-004, TD-007 |
| DEC-02 | Physical schemas, keys and identifier formats | TD-002 | TD-003, TD-004 |
| DEC-03 | Indexing, search, partitioning and data placement | TD-002 | TD-003, TD-009 |
| DEC-04 | Migration, synchronization and backup technology | TD-002 | TD-007, TD-009, TD-010 |
| DEC-05 | TASK and supporting-record field models | TD-003 | TD-002, TD-004, TD-007 |
| DEC-06 | TASK_EVENT applicability and supporting history model | TD-003 | TD-002, TD-004, TD-006, TD-007 |
| DEC-07 | RESOURCE_ASSIGNMENT snapshot structure and lifecycle | TD-004 | TD-002, TD-003 |
| DEC-08 | Interface protocol and contract versioning | TD-005 | TD-006, TD-009, TD-010 |
| DEC-09 | Event exchange topology and delivery guarantees | TD-006 | TD-005, TD-007 |
| DEC-10 | Transaction boundaries and concurrency strategy | TD-007 | TD-002, TD-003, TD-004, TD-006 |
| DEC-11 | Idempotency keys and retry policy | TD-007 | TD-003, TD-006 |
| DEC-12 | Execution topology and compute placement | TD-008 | TD-004, TD-009, TD-010 |
| DEC-13 | Authorization model and enforcement points | TD-009 | TD-003, TD-004, TD-005, TD-006, TD-008, TD-010 |
| DEC-14 | Retention, archive and deletion rules | TD-009 | TD-002, TD-010 |
| DEC-15 | Operational monitoring and recovery model | TD-010 | TD-007, TD-008, TD-009 |
| DEC-16 | Channel adapters and external connection lifecycle | TD-010 | TD-005, TD-006, TD-009 |

### 5.1. Additional coordination dependencies

The following dependencies are relevant to design coordination but do not change the primary dependency set or transfer decision ownership.

| Decision | Additional coordination |
|---|---|
| DEC-01 | TD-009, TD-010 |
| DEC-02 | TD-007 |
| DEC-03 | TD-007, TD-010 |
| DEC-04 | TD-006 |
| DEC-07 | TD-007 |
| DEC-08 | TD-003, TD-004 |
| DEC-09 | TD-010 |
| DEC-11 | TD-005 |
| DEC-12 | TD-007 |
| DEC-14 | TD-006, TD-007 |
| DEC-15 | TD-006 |
| DEC-16 | TD-007 |

### 5.2. Decision scope and closure criteria

All sixteen decisions remain **OPEN**. The refinements below clarify what must be resolved; they do not select technologies or approve solutions.

**DEC-01 — Database and storage technology (TD-002).** Define storage classes and intended uses; transaction and consistency requirements; reliability, availability and recovery needs; workload and scale assumptions; portability and replaceability; operational constraints and total ownership cost. Evaluate compatibility with TD-003/004 models and TD-007 integrity requirements. No database or storage product is selected by this register.

**DEC-02 — Physical schemas, keys and identifier formats (TD-002).** Define schemas, keys, global/local uniqueness, identifier format and lifecycle, referential integrity, registry references, schema evolution and compatibility, deletion behavior for related records, and concurrency constraints coordinated with TD-007. A physical database key must not become the architectural identity of an entity.

**DEC-03 — Indexing, search, partitioning and data placement (TD-002).** Treat three explicit subdomains: (a) indexing and search access patterns; (b) partitioning/sharding criteria and operational consequences; (c) physical data placement and locality. Base the design on TD-003/004 workloads, TD-009 access/security constraints, TD-007 transaction implications and TD-010 operational requirements.

**DEC-04 — Migration, synchronization and backup technology (TD-002).** Treat separately: (a) migration between schemas/models/versions; (b) synchronization of changes, version agreement and conflict resolution; (c) backup, restoration and verification of integrity/freshness. Preserve boundaries: TD-002 owns data/storage design; TD-006 event exchange; TD-007 transactional consistency; TD-009 security/retention policy; TD-010 operational restoration.

**DEC-05 — TASK and supporting-record field models (TD-003).** Scope this decision to TASK, TASK_STAGE, TASK_OPERATION and TASK_ATTEMPT: fields/types/requiredness/defaults/constraints; IDs, record versions and state_version; timestamp semantics; relationships, uniqueness and referential integrity; immutable TASK_ATTEMPT execution-context snapshot; alignment with Transition Contract; and cross-model consistency. TASK_EVENT, TASK_ARTIFACT, TASK_DELIVERY and TASK_FEEDBACK are handled in DEC-06. TD-004 coordination is required for assignment references and snapshots.

**DEC-06 — TASK_EVENT applicability and supporting history model (TD-003).** Define TASK_EVENT, TASK_ARTIFACT, TASK_DELIVERY and TASK_FEEDBACK models; event type/classification catalogue; applicability matrix across managed entities; links to entities, attempts, artifacts and evidence; authoritative state-change events versus technical delivery messages; sequencing, versioning, correction and history; and consistency with Transition Contract and TD-007. TASK_EVENT remains authoritative for task-state history and must not become a competing lifecycle owner or a universal transport log. Include TD-004 assignment and attempt history linkage.

**DEC-07 — RESOURCE_ASSIGNMENT snapshot structure and lifecycle (TD-004).** Define the complete field model, identity/versioning, lifecycle and transition matrix (including cancellation, revocation, suspension, resumption, completion and early termination), registry references and version/fact snapshots, TASK_ATTEMPT linkage, and execution evidence. Distinguish assigned, accepted and actually participated. Preserve immutable historical snapshots. ORC-001 owns RESOURCE_ASSIGNMENT records and lifecycle; Resource Registry owns RESOURCE/RESOURCE_INSTANCE; Capability Registry owns CAPABILITY_BINDING/BINDING_INSTANCE.

**DEC-08 — Interface protocol and contract versioning (TD-005).** Define the interface catalogue and boundaries; request/response/error schemas; identity and authority context; contract versioning, backward compatibility, change and deprecation lifecycle; and behavior for incompatible versions or unavailable partners. Keep interface contracts distinct from event/result delivery (TD-006) and channel adapters/operations (TD-010).

**DEC-09 — Event exchange topology and delivery guarantees (TD-006).** Define publish/consume topology, internal/external exchange and multiple recipients; delivery guarantees; separate receipt, processing and acceptance; ordering, correlation and out-of-order handling; durable persistence; retries, duplicates, unavailable recipients, rejected/dead-letter handling and sender/recipient recovery. Transport delivery must not become an alternative task history; receipt does not prove execution or acceptance. Coordinate operational recovery with TD-010.

**DEC-10 — Transaction boundaries and concurrency strategy (TD-007).** Define transaction boundaries per managed entity; atomic entity-state change with the corresponding authoritative TASK_EVENT and version increments; concurrent update handling; locking/optimistic version checks; coordinated multi-entity transactions; ordering; partial failures and unknown transaction outcomes; recovery; and separation of internal transactions from external side effects. An event must not claim success for an uncommitted state change. Include RESOURCE_ASSIGNMENT coordination with TD-004.

**DEC-11 — Idempotency keys and retry policy (TD-007).** Define key scopes, creation/propagation/retention; distinguish message retry, request retry, operation retry and a new TASK_ATTEMPT; duplicate request detection and side-effect prevention; same key with different payload; retryable/non-retryable errors; limits/backoff; external systems without idempotency support; and missing confirmation/OUTCOME_UNKNOWN handling. Missing acknowledgement is not proof that execution did not occur; retries must respect Transition Contract. Coordinate key propagation with TD-005.

**DEC-12 — Execution topology and compute placement (TD-008).** Define five subdomains: (a) local/cloud/external/hybrid topology; (b) compute classes and capacity (CPU/GPU/memory/load/scaling); (c) isolation, runtime and dependencies; (d) placement, portability and provider independence; (e) failure and recovery. TD-008 owns compute environment design only; registries own resource identity, qualification and availability; ORC-001 owns task-specific RESOURCE_ASSIGNMENT. Coordinate transaction/recovery constraints with TD-007/010.

**DEC-13 — Authorization model and enforcement points (TD-009).** Define identity/authentication/authorization distinctions; subject/action/object/scope/conditions; mandatory enforcement points; context propagation across task, resource, interface, runtime, routing and event flows; revalidation after route/executor change and recovery; least privilege, service identities and delegation; expiry/revocation/revalidation; denial/refusal/escalation; and audit of actor, grounds and permission context. TD-006 must carry sufficient actor/authority context but does not own authorization. Technical capability, resource availability, participant registration or AI recommendation does not create authority.

**DEC-14 — Retention, archive and deletion rules (TD-009).** Define data classes and retention rules; distinguish authoritative records/events/evidence from derived views, caches, replicas, exports, attachments, backups and logs; specify retention periods and valid exceptions; archive/access/recovery; deletion, anonymization and restriction; propagation to related copies; preservation of required history without indefinite default retention; and restoration behavior that does not reintroduce data whose deletion should persist. TD-002 owns physical storage/archive, TD-009 policy/privacy/retention/deletion, TD-010 operational restore, TD-007 transactional consistency and TD-006 event delivery.

**DEC-15 — Operational monitoring and recovery model (TD-010).** Define signals for state, availability, readiness, performance, errors, latency and degradation; distinguish infrastructure monitoring from functional-result confirmation; require independent evidence where possible; incident classification, priority, alerts, diagnostics and escalation; containment/isolation/stop/failover/recovery; separate service, data and incomplete-operation recovery; post-recovery verification of actual state/history/links/duplicates/side effects; root-cause/resolution verification; and audit of incident/recovery actions. TD-010 does not own business outcomes, authority, resource assignment or authoritative task history.

**DEC-16 — Channel adapters and external connection lifecycle (TD-010).** Define provider-neutral adapters; connection lifecycle (create/configure/test/activate/pause/recover/revoke); credentials/authentication/renewal/revocation; inbound/outbound handling; quotas/rate limits/timeouts; retry, duplicate, lost-connection and failover behavior; and logging. Distinguish interface contracts (TD-005), event/result delivery (TD-006), adapter implementation/operations (TD-010) and security/access (TD-009). A channel does not grant authority.

### 5.3. Cross-decision boundaries

1. **DEC-01 / DEC-10:** storage technology and physical persistence (TD-002) are distinct from transaction boundaries and concurrency strategy (TD-007).
2. **DEC-02 / DEC-05 / DEC-06 / DEC-07:** common physical keys and identifiers (TD-002) are distinct from domain-specific entity models (TD-003/004).
3. **DEC-04 / DEC-09 / DEC-14:** data migration/synchronization/backup (TD-002), event delivery (TD-006), and retention/deletion policy (TD-009) are separate responsibilities.
4. **DEC-08 / DEC-09 / DEC-16:** interface contracts (TD-005), event exchange/delivery (TD-006), and channel adapters (TD-010) must not be conflated.
5. **DEC-10 / DEC-11:** transaction integrity (TD-007) is distinct from idempotency and retry policy (TD-007), though they must be consistent.
6. **DEC-13 / DEC-15 / DEC-16:** authorization remains owned by TD-009 and must be revalidated where recovery or channel lifecycle changes context; TD-010 does not acquire authorization authority.

### 5.4. Common closure evidence package

Each DEC closure package must identify:
1. selected solution and the authoritative document/section where it is recorded;
2. rationale and normative/source basis;
3. alternatives considered and why they were rejected or deferred;
4. scope, assumptions, exclusions and responsibility boundaries;
5. required models, schemas, interfaces, rules or transition matrices;
6. normal, failure, uncertain-outcome and recovery behavior as applicable;
7. consistency with M1–M5 and the eight logical components;
8. dependencies and affected documents, with version traceability;
9. technical acceptance/verification criteria suitable for later implementation and testing;
10. review and approval reference;
11. explicit status (OPEN / IN REVIEW / CLOSED) and supporting evidence.

At the design stage, verifiability means that acceptance criteria are technically clear and testable later. It does not require implemented code, executed tests or deployment as a condition for closing an architecture-level technical decision.

## 6. Cross-document dependency control

The following dependencies are inherited from TD-ALLOCATION-001 §6 and TD-PROGRESS-001 §4. They are repeated here for traceability, not to create a competing dependency model.

| Dependency | Required coordination |
|---|---|
| TD-002 ↔ TD-003 | Common data types, identifiers, versioning, relationships and storage |
| TD-002 ↔ TD-004 | Registry entity references, assignment snapshots and historical interpretation |
| TD-003 ↔ TD-004 | Task/attempt model, resource assignment and actual participation |
| TD-003 ↔ TD-007 | Authoritative task state, TASK_EVENT atomicity and retry semantics |
| TD-005 ↔ TD-006 | Interface contracts and event exchange/delivery |
| TD-006 ↔ TD-007 | Delivery guarantees must not violate authoritative transaction integrity |
| TD-008 ↔ TD-009 | Runtime isolation, service identity and security enforcement |
| TD-008 ↔ TD-010 | Execution environment, monitoring and recovery |
| TD-009 ↔ TD-010 | Security controls and operational incident response |
| TD-005 ↔ TD-010 | External interface contracts and channel implementation |

No document may duplicate another document's normative ownership.

## 7. End-to-end verification

The eight flow families listed in TD-PROGRESS-001 §3.4 are the authoritative end-to-end review scope. Their analytical review has been completed and is documented in E2E-REVIEW-001 v0.1.0.

The review used ten working scenarios. Scenario 7 provides a cross-cutting review of authority, security, evidence and audit; Scenario 8 provides an integrated system-cycle check; Scenarios 9 and 10 separately review the data lifecycle and authorized human decision flow.

The eight flow families are:

1. Inbound external interaction: communication, identity/context, processing and routing.
2. Outbound interaction: preparation, authorization, transmission and delivery confirmation.
3. Task execution: creation, decomposition, assignment, attempt execution and result capture.
4. Registry interaction: lookup, qualification, availability and snapshot capture.
5. Event and result delivery: authoritative event persistence, external delivery and acknowledgement.
6. Exception and recovery: unknown outcome, retry, containment, restoration and verification.
7. Data lifecycle: retention, archival, retrieval, deletion and recovery.
8. Human decision and confirmation: authorized request, verification, decision and evidence.

For each flow, the analytical review considered participating components, data and authority ownership, M1–M5 application, state/event transitions, failure and unknown-outcome behavior, evidence continuity, TD ownership and unresolved decisions.

**Review result:** analytical coverage of all eight flow families is complete. This does not close GAP-01–GAP-14 or DEC-01–DEC-16. Technical closure still requires the evidence specified in this register and the relevant primary TD documents.

TD-PROGRESS-001 remains the controlling progress record. E2E-REVIEW-001 is the supporting analytical evidence document.


## 8. Source alignment and corrections

The following source-control work remains outstanding:

1. TD-PROGRESS-001 §3.8 item 1: ORC-001 v0.2.7 and Transition Contract v0.2.5 are the current normative baselines; verify all remaining registry/source baselines and references.
2. Review TD-ALLOCATION-001 v0.1.0 references to older parent and normative versions. Preserve its allocation decisions unless substantive review establishes a need to change them.
3. Preserve TD-PROGRESS-001 §2 as the dated repository snapshot of 2026-12-20.
4. Preserve TD-PROGRESS-001 §3.9 as the historical checkpoint of 2026-12-21.
5. Preserve TD-PROGRESS-001 §3.10 as the publication correction checkpoint.
6. Reconcile TD-002 references with current ORC-001, Transition Contract and TD-001 baselines during source review.
7. Verify normative field-model synchronization still identified as pending in the Transition Contract status.

### 8.1. Completion-checklist distinction

TD-001 §16.2 establishes the normative completion criteria.

TD-PROGRESS-001 §3.7 contains an expanded 21-item evidence checklist, including additional evidence and classification requirements.

These lists must remain distinguishable. This register does not amend or replace either list.

## 9. Closure rules

A gap or decision may be marked CLOSED only when the primary owner has produced the required technical content, the authoritative source and version are identified, dependencies are reviewed, no competing ownership or contradiction remains, required scenarios are completed, closure evidence is recorded and the relevant document has the appropriate approval status.

## 10. Current conclusion

Technical design remains in progress.

- TD-001 v0.2.4 remains DRAFT.
- TD-002 is APPROVED, but physical design decisions remain open.
- TD-003 and TD-004 have substantial existing models, but their consolidated technical packages are incomplete.
- TD-005–TD-010 remain allocated technical design work requiring dedicated specifications or approved equivalent artifacts.
- M1–M5 have been analyzed at the architectural level; technical enforcement and implementation details remain open.
- The analytical review of all eight end-to-end flow families is complete and documented in E2E-REVIEW-001 v0.1.0.
- GAP-01–GAP-14 remain subject to their existing technical closure requirements and statuses.
- DEC-01–DEC-16 remain OPEN; the refined primary and coordination dependencies and closure evidence are recorded in §5.
- Primary TD ownership in TD-ALLOCATION-001 §4 remains unchanged. The DEC dependency model does not replace the TD-document dependency model in §6 or TD-PROGRESS-001 §4.
- The six cross-decision boundaries and common closure evidence package are recorded in §5.3–§5.4.
- Source references and baselines remain subject to the controlled alignment described in §8.
- No implementation, testing, infrastructure, Supabase or deployment readiness is implied.

## 11. Change history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-12-21 | Initial consolidated register of fourteen technical gaps, cross-cutting mechanisms, open decisions, dependencies, end-to-end review and closure rules. |
| 0.1.1 | 2026-12-21 | Expanded DEC-01–DEC-16 scope and closure criteria; separated primary dependencies from coordination dependencies; added cross-decision boundaries and a common closure-evidence standard; synchronized parent/control-register references; preserved all DEC items as OPEN and all GAP statuses. |

**Authorization boundary:** This register organizes technical design work only. It does not authorize implementation, database/Supabase changes, SQL, application-code changes, infrastructure changes, live-system modification, testing or deployment.

