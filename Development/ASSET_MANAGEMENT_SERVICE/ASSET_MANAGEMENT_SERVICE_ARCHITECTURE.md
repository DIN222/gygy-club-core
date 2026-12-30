# ASSET MANAGEMENT SERVICE (AMS) — ARCHITECTURE

**Document ID:** AMS-ARCH-001  
**Version:** 0.1  
**Date:** 2026-12-30  
**Status:** Architectural Baseline — Initial  
**Repository:** `DIN222/gygy-club-core`  
**Path:** `Development/ASSET_MANAGEMENT_SERVICE/ASSET_MANAGEMENT_SERVICE_ARCHITECTURE.md`

---

## 1. Purpose and status of this document

This document establishes the initial architectural baseline for the **ASSET MANAGEMENT SERVICE (AMS)**.

AMS is a standalone digital tool for centralized management of digital assets throughout their lifecycle. Its first client is **GY-GY PRINT GENERATOR**. The Generator is an external client of AMS; it is not part of AMS and does not control AMS's internal database or storage.

This version records the agreed architectural direction and the conceptual model developed so far. It is **not** a final technical specification, database implementation, API specification, legal rights framework, or deployment design. Items described as proposed or candidate remain subject to technical design and validation.

Future revisions of this document will preserve the architectural baseline while recording approved changes and their rationale.

## 2. Mission and intended scope

AMS provides a common, independent capability for registering, identifying, storing, relating, versioning, accessing, and managing digital assets.

The initial design must support Generator as the first client without embedding Generator-specific assumptions into the AMS core. Other potential clients may include Editor, PRINT CORE, and future digital systems.

The architecture should remain independent of:
- any one client or product;
- any one file format or asset category;
- any one AI or content-generation provider;
- any one storage vendor;
- any one production or publishing workflow;
- any one geographic, organizational, or commercial environment.

AMS is intended to be extensible to clients and asset types not yet known.

## 3. Core boundary

### 3.1 AMS owns

AMS is responsible for:
- assigning and controlling global asset identity;
- registering assets and maintaining their metadata;
- registering and relating asset versions;
- registering content items belonging to versions;
- managing storage-object references and technical retrieval;
- managing asset lifecycle states;
- managing technical access to assets based on authoritative external decisions and applicable policies;
- exposing versioned contracts to external clients;
- recording operations, access checks, and audit events;
- maintaining integrity and consistency across its database and storage contour;
- recovering and reconciling interrupted operations.

### 3.2 AMS does not own

AMS does not:
- create or creatively generate the asset;
- decide whether a creative result is accepted by its author or user;
- own the Generator's JOB, GENERATION OPERATION, ATTEMPT, or creative workflow;
- determine legal ownership, copyright, consent, or the legal right to use content;
- grant creative authorization on behalf of Generator;
- replace Rights & Consent or another authorized decision-making authority;
- perform print production or determine production acceptance;
- coordinate the wider club or ORCHESTRA environment;
- determine commercial prices or business terms.

AMS may store references to external rights, consent, policy, and authorization decisions and enforce their technical consequences. It does not become the authority that made those decisions.

### 3.3 Client boundary

Clients interact with AMS through documented, versioned interfaces. They must not access or modify AMS database tables directly.

A client-side identifier may be stored as an optional reference, but it does not replace the AMS-issued global identity.

## 4. Architectural principles

1. **Autonomy** — AMS is a standalone service with its own data and storage boundaries.
2. **Client Independence** — no client-specific workflow is embedded as a mandatory assumption in the core.
3. **Single Identity Authority** — AMS alone assigns and controls global ASSET_ID values.
4. **Contract-First Integration** — clients use explicit, versioned API contracts.
5. **Replaceability** — database, storage, and external infrastructure choices should be replaceable behind controlled interfaces where practical.
6. **Extensibility** — new clients, asset types, metadata, and workflows can be introduced without redesigning the identity core.
7. **Data Integrity** — identity, version history, content references, access decisions, and operation history must remain consistent and auditable.

## 5. Core identity model

### 5.1 Identifiers

The model distinguishes the following identifiers:

| Identifier | Meaning |
|---|---|
| `ASSET_ID` | Permanent global identity of an asset, assigned by AMS |
| `ASSET_VERSION_ID` | Identity of a particular version of an asset |
| `CONTENT_ID` | Identity of a content item within a version |
| `STORAGE_OBJECT_ID` | Identity of a physical or logical stored object |
| `CLIENT_ID` | Identity of a system registered as an AMS client |
| `OPERATION_ID` | Identity of an operation executed or tracked by AMS |
| `CLIENT_REFERENCE_ID` | Optional identifier used by a client for its own reference |

UUIDv7 is a candidate for globally unique identifiers. The final identifier format and generation strategy will be confirmed during technical design; UUIDv7 is not yet a binding implementation decision.

### 5.2 Identity rules

- Every registered asset receives one AMS-issued ASSET_ID.
- ASSET_ID remains unchanged across clients, transfers, and versions.
- A new version of the same asset retains ASSET_ID and receives a new ASSET_VERSION_ID.
- A standalone derivative is a new asset and receives a new ASSET_ID. Its relationship to the source asset is recorded separately.
- A technical copy does not automatically create a new asset or a new version.
- Identical binary content does not automatically mean identical asset identity. Separate registrations may represent distinct assets.
- A checksum supports integrity verification; it is not an asset identity.
- A client must not invent or self-assign an AMS ASSET_ID while AMS is unavailable.

## 6. Logical core components

The proposed AMS core consists of seven logical modules. They are logical responsibility boundaries, not a commitment to seven separately deployed services.

1. **ASSET IDENTITY** — creates and controls ASSET_ID.
2. **ASSET REGISTRY** — registers assets and maintains their passport and metadata.
3. **VERSION & DERIVATION** — manages versions and relationships between original and derivative assets.
4. **ASSET STORAGE** — manages storage objects, locations, integrity, and retrieval.
5. **LIFECYCLE MANAGER** — manages asset states, archival, restrictions, and deletion workflows.
6. **ACCESS & POLICY GATEWAY** — checks client identity, authority references, applicable restrictions, and technical access.
7. **ASSET API & INTEGRATION** — provides versioned contracts and client integration.

Two cross-cutting mechanisms apply across these modules:
- **CLIENT REGISTRY** — registered clients, their status, credentials, and permitted technical operations. It may be implemented within the API and access modules rather than as a separate core module.
- **AUDIT & EVENT HISTORY** — records material actions and state changes across AMS.

### 6.1 Initial deployment direction

A modular monolith is the initial implementation candidate: one deployable application with explicit internal module boundaries, one AMS-controlled database, and an AMS-controlled storage contour.

Microservices are not a starting requirement. Module extraction should occur only when justified by operational scale, independent deployment needs, security boundaries, or other demonstrated requirements.

## 7. Conceptual data model

The current conceptual model identifies eleven principal tables/entities. Their final physical schema, normalization, constraints, and indexes remain part of technical design.

| Logical group | Entity/table | Responsibility |
|---|---|---|
| Asset Core | `assets` | Permanent asset identity and main attributes |
| Asset Core | `asset_versions` | Version records |
| Asset Core | `asset_contents` | Content items belonging to versions |
| Asset Core | `asset_relations` | Relationships between assets |
| Storage | `storage_objects` | Stored-object metadata and location |
| Operations | `asset_operations` | Operation intent, progress, and outcome |
| Operations | `upload_sessions` | Resumable upload and staging state |
| Clients & Access | `clients` | Registered client systems |
| Clients & Access | `asset_access_grants` | Technical access grants based on authoritative decisions |
| Clients & Access | `access_records` | Individual access and policy checks |
| Audit | `audit_events` | Factual event history |

### 7.1 Main relationships

- One asset may have multiple versions.
- One version may contain multiple content items.
- A content item references a storage object.
- A storage object may be referenced by multiple content items only under controlled reuse rules.
- Assets may have multiple typed relationships to other assets.
- A client may initiate multiple operations.
- An operation may involve an upload session, access checks, and multiple audit events.
- An asset may be subject to multiple access grants and access checks.

The current conceptual relationship pattern is:

```text
CLIENT 1---N ASSET_OPERATION
CLIENT 1---N ASSET (created_by reference)
ASSET 1---N ASSET_VERSION
ASSET_VERSION 1---N ASSET_CONTENT
ASSET_CONTENT N---1 STORAGE_OBJECT
ASSET 1---N ASSET_RELATION (source)
ASSET 1---N ASSET_RELATION (target)
ASSET 1---N ASSET_OPERATION
ASSET_OPERATION 1---N UPLOAD_SESSION
ASSET_OPERATION 1---N ACCESS_RECORD
ASSET_OPERATION 1---N AUDIT_EVENT
ASSET 1---N ASSET_ACCESS_GRANT
CLIENT 1---N ASSET_ACCESS_GRANT
```

The exact cardinality and foreign-key design will be finalized in the physical database model. In particular, the current-version pointer must be constrained so that it can only reference a version belonging to the same asset.

### 7.2 Important data distinctions

- Asset lifecycle state is not the same as version state.
- Asset state is not the same as operation status.
- An operation records a requested unit of work and its progress; audit events record facts that occurred during that work.
- A version is not overwritten after registration/activation. A modification creates a new version.
- A version may contain several files, such as an original, preview, print-ready image, and source document.
- A file is not automatically an asset.
- A technical duplicate does not automatically create a new version.
- Deleting a version must not remove content still referenced elsewhere.
- Logical restriction, archival, asset deletion, and physical erasure are distinct actions.
- Audit history must be protected against silent rewriting while still allowing applicable retention, privacy, and erasure requirements to be implemented.

### 7.3 Asset relationships

Candidate relationship types include:
- `DERIVED_FROM`
- `INSPIRED_BY`
- `USED_AS_REFERENCE`
- `COMPOSED_FROM`
- `RELATED_TO`

A relationship records provenance or association. It does not itself establish legal permission to derive, copy, or reuse content. Such permission must be determined by the appropriate external authority.

## 8. Access, rights, and consent boundary

AMS does not determine legal ownership, copyright, consent, or the right to use an asset.

The architecture distinguishes:
- **RIGHT TO USE** — an externally established right or basis for use;
- **CONSENT** — a permission or decision where consent is the applicable basis;
- **GENERATION AUTHORIZATION** — authorization for a specific creative generation operation, owned by the relevant Generator workflow;
- **TECHNICAL ACCESS / ADMISSION** — the technical ability of a client to perform an operation through AMS.

These concepts are not interchangeable.

### 8.1 Technical access grants

The proposed `asset_access_grants` entity represents technical access granted to a client on the basis of an authoritative decision or policy. It may record:
- asset and client;
- permitted operations;
- purpose;
- validity period;
- grant status;
- external authority or decision reference.

The `access_records` entity records individual checks and their outcomes. A grant is not the same as a check: one grant may be checked many times, and a check records the result at a particular time.

AMS must be able to apply revocation or restriction technically. It must not represent a stored grant as proof that the underlying legal decision was made by AMS.

### 8.2 Revocation and freshness

The architecture distinguishes:
- when an external authority made a decision;
- when AMS received that decision;
- when AMS applied the resulting technical restriction.

A critical operation must not proceed on the basis of an authorization known to be stale where a current check is required. If the required authority or policy status cannot be verified, the operation must be held or rejected according to the applicable risk policy.

Immediate revocation cannot be guaranteed while AMS is disconnected from the authority that issues the revocation. This limitation must be addressed through freshness requirements, expiry, notification, and fail-safe behavior in technical design.

## 9. Asset and operation lifecycles

AMS manages two related but distinct lifecycles.

### 9.1 Asset lifecycle

The detailed state machine is not yet finalized. Candidate states and transitions include receipt, validation, activation, restriction, archival, deletion pending, and terminal deletion/erasure states.

A registered asset and its versions must not be exposed as active until required content validation and storage-integrity checks have succeeded.

### 9.2 Operation lifecycle

AMS tracks operations such as registration, upload, version creation, derivation registration, retrieval, transfer, restriction, and deletion.

An operation may have states such as received, validating, committing, active/in progress, completed, failed, cancelled, or awaiting recovery. The exact state machine and transition rules will be defined in technical design.

An operation registry is a cross-cutting reliability mechanism; it is not necessarily a universal job-orchestration engine.

### 9.3 Idempotency

Clients create an idempotency key before submitting a request. AMS records the key, client scope, operation identity, request fingerprint, and outcome.

- A retry with the same key and same request returns or resumes the original operation outcome.
- Reuse of the same key with a different request payload returns a conflict.
- The final uniqueness scope and request-hash algorithm will be specified in the API and database designs.

## 10. Storage model

AMS has its own storage contour. The storage contour is a logical responsibility boundary and does not require a separate storage vendor or independently deployed service at the initial stage.

The database stores metadata and references; binary content is held in file or object storage rather than being assumed to reside in ordinary relational table fields.

The model distinguishes:
- content identity within a version;
- storage-object identity;
- physical location and provider;
- integrity metadata such as size and checksum.

### 10.1 Shared storage objects

The conceptual model permits multiple content records to reference one storage object, but only under controlled reuse rules.

For the initial implementation, the safer default is to avoid global cross-client deduplication until isolation, authorization, retention, deletion, and information-leakage implications have been designed and tested.

A storage object must not be physically erased while valid references or applicable retention requirements remain.

## 11. Reliability and resilience mechanisms

Five cross-cutting mechanisms are required.

1. **IDEMPOTENCY & OPERATION REGISTRY** — safe retries and durable operation state.
2. **UPLOAD SESSION & STAGING** — resumable uploads; incomplete content is not exposed as active.
3. **INTEGRITY & CONSISTENCY CONTROL** — size/checksum validation and reconciliation of database and storage state.
4. **CONCURRENCY CONTROL** — optimistic concurrency checks; stale updates are rejected rather than silently overwriting newer state.
5. **RECOVERY & RECONCILIATION** — detection and safe resolution of incomplete or inconsistent operations after interruption.

### 11.1 Failure-handling rules

- Network loss after a request: retry with the same idempotency key.
- Same key with changed payload: return conflict.
- Interrupted upload: retain a controlled upload session and staging state; do not activate incomplete content.
- Database/storage partial failure: do not expose an asset or version as active until the required storage and integrity steps are complete; reconcile incomplete work.
- Concurrent version updates: use a base-version or equivalent concurrency condition; reject stale updates.
- AMS outage: clients may retain results in their own protected temporary space and record pending handoff, but must not self-assign AMS identifiers.
- Restart during an operation: restore the recorded operation state and resume or fail safely.
- Revocation during an operation: re-check applicable authority and restrictions before critical execution or finalization.
- Deletion with dependencies: inspect references and policy constraints; do not rely on blind cascading physical deletion.

### 11.2 Recovery after outage

Recovery is not merely restarting unfinished operations. AMS must reconcile:
- operations recorded by AMS;
- client-side operations awaiting confirmation;
- files actually present in storage;
- current access grants and external restrictions;
- asset and version states;
- integrity metadata.

An operation that was permitted before an outage must not automatically continue if its required authority has since changed.

## 12. Scenario validation completed at architectural level

The following scenarios have been reasoned through at conceptual level. They are not yet implementation or load-test evidence.

| Scenario | Architectural outcome |
|---|---|
| Network drops after registration but before response | Idempotent retry returns the original operation outcome |
| Upload is interrupted | Upload session and staging preserve resumability; incomplete content remains inactive |
| Database is updated but file storage fails | Operation remains incomplete; recovery reconciles database and storage |
| Two clients update concurrently | Stale update is rejected through concurrency control |
| AMS is unavailable | Client keeps a protected pending handoff; no client-side ASSET_ID assignment |
| Same file is used by multiple assets | Controlled shared storage reference is possible; deletion checks all references |
| Asset is transferred to another client | ASSET_ID remains stable; technical access is separately granted and checked |
| Client access is revoked | New operations are blocked after AMS receives/applies the decision; history is retained |
| Asset is deleted while content is referenced elsewhere | Dependency and policy checks precede logical or physical deletion |
| AMS outage overlaps with revocation and version submission | Recovery reconciles pending operations and current restrictions before continuation |

The resilience review is a conceptual design check, not proof of fault tolerance. Implementation tests, security tests, and operational recovery exercises remain required.

## 13. Initial technical direction and open decisions

The following are candidates or open decisions, not approved implementation choices:

- **Database:** PostgreSQL is a candidate for evaluation; no DBMS has been selected.
- **Identifiers:** UUIDv7 is a candidate; final identifier strategy remains open.
- **Storage technology:** file/object storage provider and topology remain open.
- **Deployment:** modular monolith is the initial direction; deployment architecture remains to be specified.
- **API:** versioned, contract-first API; protocol, authentication, and detailed schemas remain open.
- **Security:** credential lifecycle, secret storage, client authentication, authorization enforcement, encryption, and key management require technical design.
- **Retention and erasure:** retention policies, legal holds, audit minimization, and physical-erasure workflows require detailed policy and technical treatment.
- **Asset and operation state machines:** exact states, transitions, and recovery rules remain open.
- **Observability:** metrics, logs, alerts, health checks, and operational support model remain open.
- **Backup and disaster recovery:** backup, restore, replication, recovery-point, and recovery-time requirements remain open.

## 14. Development roadmap

1. Establish and maintain the AMS architectural baseline.
2. Complete functional specifications for core modules and lifecycle rules.
3. Produce the technical design:
   - application and module structure;
   - API contracts;
   - physical database schema;
   - storage interfaces and lifecycle;
   - security and access enforcement;
   - transaction, concurrency, and recovery design;
   - deployment, backup, monitoring, and operations.
4. Select and justify database and storage technologies.
5. Implement the AMS core.
6. Test functional behavior, integrity, security, resilience, and recovery.
7. Resolve findings and repeat relevant tests.
8. Introduce AMS into operation, initially with Generator as the first client.
9. Evaluate operational evidence and evolve the service.

The design target is a small, coherent, reliable core with explicit boundaries and room to expand. Avoid adding abstractions or infrastructure without a demonstrated requirement.

## 15. Version history

| Version | Date | Summary |
|---|---|---|
| 0.1 | 2026-12-30 | Initial architectural baseline: mission and boundary, principles, identity model, logical modules, conceptual data model, access boundary, lifecycles, storage, resilience, scenario review, and roadmap. |

## 16. Change-control rule

Future changes to this document must:
- update the version and date;
- add an entry to the version history;
- preserve the distinction between agreed baseline, proposed design, and unresolved decisions;
- record material architectural changes and their rationale;
- avoid silently rewriting historical decisions;
- be committed only after explicit user authorization for the specific change.

---

**End of document — AMS Architecture v0.1**
