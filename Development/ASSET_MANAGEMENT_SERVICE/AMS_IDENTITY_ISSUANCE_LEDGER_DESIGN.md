# AMS — IDENTITY ISSUANCE LEDGER DESIGN

**Document ID:** AMS-OI-01  
**Version:** v0.4  
**Date:** 2027-01-01  
**Status:** APPROVED CONCEPTUAL DESIGN BASELINE — CONTROLLED RECOVERY SEQUENCE ALIGNED; IMPLEMENTATION DECISIONS OPEN  
**Target path:** `Development/ASSET_MANAGEMENT_SERVICE/AMS_IDENTITY_ISSUANCE_LEDGER_DESIGN.md`

---

## 1. Purpose

This document defines the independent identity issuance architecture of the Asset Management Service (AMS).

The purpose of OI-01 is to guarantee:

- globally unique and permanent `ASSET_ID` issuance;
- irreversible reservation of identities;
- protection against duplicate or conflicting issuance;
- continuity of identity across failures and recovery;
- independent evidence of issuance history;
- verifiable integrity of identity records;
- controlled recovery without unilateral administrative override.

OI-01 addresses the identity issuance and continuity problem. It does not define asset ownership, authorship, legal rights, permissions or consent.

## 2. Architectural Boundary

AMS is an independent service and is not part of the Generator or any other client application.

OI-01 is an internal architectural subsystem of AMS.

The first client of AMS is GY-GY PRINT GENERATOR. Identity issuance must remain independent of:

- client application;
- asset type or format;
- storage vendor;
- physical storage location;
- user interface;
- client-specific business logic.

OI-01 issues the global `ASSET_ID`. Other AMS components use that identity but cannot independently create or reassign it.

## 3. Design Principles

1. **Single issuance authority:** only the authorized Ledger Service can confirm an issuance.
2. **Irreversibility:** a confirmed reservation permanently consumes its identity.
3. **No identity reuse:** failed or aborted issuance does not release an identity.
4. **Independent evidence:** issuance history must be verifiable without relying solely on the Primary Ledger Store.
5. **Separation of powers:** technical issuance, administrative approval and independent oversight remain distinct.
6. **Fail-safe operation:** uncertainty affecting identity integrity prevents new issuance or recovery completion.
7. **Recoverability:** failures resume the original operation rather than create a replacement identity.
8. **Vendor independence:** no single infrastructure vendor controls global identity.
9. **Traceability:** all critical transitions and administrative actions are recorded.
10. **No silent correction:** historical records are corrected through additional records, not destructive rewriting.

## 4. Identity Model

### 4.1 ASSET_ID

`ASSET_ID` is a globally unique, permanent identifier issued exclusively by AMS Identity Issuance Authority.

### 4.2 Related identifiers

- `ASSET_VERSION_ID` — identifies a version of an asset.
- `CONTENT_ID` — identifies content associated with an asset version.
- `STORAGE_OBJECT_ID` — identifies a physical storage object.
- `ISSUANCE_RECORD_ID` — identifies the issuance operation and its evidence.
- `IDEMPOTENCY_KEY` — identifies a client request for duplicate prevention.

A new version retains the original `ASSET_ID`.

A derivative asset that is independently registered receives a new `ASSET_ID` and retains a relationship to its source asset.

### 4.3 Identity format

The exact technical representation, encoding and allocation strategy of `ASSET_ID` remain implementation decisions. They must preserve global uniqueness, permanence and vendor independence.

## 5. System Architecture

OI-01 consists of four principal components:

### 5.1 Ledger Service

Executes identity issuance operations, coordinates reservation and commit stages, enforces idempotency and returns an identity only after all required durability conditions are met.

### 5.2 Primary Ledger Store

Stores operational issuance records and the current operational projection of the ledger.

It is not permitted to independently cancel a confirmed reservation or authorize identity reuse.

### 5.3 Independent Evidence Store

Consists of:

- Append-only Independent Journal;
- WORM checkpoint storage.

The Independent Journal records issuance evidence independently of the Primary Ledger Store. WORM protects verified checkpoints.

The Evidence Store is not a second issuance authority.

### 5.4 Recovery & Reconciliation Engine

Reconstructs and verifies issuance state across Consensus, Independent Journal, Primary Ledger and WORM evidence.

It determines whether technical recovery conditions have been met. It cannot replace required administrative approval.

## 6. Consensus and Single Active Issuance Authority

### 6.1 Architecture

The selected architecture combines:

- Consensus / Quorum;
- Lease;
- Fencing Token.

Only one Ledger Service instance may confirm issuance at a time.

### 6.2 Node topology

The baseline topology consists of three independent Consensus nodes distributed across three geographic sites.

Quorum: 2 of 3 nodes.

Geographic separation alone does not establish administrative independence. Operational independence of node operators remains a required control. Independence must be assessed across geography, ownership and administrative control, infrastructure, operational access and cryptographic control. Three geographic sites do not by themselves prove three independent operators. Periodic and event-driven reviews are required, including after changes of ownership, provider, administrative composition, infrastructure or security incidents. Affected nodes may be isolated only where the remaining nodes still form a separately verified safe quorum; isolation must not be treated as proof of quorum safety.

### 6.3 Epoch and fencing

Each active authority has:

- `LEDGER_INSTANCE_ID`;
- monotonically increasing `LEDGER_EPOCH`;
- valid Lease;
- current Fencing Token.

Every protected write must validate the current epoch at the protected storage layer, not merely in application logic.

A former leader must be unable to write after a new epoch has been established.

### 6.4 Loss of authority

If quorum or a valid Lease is lost, new issuance is blocked.

A rejoining node must reconcile and validate its state before participating in issuance.

Consensus configuration, membership and key changes must be controlled and auditable. Changes to Consensus keys, membership or cluster configuration must not be performed unilaterally. Administrative authorization, independent technical verification and technical execution are separate functions. The applicable approval quorum and authorized participants must be defined in the Federation Governance Framework and implementation controls. No configuration change may lower or bypass the required safe quorum during an incident.

## 7. Identity Reservation and Issuance

### 7.1 Irreversibility point

The point of irreversibility is:

`QUORUM_CONFIRMED_RESERVATION`

Once the reservation has been confirmed by Consensus and durably recorded in the Independent Journal, the identity is permanently consumed.

The identity cannot be reused, even if subsequent issuance steps fail.

### 7.2 Issuance sequence

The logical sequence is:

1. Receive and validate the issuance request.
2. Validate idempotency information.
3. Confirm the active issuance authority and fencing state.
4. Obtain quorum-confirmed reservation.
5. Record the reservation in the Independent Journal.
6. Persist the operational issuance record in the Primary Ledger Store.
7. Verify required records and their references.
8. Set the operation to `DURABILITY_VERIFIED`.
9. Return the confirmed `ASSET_ID` to the client.

The implementation must use durable state transitions, idempotent operations and recovery procedures. It must not assume that independent storage systems participate in one atomic HTTP transaction.

### 7.3 Failed or interrupted issuance

If issuance fails after reservation:

- the reserved identity remains consumed;
- the same operation must be resumed;
- a replacement identity must not be generated;
- unresolved outcomes are treated as reserved until reconciliation;
- an uncompleted operation may be marked `ISSUANCE_ABORTED`, without releasing the identity.

A client must not receive a confirmed identity before the required durability conditions are satisfied.

## 8. Idempotency and Duplicate Prevention

Each issuance request uses:

- `IDEMPOTENCY_KEY`;
- `REQUEST_FINGERPRINT`.

Rules:

1. Same key and same request return the same operation and identity.
2. Same key with a different request produces a conflict.
3. Concurrent requests with the same key resolve to one operation.
4. Consensus orders concurrent reservations.
5. Loss of the client response does not trigger a new identity.
6. Expiration of an idempotency record does not release an identity.
7. Retries continue the original operation whenever its reservation has already been confirmed.

## 9. Independent Journal and WORM Checkpoints

### 9.1 Independent Journal

The Independent Journal must be:

- physically and infrastructurally independent of the Primary Ledger Store;
- protected by separate administrative permissions;
- protected by independent cryptographic controls;
- independently restorable and verifiable.

The Journal records every confirmed issuance and critical state transition.

### 9.2 WORM architecture

Selected model: append-only Journal with WORM storage.

Checkpoint policy:

- periodic checkpoints;
- immediate checkpoints for designated critical events.

An ordinary issuance does not require an individual WORM checkpoint. It does require durable recording in the Primary Ledger and Independent Journal before the identity is returned.

### 9.3 WORM degradation limits

Two independent limits apply:

- `MAX_UNCHECKPOINTED_TIME`;
- `MAX_UNCHECKPOINTED_VOLUME`.

Both are measured relative to the last successfully verified WORM checkpoint.

If either limit is reached, new reservations are blocked.

Already reserved identities remain consumed.

Ordinary issuance may continue during WORM unavailability only while both limits remain within their configured thresholds and the Primary Ledger and Independent Journal remain available.

The threshold values are implementation decisions.

### 9.7 Evidence for governance and technical-control actions

Actions under GAP-01 through GAP-07 that affect appointments, register integrity, Consensus operators, Consensus keys, emergency restrictions, technical policy approval or activation must produce traceable records. Required records are appended to the Independent Journal; events designated critical by the applicable policy require WORM checkpointing. Evidence must identify the applicable authority, approval, technical execution, policy version and verification result. A WORM checkpoint does not replace the required administrative approval or technical validation.

### 9.4 Critical events

The initial list of events requiring immediate WORM protection includes:

- `LEDGER_EPOCH` or issuance authority change;
- Consensus cluster membership or configuration change;
- signing key compromise, revocation or emergency replacement;
- `IDENTITY_COLLISION` or `EVIDENCE_CONFLICT`;
- Disaster Recovery activation or restoration;
- rejoining after a serious failure;
- forced administrative intervention in the issuance contour.

The list may be extended through controlled policy versioning.

### 9.5 Critical event completion

Required sequence:

`JOURNAL RECORD → WORM CHECKPOINT → SIGNATURE & INTEGRITY VERIFICATION → COMPLETION`

If WORM is unavailable or verification fails, the critical event remains incomplete. Dependent critical actions are blocked.

### 9.6 Invalid checkpoint

An invalid checkpoint is marked `WORM_CHECKPOINT_INVALID`.

The original checkpoint must be preserved as incident evidence. It must not count as a verified checkpoint.

Independent verification of the Journal, signatures and previous checkpoints is required before a replacement checkpoint is accepted.

If key compromise is suspected, the Security Incident procedure applies.

## 10. Cryptographic Signing and Key Management

OI-01 uses a dedicated `LEDGER SIGNING KEY`.

Requirements:

- private signing keys must remain outside PostgreSQL, the Primary Ledger Store and ordinary application files;
- HSM or equivalent protected key infrastructure;
- identifiable key ID, algorithm, validity period and status;
- controlled key rotation without rewriting historical issuance records;
- retention of historical public keys for verification;
- incident procedures for suspected or confirmed compromise;
- replacement keys and their activation must be independently recorded.

Historical signatures must be assessed against the suspected compromise interval. Compromise does not automatically invalidate every historical signature.

Key restoration and replacement procedures must be independently verified.

### 10.1 Separation of Ledger Signing Keys and Consensus Keys

`LEDGER SIGNING KEY` and `CONSENSUS KEYS` serve different security purposes and must not be treated as one key class. Ledger Signing Keys sign Ledger records and evidence. Consensus Keys establish the authority and trust of Consensus participants. Their custody, authorization, rotation, revocation and recovery controls must remain separately identifiable, even where a coordinated incident procedure is used.

### 10.2 Consensus Key governance and emergency revocation

Consensus Key changes require multi-party authorization using a qualified majority and predefined quorum, followed by independent technical verification and separate technical execution. Initiation, approval and execution must not be concentrated in one participant or body. The authorized participants, quorum parameters and conflict rules must be defined before implementation.

Any authorized technical or independent-control participant who identifies substantiated indicators of compromise may initiate an emergency incident procedure. Initiation does not grant authority to approve or execute revocation.

Where there are substantiated indicators of compromise, the technical contour may immediately apply a temporary protective restriction to the suspected key pending independent review. This restriction is not the final revocation decision. If it removes the safe Consensus quorum, new ASSET_ID issuance is automatically blocked. No emergency quorum bypass is permitted.

The coordinated procedure is named `CONSENSUS KEY INCIDENT & ROTATION PROTOCOL`. It covers incident registration, temporary restriction, independent revocation approval, technical execution, generation and verification of replacement keys, confirmation of a safe quorum, required Journal/WORM evidence and independent audit. New issuance resumes only after the new configuration and safe quorum are verified. The procedure must preserve the distinction between Ledger Signing Keys and Consensus Keys.

## 11. Ledger Lifecycle and Governance

### 11.1 Historical integrity

Ordinary deletion of issuance history is prohibited.

Corrections must be appended and linked to the original `ISSUANCE_RECORD_ID`.

Aborted reservations remain in the history.

### 11.2 Archive and migration

Archiving must not remove the ability to verify historical identities.

Migration must preserve:

- identity sequence;
- issuance records;
- signatures;
- hashes;
- checkpoints;
- historical references.

Old-format records must remain readable.

### 11.3 Verification

Integrity checks are required periodically and after restoration.

Administrative actions must be separately authorized and audited.

Stopping AMS must use a controlled authority-transfer process. It must never permit identity reissuance.

### 11.4 Separation of powers

OI-01 distinguishes three functional contours:

**Technical Authority**
- Consensus;
- Ledger Service;
- Recovery & Reconciliation Engine.

**Administrative Authority**
- Review Panel;
- Federation Governance Council;
- Federation Membership Assembly.

**Independent Control**
- Independent Technical Controller;
- Security Review Group;
- Federation Oversight Board;
- independent auditors and designated review bodies.

This is a separation of responsibilities, not a hierarchy granting administrative bodies technical control over the Ledger.

Technical safety conditions must be enforced by the technical contour. Administrative approval cannot override failed technical validation.

## 12. Federation Governance Interfaces

Federation governance is defined in a separate document:

`FEDERATION_GOVERNANCE_FRAMEWORK.md`

OI-01 references only those governance authorities and procedures required for identity issuance, incident handling and controlled recovery.

The agreed governance model includes:

1. Review Panel decisions use qualified majority and predefined quorum.
2. Security Review Group decisions use qualified majority and predefined quorum.
3. Federation Governance Council appoints the Review Panel and Security Review Group under predefined appointment and rotation rules.
4. Governance Council membership consists of rotating representatives of independent federation participants, with limited terms, rotation and conflict disclosure.
5. Governance Council decisions use qualified majority and predefined quorum.
6. Federation Oversight Board independently oversees Governance Council procedures, powers, rotation, quorum and conflicts.
7. Oversight Board members are separate from Governance Council, Review Panel and Security Review Group.
8. Oversight Board has limited terms and mandatory rotation.
9. Oversight Board is appointed by the Federation Membership Assembly.
10. Membership Assembly uses a hybrid voting model: equal base representation plus capped additional quota based on scale or contribution.
11. Changes to voting rules require double majority: a majority of participants and a majority of independent representation groups.
12. Representation groups use a hybrid classification by geography, organizational type and functional role.
13. Classification is approved by Membership Assembly after independent review and is periodically and event-driven reviewed.
14. Suspected manipulation of classification suspends the affected vote, initiates investigation and preserves evidence; a verified outcome may require correction and a repeat vote.
15. Election Integrity Commission investigates representation and election manipulation.
16. EIC is appointed by Membership Assembly through independent selection and has limited terms and mandatory rotation.
17. EIC procedural independence is overseen by the Oversight Board.
18. If Oversight Board has a conflict, an Alternate Oversight Panel is used.
19. Alternate Oversight Panel is randomly selected from a prequalified independent register.
20. Independent Registry Office maintains the candidate register.
21. IRO leadership is appointed by Membership Assembly through independent selection, with limited terms and mandatory rotation.
22. IRO procedural independence is overseen by the Oversight Board, or by the Alternate Oversight Panel where necessary.
23. IRO is externally audited periodically and after significant incidents.
24. Audit reports are delivered to Membership Assembly and Oversight Board.
25. Public reporting uses a verified public version and a protected confidential annex.
26. Public report approval is performed by an Independent External Auditor.
27. The auditor may independently initiate publication after procedural data-protection review.
28. Public disclosure is reviewed by an independent Data Protection & Disclosure Reviewer appointed by Membership Assembly, with limited terms and mandatory rotation.
29. If Oversight Board has a conflict in this review, the Alternate Oversight Panel acts within its defined authority.
30. IRO's candidate register is independently audited by a separate Independent Registry Auditor, not connected with IRO. Audits are periodic and incident-driven and cover accuracy, qualifications, conflicts and change history.

The Federation Governance Framework is not an identity issuance authority. None of its governance bodies may directly issue IDs, alter `LEDGER_EPOCH`, change Consensus leadership or independently lift technical issuance blocks.

### 12.1 Governance succession and transition mandates (GAP-01)

The Federation Governance Framework must define individual transition-mandate parameters for each federation body in advance. The Membership Assembly approves the rules; the Federation Oversight Board oversees compliance. A body may not extend its own transition mandate.

If the Membership Assembly is unavailable when a mandate expires, the affected body enters a predefined limited mode. Limited mode permits only the functions expressly necessary for institutional continuity; it does not permit self-appointment, mandate extension, ordinary new appointments or strategic changes to the governance framework or technical policies. Any narrowly defined emergency exception must use the pre-established independent approval route, be time-limited, be recorded and must not alter the body's own powers or extend its mandate. No indefinite extension is implied.

If both the Membership Assembly and Federation Governance Council are unavailable, healthy technical issuance may continue provided the technical issuance contour remains safe. Appointments and rotations pause and governance bodies remain subject to their predefined mandate limits.

### 12.2 IRO backup, freshness and reconciliation (GAP-02)

IRO must maintain an independently restorable read-only backup and protected control snapshots of its candidate register. Recovery must reconcile the snapshot, the ordered change history and the current register. The integrity of a snapshot alone is insufficient to prove freshness: before a backup is used to form an Alternate Oversight Panel, its state must be reconciled against the Independent Journal and independently checked for unconfirmed changes affecting candidate qualification or independence.

The last independently verified read-only copy may be used for this limited purpose only when its integrity and relevant freshness are confirmed. If those conditions cannot be established, formation of a new Alternate Oversight Panel pauses. Disputed entries are preserved; corrections are appended rather than destructively overwritten. After IRO restoration, a full reconciliation and independent audit are required.

### 12.3 Independent Registry Auditor continuity (GAP-03)

The Independent Registry Auditor remains separate from IRO and is appointed by the Membership Assembly through independent selection. Qualification, conflicts of interest, limited tenure, mandatory rotation and procedural oversight must be defined in the Federation Governance Framework. The auditor may not appoint or select their own successor.

A prequalified independent alternate may temporarily perform the necessary audit functions when the primary auditor is unavailable, provided the alternate was selected through the predefined independent process and their current eligibility is verified against the last independently verified IRO register. The auditor may not extend their own mandate. If neither the auditor nor an eligible alternate is available, new appointments and changes to the candidate register pause; historical records and existing appointments are preserved. Following restoration, affected periods and changes are independently audited.

Where the Oversight Board has a conflict, the Alternate Oversight Panel performs oversight only within its predefined authority. If neither is available, the relevant independent oversight pauses; the affected body may not substitute its own approval.

## 13. Failure and Recovery Scenarios

### Scenario A — Loss of Consensus Quorum

New issuance is blocked. Existing confirmed reservations remain consumed. No alternate authority may issue identities without the prescribed Consensus and fencing procedure.

### Scenario B — Independent Journal Unavailable

New issuance is blocked because mandatory independent issuance evidence cannot be guaranteed. Existing reservations remain consumed and require reconciliation after restoration.

### Scenario C — WORM Storage Unavailable

Ordinary issuance may continue within the configured time and volume limits if the Primary Ledger and Independent Journal remain available.

Critical events requiring immediate WORM protection remain incomplete. If they affect security, identity continuity or issuance authority, new identity issuance is blocked.

### Scenario D — Compromise of the Independent Technical Controller

If compromise of the Independent Technical Controller is detected or reasonably suspected:

1. **Immediate revocation:** revoke the controller's authority, cryptographic keys, certificates and access credentials.
2. **Compromise scope:** identify the suspected compromise period and all potentially affected verifications, reports, decisions and signatures.
3. **Evidence preservation:** preserve original evidence without modification, including activity logs, signed reports and authority history.
4. **Independent replacement:** appoint an authorized alternate controller from the predefined list. The replacement must be independent of the compromised controller and its decisions.
5. **Reassessment:** independently re-examine affected technical reports and decisions, particularly those used to authorize Ledger recovery or resumption.
6. **Investigation scope:** the independent Security Review Group determines the scope of the investigation.
7. **Audit trail:** record the incident, revocation, replacement and subsequent actions in the Independent Journal, with a mandatory WORM checkpoint.

**Safety rule:** Compromise of the controller does not automatically invalidate all of its previous conclusions. Each potentially affected conclusion must be assessed individually.

The compromised controller must not participate in decisions or certify Ledger recovery. If neither an authorized primary controller nor an authorized alternate is available, Ledger recovery and resumption remain blocked.

### Scenario E — Evidence Conflict

An `EVIDENCE_CONFLICT` causes issuance halt in the affected contour and `RECONCILIATION_REQUIRED`.

All conflicting evidence must be preserved. No automatic selection of the newest record is permitted.

Signatures, Journal chain, WORM checkpoints and Consensus history must be independently checked. New issuance resumes only after verified resolution.

### Scenario F — Recovery Engine Failure

Normal issuance may continue only if the existing issuance contour remains healthy and no recovery operation is required. Recovery cannot be completed without successful technical validation.

### Scenario G — Review Panel Unavailable

A required administrative recovery approval cannot be replaced by an emergency bypass. The technical block remains until the authorized Review Panel can act.

### Scenario H — Independent Technical Controller Unavailable

An authorized alternate from the predefined list may perform the required verification. If no authorized controller is available, recovery remains blocked.

### Scenario I — Governance Council or Membership Assembly Unavailable

Healthy technical issuance does not automatically stop solely because a governance body is unavailable.

Appointments and rotations may be delayed. Succession and tenure continuity must follow predefined rules; indefinite extension of mandates is not assumed.

### Scenario J — Oversight or Security Review Body Unavailable

Where a designated alternate exists, it may act within its defined authority. Otherwise, the affected oversight or investigation pauses. Technical containment remains in force.

### Scenario K — IRO or Registry Auditor Unavailable

A last verified read-only register may be used for verification. New appointments or random selections pause where register freshness or independence cannot be established.

Historical decisions are not automatically invalidated.

### Scenario L — External Auditor Unavailable

Audit publication may be delayed. Technical identity issuance is not automatically affected.

### Scenario M — Membership Assembly and Federation Governance Council Unavailable

If the technical issuance contour remains healthy and safe, technical ASSET_ID issuance may continue. Appointments and rotations pause. Each governance body remains subject to its predefined transition mandate; expiry leads to the limited mode defined by GAP-01. No body may extend its own mandate or use the outage to alter its powers.

### Scenario N — Federation Oversight Board and Alternate Oversight Panel Unavailable

Decisions requiring independent oversight pause. Healthy technical identity issuance may continue if the technical contour remains safe. Existing decisions are not automatically invalidated. No supervised body may replace the missing independent oversight with its own approval.

### Scenario O — IRO and Independent Registry Auditor Unavailable

The last independently verified IRO backup may be used only for read-only verification and only within its verified freshness. New appointments, register changes and formation of new Alternate Oversight Panels pause where candidate freshness or independence cannot be established. Existing appointments and historical records remain preserved. Following restoration, full reconciliation and independent audit are required. Technical ASSET_ID issuance may continue if Consensus remains safe because IRO is not part of the identity-issuance authority.

### Scenario P — Consensus Keys Compromised and Safe Quorum Lost

New ASSET_ID issuance is immediately blocked. All previously confirmed reservations remain consumed and are not released or reissued. Suspected keys and affected nodes are restricted or isolated under the `CONSENSUS KEY INCIDENT & ROTATION PROTOCOL`. Independent revocation approval, separate technical execution, replacement-key verification and validation of Consensus history are required. Issuance resumes only after a safe quorum and the integrity of the new configuration and relevant history are independently confirmed. No emergency quorum bypass is permitted.

## 14. Error and Status Model

### 14.1 Issuance commit status

The following states are defined:

- `RESERVED` — Consensus confirmed the reservation.
- `EVIDENCE_PENDING` — Journal evidence is pending.
- `LEDGER_PENDING` — Primary Ledger persistence is pending.
- `DURABILITY_VERIFIED` — mandatory records are aligned and verified.
- `RECONCILIATION_REQUIRED` — state is uncertain or conflicting.

Only `DURABILITY_VERIFIED` permits client confirmation.

Intermediate states do not release the reserved identity.

Retries continue the same operation. Manual status elevation without supporting evidence is prohibited. All transitions are recorded.

The exact transition ordering must reflect the actual durable execution sequence; the state names do not prescribe a universal order between Journal and Primary Ledger writes.

### 14.2 WORM checkpoint status

WORM checkpoint status is tracked separately from issuance commit status.

An ordinary issuance may reach `DURABILITY_VERIFIED` without an individual WORM checkpoint, provided the applicable checkpoint policy and degradation limits are satisfied.

### 14.3 Controlled Recovery

No ordinary administrator may manually lift an issuance block.

Controlled Recovery is a formally registered and controlled procedure. Initiation of a Recovery Case does not itself authorize protected technical execution, removal of an issuance block or resumption of identity issuance.

The procedure shall follow this sequence:

**1. Controlled Recovery Case Initiation**

- An authorized initiating authority, defined by the applicable governance and incident procedures, registers a uniquely identified Recovery Case.
- The Case identifies the affected scope, reason for recovery, initiating authority and available evidence.
- The affected issuance contour remains blocked or in a safe restricted state as required.
- Case initiation does not grant technical execution or administrative approval.

**2. Technical Recovery & Reconciliation**

- The Recovery & Reconciliation Engine performs technical restoration and reconciliation.
- It evaluates the Primary Ledger, Independent Journal, WORM checkpoints, Consensus history, authority epoch and fencing state.
- Unresolved evidence conflicts, unsafe authority conditions or incomplete mandatory technical evidence block progression.

**3. Independent Technical Verification**

- The Independent Technical Controller independently verifies the technical recovery and reconciliation results.
- Verification must be independent of the Recovery Engine's execution.
- If the designated Controller is unavailable or compromised, an authorized alternate from the predefined independent register may act within the applicable authority.
- If no authorized independent Controller is available, recovery remains blocked.
- Failed or incomplete verification blocks progression.

**4. Administrative Approval**

- The Review Panel considers the Recovery Case, technical validation results and independent verification.
- Approval requires the predefined quorum and qualified majority.
- The decision must identify and be bound to the specific Recovery Case and its evidence.
- Administrative approval cannot override failed, incomplete or unavailable technical validation or independent verification.
- If the Review Panel is unavailable, no emergency bypass or substitute technical approval is permitted. The recovery remains blocked until an authorized administrative decision can be made.

**5. Controlled Technical Execution**

- Authorized technical components execute only actions covered by the approved Recovery Case.
- Execution validates the current authority epoch, fencing conditions, Consensus safety and all applicable technical constraints.
- The Recovery & Reconciliation Engine cannot independently grant administrative authorization.
- Any material change in scope or evidence requires reassessment under the applicable procedure.

**6. Recovery Evidence Verification**

- Evidence is preserved and recorded throughout the entire recovery procedure, not only after technical execution.
- The final recovery report records the Case, technical recovery, independent verification, administrative decision, execution and final verification.
- The report must be signed by the designated authorities in accordance with the applicable evidence policy.
- Required Independent Journal records and WORM checkpoints must be completed and verified.
- Missing, invalid or conflicting mandatory evidence prevents recovery completion.

**7. Recovery Gate and Operational Re-admission**

- Resumption of identity issuance is permitted only after the applicable Recovery Gate conditions have been verified.
- The Recovery Gate confirms that the issuance contour is safe, consistent and operating under valid authority, quorum and fencing conditions.
- Administrative approval does not automatically remove an issuance block or authorize operational resumption.
- Recovery approval for OI-01 does not automatically authorize re-admission of the entire AMS or unrelated components. Their re-admission remains subject to their own applicable controls.

**Mandatory safety constraints**

- Emergency Containment may be initiated immediately without waiting for administrative approval. Containment does not authorize Controlled Technical Execution or resumption.
- Administrative approval cannot override failed or incomplete technical validation or independent verification.
- The Recovery Engine cannot independently grant administrative authorization.
- No ordinary administrator may manually remove an issuance block.
- `QUORUM_CONFIRMED_RESERVATION` remains irreversible. Recovery cannot release, replace or reuse an already confirmed identity reservation.
- Restored grants, sessions, credentials, keys and authority state must be re-evaluated; restoration alone does not establish current validity.
- If safe authority, fencing, quorum or mandatory evidence cannot be established, the affected issuance contour remains blocked or in a safe restricted state.

These requirements define the mandatory control sequence. Detailed state transitions, Recovery Case evidence binding, report signatures, alternate-controller activation and executable acceptance tests remain subject to implementation design.

## 15. Requirements and Acceptance Baseline

The OI-01 design must satisfy the following acceptance conditions:

- no duplicate global identity issuance;
- no reuse of a confirmed or aborted reservation;
- one active issuance authority at a time;
- quorum and fencing enforcement;
- idempotent recovery after lost responses and interrupted operations;
- independent issuance evidence;
- WORM checkpoint verification and degradation limits;
- protected signing keys and verifiable historical signatures;
- append-only correction and traceable lifecycle;
- vendor-independent export, restore and verification;
- no unilateral administrative unblocking;
- independent recovery approval and technical verification;
- preservation of evidence during incidents;
- controlled succession and replacement of independent control roles.

Additional GAP acceptance conditions:
- governance bodies cannot extend their own transition mandates;
- use of an IRO backup for alternate-panel selection requires independently verified integrity and relevant freshness;
- Independent Registry Auditor continuity uses a prequalified independent alternate and cannot rely on self-appointment;
- Consensus Key changes and emergency revocation use separated initiation, approval and execution;
- temporary key restriction triggers an issuance halt whenever safe quorum is lost;
- Consensus operator independence is assessed beyond geographic separation;
- technical policies are versioned, independently reviewed, approved and activated under controlled procedures;
- affected Consensus changes trigger a GAP-05 independence assessment and, where relevant, an event-driven audit.

These are conceptual acceptance requirements. They are not yet executable tests.

## 16. Open Implementation and Governance Gaps

The consolidation audits identified the following unresolved gaps.

| ID | Open issue | Required clarification |
|---|---|---|
### GAP-01–GAP-07 — Consolidated conceptual decisions

| ID | Consolidated decision | Remaining implementation / governance parameters |
|---|---|---|
| GAP-01 | Predefined, body-specific transition mandates; Membership Assembly approval; Oversight Board monitoring; no self-extension; limited mode and controlled emergency exceptions. | Exact duration, permitted limited-mode functions and succession details for each body. |
| GAP-02 | Independent read-only backup and control snapshots; reconciliation against ordered change history; independently verified freshness before alternate-panel selection. | Snapshot frequency, recovery objectives, retention and detailed reconciliation controls. |
| GAP-03 | Independent Registry Auditor appointed by Membership Assembly; limited tenure and rotation; prequalified independent alternate; no self-appointment; pause register changes if neither is available. | Detailed selection, qualification, removal, alternate activation and audit schedule. |
| GAP-04 | Multi-party Consensus Key governance; qualified majority and predefined quorum; separate authorization, independent verification and execution. | Authorized participants, quorum values, key ceremonies and operational implementation. |
| GAP-05 | Five-dimensional operator independence: geographic, administrative, infrastructure, operational-access and cryptographic; periodic and event-driven audits. | Measurable independence criteria, evidence thresholds and audit intervals. |
| GAP-06 | Separated initiation, approval and execution; broad authorized initiation; temporary protective restriction; no safe quorum means issuance halt; unified incident and rotation protocol. | Exact approval roster, response times, technical restriction mechanics and key-rotation runbooks. |
| GAP-07 | Controlled technical-policy lifecycle, versioning, multi-party approval, separate implementation, policy-specific activation date and non-retroactive application. | Version identifier schema, approval parameters, migration windows and policy registry implementation. |

The seven GAPs are **conceptually agreed**. They are no longer classified as unresolved architectural questions. Their detailed technical, operational and governance parameters remain open for subsequent design and implementation.

GAP-01 through GAP-03 primarily require the separate Federation Governance Framework, with OI-01 retaining the necessary interface and safety requirements. GAP-04 through GAP-07 require OI-01 controls and the corresponding governance interfaces.

## 17. Traceability to AMS Baseline

OI-01 develops the AMS architecture baseline and its identity issuance requirements.

It addresses the identity issuance authority and continuity problem associated with the global `ASSET_ID`.

It must remain consistent with:

- AMS Architecture v0.1;
- AMS Technical Design v0.2;
- AC-01 through AC-05;
- relevant technical requirements TR-01 through TR-32;
- the AMS functional specification, particularly identity, audit, integrity, access control, recovery and end-to-end operation.

OI-01 does not replace the AMS-wide architecture or technical design.

## 18. Design Status and Change Control

This document consolidates the 60 conceptual design decisions agreed for OI-01 and the subsequent consolidation audit findings.

**Current status — v0.3:**

- 60 original OI-01 design checks: preserved and conceptually agreed;
- consolidation audit №1: completed at conceptual level;
- consolidation audit №2: completed at conceptual level;
- consolidation audit №3: completed at conceptual level;
- GAP-01–GAP-07: conceptually agreed and incorporated;
- cross-GAP integration rules: incorporated;
- combined failure scenarios M–P: incorporated;
- executable tests: not yet implemented;
- physical database schema: not yet finalized;
- implementation and deployment: not yet performed;
- Federation Governance Framework: referenced as a separate required document; not yet created.

The conceptual design baseline is approved for publication. This approval does not mean that implementation-level parameters, executable tests, physical schema, deployment procedures or the separate Federation Governance Framework are complete.

Technical policies must use controlled versions. Each operation requiring policy traceability must retain the applicable `TECHNICAL_POLICY_VERSION_ID` in its records or associated evidence. A new policy applies from its declared activation time; completed operations retain the policy version applicable when they occurred. Incident investigation or correction may add new findings, but must not rewrite historical records. Changes affecting Consensus nodes, operators, keys or quorum trigger an impact assessment and, where operator independence is affected, an event-driven GAP-05 audit before activation.

Any future change to this approved conceptual baseline must be recorded with its reason, scope, impact and approval status. The original v0.2 revision remains part of the repository history.

---

**End of document — AMS-OI-01 v0.2**
