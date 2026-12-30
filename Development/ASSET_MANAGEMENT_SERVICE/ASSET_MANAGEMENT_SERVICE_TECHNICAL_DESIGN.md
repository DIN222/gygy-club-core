# ASSET MANAGEMENT SERVICE
## TECHNICAL DESIGN

**Document ID:** AMS-TD-001  
**Version:** 0.2  
**Status:** Updated Technical Design Baseline  
**Date:** 2026-12-31

---

## 1. PURPOSE

ASSET MANAGEMENT SERVICE (AMS) is an autonomous digital service for managing digital assets throughout their lifecycle.

AMS operates independently of its clients and provides a common asset-management infrastructure through versioned API contracts.

The first client is GY-GY PRINT GENERATOR.

AMS is not a component of Generator. Generator does not own or directly control the internal AMS database or storage.

## 2. ARCHITECTURAL PRINCIPLES

1. **Autonomy** — AMS operates independently of any individual client.
2. **Single Identity Authority** — AMS exclusively assigns and controls global ASSET_ID.
3. **Contract-First** — all external interaction occurs through defined interfaces.
4. **Client Independence** — the core contains no client-specific assumptions.
5. **Replaceability** — database, storage and infrastructure technologies must be replaceable.
6. **Extensibility** — new clients and capabilities can be introduced without redesigning the core.
7. **Data Integrity** — identity, version history, content and operation history remain consistent.
8. **Controlled Access** — access is granted only within explicitly authorized scope.

## 3. SYSTEM BOUNDARY

### 3.1 AMS responsibilities

- Global asset identity.
- Asset registration and metadata.
- Version management.
- Derivative and relational asset records.
- Content and storage management.
- Asset and operation lifecycle.
- Client and tenant access enforcement.
- Upload and retrieval operations.
- Integrity verification.
- Audit and operation history.
- Recovery and reconciliation.

### 3.2 Outside AMS responsibilities

- Creative generation.
- Creative acceptance and user selection.
- Generator JOB and ATTEMPT management.
- Legal determination of ownership.
- Legal rights and consent decisions.
- Print production.
- External orchestration.
- Commercial valuation and pricing.

AMS may store references to external decisions and enforce their technical consequences.

## 4. DEPLOYMENT AND RUNTIME

### 4.1 Initial architecture

The initial implementation uses a Modular Monolith.

Logical modules are separated by responsibility and internal interfaces, while initially sharing one application deployment and database.

Microservices are not required for the initial implementation.

### 4.2 Runtime components

- API Layer
- Asset Identity
- Asset Registry
- Version and Derivation
- Storage Manager
- Lifecycle Manager
- Access Control
- Operation Control
- Audit
- Background Worker
- Database
- Storage Adapter and Physical Storage

A background worker may initially run within the same deployment or as a separate process. Both must use the same application contracts.

### 4.3 Independence

AMS must remain operationally independent of Generator.

Stopping, replacing or removing Generator must not invalidate AMS assets or prevent other authorized clients from using the service.

## 5. LOGICAL MODULES

| Module | Responsibility |
|---|---|
| Asset Identity | Global asset identifiers |
| Asset Registry | Asset registration and metadata |
| Version & Derivation | Versioning and asset relationships |
| Asset Storage | Physical object management |
| Lifecycle Manager | States, archive, restriction and deletion |
| Access Control | Client, tenant and object-level authorization |
| API & Integration | External contracts and compatibility |
| Operation Control | Idempotency, staging and recovery |
| Audit | Factual event history |

CLIENT REGISTRY is represented through client records and access mechanisms, not necessarily a separate deployable module.

## 6. IDENTITY MODEL

### 6.1 Identifiers

- ASSET_ID — permanent global asset identity.
- ASSET_VERSION_ID — identity of a particular version.
- CONTENT_ID — identity of a content item within a version.
- STORAGE_OBJECT_ID — identity of a physical storage object.
- CLIENT_ID — identity of an AMS client.
- CLIENT_REFERENCE_ID — optional client-side reference.
- TENANT_ID — identity of an isolated organizational or logical space.
- OPERATION_ID — identity of an AMS operation.

The proposed global identity structure is `ASSET_ID = ISSUER_NAMESPACE + LOCAL_ASSET_ID`. Each independent AMS has a permanent `ISSUER_NAMESPACE`; UUIDv7 is the selected baseline candidate for `LOCAL_ASSET_ID`. The original `IDENTITY ISSUER` remains recorded after management transfer. An `IDENTITY ISSUANCE LEDGER` is required to preserve issuance continuity and prevent reuse after stale-backup recovery. Its durable implementation remains a technical design task.

### 6.2 Identity rules

1. A new version retains ASSET_ID.
2. A new version receives a new ASSET_VERSION_ID.
3. An independent derivative receives a new ASSET_ID.
4. A legitimate transfer of the same asset retains ASSET_ID.
5. An independent copy receives a new ASSET_ID.
6. Identical file checksums do not automatically merge assets.
7. A technical duplicate does not automatically create a new asset or version.

## 7. DATA MODEL

The following is the logical baseline. It is not yet a physical SQL schema.

| Entity | Purpose |
|---|---|
| TENANTS | Tenant isolation |
| CLIENTS | Connected systems |
| ASSETS | Global asset registry |
| ASSET_VERSIONS | Asset versions |
| ASSET_CONTENTS | Content units in versions |
| ASSET_RELATIONS | Relationships between assets |
| STORAGE_OBJECTS | Physical storage objects |
| ASSET_OPERATIONS | Operations and their states |
| UPLOAD_SESSIONS | Staged and resumable uploads |
| ASSET_ACCESS_GRANTS | Scoped access permissions |
| ACCESS_RECORDS | Authorization decisions |
| ACCESS_SESSIONS | Controlled content delivery sessions |
| AUDIT_EVENTS | Factual event history |

### 7.1 Asset and version relationships

One ASSET may have multiple ASSET_VERSIONS.

One ASSET_VERSION may contain multiple ASSET_CONTENTS.

Examples of content within one version:
- Original image.
- Preview image.
- Print-ready image.
- PDF document.
- Metadata or auxiliary file.

A file is not automatically an asset.

### 7.2 Storage relationships

ASSET_CONTENT references STORAGE_OBJECT.

A storage object may be referenced by multiple content records only when the relevant access, retention and lifecycle rules permit it.

Physical deletion requires verification that no active references or restrictions remain.

### 7.3 Asset relations

Supported relationship types may include:

- DERIVED_FROM
- INSPIRED_BY
- USED_AS_REFERENCE
- COMPOSED_FROM
- RELATED_TO

The relationship records provenance, not legal permission.

## 8. TENANT MODEL AND ASSET TRANSFER

### 8.1 Tenant isolation

Every client operation must be evaluated within its authorized tenant context.

A client serving multiple tenants does not automatically receive access to all their assets.

TENANT_ID supplied by a client must never be trusted without authorization.

### 8.2 Administrative association

An asset has an administrative tenant association maintained by AMS.

This association identifies the tenant responsible for its administration within AMS. It does not independently establish legal ownership.

The association and its history must be represented so that a transfer does not erase the previous administrative relationship.

### 8.3 Shared access

ASSET_ACCESS_GRANTS defines:
- Authorized tenant or subject.
- Asset, version or content scope.
- Permitted actions.
- Purpose and limitations.
- Validity period.
- External authority reference.
- Grant status.

Sharing does not change the asset's administrative tenant association.

A grant to one tenant does not automatically grant access to all versions, contents or operations.

### 8.4 Transfer

Transfer is a specialized ASSET_OPERATION.

It records:
- Source tenant.
- Target tenant.
- ASSET_ID.
- Authority reference.
- Transfer status.
- Initiation and completion timestamps.

A transfer may complete only after AMS validates the required authority and applicable restrictions.

On successful completion:
- ASSET_ID remains unchanged.
- The administrative tenant association changes.
- The previous association remains in history.
- Access grants are re-evaluated.
- Existing sessions and pending operations are re-evaluated according to the transfer policy.

AMS records and enforces the authorized administrative change. It does not independently determine legal ownership.

### 8.5 Independent copy

When the recipient requires an independently managed copy, AMS registers a new asset with a new ASSET_ID and an explicit provenance relationship to the source.

## 9. API AND INTEGRATION

### 9.1 API groups

- Asset API
- Identity API
- Version API
- Content API
- Storage API
- Access API
- Lifecycle API
- Operation API
- Audit API

### 9.2 Core operations

- REGISTER_ASSET
- GET_ASSET
- CREATE_VERSION
- CREATE_DERIVED_ASSET
- LIST_ASSET_CONTENTS
- START_UPLOAD
- UPLOAD_CONTENT
- COMPLETE_UPLOAD
- RETRIEVE_CONTENT
- CHECK_ACCESS
- RESTRICT_ASSET
- ARCHIVE_ASSET
- REQUEST_DELETION
- GET_OPERATION

### 9.3 Contract requirements

Every API contract must define:
- Request and response schema.
- Authentication requirements.
- Authorization requirements.
- Idempotency behavior.
- Error codes.
- Version compatibility.
- Operation status behavior.

Common response metadata should include request_id, operation_id, status and result or error.

Sensitive internal details must not be exposed in error responses.

## 10. DATABASE DESIGN REQUIREMENTS

The physical database must support:

- Globally unique identifiers.
- Referential integrity.
- Tenant isolation.
- Version uniqueness within an asset.
- Idempotency-key uniqueness within the relevant client scope.
- Concurrent modification protection.
- Operation recovery.
- Efficient asset and version lookup.
- Access-control evaluation.
- Audit history retrieval.

### 10.1 Concurrency

Mutations use optimistic concurrency control.

A client supplies the expected current version or equivalent concurrency token.

Stale updates are rejected with a conflict response. AMS must not silently overwrite newer data.

### 10.2 Idempotency

The same idempotency key and same payload return the original operation result.

The same key with a different payload returns IDEMPOTENCY_CONFLICT.

### 10.3 Database technology

PostgreSQL 18 is the agreed base DBMS for the initial AMS implementation. Physical schema, deployment configuration, backup strategy and operational validation remain to be specified.

The final DBMS decision follows technology evaluation and implementation requirements.

## 11. STORAGE DESIGN

### 11.1 Components

- Storage Manager
- Staging Area
- Storage Adapter
- Physical Storage
- Integrity Verification

### 11.2 Upload workflow

1. Client requests an upload session.
2. AMS creates an UPLOAD_SESSION.
3. Content is transferred to staging.
4. AMS verifies size and checksum.
5. AMS commits the storage object.
6. AMS verifies the stored object.
7. ASSET_CONTENT is registered.
8. The relevant version becomes available only after successful completion.

Incomplete content must not be exposed as an active registered result.

### 11.3 Storage rules

- Physical storage keys are assigned by AMS.
- Clients do not receive permanent storage credentials.
- Registered storage objects are immutable.
- Changed content requires a new object.
- Storage provider migration requires copying and integrity verification before switching the active location.
- Physical deletion requires reference and restriction checks.

SHA-256 is the agreed baseline integrity algorithm for the initial implementation. Algorithm agility must be preserved for future migration.

## 12. ACCESS AND SECURITY

### 12.1 Default policy

DENY BY DEFAULT.

Every operation requires an explicit authorization decision.

### 12.2 Authorization dimensions

- Client identity.
- Tenant.
- Asset or content scope.
- Requested action.
- Purpose.
- Validity period.
- External rights or consent reference.
- Applicable restrictions.

### 12.3 Supported actions

Examples include:
- DISCOVER
- READ_METADATA
- READ_CONTENT
- REGISTER
- CREATE_VERSION
- CREATE_DERIVATIVE
- TRANSFER
- RESTRICT
- DELETE_REQUEST

### 12.4 External authority

AMS does not determine legal ownership or consent.

It stores references to authoritative external decisions and applies their technical restrictions.

When a required authorization source is unavailable, the operation must be denied or held pending according to its risk classification.

### 12.5 Credentials and storage protection

- Per-client credentials.
- Credential rotation and revocation.
- Least-privilege access.
- Encryption in transit and at rest.
- No direct client access to storage credentials.
- Security event logging.
- No secrets or raw file content in ordinary logs.

OAuth 2.0 Client Credentials is the agreed baseline for server-to-server client authentication, using short-lived access tokens. Validate token audience and scope; enforce least privilege and DENY BY DEFAULT. mTLS may be added as an additional protection. User-facing authentication for future interactive users is outside this client-credentials profile. Encryption and key-management details remain open.

## 13. CONTENT DELIVERY AND REVOCATION

### 13.1 Separation of grant and session

ASSET_ACCESS_GRANTS represents the authorization scope and conditions.

ACCESS_SESSIONS represents an individual content-delivery session.

A session does not create or extend an access grant.

Every session must reference the relevant grant or other valid authority and identify:
- Client.
- Tenant.
- Asset.
- Version and content.
- Authorized action.
- Validity.
- Current status.

### 13.2 Delivery control

AMS performs an authorization check before delivery and rechecks authorization at controlled points during long-running delivery.

When access is revoked:
- New delivery requests are denied.
- Pending operations are re-evaluated.
- Active managed delivery is stopped at the next enforceable checkpoint.
- Already delivered bytes cannot be recalled.

Initial implementation should favor AMS-mediated delivery over long-lived direct storage links.

Recipient-side handling of previously delivered copies is governed by separate contractual and technical controls.

## 14. LIFECYCLE AND STATE MANAGEMENT

Asset state, version state, operation state, upload state and access-session state are separate state machines.

### 14.1 Asset lifecycle

Indicative asset states:
- ACTIVE
- RESTRICTED
- ARCHIVED
- DELETION_PENDING
- DELETED

### 14.2 Operation lifecycle

Indicative operation states:
- ACCEPTED
- IN_PROGRESS
- SUCCEEDED
- FAILED
- RETRYABLE
- CANCELLED

### 14.3 Upload session lifecycle

Indicative upload states:
- CREATED
- RECEIVING
- UPLOADED
- VERIFYING
- COMMITTING
- COMPLETED
- FAILED
- EXPIRED
- ABORTED

### 14.4 Version lifecycle

Version availability and restrictions are tracked independently from the overall asset state. A version must not be treated as available until its required content and integrity checks are complete.

### 14.5 Deletion

Logical restriction, archival, deletion request, physical erasure and retention expiry are distinct operations.

Deletion of one version must not destroy storage objects still referenced elsewhere.

Audit and retention mechanisms must support applicable privacy and legal erasure requirements. Permanent retention of all personal data must not be assumed.

## 15. OPERATION CONTROL AND RELIABILITY

### 15.1 Cross-cutting mechanisms

1. Idempotency and Operation Registry.
2. Upload Session and Staging.
3. Integrity and Consistency Control.
4. Concurrency Control.
5. Recovery and Reconciliation.

### 15.2 Operation model

An ASSET_OPERATION records the intended operation and its progress.

An AUDIT_EVENT records a factual event.

One operation may generate multiple audit events.

### 15.3 Failure handling

AMS must safely handle:
- Network interruption.
- Repeated client requests.
- Incomplete upload.
- Storage unavailability.
- Database/storage inconsistency.
- Concurrent modifications.
- Service restart during an operation.
- Authorization revocation during processing.

Pending operations must be recoverable from persisted state. A queue must not be the only source of truth.

### 15.4 Recovery

Recovery reconciles database records, storage objects, checksums and operation states.

An asset must not be exposed as active when required content integrity and registration conditions are incomplete.

A recovery process must be idempotent and must not create duplicate assets, versions or storage registrations when resuming an interrupted operation.

## 16. DEPLOYMENT AND OPERATIONS

Initial deployment includes:
- AMS application implemented in C# / ASP.NET Core 10 LTS.
- PostgreSQL 18 database.
- S3-compatible Object Storage behind a Storage Adapter; provider not yet selected.
- Docker containerization.
- Background worker.
- Monitoring and logging.
- Backup and recovery mechanisms.

Database and storage backups must be coordinated sufficiently to restore a consistent state.

Operational monitoring covers:
- Application availability.
- Database health.
- Storage availability.
- Failed operations.
- Upload and retrieval performance.
- Integrity errors.
- Recovery backlog.
- Security events.

RPO, RTO, SLA, retention periods and capacity targets remain open pending operational requirements.

## 17. SCALABILITY AND EVOLUTION

Initial deployment uses a Modular Monolith.

Growth may introduce:
- Multiple application instances.
- Dedicated background workers.
- Increased storage capacity.
- Storage replication.
- Read scaling.
- Specialized services where justified.

Modules must not be extracted into microservices merely for architectural fashion.

Extraction requires demonstrated operational or scaling benefit.

## 18. END-TO-END VALIDATION

The conceptual validation covered:

1. Asset registration by Generator.
2. Derivative asset creation by Editor.
3. Exact-version retrieval by PRINT CORE.
4. Cross-tenant access denial.
5. External authorization revocation.
6. Idempotent retry.
7. Storage failure during registration.
8. Deletion of a version with shared storage references.
9. Asset transfer between tenants.
10. Cross-tenant sharing.
11. Revocation during content delivery.

These scenarios have been reviewed conceptually. They have not been executed against a working AMS implementation.

They must become executable acceptance tests during implementation.

## 19. OPEN TECHNICAL DECISIONS

The following technology baseline decisions have been agreed:

- DBMS: PostgreSQL 18.
- Backend: C# / ASP.NET Core 10 LTS.
- API: REST / HTTPS / JSON / OpenAPI, versioned under `/api/v1/`.
- Content storage: S3-compatible Object Storage through a replaceable Storage Adapter; provider not selected.
- Client authentication: OAuth 2.0 Client Credentials with short-lived tokens; mTLS may provide additional protection.
- Deployment: Docker containers, initially as a Modular Monolith.
- Operational reliability baseline: BACKUP & RESTORE, MONITORING & LOGGING, DISASTER RECOVERY.

The following remain open for detailed technical specification and validation:

- Physical PostgreSQL schema, indexes, constraints and tenant-isolation implementation.
- Object Storage provider and supported feature profile.
- Encryption configuration, key management, rotation and recovery.
- Backup technology, backup frequency, retention and restore procedures.
- RPO, RTO, SLA and capacity targets.
- Monitoring stack, alert thresholds and incident procedures.
- Exact API schemas, error catalogue and compatibility policy.
- Identity issuance ledger durability mechanism.
- Authority fencing protocol and transfer journal.
- External policy decision freshness, caching and outage behavior.
- Privacy retention, erasure and backup-erasure implementation.

These details belong to functional/technical specifications and implementation planning.

## 20. IMPLEMENTATION ROADMAP

1. Approve technical design baseline.
2. Evaluate and select technology stack.
3. Define physical database schema.
4. Define API schemas and error catalogue.
5. Define storage adapter contract.
6. Define security and authorization implementation.
7. Build AMS core.
8. Implement Generator integration.
9. Execute acceptance and resilience tests.
10. Prepare operational deployment.
11. Evaluate real usage and expand client support.

## 21. DOCUMENT STATUS AND CHANGE CONTROL

This document consolidates the conceptual technical design.

It does not represent:
- A deployed service.
- A completed physical database schema.
- A selected technology stack.
- An implemented API.
- Passed executable tests.
- A production-readiness certification.

**Status:** Updated Technical Design Baseline  
**Version:** 0.2  
**Document ID:** AMS-TD-001

Changes after approval must be recorded through controlled document versioning. The approved baseline must not be silently overwritten.


---

## 22. ARCHITECTURE CLOSURE — CONSOLIDATED DECISIONS

This section records the architecture-closure decisions agreed after the v0.1 baseline. It consolidates conceptual reviews and does not claim that the mechanisms have been implemented or executable-tested.

### 22.1 AC-01 — Global Asset Identity

Three concepts are independent:

- `ASSET_ID` — permanent global identity of the asset.
- `IDENTITY ISSUER` — AMS instance that originally issued the identity.
- `MANAGEMENT AUTHORITY` — AMS instance currently authorized to manage the asset.

The global identity is based on a permanent issuer namespace plus a local identifier. A management transfer does not change the identity issuer or `ASSET_ID`.

Each independent AMS has its own permanent `ISSUER_NAMESPACE`. Namespace reassignment is not automatic when an issuer ceases operation.

An `IDENTITY ISSUANCE LEDGER` is required as a continuity and anti-reuse mechanism. It does not create a second identity authority. Its durable implementation and recovery coupling remain open technical tasks.

### 22.2 AC-02 — Authority Fencing

Only one AMS may hold active management authority for an asset at a time.

Each confirmed authority handover advances `AUTHORITY_EPOCH`. Every management write must validate the current authority and epoch. Operations carrying stale authority state are rejected.

Authority handover requires a durable, verifiable handover journal and a fencing mechanism that prevents the former manager from continuing writes. A local epoch field alone is insufficient.

During uncertain transfer state or a network partition, authority-changing operations fail safely. Reads remain subject to current access authorization.

### 22.3 AC-03 — Recovery-Safe Access

A restored access grant is not automatically considered current or valid.

After recovery, protected access must be revalidated against the authoritative Rights & Consent or other authorized policy source. Revocation takes precedence over an earlier grant. If the required authority state is unknown or cannot be verified, protected access fails closed.

Cached or signed decisions may be used only under an explicit freshness and validity policy. Exact freshness windows, cache rules and outage behavior remain open.

### 22.4 AC-04 — DAIP Package Integrity and Canonicalization

The proposed DAIP package profile uses:

- Canonical JSON representation using JSON Canonicalization Scheme (JCS, RFC 8785).
- SHA-256 content fixity checks for the initial profile.
- A signed package manifest.
- Independent verification of each content object's integrity.
- Signer identity, key validity and operation authority checks.
- Explicit package validation outcomes and non-destructive quarantine or rejection.

Canonicalization applies to the manifest representation; it does not transform the underlying files. A valid signature establishes integrity of the signed representation and its relationship to a key, not the truth of authorship, rights or provenance claims.

Cryptographic algorithm agility is required. DAIP remains a working protocol design, not an implemented or publicly standardized protocol.

### 22.5 AC-05 — Federation Trust and Key Revocation

Federation trust is distributed; no single mandatory global trust server is required.

Each AMS manages its own keys and maintains trust information for peers. Instance identity, key validity and operation authority are separately validated.

Trust states include `UNKNOWN`, `VERIFIED`, `TRUSTED`, `RESTRICTED` and `REVOKED`. Signed trust-status and revocation evidence must be validated for signer, scope and freshness. Revocation blocks new operations that depend on the affected trust. Historical signatures and records are preserved for review; revocation does not silently erase previously received assets or history.

The detailed trust exchange, revocation propagation, certificate profile and emergency recovery procedures remain technical specification tasks.

---

## 23. ARCHITECTURE CONSISTENCY REVIEW

A conceptual cross-architecture review was performed against the accumulated AMS model and the reviewed scenario set. It was not a line-by-line audit of every repository document and was not a software test.

The following boundaries were found conceptually consistent:

1. AMS remains autonomous; Generator, Editor and PRINT CORE remain clients.
2. Global asset identity is distinct from identity issuer, current management authority, client, tenant and legal owner.
3. Asset, version, content and storage-object identities remain separate.
4. Asset lifecycle, operation lifecycle and recovery lifecycle remain separate.
5. Legal rights and consent decisions remain external; AMS validates and enforces technical consequences.
6. Storage deletion is reference-aware, operation-aware and policy-aware.
7. Federation authority handover is distinct from sharing and federated reference.
8. DAIP is an interchange contract, not AMS internal storage architecture.
9. Client-specific business logic remains outside the universal AMS core.
10. Privacy and erasure requirements qualify retention and audit-history requirements; permanent retention of personal data is not assumed.

No direct conceptual contradiction was identified in the reviewed model. This finding does not establish technical feasibility, security certification, interoperability or production readiness.

---

## 24. SCENARIO REVIEW REGISTER — TR-01 TO TR-32

All 32 scenarios were reviewed conceptually. The following register preserves their coverage:

| Scenario | Review area |
|---|---|
| TR-01 | Registration of one asset with multiple files |
| TR-02 | AMS restart during upload |
| TR-03 | PostgreSQL unavailable while storage remains available |
| TR-04 | Object Storage unavailable while PostgreSQL remains available |
| TR-05 | Database and storage unavailable simultaneously |
| TR-06 | Recovery from stale database backup |
| TR-07 | Revoked access followed by stale-backup restoration |
| TR-08 | Asset sharing and administrative transfer across clients/tenants |
| TR-09 | Concurrent version creation and stale-base conflict |
| TR-10 | Deletion while another client uses the asset |
| TR-11 | Portability across infrastructure providers |
| TR-12 | Application, worker and database scaling |
| TR-13 | Client and tenant isolation |
| TR-14 | Compromise of one client credential or client |
| TR-15 | Compromise of AMS application, administration or infrastructure |
| TR-16 | Long-term digital preservation and format migration |
| TR-17 | Asset transfer between independent systems |
| TR-18 | Bulk export/import and partial acceptance |
| TR-19 | Commercial asset, license and transaction lifecycle |
| TR-20 | Independence from organization and business model |
| TR-21 | AMS platform operations and controlled self-management |
| TR-22 | Architecture evolution and backward compatibility |
| TR-23 | AMS portability as an independently operated digital product |
| TR-24 | Operating economics, quotas and resource allocation |
| TR-25 | Trust, provenance and evidentiary integrity |
| TR-26 | Privacy, personal data and erasure |
| TR-27 | AI and intelligent automation inside AMS |
| TR-28 | Interaction among independent AMS instances |
| TR-29 | Federation compromise and trust recovery |
| TR-30 | DAIP interchange protocol |
| TR-31 | Universal client types and extension namespaces |
| TR-32 | Cross-architecture consistency audit |

These are conceptual scenario reviews, not executed tests. Performance, load, penetration, cryptographic, disaster-recovery and interoperability tests remain pending.

---

## 25. REQUIREMENTS TRACEABILITY BASELINE

All requirements derived from architecture decisions and scenarios must be maintained in a traceable register. Each requirement must include:

- `REQUIREMENT_ID`
- `REQUIREMENT_NAME`
- `SOURCE_DECISION` or source scenario
- `RESPONSIBLE_MODULE`
- `DEPENDENCIES`
- `PRIORITY`
- `ACCEPTANCE_CRITERIA`
- `IMPLEMENTATION_STATUS`

Requirements that describe related but distinct mechanisms must not be collapsed into ambiguous duplicates. In particular:

- Identity, identity continuity and issuance ledger are distinct.
- Management authority, authority epoch and authority fencing are distinct.
- Access validation, policy revalidation and access enforcement are distinct.
- Content checksum, ongoing fixity verification and signed manifest are distinct.
- Operation history, audit events and provenance are distinct.
- Recovery, reconciliation and recovery gate are distinct.

A requirement is not implementation-complete until its acceptance criteria are testable and its implementation status is supported by evidence.

---

## 26. FIRST IMPLEMENTATION BOUNDARY

The first AMS implementation is a multi-client-capable Modular Monolith. Generator is the first integrated client. Editor and PRINT CORE are supported future clients; their full integrations are not required to ship simultaneously.

### 26.1 Mandatory functional areas

The first implementation includes the following 14 functional areas:

1. ASSET IDENTITY and IDENTITY ISSUANCE CONTINUITY.
2. ASSET REGISTRY.
3. VERSION & DERIVATION.
4. CONTENT & STORAGE MANAGEMENT.
5. LIFECYCLE MANAGEMENT.
6. CLIENT REGISTRY and CLIENT ISOLATION.
7. ACCESS CONTROL and POLICY ENFORCEMENT.
8. OPERATION CONTROL and IDEMPOTENCY.
9. AUDIT, HISTORY and baseline PROVENANCE.
10. INTEGRITY VERIFICATION.
11. BACKUP, RESTORE and RECOVERY.
12. PRIVACY & DATA GOVERNANCE.
13. API & INTEGRATION.
14. MONITORING, LOGGING and PLATFORM OPERATIONS.

These are functional areas, not a requirement to create 14 separately deployed services. The initial software architecture remains a Modular Monolith.

Security, privacy, integrity and recovery are baseline obligations in the first implementation. Their advanced federation and automation capabilities may be deferred, but their foundational controls may not.

### 26.2 Deferred extensions

The following capabilities are deferred beyond the first implementation, while preserving architectural extension points:

- Full federation among independent AMS instances.
- Full DAIP protocol implementation and interoperability profile.
- Advanced distributed Federation Trust services.
- Extended Digital Preservation and format-migration automation.
- Advanced Provenance & Evidence services.
- AI & Intelligence Layer.
- Advanced automated economic optimization and elastic resource allocation.
- Full operator-transfer package for AMS as a standalone digital product.

### 26.3 First end-to-end acceptance scenario

The primary flow is:

`GENERATOR → AMS → EDITOR → AMS → GENERATOR`

1. Generator submits a new result.
2. AMS authenticates the client, validates admission and creates an idempotent operation.
3. AMS assigns a global identity and stages the required content.
4. AMS verifies content integrity and activates the registered version only after successful completion.
5. Editor obtains access under a valid grant and retrieves the permitted content.
6. Editor submits a changed result with the expected base version.
7. AMS validates authority, access, concurrency and integrity.
8. AMS records a new version of the same asset or a separate derivative asset, as appropriate.
9. Generator retrieves the confirmed asset and version reference.

Acceptance also requires negative and resilience cases: retry, interrupted upload, stale version, revoked access, client isolation, database/storage outage, recovery and audit reconstruction.

---

## 27. OPEN TECHNICAL QUESTIONS AND IMPLEMENTATION DEPENDENCIES

The following issues remain open and must be resolved in the relevant functional or technical specification before implementation of the affected capability:

| ID | Open question |
|---|---|
| OQ-01 | Durable Identity Issuance Ledger design and recovery independence |
| OQ-02 | Authority Fencing protocol, handover journal and stale-writer prevention |
| OQ-03 | External policy freshness, caching and outage behavior |
| OQ-04 | RPO, RTO, SLA, backup frequency and retention |
| OQ-05 | Recovery Gate checks and controlled service re-admission |
| OQ-06 | Physical PostgreSQL schema, constraints, indexes and tenant isolation |
| OQ-07 | Exact API schemas, error catalogue and compatibility rules |
| OQ-08 | Multipart upload, resumability and direct Object Storage transfer |
| OQ-09 | Isolation across API, database, search, cache and background workers |
| OQ-10 | Key lifecycle, certificate profile, rotation, encryption and recovery |
| OQ-11 | Retention, privacy erasure, anonymization and backup-erasure replay |
| OQ-12 | Database migration, rollback strategy and compatibility controls |
| OQ-13 | Object Storage provider and required S3-compatible feature profile |
| OQ-14 | Performance targets, quotas, capacity and scaling thresholds |
| OQ-15 | Complete DAIP schemas, negotiation and partial-acceptance semantics |
| OQ-16 | Federation handover protocol and partition-safe authority transfer |
| OQ-17 | Provenance/evidence model and claim-verification levels |
| OQ-18 | Recovery after compromise of application, credentials, keys or infrastructure |

These are open design tasks, not evidence of architectural contradiction. Critical decisions must be completed before the corresponding implementation and acceptance tests.

---

## 28. CLOSURE STATUS AND CHANGE CONTROL

The architecture-closure work has consolidated:

- Five architecture decisions AC-01–AC-05.
- Thirty-two conceptual scenarios TR-01–TR-32.
- A cross-architecture consistency review.
- A requirements traceability baseline.
- Fourteen mandatory first-implementation functional areas.
- Deferred extensions.
- An explicit register of open technical questions.

The architecture is considered functionally sufficient for transition to the first implementation functional specification within the scope defined here. This is not a claim of completed software design, implementation, executable testing or production readiness.

### Repository baseline and change history

- Architecture document: `ASSET_MANAGEMENT_SERVICE_ARCHITECTURE.md`, v0.1 — unchanged.
- Technical Design document: `ASSET_MANAGEMENT_SERVICE_TECHNICAL_DESIGN.md`, v0.2 — this update.
- Branch: `main`.
- Earlier v0.1 content is retained in Git history; this revision updates the same document without deleting its prior repository history.
- No changes are made to DRAGA1, DRAGA, Generator documents, ORCHESTRA documents, application code or Supabase as part of this update.

**Status:** Updated Technical Design Baseline  
**Version:** 0.2  
**Document ID:** AMS-TD-001  
**Date:** 2026-12-31

The next formal work phase is AMS FUNCTIONAL SPECIFICATION — FIRST IMPLEMENTATION.
