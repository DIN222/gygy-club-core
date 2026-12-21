# GY-GY ORCHESTRA — TD-002
## DATA MODEL AND STORAGE ARCHITECTURE

**Document ID:** TD-002  
**Version:** 0.1.1  
**Status:** APPROVED  
**Approval date:** 2026-12-16  
**Repository:** DIN222/gygy-club-core  
**Branch:** main

---

## 1. Purpose, scope and boundaries

TD-002 establishes the common technical architecture for representing, identifying, relating and physically storing ORCHESTRA data.

Its purpose is to provide a consistent technical foundation while preserving the normative ownership and subject boundaries of ORCHESTRA, the Club's functional systems and specialized registries.

TD-002 covers:
- common technical data-model principles;
- physical representation of data and identifiers;
- relationships and referential integrity;
- versioning, history and provenance;
- physical storage organization;
- integrity and consistency requirements;
- derived data and copies;
- migration, archiving and restoration requirements;
- interaction with specialized data models.

TD-002 does not redefine:
- the Club-wide logical data architecture;
- the subject models of specialized registries;
- TASK-specific schemas and lifecycle contracts;
- resource assignment and registry snapshot contracts;
- interface and event-exchange contracts;
- transaction, retry and idempotency mechanisms;
- execution infrastructure;
- security, retention and deletion mechanisms;
- routing, recovery and operational monitoring.

Physical co-location of data does not merge normative ownership.

TD-002 is the technical data and storage architecture of ORCHESTRA. `GY-GY_CLUB_COMMON_DATA_ARCHITECTURE.md` remains the logical data architecture for the Club as a whole. These documents are related but not interchangeable.

## 2. Normative basis and related documents

TD-002 must be consistent with the following documents and their actual approval status:

| Document | Version | Status |
|---|---:|---|
| ORCHESTRA Architecture | 0.5.1 | APPROVED |
| Transition Contract | 0.2.5 | APPROVED BASELINE WITH USER-AGREED AMENDMENTS |
| ORC-001 TASK MANAGEMENT | 0.2.7 | APPROVED ARCHITECTURAL DOCUMENT |
| CAPABILITY REGISTRY Architecture | 0.1.5 | USER-CONFIRMED AMENDMENT; OPEN POINTS REMAIN |
| RESOURCE REGISTRY Architecture | 0.3.0 | APPROVED ARCHITECTURAL BASELINE |
| SOURCE REGISTRY Architecture | 1.0.0 | APPROVED ARCHITECTURE |
| TD-001 Technical Architecture | 0.2.4 | DRAFT |
| TD-ALLOCATION-001 | 0.1.0 | APPROVED |
| Technical Contract Register | 0.1.0 | APPROVED |
| Club Common Data Architecture | Draft 0.1 | FOR REVIEW |

The following cross-functional contracts are also relevant:

- TC-001 — Functional System Exchange Contract v0.2.0.
- TC-002 — Identity Mapping Contract v0.1.0.
- TC-003 — Communication Channel Interaction Contract v0.1.0.
- TC-004 — External Commitments and ORCHESTRA Tasks Contract v0.1.0.
- TC-005 — End-to-End Traceability Contract v0.1.0.

TD-002 provides common technical data and storage requirements. It does not replace or redefine the subject responsibilities of these documents.

In particular:
- TC-002 governs identity mapping; TD-002 governs technical representation and storage of identifiers and mappings.
- TC-005 governs end-to-end traceability; TD-002 establishes the data and storage properties needed to support it.
- TD-003–TD-010 retain their allocated technical responsibilities under TD-ALLOCATION-001.

The status of a referenced document must not be upgraded by reference from TD-002. Any discovered contradiction or version mismatch must be recorded and resolved through controlled document alignment.

## 3. ORCHESTRA data-model principles

The following principles govern the technical model:

1. **Common technical foundation.** Data must be represented using consistent rules for identity, relationships, provenance and history.
2. **Logical and physical separation.** Physical storage must not redefine subject meaning or normative ownership.
3. **Normative ownership preservation.** Every normative entity remains under its designated normative owner.
4. **Storage-independent identity.** Object identity must not depend on a database key, table, file path or storage location.
5. **Explicit relationships.** Relationships with independent meaning, lifecycle or history must be identifiable as such.
6. **Historical accuracy.** The model must support reconstruction of relevant states and changes over time.
7. **Controlled consistency.** Integrity and confirmation of cross-system changes must be distinguishable.
8. **Technology independence.** The architecture must not depend on a specific database, cloud provider or storage technology.
9. **Normative and derived data separation.** Copies, indexes, caches, replicas and analytical structures do not become independent normative sources.
10. **Technical specialization.** Common requirements belong in TD-002; detailed mechanisms belong in their allocated technical documents.

The same principles apply when ORCHESTRA interacts with external participants and systems. External data providers do not automatically become normative owners of Club data. Different parties' normative models must not be merged merely to simplify technical storage.

Scaling, distribution and infrastructure changes must preserve identity, ownership, relationships, provenance and historical meaning.

## 4. Normative ownership and data responsibility

Every normative entity must have an identifiable normative owner responsible for its content and lifecycle.

The model must distinguish, where applicable:
- normative owner;
- source or origin system;
- provider system that directly supplied the data;
- physical storage system;
- consuming system;
- processing or transmitting system;
- system maintaining a derived copy.

These roles may coincide, but must not be assumed to be identical.

ORCHESTRA may receive, validate, analyze and compare data, identify discrepancies, prepare proposals and transmit them to the responsible owner. It must not change normative data outside an authorized process.

When sources conflict:
- preserve the relevant source identities and versions;
- record receipt and processing information;
- identify the responsible normative owner;
- do not select a normative winner solely by receipt time;
- do not merge conflicting values without an established rule;
- preserve uncertainty until the responsible owner resolves the conflict.

The owner of an independently governed relationship is responsible for that relationship's lifecycle. This does not transfer ownership of the related entities.

Unavailability of a normative owner does not transfer normative authority to ORCHESTRA. Absence of a response is not consent, refusal or confirmation of a change.

## 5. Logical data model requirements

TD-002 defines technical requirements for representing the logical data model. It does not create an alternative subject-level logical architecture.

For technical purposes, data may be distinguished as:
- normative entities;
- operational entities;
- events and recorded facts;
- relationships;
- derived data;
- technical and service data.

Subject-specific entities, attributes, classifications and lifecycles remain defined by their respective authoritative documents.

Where applicable, a data representation must support:
- stable identity;
- entity type and purpose;
- normative owner;
- source and provenance;
- version;
- relevant status and lifecycle information;
- relationships;
- applicable time information.

This is a set of common requirements, not a mandatory universal field list. Required metadata depends on the type and purpose of the data.

### 5.1 Validation

The architecture distinguishes:
1. structural validation;
2. logical validation;
3. normative confirmation by the responsible owner or authorized source.

Success in the first two categories does not establish normative truth.

### 5.2 Data freshness

Freshness must be distinguished from normative entity status and data quality.

The following descriptions are used:
- актуальность подтверждена;
- актуальность не подтверждена;
- данные устарели;
- актуальность неизвестна.

Unconfirmed freshness does not automatically mean that data are stale. Recent receipt does not by itself prove currentness.

### 5.3 Representation and transformation

The technical model must support explicit data types, formats, units, precision, ranges and time-zone handling where applicable.

It must distinguish null, empty, unknown, not applicable and not yet received values where those distinctions matter.

When incoming data are transformed:
- preserve the original value where necessary;
- identify the transformed value;
- preserve the transformation rule and its version where significant;
- make information or precision loss identifiable.

Partial data may be accepted where appropriate, but incompleteness must remain explicit. Partial data must not silently replace a complete normative record.

## 6. Identifiers and keys

The architecture distinguishes:
- normative identifiers;
- internal ORCHESTRA identifiers;
- external identifiers;
- physical database or storage keys.

Object identity must remain stable when attributes, status, versions, storage locations or physical keys change.

The technical model must not make identity dependent on row numbers, table names, file paths or technology-specific keys.

Relationships and events with independent identity or lifecycle must have their own identifiers.

Cross-system mappings must preserve:
- the identifier;
- the system or scope in which it is valid;
- the relationship to the corresponding internal or normative identity;
- relevant history and provenance.

Changing an external identifier does not automatically create a new normative entity. Ambiguous identity matches must not be merged automatically.

The concrete identifier format, such as UUID or ULID, remains an open technical decision.

TC-002 remains authoritative for identity mapping rules.

## 7. Relationships and referential integrity

Every relationship must have a defined meaning, scope and lifecycle.

The technical model must be capable of representing:
- one-to-one relationships;
- one-to-many relationships;
- many-to-many relationships;
- hierarchical relationships;
- temporal relationships;
- cross-system relationships;
- independently identified relationships.

An independently governed normative relationship has its own owner. Its ownership does not transfer ownership of the linked entities.

Referential integrity must support:
- unambiguous references;
- valid target identity;
- applicable type compatibility;
- preservation of references during migration;
- explicit rules for hierarchy and cycles where relevant.

Changes or deletion of one entity must not silently erase the history of related entities or relationships. Cascading changes require explicit rules.

TD-002 defines the common integrity requirements. Transactional execution and cross-system recovery mechanisms remain within the responsibilities of the allocated specialist documents.

## 8. Versioning and historical accuracy

The model must distinguish:
- object identity;
- content version;
- state at a given time;
- change history;
- schema or model version.

Where relevant, both must be represented:
- **Valid Time** — when a fact applies in reality;
- **Transaction Time** — when the system registered the fact.

Significant changes must retain sufficient information to establish:
- the affected object;
- the previous and new versions;
- registration time;
- applicable valid period;
- source;
- basis or reason;
- responsible actor or system.

Corrections must not silently erase the original recorded value.

Historical results and decisions must remain traceable to the data versions and conditions on which they were based. Later changes to normative data must not silently rewrite the historical basis of an earlier result.

The architecture distinguishes three related histories:
1. normative object history;
2. transmission and receipt history;
3. ORCHESTRA use and processing history.

These histories must be linkable where necessary, but must not be collapsed into a universal event table.

TC-005 remains authoritative for end-to-end traceability requirements.

## 9. Physical data model

The physical model implements the logical and subject-specific models without changing their meaning or normative ownership.

It must support the representation of:
- entities and applicable attributes;
- stable identifiers;
- relationships;
- versions and history;
- ownership and provenance;
- relevant state and time information;
- distinctions between normative and derived structures.

Possible physical forms include relational tables, documents, collections, specialized structures, files, indexes and auxiliary storage.

The choice of physical form remains open until detailed technical design.

The physical model must preserve the distinction between original and transformed values where required, support schema evolution and make significant representation changes traceable.

Changing database technology, cloud provider or infrastructure must not alter identity, relationships, ownership or historical meaning.

## 10. Physical storage organization

Storage organization must reflect the purpose, nature, volume, usage, retention and protection requirements of the data.

Logical storage areas may include:
- normative data;
- operational data;
- events and history;
- derived data;
- technical and service data;
- archives.

These areas do not imply a requirement for separate databases.

Physical placement must consider performance, availability, scaling, security, preservation and interaction requirements.

Indexes and search structures are derived structures, not independent normative sources.

The architecture distinguishes:
- removal from active use;
- archival;
- physical deletion.

Physical deletion must not automatically destroy all required history of related operations. At the same time, historical retention must not be used to justify indefinite retention of data that must be deleted.

TD-009 owns concrete retention, archival, protection and deletion mechanisms.

## 11. Integrity and consistency

Integrity must be preserved during data creation, modification, transfer, processing and storage.

Structural constraints may include:
- identifier uniqueness;
- required attributes;
- allowed values;
- data types;
- valid references;
- subject-specific constraints.

The architecture must distinguish a request being sent, a message being delivered and a normative change being confirmed.

A successful transmission is not proof that the normative owner accepted or applied the change.

Partial execution and unknown outcomes must remain explicitly distinguishable from confirmed success or failure.

Competing changes must be related to their source versions. Stale baselines must be detectable; automatic overwriting of conflicting normative data is not permitted without an explicit rule.

TD-002 establishes data integrity requirements. Transaction management, idempotency, retries and duplicate prevention belong to TD-007 and the relevant exchange contracts.

## 12. Derived structures and data copies

Derived structures may support search, analysis, processing, exchange and performance.

Examples include:
- caches;
- indexes;
- search views;
- analytical structures;
- materialized views;
- replicas;
- temporary working copies;
- transformed and aggregated datasets.

Derived structures do not acquire normative ownership.

Where relevant, the model must preserve:
- source identity;
- source entity or dataset;
- source version;
- receipt or creation time;
- transformation and its version;
- freshness information.

Availability does not imply freshness.

If freshness affects the admissibility or result of an operation, the freshness state and the basis for its assessment must be recorded. This does not require continuous freshness monitoring of every attribute or every copy.

Operations relying on derived data must take account of the relevant version, freshness and known limitations.

When source data change or are deleted, dependent structures must be handled under applicable rules.

TD-002 defines provenance and storage requirements. Synchronization, delivery and update mechanisms remain within the allocated specialist documents.

## 13. Data protection at storage level

Storage protection requirements apply to normative and operational data, derived structures, caches, indexes, replicas, backups, archives, exports and logs.

Copying or transforming data does not expand the rights to use them.

Applicable restrictions must remain identifiable through copying, transformation and movement.

The architecture must support:
- data minimization;
- controlled duplication;
- traceability without unnecessary duplication of protected content;
- retention and deletion consistent with applicable requirements;
- protection of restrictions across derived structures.

TD-002 establishes storage-level requirements. Authorization, access controls, secrets, retention and deletion mechanisms belong to TD-009.

Historical preservation must not be used to bypass a valid requirement for deletion.

## 14. Migration, archiving and recovery

Migration, archiving and restoration must preserve, as applicable:
- stable identity;
- normative ownership;
- relationships;
- versions and history;
- provenance;
- relevant integrity information.

Migration must make the old and new representations traceable and support checks of completeness and correctness.

Archiving does not by itself cancel normative significance.

Restoring an older backup must not automatically overwrite a more current confirmed normative state.

After restoration, the system must be able to assess:
- identifier and relationship integrity;
- history completeness;
- alignment with normative sources;
- duplicate or conflicting records;
- unresolved uncertainty.

Unknown or incomplete restoration results must remain explicitly identified.

TD-002 defines the data properties to preserve. TD-009 governs storage protection and retention requirements; TD-010 governs technical recovery and operational control.

## 15. Interaction with specialized registry models

TD-002 provides a common technical foundation for:
- TASK MANAGEMENT;
- CAPABILITY REGISTRY;
- RESOURCE REGISTRY;
- SOURCE REGISTRY.

Each specialized model retains responsibility for its own:
- subject definitions;
- attributes and classifications;
- normative identifiers;
- lifecycle;
- ownership;
- subject-specific relationships;
- state and history rules.

TD-002 provides common technical requirements for identity, references, provenance, history, integrity and physical storage.

Physical co-location does not merge registry ownership or subject models.

Inter-registry relationships must preserve their meaning and the responsibility of each normative owner.

The same principle applies to external participants and their independent data models.

## 16. Technical responsibility distribution: TD-002–TD-010

The allocation established by TD-ALLOCATION-001 governs the technical boundaries:

| Document | Primary technical responsibility |
|---|---|
| TD-002 | Common data model, physical data model, storage, identifiers, relationships, history and integrity |
| TD-003 | TASK schemas, events, artifacts, delivery and feedback |
| TD-004 | Resource assignment and registry snapshots |
| TD-005 | Interfaces and integration contracts |
| TD-006 | Event exchange and result delivery |
| TD-007 | Transactions, consistency, idempotency, retries and duplicate protection |
| TD-008 | Execution environment and compute resources |
| TD-009 | Authorization, access, secrets, storage protection, archive, retention, privacy and deletion |
| TD-010 | Routing, coordination, recovery, monitoring and operational control |

Each document must develop its allocated area without introducing competing normative definitions.

Exceptions or changes to allocation must be explicitly identified, justified, approved and reflected in the allocation register and dependent documents.

TD-002 must also account for the five cross-cutting mechanisms established by TD-001:
- Authority & Permissions;
- Security & Information Protection;
- Provenance & Reliability;
- Errors & Recovery;
- Audit & Evidence.

Their detailed implementation remains within the appropriate allocated technical documents.

## 17. Open questions and limitations

The following decisions are not made by this document and remain for subsequent technical design:

1. Selection of database and storage technologies.
2. Final physical schemas and structures.
3. Concrete identifier formats.
4. Indexing and search implementation.
5. Physical partitioning and data placement.
6. Migration and synchronization mechanisms.
7. Backup and recovery technologies.
8. Concrete implementation of versioning and replication.

The six outstanding TD-002 areas identified by TD-ALLOCATION-001 remain explicit design subjects:

- common data-model structure;
- physical storage organization;
- key and relationship conventions;
- integrity constraints and representation of normative ownership;
- alignment of specialized registry models;
- common storage and reference principles.

The architectural requirements in this document do not mean that these physical design decisions have already been completed.

Each open issue must be tracked with its question, cause, affected areas, responsible technical document and closure criteria.

## 18. Technical completeness and readiness criteria

TD-002 may be considered ready for the next detailed technical design stage when it establishes sufficient requirements for:

1. Scope and responsibility boundaries.
2. Common technical data-model principles.
3. Normative ownership and provenance representation.
4. Identity and key distinctions.
5. Relationships and referential integrity.
6. Versioning and historical accuracy.
7. Physical data-model requirements.
8. Physical storage organization.
9. Normative and derived data separation.
10. Integrity and consistency requirements.
11. Storage-level protection requirements.
12. Migration, archiving and restoration requirements.
13. Compatibility with specialized registry models.
14. Technical responsibility boundaries across TD-002–TD-010.
15. Explicit open questions and limitations.

Readiness means that the architecture is sufficiently defined to proceed with detailed physical design without silently reopening agreed architectural boundaries.

Readiness does not mean that a database has been selected, physical schemas implemented, migrations completed, tests passed or deployment performed.

## 19. Document change management

TD-002 is a controlled technical architecture document.

Changes must:
- have an identifiable basis;
- identify affected sections and dependent documents;
- preserve normative ownership and technical responsibility boundaries;
- be reviewed for consistency with the related architecture and contracts;
- record version, date, change description and approval status;
- preserve previous versions.

Changes to ORCHESTRA architecture, Club data architecture, specialized registry models or technical allocation may trigger a TD-002 review.

Preparation or approval of this document does not itself authorize changes to GitHub, Supabase, application code, infrastructure or deployment.

Such changes require separate explicit authorization.

---

## 20. Change history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-12-16 | Initial approved release of the common data model and storage architecture. |
| 0.1.1 | 2026-12-21 | Corrected the normative references in §2 to ORC-001 v0.2.7, Transition Contract v0.2.5 and TD-001 v0.2.4. No architectural requirements, responsibility boundaries, open design questions or implementation decisions were changed. The document remains APPROVED. |

## Document status

**Status:** APPROVED  
**Version:** 0.1.1  
**Approval date:** 2026-12-16  
**Reference alignment revision date:** 2026-12-21  
**Repository publication:** Authorized and completed only upon successful commit to the target repository path.  
**Technical implementation:** Not performed.  
**Testing:** Not performed.
