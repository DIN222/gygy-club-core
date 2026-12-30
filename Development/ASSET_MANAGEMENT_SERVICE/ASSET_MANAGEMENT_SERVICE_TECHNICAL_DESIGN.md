# ASSET MANAGEMENT SERVICE
## TECHNICAL DESIGN

**Document ID:** AMS-TD-001  
**Version:** 0.1  
**Status:** Approved Technical Design Baseline  
**Date:** 2026-12-30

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

UUIDv7 is a candidate for globally unique identifiers. Final selection is deferred to technology evaluation.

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

PostgreSQL is a candidate, not an approved selection.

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

SHA-256 is a candidate integrity algorithm, not a final selection.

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

Specific authentication and encryption technologies remain open.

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
- AMS application.
- Database.
- Physical storage.
- Background worker.
- Monitoring.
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

The following are intentionally not selected:

- DBMS.
- Programming language and framework.
- API transport and protocol.
- Authentication mechanism.
- Physical storage technology.
- Encryption and key management.
- Backup technology.
- Deployment platform.
- Monitoring stack.
- RPO and RTO.
- SLA and capacity targets.
- Retention schedules.

These decisions belong to technology evaluation and implementation specifications.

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

**Status:** Approved Technical Design Baseline  
**Version:** 0.1  
**Document ID:** AMS-TD-001

Changes after approval must be recorded through controlled document versioning. The approved baseline must not be silently overwritten.
