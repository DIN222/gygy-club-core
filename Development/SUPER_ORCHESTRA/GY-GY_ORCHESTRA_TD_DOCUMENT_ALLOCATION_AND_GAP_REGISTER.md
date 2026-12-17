# GY-GY ORCHESTRA
# TD DOCUMENT ALLOCATION AND GAP REGISTER

**Document ID:** TD-ALLOCATION-001  
**Version:** 0.1.0  
**Date:** 2026-12-15  
**Status:** APPROVED  
**Parent document:** `GY-GY_ORCHESTRA_TD-001_TECHNICAL_ARCHITECTURE.md` v0.2.0  
**Repository:** `DIN222/gygy-club-core`  
**Location:** `Development/SUPER_ORCHESTRA/GY-GY_ORCHESTRA_TD_DOCUMENT_ALLOCATION_AND_GAP_REGISTER.md`

---

## 1. Purpose

This register establishes the allocation of the fourteen technical design areas identified in TD-001 §15.3 to existing architectural documents and subsequent TD-002–TD-010 design documents.

Its purpose is to:

- identify existing normative and architectural sources;
- distinguish architectural coverage from technical design readiness;
- identify outstanding technical gaps;
- establish primary ownership of each technical design area;
- record dependencies and responsibility boundaries;
- prevent duplicate specifications and competing sources of truth.

This register does not replace TD-001, existing approved architectures, functional specifications or technical contracts.

## 2. Design and Allocation Principles

1. Existing approved documents remain authoritative within their established subject areas.
2. An existing architecture or functional specification is not considered a completed technical implementation design merely because it covers the relevant subject.
3. Each technical design area has one primary TD document.
4. Related TD documents may depend on or reference one another without duplicating normative ownership.
5. Existing registry ownership boundaries must be preserved.
6. Technical design must comply with TC-001–TC-005 and the approved Transition Contract v0.2.0.
7. No TD document may independently change approved functional responsibility boundaries or grant ORCHESTRA additional governance authority.
8. Implementation, migration, deployment and modification of live systems remain separate activities requiring their own authorization.

## 3. Existing Document Baseline

The following documents were found in the repository on the `main` branch during preparation of this register.

| Existing document | Version | Recorded status | Primary relevance |
|---|---:|---|---|
| ORCHESTRA TASK MANAGEMENT SPECIFICATION | 0.2.2 | APPROVED ARCHITECTURAL DOCUMENT | Task and execution model |
| TASK_OPERATION FIELD MODEL | 0.1.0 | USER-AGREED WORKING TECHNICAL DESIGN | Logical field model for TASK_OPERATION within TD-003 |
| RESOURCE REGISTRY ARCHITECTURE | 0.3.0 | APPROVED ARCHITECTURAL BASELINE — DETAILED DESIGN OPEN | RESOURCE, RESOURCE_INSTANCE |
| CAPABILITY REGISTRY ARCHITECTURE | 0.1.5 | USER-CONFIRMED ARCHITECTURAL AMENDMENT — OPEN POINTS REMAIN | CAPABILITY, CAPABILITY_BINDING, BINDING_INSTANCE and execution snapshots |
| SOURCE REGISTRY ARCHITECTURE | 1.0.0 | APPROVED ARCHITECTURE | Source identity, provenance, materials and lifecycle |
| SFW-010 API_INTEGRATION | 1.0.0 | ARCHITECTURALLY APPROVED | API and technical integration capability |
| SFW-013 ACCESS_CONTROL | 1.0.0 | APPROVED | Access-control architecture |
| ACCESS TO TEST RECOVERY ENVIRONMENT ARCHITECTURE | — | ARCHITECTURAL MODEL AGREED | Recovery-environment access |
| ARCHIVE DISASTER RECOVERY KNOWLEDGE GOVERNANCE | 1.0.0 | USER-APPROVED ARCHITECTURE BASELINE | Archive resilience and recovery knowledge |
| AI PROVIDER, MODEL & SUPPLY-CHAIN GOVERNANCE | 0.2.0 | APPROVED | Provider and model governance |

These documents retain their existing authority and scope. Their inclusion in this register does not change their approval status or make them technical implementation specifications.

## 4. Allocation of the Fourteen TD-001 Design Areas

| No. | TD-001 §15.3 area | Existing architectural sources | Primary TD document |
|---:|---|---|---|
| 1 | Physical data model and storage structures | TASK MANAGEMENT; RESOURCE, CAPABILITY and SOURCE REGISTRIES | TD-002 |
| 2 | TASK, TASK_STAGE, TASK_OPERATION and TASK_ATTEMPT schemas | TASK MANAGEMENT; Transition Contract | TD-003 |
| 3 | TASK_EVENT, TASK_ARTIFACT, TASK_DELIVERY and TASK_FEEDBACK schemas | TASK MANAGEMENT; TC-003; TC-005 | TD-003 |
| 4 | RESOURCE_ASSIGNMENT and registry snapshots | TASK MANAGEMENT; RESOURCE and CAPABILITY REGISTRIES | TD-004 |
| 5 | Technical interfaces and integration contracts | TC-001; TC-002; SFW-010 | TD-005 |
| 6 | Event exchange and result delivery | TC-001; TC-003; TC-005; SFW-010 | TD-006 |
| 7 | Transaction integrity and consistency | Transition Contract; TASK MANAGEMENT | TD-007 |
| 8 | Idempotency, retries and duplicate protection | TC-001; TC-003; SFW-010; Transition Contract | TD-007 |
| 9 | Execution environment and compute resources | CAPABILITY REGISTRY; AI Provider Governance; Recovery Environment | TD-008 |
| 10 | Routing and coordination | TD-001; ORCHESTRA Architecture; TASK MANAGEMENT | TD-010 |
| 11 | Authorization, access and secrets management | SFW-013; SFW-010; TC-001–TC-005 | TD-009 |
| 12 | Storage, archiving, retention, privacy and deletion | SOURCE REGISTRY; Archive Governance; TASK MANAGEMENT | TD-009 |
| 13 | Recovery, monitoring and operational control | Archive Governance; Recovery Environment; SFW-010 | TD-010 |
| 14 | Communication channels and external integration implementation | TC-001; TC-003; SFW-010 | TD-010 |

## 5. Primary Responsibility and Technical Gaps

### TD-002 — Data Model and Storage Architecture

**Primary responsibility:** Define the common physical data model and storage architecture.

**Existing basis:** TASK MANAGEMENT, RESOURCE REGISTRY, CAPABILITY REGISTRY and SOURCE REGISTRY.

**Outstanding work:**

- common data-model structure;
- physical storage organization;
- key and relationship conventions;
- integrity constraints and data ownership representation;
- alignment of subject-specific registry models;
- common storage and reference principles.

**Boundary:** Does not redefine subject ownership or replace individual registry architectures.

### TD-003 — Task and Execution Data Architecture

**Primary responsibility:** Define technical structures for task execution and supporting records.

**Existing basis:** ORCHESTRA TASK MANAGEMENT SPECIFICATION v0.2.2 and Transition Contract v0.2.0.

**Progress recorded on 2026-12-17:** TASK_OPERATION logical field model v0.1.0 has been user-agreed and recorded as a working technical design artifact. It is not a physical schema or implementation.

**Outstanding work:**

- field-level schemas for the four principal execution entities (TASK and TASK_STAGE are recorded in DRAGA1 §§31–32; TASK_OPERATION is recorded in `GY-GY_ORCHESTRA_TASK_OPERATION_FIELD_MODEL.md` v0.1.0; TASK_ATTEMPT remains open);
- supporting-record schemas and relationships;
- event references and authoritative history representation;
- execution-result and feedback relationships;
- technical consistency with immutable TASK_ATTEMPT snapshots;
- integration of the four core entity models, including cross-entity timestamp semantics, consistent `state_version` type, record-version concurrency and immutable execution-context snapshots.

**Boundary:** ORC-001 remains the normative owner of task-specific records and task lifecycle authority.

### TD-004 — Resource Assignment and Registry Integration Architecture

**Primary responsibility:** Define technical assignment of resources to task execution and the associated registry references and snapshots.

**Existing basis:** RESOURCE REGISTRY v0.3.0, CAPABILITY REGISTRY v0.1.5 and TASK MANAGEMENT SPECIFICATION v0.2.2.

**Outstanding work:**

- RESOURCE_ASSIGNMENT field-level schema;
- assignment lifecycle and cancellation semantics;
- relationships with RESOURCE and RESOURCE_INSTANCE;
- references to CAPABILITY_BINDING and BINDING_INSTANCE;
- snapshot composition and historical interpretability;
- execution evidence and assignment history.

**Boundary:** ORC-001 owns RESOURCE_ASSIGNMENT. RESOURCE REGISTRY owns RESOURCE and RESOURCE_INSTANCE. CAPABILITY REGISTRY owns CAPABILITY_BINDING and BINDING_INSTANCE.

### TD-005 — System Interfaces and Integration Architecture

**Primary responsibility:** Define technical interfaces and integration agreements between ORCHESTRA, Club functional systems and external systems.

**Existing basis:** TC-001, TC-002 and SFW-010.

**Outstanding work:**

- interface definitions and versioning;
- request and response structures;
- system-to-system integration contracts;
- compatibility and adaptation requirements;
- technical error representation;
- interface lifecycle and decommissioning.

**Boundary:** Does not own event-delivery architecture or the implementation of individual communication channels.

### TD-006 — Event Exchange and Delivery Architecture

**Primary responsibility:** Define technical event exchange and result-delivery mechanisms.

**Existing basis:** TC-001, TC-003, TC-005, TASK MANAGEMENT and SFW-010.

**Outstanding work:**

- event exchange model;
- delivery and acknowledgement mechanisms;
- event ordering and correlation;
- durable delivery and recovery requirements;
- relationship between internal event history and external delivery;
- handling of delayed, duplicated and unavailable consumers.

**Boundary:** Does not own authoritative task state or redefine TASK_EVENT.

### TD-007 — Transaction Integrity and Execution Reliability Architecture

**Primary responsibility:** Define technical consistency guarantees for authoritative changes and reliable execution.

**Existing basis:** Transition Contract v0.2.0, TASK MANAGEMENT, TC-001, TC-003 and SFW-010.

**Outstanding work:**

- technical atomicity of principal task-state changes and corresponding TASK_EVENT records;
- transaction boundaries;
- concurrency and consistency controls;
- idempotency scopes and keys;
- retry and duplicate-protection strategy;
- handling of uncertain outcomes and recovery.

**Boundary:** Must preserve the Transition Contract requirements. No specific database or transaction technology is presumed.

### TD-008 — Execution Environment and Compute Architecture

**Primary responsibility:** Define the technical environment in which ORCHESTRA operations and capabilities execute.

**Existing basis:** CAPABILITY REGISTRY, AI Provider Governance and Recovery Environment architecture.

**Outstanding work:**

- execution topology;
- compute resource organization;
- isolation and execution boundaries;
- runtime dependencies;
- capacity and resource constraints;
- internal and external execution environment relationships;
- environment configuration and recovery requirements.

**Boundary:** Does not assume ownership of resource identities, qualifications or availability governed by the registries.

### TD-009 — Security, Access and Data Governance Architecture

**Primary responsibility:** Define technical mechanisms for access, information protection and data lifecycle governance.

**Existing basis:** SFW-013, SFW-010, TC-001–TC-005, SOURCE REGISTRY and Archive Governance.

**Outstanding work:**

- technical enforcement of authorization decisions;
- secrets and credentials management;
- secure inter-component access;
- data classification enforcement;
- retention, archival and deletion mechanisms;
- privacy and data-minimization controls;
- audit and evidence protection.

**Boundary:** Uses existing access-control and governance architectures. Does not create a competing identity or authorization authority.

### TD-010 — Routing, Operational Resilience and Communication Architecture

**Primary responsibility:** Define technical routing, operational resilience, recovery, monitoring and communication-channel implementation.

**Existing basis:** TD-001, ORCHESTRA Architecture, TC-001, TC-003, SFW-010, Archive Governance and Recovery Environment architecture.

**Outstanding work:**

- technical routing and coordination model;
- operational monitoring and control;
- recovery and restoration mechanisms;
- channel adapters and connection management;
- communication failover and alternative routes;
- operational handling of external integration failures;
- cross-component recovery coordination.

**Boundary:** Interface ownership remains with TD-005; event-delivery architecture remains with TD-006; security and data governance remain with TD-009.

## 6. Cross-Document Dependencies

| Dependency | Required coordination |
|---|---|
| TD-002 ↔ TD-003 | Common data model and task-specific entities |
| TD-002 ↔ TD-004 | Registry entities and assignment references |
| TD-003 ↔ TD-004 | Task execution and resource assignment |
| TD-003 ↔ TD-007 | Authoritative task state and event consistency |
| TD-005 ↔ TD-006 | Interface contracts and event exchange |
| TD-006 ↔ TD-007 | Delivery guarantees and authoritative transaction integrity |
| TD-008 ↔ TD-009 | Runtime isolation and security enforcement |
| TD-008 ↔ TD-010 | Execution environment and operational recovery |
| TD-009 ↔ TD-010 | Security controls and operational incident response |
| TD-005 ↔ TD-010 | Integration interfaces and communication-channel implementation |

## 7. Cross-Cutting Mechanisms

All TD documents must account for the five mechanisms established by TD-001:

- M1 — Authority & Permissions.
- M2 — Security & Information Protection.
- M3 — Provenance & Reliability.
- M4 — Errors & Recovery.
- M5 — Audit & Evidence.

Each TD document must identify how these mechanisms apply within its own scope and how they interact with related documents.

## 8. Technical Readiness Classification

The following distinctions apply:

- **Architectural basis exists:** an existing document establishes the subject and responsibility boundaries.
- **Technical detailing required:** the subject is architecturally defined but field-level or implementation-level decisions remain open.
- **New technical design required:** no sufficient technical design source has been established.
- **Cross-document alignment required:** the subject is covered by multiple documents and requires coordinated technical decisions.

These classifications do not represent implementation or testing status.

## 9. Development and Change Control

1. Existing documents must be reviewed before creating a new technical specification.
2. A new TD document must identify the existing normative sources it develops.
3. Existing approved documents must not be silently rewritten or superseded.
4. Cross-document changes require consistency review.
5. Open technical questions must be recorded with their dependencies, decision criteria and responsible TD document.
6. Implementation and live-system changes remain outside the authorization granted by approval of this register.

## 10. Completion Criteria

This register is complete when:

- all fourteen TD-001 §15.3 areas have a primary allocation;
- existing source documents and their status are identified;
- technical gaps are distinguished from architectural coverage;
- responsibility boundaries are preserved;
- dependencies between TD-002–TD-010 are recorded;
- no duplicate normative ownership is introduced.

**Current status:** APPROVED — allocation baseline established.

**Limitation:** This register allocates technical design work. It does not declare TD-002–TD-010 complete, approve implementation technologies or authorize code, database or deployment changes.
