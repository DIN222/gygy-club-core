# AMS Unified Implementation Blueprint

**Document ID:** AMS-UIB-001  
**Version:** v0.3  
**Date:** 2027-01-01  
**Status:** CONCEPTUAL IMPLEMENTATION BLUEPRINT — PACKAGE E CONSOLIDATED; FCR-01–FCR-06, GAP-19 AND PACKAGE F CROSS-FUNCTIONAL CONSOLIDATION INTEGRATED  
**Repository:** `DIN222/gygy-club-core`  
**Path:** `Development/ASSET_MANAGEMENT_SERVICE/AMS_UNIFIED_IMPLEMENTATION_BLUEPRINT.md`

## 1. Purpose, scope and status

This document consolidates the AMS implementation architecture and planning baseline, integrating:

- Package E — Unified Implementation Blueprint E1–E8;
- Final Consolidation Review FCR-01–FCR-06;
- GAP-19 — OI-01 Controlled Recovery Sequence Alignment;
- Package F — detailed review of FS-01–FS-15;
- Cross-functional boundaries, dependencies and invariants recorded in DRAGA1 §125.22;
- the updated six-Gate model in AMS Cross-Gate Consolidation v0.2.

The document provides a controlled conceptual baseline for progressing from architecture and functional specification toward technical implementation.

It does not represent implemented software, executed acceptance tests, a passed Gate, production readiness, or closure of technical open questions.

All acceptance tests remain `NOT_TESTED` until supported by execution evidence.

### 1.1 Source hierarchy

The following documents form the current reference baseline:

| Source | Version | Role |
|---|---|---|
| AMS Architecture | v0.1 | Higher-level architecture |
| AMS Technical Design (AMS-TD-001) | v0.2 | Primary technical design reference |
| OI-01 Identity Issuance Ledger Design | v0.4 | Independent identity issuance authority and controlled recovery |
| AMS Cross-Gate Consolidation | v0.2 | Six-Gate model, cross-Gate invariants and dependencies |
| AMS Functional Specification | FS-01–FS-15 | Functional requirements baseline |
| DRAGA1 §125.20–§125.22 | v0.5.5 | Detailed analytical history and Package F consolidation |

Where sources use different levels of decomposition, the difference must be reconciled explicitly rather than automatically treated as a contradiction.

AMS-TD-001 v0.2 remains the primary technical module reference. OI-01 v0.4 remains normative for its identity issuance and controlled recovery boundary.

## 2. E1 — Unified Module Map

### 2.1 Logical modules

The unified technical module model contains nine logical modules:

1. Asset Identity.
2. Asset Registry.
3. Version & Derivation.
4. Asset Storage.
5. Lifecycle Manager.
6. Access Control.
7. Operation Control.
8. API & Integration.
9. Audit.

Client Registry and Tenant Context are cross-cutting capabilities and need not be separate deployable modules.

Integrity Verification, Privacy, Recovery and Monitoring are cross-cutting capabilities. Their functional responsibility must remain explicit even where their implementation is distributed across modules.

OI-01 Identity Issuance Ledger remains a separate issuance subsystem and authority boundary. It must not be reduced to an ordinary AMS database table or treated as an ordinary Asset Registry function.

Initial deployment architecture remains a **Modular Monolith**. The nine logical modules and fourteen mandatory functional areas do not imply nine or fourteen independently deployed services.

### 2.2 Functional boundaries

The following boundaries must remain explicit:

| Functional boundary | Responsibility distinction |
|---|---|
| FS-01 Identity / FS-02 Registry | Identity issuance and continuity are distinct from Asset registration and management. |
| FS-03 Version / FS-09 Provenance | Version management is distinct from recording origin and relationships. |
| FS-04 Storage / FS-10 Integrity | Content storage and transfer are distinct from integrity verification and ongoing fixity. |
| FS-05 Lifecycle / FS-08 Operation | Asset, Version and Session states are distinct from Operation and Attempt states. |
| FS-06 Client Registry / FS-07 Access | Client identity and context are distinct from authorization and enforcement. |
| FS-07 Access / FS-13 API | Access decisions are distinct from API contracts and integration boundaries. |
| FS-08 Operation / FS-09 Audit | Operation History, Audit Events and Provenance are separate mechanisms. |
| FS-08 Reconciliation / FS-11 Recovery | Reconciliation of an individual operation is distinct from service and data recovery. |
| FS-09 Audit / FS-12 Privacy | Evidence preservation is subject to minimization, retention and erasure rules. |
| FS-11 Recovery / FS-12 Privacy | Recovery must account for previously executed erasure and retention decisions. |
| FS-14 Monitoring / FS-09 Audit | Operational observability is distinct from durable audit evidence. |
| FS-15 E2E / functional tests | End-to-end acceptance validates combined behavior and does not replace individual functional tests. |

### 2.3 Cross-cutting capabilities

The following capabilities operate across module boundaries:

- Client Registry and Tenant Context;
- Operation Control and Idempotency;
- Audit and Evidence;
- Integrity Verification;
- Privacy and Data Governance;
- Recovery and Reconciliation;
- Monitoring, Logging and Platform Operations.

Their cross-cutting nature does not remove the need for identifiable ownership, contracts, acceptance criteria and evidence.

## 3. E2 — Unified Data Model

### 3.1 Core relationships

The core conceptual data chain is:

`ASSET → ASSET_VERSION → ASSET_CONTENT → STORAGE_OBJECT`

An Asset may have multiple Versions. A Version may contain multiple Content items. Each Content item references a Storage Object.

Assets may also have typed relationships, operations, access grants, sessions, lifecycle records and audit events.

Distinct identifiers include:

- `ASSET_ID`
- `ASSET_VERSION_ID`
- `CONTENT_ID`
- `STORAGE_OBJECT_ID`
- `CLIENT_ID`
- `CLIENT_REFERENCE_ID`
- `TENANT_ID`
- `OPERATION_ID`
- `ATTEMPT_ID`

### 3.2 Identity and continuity

- `ASSET_ID` is globally unique, permanent and issued through OI-01.
- Once `QUORUM_CONFIRMED_RESERVATION` is reached, the identity is irreversibly consumed.
- A new Version retains the same `ASSET_ID` and receives a new `ASSET_VERSION_ID`.
- A derivative Asset receives a new `ASSET_ID`.
- Transfer retains the existing `ASSET_ID`.
- An independent copy receives a new identity and an appropriate provenance relationship.
- Equal checksums do not merge distinct Assets.
- Retry, Resume and Recovery must not create duplicate identity reservations.

After `QUORUM_CONFIRMED_RESERVATION`, a failure in subsequent registration or persistence does not release the identity. The original issuance Operation must be reconciled and continued according to OI-01.

### 3.3 Tenant association, sharing and transfer

Administrative Tenant association is not a declaration of legal ownership.

Sharing through scoped Access Grants does not change the administrative Tenant association.

Transfer is a specialized Operation. A successful transfer:

- retains the `ASSET_ID`;
- changes the administrative Tenant association;
- preserves identity and historical records;
- triggers re-evaluation of Grants, Sessions and pending Operations.

An independent copy is a separate Asset with a new identity and provenance linkage.

### 3.4 Provenance relationships

Supported baseline relationships:

- `DERIVED_FROM`
- `INSPIRED_BY`
- `USED_AS_REFERENCE`
- `COMPOSED_FROM`
- `RELATED_TO`

Provenance records origin and relationships. It does not independently establish legal ownership, authorship, rights, permission or consent.

### 3.5 Open technical work

The following remain implementation and technical-design work:

- physical PostgreSQL schema;
- metadata contract and classification;
- uniqueness and referential constraints;
- indexes and concurrency controls;
- exact transfer atomicity;
- deletion coordination;
- version and content relationship constraints;
- provenance correction and history rules.

## 4. E3 — Unified Operation Model

### 4.1 Operation and Attempt

An Operation represents the original business request and retains a stable `OPERATION_ID`.

Each execution Attempt receives a distinct `ATTEMPT_ID`. Attempt history is append-only.

An Attempt must not overwrite the original Operation or change the identity of affected Assets, Versions or other entities.

An Operation record is expected to preserve:

- Operation identity and type;
- authenticated Client context;
- authorized Tenant context;
- idempotency key and request fingerprint;
- status and timestamps;
- result and error references;
- correlation identifiers;
- reconciliation and evidence references.

### 4.2 Retry, Resume and Reconciliation

These are separate mechanisms.

**Retry**

Retry re-requests the original Operation. It resolves to the same `OPERATION_ID` and returns its current status or result.

Retry does not itself create a new business Operation or a new Attempt.

**Resume**

Resume continues execution of the original Operation and creates a new `ATTEMPT_ID` linked to the same `OPERATION_ID`.

**Reconciliation**

Reconciliation resolves an uncertain or ambiguous outcome before further execution is allowed.

An unknown outcome must not silently be treated as success or failure.

### 4.3 Idempotency

- Same key + same request resolves to the original Operation.
- Same key + different request is a conflict.
- Concurrent requests with the same key resolve to one Operation.
- A lost response must not cause duplicate work.
- Idempotency expiry does not release or permit reuse of an issued Asset ID.
- Retry and Resume must not create duplicate Assets, Versions or identity reservations.

The proposed idempotency scope is:

`CLIENT_ID + TENANT_CONTEXT + OPERATION_TYPE + IDEMPOTENCY_KEY`

The canonical request fingerprint, retention period and physical database enforcement remain technical decisions.

### 4.4 Candidate Operation state model

The detailed FS-08 analytical review identified the following seven-state working model:

- `ACCEPTED`
- `IN_PROGRESS`
- `RECONCILIATION_REQUIRED`
- `RESUMABLE`
- `COMPLETED`
- `FAILED_FINAL`
- `CANCELLED`

These are **candidate conceptual states**, not an approved executable state machine.

The exact transition table, terminal-state semantics, cancellation rules and relationship to Attempt states require technical validation.

Candidate Attempt states:

- `CREATED`
- `RUNNING`
- `SUCCEEDED`
- `FAILED`
- `INTERRUPTED`
- `OUTCOME_UNKNOWN`

Attempt history must not be rewritten. A new Resume creates a new Attempt. A stale Attempt must not overwrite a newer result.

At most one active Attempt per Operation is permitted in the proposed baseline.

### 4.5 Failure handling and reconciliation

Failure classes:

1. Validation Failure.
2. Execution Failure.
3. External System Failure.
4. Unknown Outcome.
5. Integrity or Consistency Failure.

Timeout classes:

- Request Timeout.
- Execution Timeout.
- External System Timeout.
- Reconciliation Timeout.

A timeout is not proof of failure.

The proposed Reconciliation sequence is:

`Detect → Freeze Unsafe Actions → Collect Evidence → Compare → Classify → Safe Resolution → Record Evidence`

Candidate reconciliation outcomes:

- `EFFECT_CONFIRMED`
- `NO_EFFECT_CONFIRMED`
- `PARTIAL_EFFECT`
- `UNRESOLVED`

These are reconciliation outcomes, not Operation states.

Resume may proceed automatically only after `NO_EFFECT_CONFIRMED` or under an explicitly defined safe-continuation protocol.

`PARTIAL_EFFECT` requires an operation-specific resolution rule.

`UNRESOLVED` blocks unsafe continuation.

Compensation is a separate Operation linked to the original Operation. It must be authorized and audited. It must not be treated as automatic rollback or as a mechanism for releasing an OI-01 identity reservation.

### 4.6 OI-01 issuance boundary

Before `QUORUM_CONFIRMED_RESERVATION`, an issuance attempt may fail without a confirmed identity reservation. The outcome must be reconciled against Consensus and evidence before a new protected action is considered.

After `QUORUM_CONFIRMED_RESERVATION`:

- the identity is permanently consumed;
- Retry and Resume continue the original issuance Operation;
- a replacement identity or second reservation must not be generated for that Operation;
- an unresolved outcome is treated as reserved until reconciliation;
- `ISSUANCE_ABORTED` does not release the identity;
- the client receives the confirmed `ASSET_ID` only after `DURABILITY_VERIFIED`.

OI-01 states remain distinct from general AMS Operation states.

### 4.7 Upload and external effects

Baseline upload flow:

`Create Upload Session → Stage Content → Verify Size and SHA-256 → Commit Storage Object → Verify Stored Object → Register ASSET_CONTENT → Complete Operation → Make Version Available`

PostgreSQL and Object Storage are separate transaction systems. No global atomic commit is assumed.

Stable Storage Object correlation, durable Operation state, idempotency and reconciliation are required.

An uncertain PostgreSQL commit must be verified against actual persisted state. The system must not assume rollback merely because a response was lost.

### 4.8 Open technical work

- formal Operation and Attempt state-transition tables;
- idempotency storage and retention;
- external system idempotency;
- reconciliation evidence schema;
- checkpoint and fencing design;
- compensation authorization and lifecycle;
- concurrency and database constraints;
- failure-code and timeout contracts.

## 5. E4 — Unified Security Model

### 5.1 Security principles

AMS enforces confirmed technical authority. It does not independently decide ownership, authorship, rights or consent.

Baseline controls:

- DENY BY DEFAULT;
- OAuth 2.0 Client Credentials;
- short-lived tokens;
- least privilege and scoped access;
- authenticated Client identity;
- validated Tenant Context;
- policy revalidation;
- audit and evidence;
- optional mTLS as an additional control.

A client-supplied `TENANT_ID` is not trusted without authorization.

Unknown, stale, expired, restricted or revoked authorization must not be treated as ALLOW.

### 5.2 Separate access mechanisms

The following mechanisms remain distinct:

1. Access Grant.
2. Access Session.
3. Temporary Storage Authorization.

A Grant establishes a defined authorization relationship.

A Session represents a controlled access activity.

Temporary Storage Authorization permits a narrowly scoped transfer for a particular Operation or Session. It does not create an independent Access Grant or expand underlying rights.

Revocation prevents new authorization and triggers re-evaluation of pending Operations and applicable active Sessions.

Already delivered bytes cannot be recalled.

### 5.3 Client and Tenant isolation

AMS validates:

- authenticated Client identity;
- `CLIENT_ID`;
- authorized Tenant Context;
- Asset, Version and Content scope;
- action and applicable policy;
- credential and authority status.

Client-supplied identity or Tenant declarations are not authoritative.

Clients must not access AMS PostgreSQL, internal Registry, Storage Adapter or other internal mechanisms directly.

### 5.4 Authority fencing and Federation Trust

AC-02 Authority Fencing requires:

- one active management authority;
- authority epoch progression on handover;
- rejection of stale writers;
- protection against concurrent or obsolete authority.

AC-05 Federation Trust preserves separate trust states:

`UNKNOWN`, `VERIFIED`, `TRUSTED`, `RESTRICTED`, `REVOKED`

Signer, key, scope and freshness must be validated.

Advanced federation services may be deferred, but foundational local authority and credential controls are not deferred.

### 5.5 Controlled Recovery authority sequence

Controlled Recovery follows OI-01 v0.4 §14.3 and FCR-02.

Mandatory sequence:

1. Emergency Containment, when required.
2. Controlled Recovery Case Initiation.
3. Technical Recovery & Reconciliation.
4. Independent Technical Verification.
5. Administrative Approval by the Review Panel under predefined quorum and qualified majority.
6. Controlled Technical Execution.
7. Recovery Evidence Verification.
8. Recovery Gate and Operational Re-admission.

Mandatory authority boundaries:

- Case Initiation registers the procedure; it does not authorize execution or resumption.
- Evidence is preserved and recorded throughout the procedure.
- The Recovery Engine performs technical work but cannot grant administrative authorization.
- The Independent Technical Controller verifies technical results independently and does not replace the Review Panel.
- The Review Panel cannot override failed or incomplete technical validation or independent verification.
- Review Panel unavailability blocks administrative progression; no emergency bypass is permitted.
- If the Independent Technical Controller and all authorized predefined alternates are unavailable, recovery remains blocked.
- Technical Execution is limited to the approved Recovery Case and validates authority epoch, fencing and Consensus safety.
- Administrative approval does not itself remove an issuance block.
- `QUORUM_CONFIRMED_RESERVATION` remains irreversible.
- OI-01 Recovery Gate approval applies to its issuance scope. Whole-AMS Operational Re-admission remains a separate service-level decision.

### 5.6 Privacy and Erasure

Privacy and Data Governance apply across Asset Content, metadata, Audit, Provenance, Operation History, Monitoring and Backup.

The following concepts remain separate:

- Logical Deletion;
- Physical Deletion;
- Privacy Erasure;
- Retention Hold;
- Backup Expiration.

Recovery must not silently restore personal data whose erasure was previously executed.

Before Operational Re-admission, applicable Erasure Records, Retention Holds and recovery rules must be evaluated.

An Erasure Registry or equivalent mechanism remains a **candidate design**, not an approved separate component.

Its authority, integrity, independence, availability and physical placement remain open.

Pseudonymization must not be treated as anonymization where re-identification remains possible.

### 5.7 Open security and governance work

- Client and Tenant security contracts;
- policy freshness and outage behavior;
- Grant and Session lifecycle;
- credential and key lifecycle;
- access enforcement matrix;
- Privacy classification and inventory;
- retention matrix;
- Erasure Case contract;
- Erasure Registry or equivalent;
- Audit and independent evidence contracts;
- cryptographic erasure and key management.

## 6. E5 — Unified API Boundary

### 6.1 Managed API boundary

Clients, including Generator, Editor and PRINT CORE, interact with AMS through managed APIs.

They do not directly access AMS PostgreSQL, internal Registry or Storage Adapter, and cannot bypass identity, Tenant, authorization, Version or history controls.

The nine API groups are:

- Asset;
- Identity;
- Version;
- Content;
- Storage;
- Access;
- Lifecycle;
- Operation;
- Audit.

Core operations include:

`REGISTER_ASSET`, `GET_ASSET`, `CREATE_VERSION`, `CREATE_DERIVED_ASSET`, `LIST_ASSET_CONTENTS`, `START_UPLOAD`, `UPLOAD_CONTENT`, `COMPLETE_UPLOAD`, `RETRIEVE_CONTENT`, `CHECK_ACCESS`, `RESTRICT_ASSET`, `ARCHIVE_ASSET`, `REQUEST_DELETION`, `GET_OPERATION`.

Each API contract must define:

- method and path;
- API version;
- request and response schemas;
- authentication and authorization;
- Tenant Context;
- idempotency;
- concurrency;
- synchronous/asynchronous behavior;
- error model;
- audit requirements;
- compatibility rules.

The authenticated principal determines `CLIENT_ID`. Client-supplied identity is not authoritative.

HTTP status, Operation status, Asset status and Version status remain distinct.

### 6.2 Managed storage transfer boundary

AMS controls authorization, Operation, object registration and lifecycle of every transfer.

It need not physically proxy every byte, but clients must never obtain general or permanent direct storage access.

Two transfer modes are permitted:

1. **AMS-mediated transfer** — primary mode for initial implementation.
2. **Temporary authorized transfer** — narrowly scoped temporary authority issued by AMS for a specific Operation or Session.

Temporary authority must be scoped to:

- authenticated `CLIENT_ID`;
- authorized `TENANT_ID` context;
- specific Asset, Version, Content or isolated staging area;
- permitted action;
- Operation or Session;
- expiry;
- applicable limits, such as size and content type.

It is not an independent Access Grant.

AMS assigns storage keys and locations. Clients receive no permanent storage credentials.

Upload control:

- AMS creates `UPLOAD_SESSION` and isolated staging.
- Temporary authority, if used, is limited to the staging area and Operation.
- AMS verifies size, SHA-256 and applicable content constraints.
- AMS commits and verifies the stored object before registering `ASSET_CONTENT`.
- Content is not exposed as active Version content before successful completion.

Retrieval control:

- AMS checks authorization for the exact Version and Content.
- AMS creates an `ACCESS_SESSION`.
- AMS-mediated delivery is preferred.
- Temporary delivery authority is narrowly scoped and short-lived.

Revocation and expiry:

- Revocation prevents new temporary authority.
- Pending Operations are re-evaluated.
- Already issued temporary permissions may not be immediately revocable depending on provider capabilities.
- If immediate revocation is required, use AMS-mediated transfer or verified provider revocation.
- Delivered bytes cannot be recalled.

Every transfer must be correlated with its Operation, Upload Session or Access Session, Client, Tenant and relevant Asset/Version/Content references.

The exact transfer protocol, expiry, size/MIME/multipart limits, provider profile and immediate revocation capabilities remain open technical decisions, including OQ-08 and OQ-13.

### 6.3 Client responsibilities

**Generator**

Owns generation specification, style, variants, FEED and user choice.

**AMS**

Owns Asset identity, Registry, Versions, Content, Storage, Access enforcement, Operations and history.

**Editor**

Receives an exact authorized Version and submits an edited result with a base-Version reference.

**PRINT CORE**

Consumes authorized material without bypassing AMS controls.

### 6.4 First E2E route and Editor validation

The mandatory first E2E route is:

`GENERATOR → AMS → EDITOR → AMS → GENERATOR`

Editor must submit a result bound to the exact authorized `ASSET_VERSION_ID` issued for the relevant Operation.

AMS must validate that binding in the context of:

- Operation;
- authenticated `CLIENT_ID`;
- authorized Tenant Context;
- applicable Grant and Session;
- exact source Asset and Version.

The Editor must not be able to self-assert an arbitrary parent Version.

A result arriving after permission revocation must be evaluated against the current authority and Operation state. Prior access does not automatically authorize a new registration or continuation.

The API must support controlled retrieval of the final Operation result after extended Recovery or Reconciliation. A client must not receive successful completion confirmation before the corresponding internal result is durably confirmed.

### 6.5 PRINT CORE boundary

PRINT CORE is a separate subsequent integration phase and is not a blocker for the first Generator–Editor E2E.

The distinction between Asset access, Content usage permission and production Operation authority must be preserved.

AMS governs Asset and Content access within its model. PRINT CORE may have additional production policy and authorization responsibilities.

### 6.6 Open API work

- OpenAPI contracts;
- exact request/response schemas;
- error catalogue;
- API versioning and compatibility;
- Operation status and result retrieval;
- Editor source-Version validation;
- result-after-revocation handling;
- long-running Operation retrieval;
- upload and delivery contracts;
- webhook contract;
- Generator and Editor adapters;
- PRINT CORE integration;
- E2E automation.

## 7. E6 — Unified Recovery Model

### 7.1 Recovery layers

Recovery has three separate outcomes:

**Service Recovery**

Application and infrastructure can run.

**Data and Authority Recovery**

PostgreSQL, Object Storage, OI-01 and independent evidence have been reconciled. Authority, quorum and fencing are verified.

**Operational Re-admission**

The relevant service or issuance contour is permitted to resume operations after its applicable Recovery Gate.

A successful process start or data restore does not authorize client traffic or identity issuance.

### 7.2 Recovery scope

Recovery scope includes:

- PostgreSQL;
- Object Storage;
- OI-01 Primary Ledger;
- Independent Journal and WORM evidence;
- Consensus history;
- authority epoch and fencing;
- Grants and Sessions;
- credentials and keys;
- Operations and Attempts;
- Audit and Provenance;
- Retention and Erasure records.

### 7.3 OI-01 Controlled Recovery

The normative sequence is defined in OI-01 v0.4 §14.3:

1. Containment.
2. Controlled Recovery Case Initiation.
3. Technical Recovery & Reconciliation.
4. Independent Technical Verification.
5. Administrative Approval.
6. Controlled Technical Execution.
7. Recovery Evidence Verification.
8. Recovery Gate and Operational Re-admission.

The detailed authority and evidence constraints in E4 apply.

### 7.4 Cross-system recovery and reconciliation

Recovery must reconcile:

- Ledger, Journal, WORM and Consensus;
- authority epoch and fencing;
- database records;
- Storage Objects;
- Versions and Content links;
- checksums and integrity evidence;
- unfinished Operations and Attempts;
- Grants, Sessions, credentials and keys;
- Audit and Provenance;
- Retention Holds and executed Erasure decisions.

A stale database backup cannot cancel an OI-01 confirmed reservation.

A restored Grant is not automatically valid.

Unfinished Operations must be reconciled without uncontrolled duplication.

### 7.5 Privacy-preserving recovery

Before restored data is admitted into operational use:

- authoritative Erasure records must be checked;
- applicable Retention Holds must be evaluated;
- previously executed Erasure decisions must be reapplied where necessary;
- verification evidence must be retained;
- unresolved Erasure state must block unsafe Operational Re-admission.

The proposed Erasure Registry is not yet an approved component. Its implementation and authority model remain open.

### 7.6 Recovery outcomes

- `PASS` — all mandatory technical, independent, administrative and evidence conditions for the defined scope are satisfied.
- `BLOCKED` — a required authority, quorum, verification, evidence item or safe technical condition is unavailable or incomplete.
- `FAIL` — recovery validation identifies an unrecoverable or unacceptable integrity/safety failure for the attempted scope.

Unknown or unverifiable critical state is never PASS.

### 7.7 Open recovery work

- Backup architecture;
- RPO, RTO and SLA;
- retention and backup frequency;
- DR topology;
- recovery rehearsal cadence;
- cross-system reconciliation contracts;
- Recovery Gate protocol;
- Erasure replay and verification;
- compromise recovery;
- monitoring and incident management.

No numerical operational targets are invented by this Blueprint.

## 8. E7 — Unified Implementation Work Breakdown

### 8.1 Work Packages

| Work Package | Scope | Principal output |
|---|---|---|
| WP-01 | Identity Foundation | OI-01 integration, ID contract, authority/fencing contract |
| WP-02 | Asset Core | PostgreSQL schema, metadata contract, Registry constraints, Version model |
| WP-03 | Content & Operations | Storage Adapter, upload protocol, integrity, Operation state machine, Reconciliation |
| WP-04 | Security & Governance | Client/Tenant isolation, Access enforcement, Privacy, Audit, credentials |
| WP-05 | Recovery & Operational Readiness | Backup/DR design, recovery runbooks, Recovery Gate, Monitoring |
| WP-06 | API & Generator E2E | OpenAPI, error catalogue, client adapters, E2E test suite |

### 8.2 Dependencies

- WP-01 precedes safe identity-dependent Registry work.
- WP-02 and WP-01 underpin WP-03 and WP-04.
- WP-03 requires coordination between Storage, Integrity and Operation Control.
- WP-04 provides Client/Tenant isolation, Access and Governance controls across all relevant operations.
- WP-05 validates recovery across preceding capabilities, including privacy and identity continuity.
- WP-06 completes managed client integration and E2E acceptance.

API contract design may proceed in parallel, but production integration depends on verified underlying guarantees.

The plan does not require strictly serial execution.

### 8.3 Work Package lifecycle

| Status | Meaning |
|---|---|
| `NOT_STARTED` | Work has not started |
| `IN_DESIGN` | Design and decision refinement |
| `IN_IMPLEMENTATION` | Implementation is underway |
| `IN_VERIFICATION` | Verification, testing and evidence collection |
| `BLOCKED` | Work is stopped by an unresolved dependency or obstacle |
| `DONE` | All Work Package completion criteria are satisfied |
| `DEFERRED` | Work is intentionally moved outside the current scope |

Gate statuses remain `READY`, `BLOCKED` and `PASSED`.

A Gate not yet assessed is reported as unassessed.

`READY` means prepared for assessment, not passed.

Work Package and Gate statuses are independent but linked. One Work Package may support multiple Gates, and one Gate may depend on several Work Packages.

`DONE` does not imply `PASSED`.

`PASSED` does not imply `PRODUCTION_READY`.

### 8.4 Six-Gate alignment

The six Gates remain:

1. G1 — Identity Foundation.
2. G2 — Asset Core.
3. G3 — Content & Operations.
4. G4 — Security & Governance.
5. G5 — Recovery & Operational Readiness.
6. G6 — API & Generator E2E.

The Primary Gate identifies the main design and readiness owner. It does not imply exclusive responsibility.

Cross-Gate dependencies remain active.

FS-15 is an end-to-end acceptance layer, not a separate deployable module or fifteenth mandatory functional area.

### 8.5 Staged client integration

1. Generator is the first operational client.
2. Editor is a mandatory participant in the first E2E cycle.
3. PRINT CORE is integrated in a separate subsequent phase.

PRINT CORE is not a blocker for the first Generator–Editor integration release.

### 8.6 Definition of Done

Definition of Done requires:

- approved technical result;
- defined interfaces and dependencies;
- implemented behavior;
- positive and negative tests;
- relevant failure and recovery tests;
- retained evidence;
- closed blocking GAPs;
- traceability from requirement to implementation.

`DONE` is not synonymous with `PRODUCTION_READY`.

Advanced full federation, full DAIP implementation, AI & Intelligence Layer, automated advanced digital preservation, advanced provenance/evidence services, automated economic optimization and full operator-transfer packaging remain candidates for deferral.

Foundational identity, security, integrity, audit, privacy and recovery controls are not thereby deferred.

## 9. E8 — Unified Acceptance Matrix

### 9.1 Functional coverage

The working Functional Specification contains 15 blocks and 185 normalized requirement rows.

These are working decompositions. They are not claimed to be recovered verbatim historical source identifiers or titles.

| № | Mandatory functional area | FS | Primary module / capability | WP | Primary Gate |
|---:|---|---|---|---|---|
| 1 | Asset Identity & Issuance Continuity | FS-01 | Asset Identity + OI-01 | WP-01 | G1 |
| 2 | Asset Registry | FS-02 | Asset Registry | WP-02 | G2 |
| 3 | Version & Derivation | FS-03 | Version & Derivation | WP-02 | G2 |
| 4 | Content & Storage | FS-04 | Asset Storage + Integrity | WP-03 | G3 |
| 5 | Lifecycle Management | FS-05 | Lifecycle Manager | WP-02, WP-03, WP-04 | G2 |
| 6 | Client Registry & Isolation | FS-06 | Client Registry / Tenant Context | WP-04 | G4 |
| 7 | Access Control & Policy Enforcement | FS-07 | Access Control | WP-04 | G4 |
| 8 | Operation Control & Idempotency | FS-08 | Operation Control | WP-03 | G3 |
| 9 | Audit, History & Baseline Provenance | FS-09 | Audit | WP-04, cross-cutting | G4 |
| 10 | Integrity Verification | FS-10 | Integrity Verification | WP-03, WP-05 | G3 |
| 11 | Backup, Restore & Recovery | FS-11 | Recovery capabilities | WP-05 | G5 |
| 12 | Privacy & Data Governance | FS-12 | Privacy capability | WP-04, WP-05 | G4 |
| 13 | API & Integration | FS-13 | API & Integration | WP-06 | G6 |
| 14 | Monitoring, Logging & Platform Operations | FS-14 | Monitoring / Operation Control | WP-05 | G5 |

FS-15 remains the end-to-end acceptance block. It is not a fifteenth mandatory functional area or deployable module.

### 9.2 Traceability chain

The intended traceability chain is:

`Source / Architecture Decision → Functional Requirement → Module / Capability → Work Package / Gate → Scenario / Acceptance Test → Execution Evidence → Acceptance Result`

Each requirement record should include:

- `REQUIREMENT_ID`
- `REQUIREMENT_NAME`
- `SOURCE`
- `SOURCE_STATUS`
- `RESPONSIBLE_MODULE`
- `DEPENDENCIES`
- `PRIORITY`
- `WORK_PACKAGE`
- `PRIMARY_GATE`
- `SCENARIO_ID`
- `ACCEPTANCE_TEST_ID`
- `ACCEPTANCE_CRITERIA`
- `IMPLEMENTATION_STATUS`
- `TEST_STATUS`
- `EVIDENCE`
- `OPEN_GAP`

Source confidence values:

- `VERIFIED`
- `PARTIAL`
- `NOT_RECOVERED`
- `CONFLICT`

Traceability status values:

- `UNMAPPED`
- `CANDIDATE`
- `VERIFIED`
- `CONFLICT`
- `BLOCKED`

A requirement is not implementation-complete until its acceptance criteria are testable and supported by evidence.

The exact historical source-level mapping of all 185 working rows remains incomplete.

### 9.3 Test baseline

The original working baseline is **142 proposed acceptance tests**.

All 142 remain `NOT_TESTED`.

Expanded test proposals identified during detailed FS audits must not be added automatically to the original baseline.

They must be reconciled to determine whether each is:

- a refinement of an existing test;
- a decomposition into independently verifiable cases;
- a duplicate;
- a genuinely new functional test;
- a Cross-FS integration test;
- an E2E test;
- a Gate assessment test.

The detailed audits proposed additional tests for several functional blocks. These proposals remain working material pending reconciliation.

### 9.4 Distinct test levels

The following levels must remain separate:

1. Functional Specification acceptance tests.
2. Cross-FS integration tests.
3. End-to-End tests.
4. Gate tests.
5. TR-01–TR-32 technical and architectural traceability items.

One test may cover several requirements, but each coverage relationship must be explicit.

One test must not be counted as several independent executions solely because it covers multiple functional areas.

### 9.5 FS-15 E2E baseline

The first mandatory route is:

`GENERATOR → AMS → EDITOR → AMS → GENERATOR`

The original FS-15 baseline contains 14 proposed tests:

- Generator Authentication;
- Generator Asset Registration;
- Upload and Storage Integrity;
- Version Availability;
- Editor Authorization;
- Editor Content Retrieval;
- Edited Version Registration;
- Version Continuity;
- Provenance Continuity;
- Return to Generator;
- Idempotency and Duplicate Prevention;
- Timeout and Reconciliation;
- Cross-Client Isolation;
- Complete E2E Cycle.

All remain `NOT_TESTED`.

Five candidate additional E2E tests remain subject to reconciliation:

- Access Revocation During Active Session;
- Recovery After Partial E2E Completion;
- Erasure Consistency After Recovery;
- PRINT CORE Integration;
- Concurrent Client Operations.

PRINT CORE remains a subsequent integration phase, not a blocker for the first E2E release.

### 9.6 Acceptance statuses

- `NOT_TESTED`
- `PASS`
- `FAIL`
- `BLOCKED`
- `NOT_APPLICABLE`
- `WAIVED`

`WAIVED` requires documented authority, rationale, scope and review condition. It must not conceal a defect.

`NOT_TESTED` is never PASS.

A Gate cannot pass while mandatory checks remain NOT_TESTED or BLOCKED.

Each executed test must retain:

- requirement, test, scenario, module and Gate references;
- specification version;
- build commit;
- environment and configuration;
- preconditions and inputs;
- expected and actual result;
- status;
- logs, traces and checksums;
- execution date;
- responsible party;
- defect reference, where applicable.

## 10. Consolidated GAP and Open Question Register

### 10.1 Original OQ-01–OQ-18

All original OQ identifiers are retained.

| OQ | Subject | Principal Gate |
|---|---|---|
| OQ-01 | Durable Identity Issuance Ledger and recovery independence | G1 |
| OQ-02 | Authority Fencing, handover journal and stale-writer prevention | G1 |
| OQ-03 | External policy freshness, caching and outage behavior | G4 |
| OQ-04 | RPO, RTO, SLA, backup frequency and retention | G5 |
| OQ-05 | Recovery Gate checks and controlled service re-admission | G5 |
| OQ-06 | Physical PostgreSQL schema, constraints, indexes and tenant isolation | G2 |
| OQ-07 | Exact API schemas, error catalogue and compatibility rules | G6 |
| OQ-08 | Multipart upload, resumability and direct Object Storage transfer | G3 |
| OQ-09 | Isolation across API, database, search, cache and workers | G4 |
| OQ-10 | Key lifecycle, certificate profile, rotation, encryption and recovery | G4 |
| OQ-11 | Retention, privacy erasure, anonymization and backup-erasure replay | G4 |
| OQ-12 | Database migration, rollback and compatibility controls | G5 |
| OQ-13 | Object Storage provider and required S3-compatible feature profile | G3 |
| OQ-14 | Performance targets, quotas, capacity and scaling thresholds | G5 |
| OQ-15 | Complete DAIP schemas, negotiation and partial-acceptance semantics | G6 |
| OQ-16 | Federation handover protocol and partition-safe authority transfer | G1 / Federation extension |
| OQ-17 | Provenance/evidence model and claim-verification levels | G4 |
| OQ-18 | Recovery after compromise of application, credentials, keys or infrastructure | G5 |

Assignment to a Gate does not itself close an OQ.

All original OQ-01–OQ-18 remain subject to explicit reconciliation and closure evidence.

### 10.2 Cross-question clarifications

- OQ-11 must account for Erasure, Retention, Audit, Provenance, Backup and Recovery. An Erasure Registry remains a candidate mechanism.
- OQ-18 must account for OI-01 v0.4 Controlled Recovery.
- OQ-05 remains distinct from component recovery and from OI-01 issuance-specific Recovery Gate.
- OQ-17 preserves the distinction between baseline provenance relationships and advanced evidence/claim verification.

### 10.3 GAP-19 — OI-01 Controlled Recovery Sequence Alignment

**Priority:** P0  
**Document alignment:** CLOSED  
**Implementation control:** RETAINED

OI-01 v0.4 §14.3, E4 and E6 share the FCR-02 sequence:

`Containment → Recovery Case Initiation → Technical Recovery & Reconciliation → Independent Technical Verification → Review Panel Administrative Approval → Controlled Technical Execution → Recovery Evidence Verification → Recovery Gate / Operational Re-admission`

Mandatory constraints:

- Case Initiation does not authorize execution.
- Evidence is preserved throughout.
- Administrative approval cannot override failed technical verification.
- Recovery Engine cannot grant administrative authorization.
- Review Panel unavailability blocks progression.
- An authorized predefined Controller alternate is required.
- Technical execution is restricted to the approved Case and validates authority, fencing and Consensus.
- Approval does not itself remove an issuance block.
- Confirmed identity reservations remain irreversible.
- OI-01 re-admission does not automatically re-admit whole AMS.

The normative document-alignment condition is CLOSED.

Implementation and acceptance testing remain separate. Controlled Recovery is not implementation-complete. The associated P0 implementation control remains active until executable recovery criteria are implemented and verified.

### 10.4 Package-specific GAP groups

**E2 — Data Model**

Metadata Contract, Registry Constraints, Transfer Atomicity, Deletion Coordination.

**E3 — Operations**

Operation State Machine, Attempt Model, Idempotency Contract, Upload Protocol, Storage Commit, Reconciliation, Version Concurrency, Transfer Atomicity, Cancellation, Operation Retention.

**E4 — Security and Governance**

Client Security, Tenant Context, Policy Evaluation/Freshness, Grant/Session Lifecycle, Credential & Key Lifecycle, Privacy & Erasure, Audit & Evidence, Authority Fencing, Federation Trust, Enforcement Matrix.

**E5 — API and Integration**

OpenAPI, Error Catalogue, Request/Response Schemas, API Security, Idempotency, Operation API, Upload API, Content Delivery, Versioning, Webhooks, Generator Adapter, Editor Adapter, PRINT CORE Integration, E2E Automation.

**E6 — Recovery**

Backup Architecture, RPO/RTO/SLA, Recovery Gate Protocol, Cross-System Reconciliation, Monitoring/Alerting, Incident Management, Compromise Recovery, Capacity/Retention, Erasure replay and verification.

## 11. Gate Status and Release Rule

The six Gates are proposed project control checkpoints, not passed implementation stages.

Gate statuses:

- `READY` — required design inputs, dependencies and evidence prerequisites are prepared for Gate assessment.
- `BLOCKED` — one or more required conditions remain unresolved.
- `PASSED` — mandatory Gate criteria have been verified with appropriate evidence.

A Gate is not PASSED by conceptual agreement, document completion or implementation of an isolated component alone.

Work Package statuses remain separate:

`NOT_STARTED`, `IN_DESIGN`, `IN_IMPLEMENTATION`, `IN_VERIFICATION`, `BLOCKED`, `DONE`, `DEFERRED`.

`DONE` means the defined Work Package scope has been completed. It does not mean a Gate has PASSED.

The first implementation release requires:

- all mandatory P0 Gate criteria satisfied;
- required acceptance tests with recorded outcomes;
- no unresolved critical identity, authority, integrity, access, privacy or recovery failure;
- evidence sufficient to reproduce and review the acceptance decision.

`PRODUCTION_READY` remains a separate release-level decision.

## 12. Consolidated Findings and Required Follow-up

The Package F cross-functional review establishes:

1. **Operation Control is cross-cutting.** It is needed for identity issuance, registration, upload, retry, reconciliation and recovery.

2. **Audit and Provenance are separate mechanisms.** Operation History, Audit Events and Provenance remain distinct but correlatable.

3. **Recovery spans independent systems.** PostgreSQL, Object Storage, Identity Issuance Ledger and independent evidence stores require explicit consistency and reconciliation rules.

4. **Recovery must preserve privacy decisions.** Executed Erasure decisions and applicable Retention Holds must be accounted for before restored data is admitted into operational use.

5. **Access mechanisms remain separate.** Grants, Sessions and temporary Storage Authorization are not interchangeable.

6. **API contracts must expose only verified guarantees.** A client must not receive successful completion confirmation before the corresponding internal Operation is durably confirmed.

7. **The first E2E route is Generator–Editor.** PRINT CORE remains a subsequent integration phase.

8. **Functional and test traceability is not yet fully verified.** The 185 normalized requirement rows and 142 proposed tests form a working baseline, not a verified historical RTM or evidence of test execution.

9. **Candidate mechanisms remain candidates.** Erasure Registry, transactional outbox, detailed state-machine contracts and other proposed mechanisms require their own technical validation and decision.

10. **Open Questions remain open until evidenced.** OQ-01–OQ-18 must not be silently closed through thematic grouping or document revision.

These findings do not silently amend source documents or approve unverified implementation details.

## 13. Readiness Statement and Next Steps

### 13.1 Current conceptual status

- Package E E1–E8: consolidated.
- FCR-01–FCR-06: integrated.
- GAP-19 normative document alignment: closed; implementation control retained.
- FS-01–FS-15: analytically reviewed.
- Normalized working requirement rows: 185/185 reviewed.
- Original working acceptance-test baseline: 142.
- Executed acceptance tests: none confirmed.
- Test status: NOT_TESTED.
- Cross-functional functional boundaries: analytically consolidated.
- Cross-functional dependencies: consolidated working model.
- Critical invariants: identified and consolidated.
- Historical source-level requirement traceability: incomplete.
- Expanded test reconciliation: open.
- OQ-01–OQ-18 final reconciliation: open.
- Implementation readiness and Gate passage: not established.

### 13.2 Next controlled work

1. Complete requirement-level Traceability Register where original source material is available.
2. Reconcile expanded test proposals against the original 142-test baseline.
3. Reconcile OQ-01–OQ-18 without losing original identifiers.
4. Complete technical contracts for Operation, Attempt, Reconciliation, Erasure and Recovery.
5. Refine the physical data model and API contracts.
6. Prepare controlled implementation planning against verified technical dependencies.
7. Execute tests only after implementation and acceptance criteria are sufficiently defined.

### 13.3 Change boundary

This Blueprint consolidates the current conceptual and analytical baseline.

It does not claim implementation, test execution, Gate passage or production readiness.

It does not approve candidate mechanisms merely by including them in the document.

It does not replace AMS-TD-001, OI-01, the Functional Specification or DRAGA1.

The source history and open questions remain preserved.

**End of document — AMS Unified Implementation Blueprint v0.3**
