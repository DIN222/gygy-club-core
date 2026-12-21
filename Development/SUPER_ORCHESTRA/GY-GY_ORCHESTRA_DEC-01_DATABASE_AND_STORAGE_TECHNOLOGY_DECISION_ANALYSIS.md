# GY-GY ORCHESTRA — DEC-01 DATABASE AND STORAGE TECHNOLOGY DECISION ANALYSIS

**Document ID:** DEC-01  
**Version:** 0.1.1  
**Date:** 2026-12-21  
**Status:** REVIEW DRAFT — NOT APPROVED  
**Decision status:** OPEN  
**Parent technical architecture:** TD-001 v0.2.4  
**Primary technical design owner:** TD-002  
**Related technical design areas:** TD-003, TD-004, TD-006, TD-007, TD-009, TD-010

---

## 1. Purpose

This document structures the analysis required to resolve DEC-01 — Database and storage technology.

It defines the requirements, logical data classes, candidate technology categories, preliminary evaluation method, combined-storage hypothesis, evidence requirements and decision-closure conditions. It does not select or approve a production technology stack.

The analysis is scoped to ORCHESTRA as the first concrete operational environment. Any later transfer of the resulting principles or technology choices to SUPER ORCHESTRA or another project requires a separate applicability assessment; no automatic inheritance is implied.

## 2. Decision scope and boundaries

DEC-01 covers the selection and combination of database and storage technologies needed to persist and retrieve ORCHESTRA data.

It includes:
- logical data classes and their storage requirements;
- consistency, transaction and durability requirements;
- reliability, availability, backup and recovery requirements;
- data volumes, workloads and scaling horizons;
- portability and supplier independence;
- operational constraints and total cost of ownership (TCO);
- comparison of candidate technology categories and concrete candidates;
- the relationship between authoritative storage and derived/search/analytical copies.

DEC-01 does not independently decide:
- detailed physical schemas, keys and identifier formats — DEC-02 / TD-002;
- indexing, partitioning and data placement details — DEC-03 / TD-002;
- migration, synchronization and backup implementation details — DEC-04 / TD-002, coordinated with TD-006, TD-007, TD-009 and TD-010;
- field-level TASK and supporting-record models — DEC-05 / TD-003;
- TASK_EVENT and supporting history models — DEC-06 / TD-003;
- RESOURCE_ASSIGNMENT structure and lifecycle — DEC-07 / TD-004;
- transaction-boundary and concurrency implementation — DEC-10 / TD-007;
- authorization enforcement, privacy, retention and deletion policy — DEC-13 / DEC-14, TD-009;
- operational monitoring, recovery procedures and channel adapters — DEC-15 / DEC-16, TD-010.

The technology decision must satisfy the requirements established in those areas without taking over their ownership.

## 3. Requirements for evaluating technologies

Six requirement groups form the evaluation basis.

### 3.1 Data classes and storage purposes
The solution must support the nine logical data classes defined in §4. Each class must have a defined authoritative source, access pattern, protection requirements, retention treatment and recovery expectations.

### 3.2 Consistency, transactions and durability
The solution must support the required consistency of authoritative state changes, concurrent updates, version control and durable confirmation. An authoritative change to a managed entity and its corresponding authoritative TASK_EVENT must be committed consistently as one logical operation, in accordance with the Transition Contract and the technical design established by TD-007.

External delivery, acknowledgement or downstream processing may be separate from the internal authoritative transaction, provided that the authoritative state and history remain consistent.

OUTCOME_UNKNOWN must not be interpreted automatically as success or failure. Missing acknowledgement is not proof that an external action did not occur. Recovery must preserve, not rewrite or falsify, authoritative history.

Derived, search and analytical data may be updated asynchronously, but must remain identifiable as derived and must not become an alternative source of truth.

### 3.3 Reliability, availability and recovery
The solution must provide appropriate safeguards for:
1. preservation of confirmed data;
2. availability of required services;
3. detection of corruption or inconsistency;
4. recovery from defined failure classes;
5. verification of integrity and operational correctness after recovery.

Backup existence alone is insufficient: backup integrity and actual restorability must be verifiable. Recovery must respect current retention and deletion requirements and must not reintroduce information that should remain deleted.

RPO and RTO targets are to be established from workload and business requirements in later design work. No arbitrary numerical targets are assigned by this document.

### 3.4 Data volumes, workloads and scaling
Evaluation must consider:
1. total data volume and growth;
2. rate of incoming data and events;
3. read intensity and query complexity;
4. write intensity and transaction frequency;
5. peak and burst workloads;
6. horizontal or vertical growth and operational scaling.

Three planning horizons are required:
- **Initial:** GY-GY Club as the first practical ORCHESTRA environment.
- **Expansion:** growth in participants, tasks, sources, files, integrations and concurrent activity.
- **Scaling:** additional independent projects and operating environments using ORCHESTRA principles or components.

Concrete workload estimates remain to be established; no invented numeric capacity assumptions are used.

### 3.5 Portability and supplier independence
The solution must preserve:
1. stable identity independent of physical database keys;
2. domain models independent of vendor-specific data structures;
3. controlled export and import;
4. history, versions, relationships and provenance;
5. a documented and assessable path away from a supplier;
6. compatibility with defined interfaces and contracts;
7. verifiable completeness and integrity of migration.

Specialized vendor features are not prohibited. Their use must be explicit, justified and accompanied by an assessment of dependency, portability impact and replacement path.

### 3.6 Operational constraints and total cost of ownership
Evaluation must include:
1. infrastructure and hosting costs;
2. licenses, subscriptions and usage-based charges;
3. routine operation, monitoring, backup and recovery;
4. specialist skills, administration and support;
5. security and compliance-related operating costs;
6. observability, diagnostics and incident handling;
7. governance, portability and exit costs.

TCO must include the lifecycle cost of operating and changing the solution, not only initial hosting or license price.

## 4. Logical data classes

The following nine classes are logical classifications by purpose. They do not imply nine physical databases, servers or storage products. One physical mechanism may support several classes, and one logical class may require more than one physical mechanism.

| # | Logical class | Typical content | Core requirement |
|---|---|---|---|
| 1 | Normative data | Approved architectures, rules, registries and controlled reference data | Versioned authoritative records and controlled change |
| 2 | Operational data | TASK and other active operational entities and their current state | Transactional integrity and authoritative ownership |
| 3 | Events and history | TASK_EVENT and other authoritative lifecycle/history records | Durable, ordered and integrity-preserving history |
| 4 | Source materials and evidence | Original files, documents, images and evidence objects | Original preservation, provenance and verifiable links |
| 5 | Exchange data | Inbound/outbound messages, delivery records and integration payloads | Reliable exchange, correlation and duplicate control |
| 6 | Derived data | Search indexes, projections, aggregates and analytical views | Rebuildability and traceability to authoritative sources |
| 7 | Technical and service data | Technical logs, operational configuration and diagnostic records | Appropriate access, retention and operational usefulness |
| 8 | Archived data | Inactive but retained authoritative records and materials | Integrity, retrievability and controlled access |
| 9 | Backup and recovery data | Backups, snapshots and recovery copies | Independence, integrity verification and restorability |

### 4.1 Data protection and isolation requirements

Classification and protection must account for:
- confidentiality and sensitivity;
- project and environment boundaries;
- applicable territorial location and processing constraints;
- isolation between projects, environments and authorized scopes;
- restrictions on copying, exporting and transferring data;
- access to originals, derivatives, backups and diagnostic copies;
- retention, deletion and restoration obligations.

These requirements constrain the choice and configuration of storage mechanisms. They do not transfer security or retention-policy ownership from TD-009.

## 5. Consistency and transaction principles

The technology solution must support the following principles:

1. Every authoritative record has a clearly identified owner.
2. An authoritative managed-entity state change and its corresponding authoritative TASK_EVENT are committed consistently as one logical operation.
3. Concurrent modifications are controlled; stale updates must not silently overwrite newer authoritative state.
4. Durable confirmation is issued only after the required authoritative change is durably committed.
5. External delivery and receipt acknowledgement are distinguishable from internal persistence and from semantic acceptance.
6. OUTCOME_UNKNOWN remains an explicit unresolved condition; it is not silently converted into success, failure or permission to repeat an external side effect.
7. Recovery preserves the authoritative sequence and does not fabricate successful transitions.
8. Derived data may lag behind authoritative data, but its source, version and freshness must be assessable.
9. Failure of an auxiliary search or analytics store must not automatically destroy or invalidate authoritative records.

The exact database engine, transaction isolation level, locking strategy, event persistence mechanism and recovery protocol remain open for TD-007 and related detailed design.

## 6. Reliability and recovery requirements

Reliability evaluation must cover five groups.

### 6.1 Preservation of confirmed data
Assess durability guarantees, failure domains, corruption protection, backup frequency options, replication behavior and the possibility of data loss under each relevant failure scenario.

### 6.2 Availability
Assess service availability and degraded-mode behavior separately from data durability. Availability targets must reflect the actual operational needs of the initial and later horizons.

### 6.3 Corruption and inconsistency detection
Assess integrity constraints, checksums or equivalent verification, consistency checks, backup validation, detection of incomplete writes and the ability to identify divergence between authoritative and derived copies.

### 6.4 Recovery
Assess restoration of database state, source materials, configuration and linked records; recovery from accidental deletion, corruption, infrastructure failure and interrupted operations; and the separation of database restoration from resumption of external execution.

### 6.5 Post-recovery verification
Recovery must be followed by checks of:
- record integrity and referential links;
- authoritative event/history continuity;
- consistency between state and history;
- links to source materials and evidence;
- duplicate or repeated side effects;
- current access, retention and deletion requirements;
- actual operational readiness, not merely successful process completion.

RPO/RTO values and scenario-specific recovery objectives remain open for evidence-based definition.

## 7. Workload and scaling model

The candidate evaluation must use the three horizons in §3.4 and assess all six workload dimensions.

At minimum, workload scenarios must include:
- ordinary interactive reads and writes;
- creation and progression of operational tasks;
- event and history growth;
- ingestion and retrieval of source materials;
- inbound and outbound integration traffic;
- search and filtering across operational and historical data;
- reporting and analytical aggregation;
- peak concurrent activity;
- archive retrieval and restoration;
- migration and re-indexing operations.

Numeric estimates must be based on an explicit workload model and recorded assumptions. They must not be invented to make one candidate appear preferable.

## 8. Portability and exit requirements

A candidate must be assessed for:
- export of authoritative data in documented formats;
- preservation of stable identifiers and relationships;
- preservation of timestamps, versions, provenance and event order;
- export and verification of source materials and their metadata;
- ability to rebuild derived indexes and analytical views;
- schema and format evolution;
- dependency on proprietary extensions or managed-service behavior;
- migration downtime, dual-running or synchronization needs;
- completeness and integrity checks after migration;
- cost and complexity of exit.

Portability does not require avoiding every specialized feature. It requires knowing which features create dependency and documenting a credible mitigation or exit path.

## 9. Operational and TCO evaluation

TCO must be assessed across the lifecycle and across the three horizons. It must include direct and indirect costs, including:
- compute, storage, network and backup capacity;
- database licenses or managed-service charges;
- data transfer, retrieval and egress charges;
- monitoring, security and audit services;
- administration, upgrades and incident response;
- specialist training and recruitment;
- migration, integration and testing;
- business continuity and recovery exercises;
- vendor lock-in and eventual exit.

A low initial price must not compensate for unacceptable durability, security, recovery or portability characteristics.

## 10. Candidate technology categories

The analysis considers four categories:

1. **Relational database systems** — candidate for structured authoritative records, relationships, constraints and transactions.
2. **Document-oriented databases** — candidate where flexible document-shaped access patterns provide a demonstrated advantage not adequately served by the relational model.
3. **Object storage** — candidate for original files, large binary materials, evidence objects and archival content.
4. **Search and analytical mechanisms** — candidates for derived indexes, full-text search, aggregation and analytical workloads.

Queues or event-delivery services may be required as exchange mechanisms, but they do not replace the authoritative task history or the database transaction requirements.

## 11. Preliminary combined-storage hypothesis

The current working hypothesis is a combination of mechanisms:

- a relational database as the primary store for authoritative structured records and transactional state;
- object storage for original files, large materials and evidence objects, with authoritative metadata and links held in the relational store;
- a search mechanism for rebuildable search indexes and full-text retrieval;
- an analytical mechanism for rebuildable aggregates and analytical views;
- a document database only if a specific, evidenced requirement justifies its additional operational and consistency complexity.

This is a hypothesis for evaluation, not an approved physical architecture or product selection.

### 11.1 Rules for the combined model

1. Every authoritative record has one identified owner.
2. Links between primary records and file/evidence objects must be verifiable.
3. Derived data may be refreshed asynchronously, but its source and freshness must be identifiable.
4. Failure of an auxiliary store must not automatically destroy authoritative data.
5. Migration and recovery must preserve identity, history, relationships, access restrictions and deletion requirements.
6. A copy, index, cache or analytical projection does not become authoritative merely because it is more convenient to query.

## 12. Preliminary evaluation method

The evaluation uses two distinct stages.

### 12.1 Mandatory admission conditions

A candidate or combination must first demonstrate that it can satisfy the non-compensable requirements for:
- authoritative data integrity and required transaction behavior;
- security, access isolation and protection constraints;
- durability and a credible recovery path;
- preservation of identity, history and provenance;
- exportability and a credible migration/exit path;
- operational feasibility for the intended environment.

Failure of a mandatory condition cannot be compensated by a high weighted score elsewhere.

### 12.2 Comparative criteria and preliminary weights

Candidates that pass the admission conditions may be compared using the following preliminary weights:

| Criterion | Weight |
|---|---:|
| Functional fit | 15% |
| Consistency and transactions | 15% |
| Reliability and recovery | 12% |
| Performance | 10% |
| Scalability | 10% |
| Security and isolation | 10% |
| Portability | 8% |
| Operational complexity | 8% |
| Total cost of ownership | 7% |
| Maturity and ecosystem | 5% |
| **Total** | **100%** |

Use a 1–5 comparative scale only after evidence for each score is recorded. Weights are preliminary and may be revised before the decision is closed. No numeric candidate scores or measured performance results are asserted in this draft.

## 13. Preliminary relational candidate set

The initial relational candidate set consists of PostgreSQL, MySQL and Microsoft SQL Server.

The current qualitative review treats PostgreSQL as the leading candidate for further evaluation, not as a selected or approved platform. MySQL and Microsoft SQL Server remain comparison candidates until the same requirements, evidence and operating assumptions have been applied consistently.

| Candidate | Preliminary assessment | Evidence still required |
|---|---|---|
| PostgreSQL | Strong open-source relational candidate for transactional structured data; supports extensible data types and row-level security features | Validate required isolation model, operational topology, backup/recovery, extensions, managed-service constraints and workload fit |
| MySQL | Established relational candidate with transactional InnoDB capabilities and broad ecosystem | Validate exact engine/configuration behavior, authorization and isolation design, transaction semantics, recovery and portability against the same requirements |
| Microsoft SQL Server | Mature relational platform with integrated administration and row-level security capabilities | Evaluate licensing and TCO, hosting options, operational skills, portability and supplier dependency |

This table is a qualitative screening summary, not a completed weighted scorecard, benchmark or proof of production suitability. Detailed capability claims and candidate scores must be supported by current official documentation, configuration-specific evidence and, where necessary, controlled tests before DEC-01 closure.

## 14. Decision closure requirements

DEC-01 may be closed only when the decision record contains:

1. the selected technology or combination and the exact scope of selection;
2. the requirements and workload assumptions used;
3. the rationale and source evidence for the selection;
4. the alternatives considered and reasons for rejection or deferral;
5. the logical-to-physical storage mapping;
6. consistency, transaction, durability and recovery design constraints;
7. security, isolation, privacy, retention and deletion constraints;
8. portability, export and exit strategy;
9. operational model and TCO assessment across the relevant horizons;
10. known limitations, dependencies and accepted risks;
11. affected technical documents and required updates;
12. traceability to the decision, review and approval evidence.

A technology selection or design approval does not establish that the system has been implemented, tested, deployed or proven operational. Those are separate later stages.

## 15. Responsibility and document integration

| Area | Primary responsibility | DEC-01 relationship |
|---|---|---|
| Database/storage technology and physical storage foundations | TD-002 | Primary owner of DEC-01 |
| TASK and supporting data models | TD-003 | Supplies workload, entity and history requirements |
| RESOURCE_ASSIGNMENT and registry snapshots | TD-004 | Supplies assignment and snapshot requirements |
| Interfaces and integration contracts | TD-005 | Constrains exchange and portability |
| Event exchange and result delivery | TD-006 | Coordinates durable exchange; does not replace authoritative task history |
| Transaction integrity and idempotency | TD-007 | Defines transaction and consistency constraints |
| Execution environment and compute placement | TD-008 | Constrains hosting and operational placement |
| Authorization, security, privacy, retention and deletion | TD-009 | Defines mandatory data protection constraints |
| Monitoring, recovery and external channel operations | TD-010 | Defines operational and recovery constraints |

TD-002 owns the database/storage technology decision. This does not transfer the ownership of entity lifecycles, task assignments, authorization, retention policy, external delivery or operational outcomes to TD-002.

## 16. Open points

The following remain open and must be resolved through evidence and detailed design:
- quantitative workload and growth assumptions;
- data-class-specific retention and recovery targets;
- concrete RPO/RTO objectives;
- exact transaction and concurrency mechanisms;
- physical mapping of each logical class;
- candidate-specific configuration and operational topology;
- complete evidence-based weighted comparison;
- TCO estimates for the three planning horizons;
- migration and exit feasibility;
- any justified need for a document database or additional specialized stores.

## 17. Current conclusion

The analysis supports continuing with a combined-storage model in which a relational database is the leading candidate for authoritative structured data, object storage serves original materials and evidence, and search/analytical systems serve rebuildable derived workloads.

PostgreSQL is the current leading relational candidate for further evaluation. This is a preliminary preference only. No technology or provider is approved by this document.

**DEC-01 remains OPEN.** This document is a review draft and does not authorize implementation, procurement, infrastructure changes, database creation, SQL changes, Supabase changes or deployment.

---

# Appendix A. Logical data classes and candidate storage mechanisms

| Logical data class | Preliminary mechanism | Authority / source of truth | Key controls and notes |
|---|---|---|---|
| 1. Normative data | Relational database; controlled document/object storage where appropriate | The approved document or registry owner | Versioning, approval state, provenance, controlled change |
| 2. Operational data | Relational database | Relevant operational owner; ORC-001 for task lifecycle records | Transactions, constraints, concurrency control, durable state |
| 3. Events and history | Relational database or specialized durable store only if equivalent transactional guarantees are demonstrated | Authoritative TASK_EVENT and the owner of the relevant history | Ordering, immutability/correction rules, integrity with entity state |
| 4. Source materials and evidence | Object storage plus relational metadata and references | Original source object and its authoritative registration/provenance record | Integrity checks, access control, lifecycle and deletion propagation |
| 5. Exchange data | Relational persistence plus queues/delivery mechanisms where required | Authoritative records of exchange and the relevant owning component | Correlation, delivery attempts, duplicate handling, retention |
| 6. Derived data | Search and analytical mechanisms | Underlying authoritative records | Rebuildability, freshness, source/version traceability |
| 7. Technical and service data | Specialized log/configuration stores as justified | The relevant technical component or service | Access restriction, bounded retention, diagnostic integrity |
| 8. Archived data | Archive/object storage, with relational metadata where needed | Preserved authoritative version under the relevant owner | Retrieval verification, integrity, access and retention controls |
| 9. Backup and recovery data | Independent backup/recovery storage | Copy of the relevant source; never an independent authority | Isolation, integrity checks, restore tests, deletion-policy consistency |

## A.1 Mapping rules

- The table describes candidate mechanisms, not a mandatory product topology.
- Physical consolidation or separation must be justified by consistency, security, recovery, workload and TCO evidence.
- A storage copy must not silently become the authoritative source.
- Original materials and their metadata must remain linked and verifiable.
- Search and analytical data are derived and rebuildable unless a later approved decision explicitly establishes otherwise.
- Backup and archive are distinct purposes and must not be conflated.
- A backup restore must respect deletion and retention rules applicable at the time of restoration.

---

# Appendix B. Candidate evaluation framework

## B.1 Technology category screening

| Category | Suitable role in the hypothesis | Main evaluation focus | Preliminary position |
|---|---|---|---|
| Relational database | Authoritative structured records and transactions | Integrity, concurrency, constraints, security, recovery, portability and TCO | Primary candidate category |
| Document database | Specialized document-shaped workloads | Demonstrated need, consistency model, duplication, operational overhead and exit | Conditional; not selected by default |
| Object storage | Original files, large materials and evidence | Durability, access controls, lifecycle, integrity, retrieval and egress costs | Complementary candidate category |
| Search engine | Full-text search and derived indexes | Index freshness, rebuildability, access filtering, operational cost | Complementary derived mechanism |
| Analytical store/engine | Aggregates and analytical workloads | Refresh latency, source traceability, isolation and cost | Complementary derived mechanism |
| Queue/event-delivery service | Asynchronous exchange and delivery | Delivery guarantees, duplicate handling, ordering, recovery and provider dependence | Coordination mechanism; not authoritative task history |

## B.2 Comparative weights

| Criterion | Weight | Evidence expected |
|---|---:|---|
| Functional fit | 15% | Mapping of required data classes and access patterns |
| Consistency and transactions | 15% | Transaction guarantees, concurrency behavior, atomic state/history requirements |
| Reliability and recovery | 12% | Durability model, backup/restore evidence, failure behavior |
| Performance | 10% | Workload-relevant measurements or credible configuration evidence |
| Scalability | 10% | Capacity model and scaling behavior across the three horizons |
| Security and isolation | 10% | Authentication, authorization, isolation, encryption and audit evidence |
| Portability | 8% | Export/import, schema portability, migration and exit evidence |
| Operational complexity | 8% | Skills, maintenance, observability, incident and upgrade burden |
| TCO | 7% | Cost model across infrastructure, operations and exit |
| Maturity and ecosystem | 5% | Support lifecycle, ecosystem, documentation and availability of expertise |
| **Total** | **100%** | |

## B.3 Scoring discipline

- Apply mandatory admission conditions before weighted comparison.
- Use a 1–5 scale only where supporting evidence is recorded.
- Distinguish documented product capability from configured capability and from tested behavior.
- Record assumptions, version, edition, deployment model and configuration for every candidate comparison.
- Do not award points for an unverified feature or assume that a managed service exposes every capability of its underlying engine.
- Do not treat the preliminary PostgreSQL preference as a pre-decided result.
- Revisit weights if the workload model or mandatory constraints materially change.

## B.4 Evidence status at this revision

| Evidence item | Status |
|---|---|
| Six requirement groups | Agreed analytical basis |
| Nine logical data classes | Agreed analytical basis |
| Combined-storage hypothesis | Agreed for further evaluation; not approved as physical design |
| Candidate technology categories | Identified |
| Relational candidate set | PostgreSQL, MySQL, Microsoft SQL Server |
| Preliminary weights | Agreed as provisional evaluation weights |
| Complete evidence-backed candidate scorecard | Not completed |
| Workload measurements and capacity model | Open |
| TCO estimates | Open |
| Final technology selection | Open |

## B.5 TCO scenario structure

TCO must be estimated for each planning horizon and include at least these scenarios:

1. Initial environment and baseline operation.
2. Normal growth in users, tasks and operational records.
3. Growth in source materials, evidence and object storage.
4. Higher event and integration throughput.
5. Search and analytical workloads.
6. Backup, archive and recovery requirements.
7. Security, audit, retention and deletion operations.
8. Migration, scaling, upgrade and supplier-change activities.
9. Specialist staffing, support, incident response and ongoing administration.

No monetary values are asserted until deployment assumptions, workload estimates, pricing models and operational responsibilities are defined.

---

## Change history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-12-21 | Initial DEC-01 analysis draft covering requirements, logical data classes, candidate technology categories, combined-storage hypothesis and decision-closure criteria. |
| 0.1.1 | 2026-12-21 | Expanded the analysis with Appendix A (logical data classes mapped to candidate storage mechanisms) and Appendix B (candidate categories, preliminary comparison weights, evidence status and TCO scenario structure); clarified that PostgreSQL is only a preliminary candidate preference and that DEC-01 remains OPEN. |

**End of document — DEC-01 v0.1.1**
