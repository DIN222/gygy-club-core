# AMS Unified Implementation Blueprint

**Document ID:** AMS-UIB-001  
**Version:** v0.1  
**Date:** 2027-01-01  
**Status:** CONCEPTUAL IMPLEMENTATION BLUEPRINT — PACKAGE E (E1–E8) CONSOLIDATED  
**Repository:** `DIN222/gygy-club-core`  
**Path:** `Development/ASSET_MANAGEMENT_SERVICE/AMS_UNIFIED_IMPLEMENTATION_BLUEPRINT.md`

## 1. Purpose and status

This document consolidates Package E, the Unified AMS Implementation Blueprint, into one working baseline for the transition from architecture and functional specification toward controlled technical implementation.

It is a conceptual and planning artifact. It does **not** represent implemented software, executed acceptance tests, a passed Gate, production readiness, or closure of the technical open questions. All proposed acceptance tests remain `NOT_TESTED` until supported by execution evidence.

Primary technical baseline: `ASSET_MANAGEMENT_SERVICE_TECHNICAL_DESIGN.md` (AMS-TD-001 v0.2). Higher-level architectural context: `ASSET_MANAGEMENT_SERVICE_ARCHITECTURE.md` (AMS-ARCH-001 v0.1). Identity issuance boundary: `AMS_IDENTITY_ISSUANCE_LEDGER_DESIGN.md` (OI-01 v0.3). Package D cross-gate baseline: `AMS_CROSS_GATE_CONSOLIDATION.md` (v0.1).

## 2. E1 — Unified Module Map

The architecture and technical design use different levels of decomposition; this is treated as a difference in granularity, not automatically as a contradiction. AMS-TD-001 v0.2 is the primary technical module reference, while AMS-ARCH-001 v0.1 provides the higher-level architectural view.

The unified logical modules are:

1. Asset Identity.
2. Asset Registry.
3. Version & Derivation.
4. Asset Storage.
5. Lifecycle Manager.
6. Access Control.
7. Operation Control.
8. API & Integration.
9. Audit.

Client Registry and Tenant Context are cross-cutting capabilities and need not be separate deployable modules. Integrity Verification, Privacy, Recovery, and Monitoring are cross-cutting capabilities. OI-01 Identity Issuance Ledger remains a distinct issuance subsystem / authority boundary; it must not be reduced to an ordinary AMS database table.

Initial deployment architecture remains a **Modular Monolith**. The logical module map does not imply nine or fourteen independently deployed services.

## 3. E2 — Unified Data Model

Core conceptual relationships:

`ASSET → ASSET_VERSION → ASSET_CONTENT → STORAGE_OBJECT`

An Asset may have multiple versions; a version may contain multiple content items; each content item references a storage object. Assets may also have typed relations, operations, access grants, sessions, and audit events.

Distinct identifiers include `ASSET_ID`, `ASSET_VERSION_ID`, `CONTENT_ID`, `STORAGE_OBJECT_ID`, `CLIENT_ID`, `CLIENT_REFERENCE_ID`, `TENANT_ID`, and `OPERATION_ID`.

Identity rules:
- `ASSET_ID` is globally unique, permanent, and issued through OI-01.
- Once `QUORUM_CONFIRMED_RESERVATION` is reached, the identity is irreversibly consumed, even if a later registration step fails.
- A new version retains the same `ASSET_ID`; a derivative asset receives a new `ASSET_ID`.
- Transfer retains `ASSET_ID`; an independent copy receives a new identity and a provenance relation.
- Equal checksums do not merge distinct assets.

Administrative tenant association is not a declaration of legal ownership. Sharing grants do not change that association. Asset relations such as `DERIVED_FROM`, `INSPIRED_BY`, `USED_AS_REFERENCE`, `COMPOSED_FROM`, and `RELATED_TO` record provenance relationships, not legal permission.

Physical PostgreSQL schema, metadata contract, constraints, indexes, exact transfer atomicity, and some lifecycle details remain open technical work.

## 4. E3 — Unified Operation Model

The model separates an Operation, its Attempts, and the statuses of affected entities.

An operation record is expected to preserve operation identity, authenticated client context, authorized tenant context, operation type, idempotency key and request fingerprint, status, timestamps, result/error references, and correlation data. Attempts are appendable history; they do not overwrite the original operation.

Idempotency baseline:
- Same key + same request returns/resumes the original operation.
- Same key + different request is a conflict.
- Concurrent requests with the same key resolve to one operation.
- A lost response must not cause duplicate work.
- Idempotency expiry does not release or permit reuse of an issued Asset ID.

Candidate operation statuses: `ACCEPTED`, `PROCESSING`, `COMPLETED`, `FAILED`, `BLOCKED`, `CANCELLED`. Exact state transitions and terminal-state semantics require a formal state-machine contract.

Upload baseline: create session → stage content → verify size and SHA-256 → commit storage object → verify stored object → register `ASSET_CONTENT` → complete operation → make version available. PostgreSQL and Object Storage are separate transaction systems; no global atomic commit is assumed. Persisted operation state, retry, and reconciliation are required.

Retry, Resume, and Reconciliation are distinct mechanisms. Ambiguous state is not silently treated as success. Transfer is a specialized operation; sharing remains distinct from transfer.

## 5. E4 — Unified Security Model

AMS enforces confirmed technical authority; it does not independently decide ownership, authorship, rights, or consent.

Security layers:
1. Client identity and registry.
2. Tenant context and isolation.
3. Authentication.
4. Authorization and scoped grants.
5. External Rights & Consent / authoritative policy input.
6. Enforcement.
7. Audit and evidence.

Baseline controls include DENY BY DEFAULT, OAuth 2.0 Client Credentials, short-lived tokens, scopes, least privilege, and optional mTLS. A client-supplied `TENANT_ID` is not trusted without authorization. Access decisions must consider client, tenant, asset/version/content, action, scope, and applicable conditions.

Unknown, stale, expired, restricted, or revoked authorization must not be treated as ALLOW. AC-03 requires recovery-safe access: a restored grant is not automatically current; revalidation is required, revocation wins, and unverifiable state fails closed. Grants and sessions are separate. Revocation can stop pending or managed active delivery at enforcement checkpoints; bytes already delivered cannot be recalled.

AC-02 Authority Fencing requires one active management authority, authority epoch progression on handover, and rejection of stale writers. AC-05 Federation Trust preserves separate trust states (`UNKNOWN`, `VERIFIED`, `TRUSTED`, `RESTRICTED`, `REVOKED`) and requires validation of signer, key, scope, and freshness. Full protocols, credential/key lifecycle, privacy/erasure, and detailed audit/evidence contracts remain open.

## 6. E5 — Unified API Boundary

Clients (including Generator, Editor, and PRINT CORE) interact with AMS through managed APIs. They do not directly access AMS PostgreSQL, internal Registry, or Storage Adapter, and cannot bypass identity, tenant, authorization, version, or history controls.

The nine API groups are Asset, Identity, Version, Content, Storage, Access, Lifecycle, Operation, and Audit. Core operations from AMS-TD-001 include `REGISTER_ASSET`, `GET_ASSET`, `CREATE_VERSION`, `CREATE_DERIVED_ASSET`, `LIST_ASSET_CONTENTS`, `START_UPLOAD`, `UPLOAD_CONTENT`, `COMPLETE_UPLOAD`, `RETRIEVE_CONTENT`, `CHECK_ACCESS`, `RESTRICT_ASSET`, `ARCHIVE_ASSET`, `REQUEST_DELETION`, and `GET_OPERATION`.

Each API contract must define method/path, API version, request/response schema, authentication, authorization and tenant context, idempotency, concurrency, synchronous/asynchronous behavior, errors, audit, and compatibility. The authenticated principal determines `CLIENT_ID`; client-supplied identity is not authoritative. HTTP status, Operation status, Asset status, and Version status remain distinct.

ETag/`If-Match` or an equivalent concurrency mechanism is a candidate, not a final decision. OpenAPI, error catalogue, exact schemas, API version policy, upload and delivery contracts, webhook contract, and client adapters remain open.

Generator owns generation specification, style, variants, FEED, and user choice. AMS owns asset identity, registry, versions, content, storage, access enforcement, operations, and history. Editor receives an exact authorized version and submits an edited result with a base-version reference. PRINT CORE consumes authorized material without bypassing AMS controls.

## 7. E6 — Unified Recovery Model

Recovery has three separate outcomes:
- **Service Recovery:** application and infrastructure can run.
- **Data Recovery:** PostgreSQL, Object Storage, OI-01 and independent evidence have been reconciled.
- **Operational Re-admission:** the service is permitted to resume client operations after Recovery Gate.

A successful process start does not authorize client traffic. Recovery covers PostgreSQL, Object Storage, OI-01 Primary Ledger, Independent Journal/WORM evidence, authority epoch/fencing, grants and sessions, credentials/keys, operations, audit, and provenance.

Candidate recovery sequence:
1. Declare and contain the incident; freeze unsafe writes/issuance as appropriate.
2. Restore components in an isolated environment.
3. Reconcile OI-01 ledger, journal, WORM checkpoints, and authority/fencing evidence.
4. Reconcile database records, storage objects, versions, content links, checksums, and unfinished operations.
5. Revalidate credentials, keys, grants, sessions, and external policy decisions.
6. Execute Recovery Gate checks.
7. Re-admit only the verified services and operations.

Recovery Gate outcomes: `PASS`, `BLOCKED`, `FAIL`. Unknown or unverifiable critical state is not PASS. A stale database backup cannot cancel an OI-01 confirmed reservation. A restored grant is not automatically valid. Unfinished operations must be reconciled without uncontrolled duplication.

Backup architecture, RPO, RTO, SLA, retention, backup frequency, DR topology, and recovery rehearsal cadence remain OPEN; no numerical targets are invented.

## 8. E7 — Unified Implementation Work Breakdown

The implementation plan is organized into six dependency-aware Work Packages:

| Work Package | Scope | Principal output |
|---|---|---|
| WP-01 | Identity Foundation | OI-01 integration, ID contract, authority/fencing contract |
| WP-02 | Asset Core | PostgreSQL schema, metadata contract, registry constraints, version model |
| WP-03 | Content & Operations | Storage Adapter, upload protocol, integrity, operation state machine, reconciliation |
| WP-04 | Security & Governance | Client/tenant isolation, access enforcement, privacy, audit, credentials |
| WP-05 | Recovery & Operational Readiness | Backup/DR design, recovery runbooks, Recovery Gate, monitoring |
| WP-06 | API & Generator E2E | OpenAPI, error catalogue, client adapters, E2E test suite |

Dependencies: WP-01 precedes safe identity-dependent registry work; WP-02 and WP-01 underpin WP-03 and WP-04; WP-05 validates recovery across the preceding capabilities; WP-06 completes managed client integration and end-to-end acceptance. API contract design may proceed in parallel, but production integration depends on verified underlying guarantees.

The plan does not require strictly serial execution. Parallel workstreams are possible where dependencies and interface contracts are stable.

Definition of Done requires an approved technical result, defined interfaces/dependencies, implemented behavior, positive and negative tests, relevant failure/recovery tests, retained evidence, closed blocking GAPs, and traceability from requirement to implementation. `DONE` is not synonymous with `PRODUCTION_READY`.

Advanced full federation, full DAIP implementation, AI & Intelligence Layer, automated advanced digital preservation, advanced provenance/evidence services, automated economic optimization, and full operator-transfer packaging are candidates for deferral. Foundational identity, security, integrity, audit, and recovery controls are not thereby deferred.

## 9. E8 — Unified Acceptance Matrix

The working Functional Specification contains 15 blocks and 185 decomposed requirement rows. These row identifiers and descriptions are working decompositions; they are not claimed to be recovered verbatim historical source identifiers or titles.

| FS | Functional block | Working rows | Principal module/capability | Gate |
|---|---|---:|---|---|
| FS-01 | Asset Identity | 14 | Asset Identity / OI-01 | G1 |
| FS-02 | Asset Registry | 12 | Asset Registry | G2 |
| FS-03 | Version & Derivation | 12 | Version & Derivation | G2 |
| FS-04 | Content & Storage | 15 | Asset Storage | G3 |
| FS-05 | Lifecycle | 12 | Lifecycle Manager | G2–G5 |
| FS-06 | Client Registry & Isolation | 9 | Client Registry | G4 |
| FS-07 | Access Control | 11 | Access Control | G4 |
| FS-08 | Operation Control | 12 | Operation Control | G1–G6 |
| FS-09 | Audit & Provenance | 11 | Audit | G1–G6 |
| FS-10 | Integrity Verification | 14 | Integrity capability | G3–G5 |
| FS-11 | Backup, Restore & Recovery | 15 | Recovery capabilities | G5 |
| FS-12 | Privacy & Data Governance | 10 | Privacy cross-cutting | G4–G5 |
| FS-13 | API & Integration | 12 | API & Integration | G6 |
| FS-14 | Monitoring & Operations | 12 | Monitoring / Operation Control | G5 |
| FS-15 | End-to-End Acceptance | 14 | Cross-module | G6 |
| **Total** | **15 blocks** | **185** | | |

Traceability chain: source / architecture decision → functional requirement → module/capability → Work Package / Gate → scenario / acceptance test → execution evidence → acceptance result.

Three scenario/test levels are distinguished:
- `TR-01–TR-32`: conceptual technical scenarios from AMS-TD-001.
- FS acceptance tests: proposed test units for the 15 functional blocks.
- Gate tests: readiness checks for the six implementation Gates.

Examples include multi-file asset registration, retry after upload failure, revoked access after stale-backup restoration, concurrent version creation, cross-tenant transfer, credential compromise, and the complete Generator → AMS → Editor → AMS → Generator cycle.

Acceptance statuses:
- `NOT_TESTED`
- `PASS`
- `FAIL`
- `BLOCKED`
- `NOT_APPLICABLE`
- `WAIVED`

`WAIVED` requires a documented authority, rationale, scope, and review condition; it must not conceal a defect. `NOT_TESTED` is never PASS. A Gate cannot pass while mandatory checks remain NOT_TESTED or BLOCKED.

Each executed test should retain requirement/test/scenario/module/Gate IDs, specification version, build commit, environment/configuration, preconditions and inputs, expected and actual result, status, logs/traces/checksums, execution date, responsible party, and defect reference if applicable.

## 10. Consolidated GAP and open-question register

The following are principal unresolved technical areas, not evidence that the conceptual architecture is contradictory:

- Identity and authority: OQ-01, OQ-02.
- Policy freshness and external authorization: OQ-03.
- Backup, RPO/RTO/SLA and Recovery Gate: OQ-04, OQ-05.
- Physical schema and constraints: OQ-06.
- API schemas, errors, compatibility: OQ-07.
- Multipart/resumable upload: OQ-08.
- End-to-end isolation: OQ-09.
- Keys, certificates, encryption and recovery: OQ-10.
- Privacy, retention and erasure: OQ-11.
- Database migrations and rollback: OQ-12.
- Object Storage provider/profile: OQ-13.
- Performance, quotas and capacity: OQ-14.
- DAIP: OQ-15.
- Federation handover: OQ-16.
- Provenance/evidence model: OQ-17.
- Recovery after compromise: OQ-18.

Package-specific GAP groups:
- E2: Metadata Contract, Registry Constraints, Transfer Atomicity, Deletion Coordination.
- E3: Operation State Machine, Attempt Model, Idempotency Contract, Upload Protocol, Storage Commit, Reconciliation, Version Concurrency, Transfer Atomicity, Cancellation, Operation Retention.
- E4: Client Security, Tenant Context, Policy Evaluation/Freshness, Grant/Session Lifecycle, Credential & Key Lifecycle, Privacy & Erasure, Audit & Evidence, Authority Fencing, Federation Trust, Enforcement Matrix.
- E5: OpenAPI, Error Catalogue, Request/Response Schemas, API Security, Idempotency, Operation API, Upload API, Content Delivery, Versioning, Webhooks, Generator Adapter, Editor Adapter, PRINT CORE Integration, E2E Automation.
- E6: Backup Architecture, RPO/RTO/SLA, Recovery Gate Protocol, Cross-System Reconciliation, Monitoring/Alerting, Incident Management, Compromise Recovery, Capacity/Retention.

## 11. Gate status and acceptance discipline

The six Gates are proposed project control checkpoints, not passed implementation stages. Gate status vocabulary:
- `READY`: inputs and design evidence are sufficiently prepared to begin the controlled stage.
- `BLOCKED`: a required dependency or unresolved safety condition prevents progression.
- `PASSED`: implementation and required acceptance evidence satisfy the Gate criteria.

Conceptual preparation of E1–E8 does not establish that any Gate has passed. All acceptance tests remain `NOT_TESTED` until actually executed and evidenced.

## 12. Consolidated maturity and next step

Package E (E1–E8) is conceptually consolidated as a v0.1 blueprint. Section maturity estimates used during preparation were E1 90%, E2 85%, E3 85%, E4 85%, E5 85%, E6 80%, E7 85%, and E8 85%. These are qualitative working estimates, not measured implementation completion. The overall Package E conceptual preparation was considered complete for this consolidation checkpoint; technical GAPs and implementation work remain.

**Next step:** conduct a Package E Final Review against AMS-ARCH-001 v0.1, AMS-TD-001 v0.2, OI-01 v0.3, and Package D v0.1; resolve or explicitly register inconsistencies, refine requirement-level traceability, consolidate the GAP register, and prepare the next controlled technical-design/implementation stage.

No software implementation or acceptance test execution is claimed by this document.
