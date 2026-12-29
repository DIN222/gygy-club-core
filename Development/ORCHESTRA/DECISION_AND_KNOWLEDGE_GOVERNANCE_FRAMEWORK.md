# DECISION & KNOWLEDGE GOVERNANCE FRAMEWORK
## Functional Framework v1.0 — FINAL REVIEW DRAFT

**Document ID:** DKGF-001  
**Version:** 1.0  
**Status:** FINAL REVIEW DRAFT  
**Purpose:** Governance of decisions, knowledge, documentation, authority, transfers, implementation, and project continuity.

---

## 1. PURPOSE AND SCOPE

This framework establishes a unified control system for the complete lifecycle of decisions and their representation in project knowledge and documentation.

It is intended to ensure that:

- decisions are traceable to their sources and evidence;
- the status of each decision is explicit;
- changes to accepted decisions are controlled;
- contradictions are identified and resolved transparently;
- documentation reflects approved decisions accurately;
- publication and implementation occur only within authorized boundaries;
- completed actions can be verified;
- project knowledge and working state can be reliably recovered and transferred.

The framework governs the relationship between:

1. Chat — working environment for analysis, discussion, and preparation.
2. DRAGA1 — detailed working history and accumulation of information episodes.
3. Extract / Functional Model — consolidated representation of functional decisions and requirements.
4. GitHub — stationary repository of approved and transferred documentation and functional materials.
5. DRAGA — compressed chronological record supporting recovery and continuity.

This framework defines governance principles and control procedures. It does not itself implement technical functionality in the Generator or ORCHESTRA.

## 2. CORE PRINCIPLES

### 2.1. Separation of decision, documentation, and implementation

The following are independent events:

- a decision is approved;
- a document is consolidated;
- a document is published;
- an implementation is completed;
- an implementation is verified.

One event does not automatically imply another.

### 2.2. No retrospective rewriting

An accepted decision must not be silently rewritten or replaced in historical records.

A change to an accepted decision must be recorded as a new revision or a linked new decision.

### 2.3. Explicit authority

Agreement on content is not permission to modify a repository, file, database, or other persistent resource.

Every action requiring authorization must have an explicit and sufficiently scoped permission.

### 2.4. Traceability

Every material decision must be traceable to its source, rationale, evidence, approval, revisions, and subsequent actions.

### 2.5. No automatic status escalation

A status changes only when the corresponding event has actually occurred and has been verified where required.

Preparation does not mean approval. Approval does not mean publication. Publication does not mean implementation.

### 2.6. Preservation of working history

Consolidation and publication do not automatically authorize deletion or rewriting of DRAGA1 or DRAGA.

Historical material may be archived or reorganized only under a separately established procedure and explicit authorization.

### 2.7. UNKNOWN is a valid state

If the actual state cannot be established, it must be recorded as UNKNOWN.

UNKNOWN must never be interpreted as success, failure, approval, refusal, completion, or absence of an event.

## 3. CORE ENTITIES

The framework distinguishes the following entities.

| Entity | Meaning |
|---|---|
| Decision | A proposition or choice that may be accepted, rejected, deferred, or revised. |
| Decision Revision | A controlled new version of an already accepted decision. |
| Evidence | A source or record supporting a statement or decision. |
| Source Record | The original or available record from which information was obtained. |
| Functional Model | A consolidated representation of accepted functional requirements and relationships. |
| Document | A persistent representation of decisions, requirements, procedures, or models. |
| Transfer Package | A defined set of materials prepared for transfer or publication. |
| Transfer Permission | Explicit authorization for a specified action and scope. |
| Publication Event | The actual placement or update of material in a target repository. |
| Implementation | The execution of an approved decision in a working system. |
| Verification | A documented check confirming a defined result. |
| Project State Snapshot | A structured record of the project's state at a significant point in time. |

Every entity should have a stable identifier where practical.

A decision identifier must remain traceable across its revisions and related documents.

## 4. DECISION LIFECYCLE

The general lifecycle of a decision is:

1. Identification.
2. Registration.
3. Analysis.
4. Clarification of sources and evidence.
5. Resolution of contradictions, where applicable.
6. Content acceptance.
7. Formal approval, where required.
8. Consolidation into a functional model or document.
9. Verification of consistency and readiness.
10. Authorization of transfer, where required.
11. Publication or transfer.
12. Verification of the publication result.
13. Implementation.
14. Verification of implementation.
15. Monitoring and, if necessary, revision.

This is a conceptual lifecycle, not a mandatory single linear status chain.

Different activities may proceed independently. For example, a decision may be approved while its documentation is still being prepared.

The status of each activity must be represented separately.

## 5. DECISION MANAGEMENT

### 5.1. Decision status model

The primary decision statuses are:

| Status | Meaning |
|---|---|
| PROPOSED | A possible decision has been formulated but not yet analysed sufficiently. |
| UNDER_ANALYSIS | The decision is being examined, clarified, or compared with existing provisions. |
| OPEN | Analysis has identified unresolved questions that prevent a final decision. |
| APPROVED | The decision has been formally accepted by the authorized approver. |
| REJECTED | The proposal has been explicitly rejected. |
| DEFERRED | Consideration has been postponed without a final rejection. |
| SUPERSEDED | The decision has been replaced by a subsequently approved decision. |

### 5.2. Permitted transitions

| From | To | Condition |
|---|---|---|
| PROPOSED | UNDER_ANALYSIS | Analysis begins. |
| UNDER_ANALYSIS | OPEN | Material unresolved questions remain. |
| OPEN | UNDER_ANALYSIS | New information allows analysis to resume. |
| UNDER_ANALYSIS | APPROVED | Required content and approval conditions are satisfied. |
| PROPOSED | REJECTED | Proposal is explicitly rejected. |
| UNDER_ANALYSIS | REJECTED | Analysis establishes grounds for rejection. |
| PROPOSED | DEFERRED | Consideration is postponed. |
| UNDER_ANALYSIS | DEFERRED | Consideration is postponed. |
| OPEN | DEFERRED | An unresolved issue is postponed with a recorded reason. |
| APPROVED | SUPERSEDED | A replacement decision has been approved and its relationship to the previous decision recorded. |

An APPROVED decision must not be returned to UNDER_ANALYSIS by simply changing its status.

If an approved decision needs reconsideration, the process must create a new revision or a linked new decision. The original decision remains in the historical record.

### 5.3. Minimum decision record

A material decision record should contain:

- Decision ID.
- Title and description.
- Current status.
- Date of creation and relevant status changes.
- Originating source or discussion reference.
- Rationale.
- Supporting evidence.
- Known constraints and assumptions.
- Related decisions and documents.
- Open questions.
- Approver, where applicable.
- Revision history.
- Consequences and implementation requirements.

## 6. DECISION REVISION & CHANGE CONTROL

### 6.1. General rule

An accepted decision is not modified retrospectively.

A change must be represented by:

- a new revision of the decision; or
- a new linked decision that replaces, supplements, or limits the earlier one.

### 6.2. Required revision information

A revision record must include:

1. Original Decision ID and revision.
2. New revision identifier.
3. Reason for the change.
4. Description of the proposed differences.
5. Sources and evidence supporting the change.
6. Documents and models affected.
7. Functional and technical consequences.
8. Compatibility or migration considerations, where relevant.
9. Required review and approval.
10. Effective condition or date, if applicable.

### 6.3. Validity during revision

The previously approved decision remains valid until the replacement decision is approved, unless a separate authorized action suspends or limits its application.

A proposed revision must not be treated as an effective rule.

### 6.4. Impact analysis

Before approval, the revision must be checked for its effect on:

- related decisions;
- functional models;
- technical specifications;
- published documents;
- existing implementations;
- user-facing behaviour;
- permissions and control boundaries.

Changes must not be propagated automatically to every related document.

Each affected document must be identified, reviewed, and updated through its own controlled process.

## 7. CONFLICT MANAGEMENT & RESOLUTION

### 7.1. Conflict classification

A contradiction or inconsistency must first be classified.

| Class | Meaning |
|---|---|
| DOCUMENT ERROR | A document contains an incorrect or inconsistent statement. |
| OUTDATED PROVISION | A previously valid provision has been superseded. |
| CONTEXT DIFFERENCE | Two statements apply to different contexts or conditions. |
| DECISION CONFLICT | Two accepted decisions are incompatible. |
| SOURCE UNCERTAINTY | Available evidence is insufficient to establish the original meaning or authority. |

### 7.2. Resolution procedure

1. Register the conflict.
2. Identify all affected statements and sources.
3. Establish the context and scope of each statement.
4. Determine whether the conflict is factual, documentary, contextual, or decisional.
5. Assess the consequences of each possible interpretation.
6. Identify the authorized decision-maker.
7. Record the resolution and its rationale.
8. Update affected documents through controlled revisions.
9. Verify that the conflict has been resolved in the relevant materials.

### 7.3. No silent prioritization

Publication date alone does not establish authority or priority.

A newer document must not automatically override an older decision unless the replacement relationship is established.

An analyst or executor must not silently select the interpretation that appears most convenient.

### 7.4. Risk containment

If a conflict affects safety, authority, quotas, data integrity, access rights, or other critical controls, affected new actions must be restricted or suspended until the conflict is resolved.

Previously completed operations do not automatically become invalid merely because a conflict has been discovered.

Their status must be assessed separately.

## 8. KNOWLEDGE & DOCUMENT CONTROL

### 8.1. Functional separation of repositories

| Location | Primary function |
|---|---|
| Chat | Discussion, analysis, clarification, and preparation of decisions. |
| DRAGA1 | Detailed working history, including information episodes and intermediate findings. |
| Extract / Functional Model | Consolidated functional knowledge and accepted requirements. |
| GitHub | Stationary repository of approved and transferred documents and functional materials. |
| DRAGA | Compressed chronology and recovery-oriented record. |

These locations have different purposes and must not be treated as interchangeable.

### 8.2. Document lifecycle

A document may pass through the following states:

- NOT_CONSOLIDATED
- CONSOLIDATED
- READY_FOR_REVIEW
- APPROVED_FOR_TRANSFER, where applicable
- PUBLISHED
- PUBLICATION_VERIFIED
- SUPERSEDED
- ARCHIVED, where separately authorized

The exact states used may depend on the document type.

### 8.3. Consolidation

Consolidation means that information has been organized into a coherent document or model.

It does not by itself mean that:

- the document has been approved;
- its historical sources have been fully verified;
- publication is authorized;
- the document has been published;
- implementation is complete.

### 8.4. Source reconciliation

Before declaring a functional package consolidated, relevant source material must be reviewed systematically.

Findings must be classified as:

- NEW;
- REFINEMENT;
- CORRECTION;
- CONTRADICTION;
- OPEN QUESTION;
- ALREADY COVERED.

A package must not be declared fully reconciled if the review was limited to a thematic search or a selection of explicitly tagged entries while other relevant material remains unexamined.

### 8.5. Historical preservation

DRAGA1 must preserve the detailed working history until a separately approved archival or transfer procedure establishes otherwise.

Publication in GitHub does not automatically authorize deletion of source material.

DRAGA remains a compressed recovery record and must not be treated as a replacement for detailed source history.

## 9. AUTHORITY & TRANSFER CONTROL

### 9.1. Separation of acceptance and permission

Three concepts must be distinguished:

**CONTENT_ACCEPTANCE**  
Confirmation that the content is acceptable for the intended purpose.

**DECISION_APPROVAL**  
Formal acceptance of a decision by the authorized approver.

**TRANSFER_PERMISSION**  
Explicit authorization to perform a defined persistent action, such as modifying a file or publishing a document.

These are not interchangeable.

A user's agreement with a proposal or draft does not automatically authorize a repository modification.

### 9.2. Transfer permission record

A transfer permission must identify:

- Permission ID.
- Authorizing person or authority.
- Date and time of authorization.
- Exact scope of permission.
- Target repository, system, or files.
- Permitted actions.
- Relevant version or package.
- Restrictions and exclusions.
- Expiration condition or validity period, where applicable.
- Revocation status, if relevant.

### 9.3. Permission statuses

| Status | Meaning |
|---|---|
| NOT_REQUESTED | Permission has not been requested. |
| PENDING | Permission has been requested but not granted. |
| GRANTED | Permission has been explicitly granted within a defined scope. |
| DENIED | Permission has been explicitly refused. |
| REVOKED | Previously granted permission has been withdrawn. |
| EXPIRED | Permission is no longer valid because its defined validity condition has ended. |

### 9.4. Scope control

Permission applies only to the actions and materials explicitly included in its scope.

If the package, target files, or intended actions change materially, the existing permission must not be assumed to cover the new scope.

A new or explicitly amended permission is required.

### 9.5. No implied authority

Technical ability to modify a file does not create authority to modify it.

The executor must not interpret access, previous permission, approval of a draft, or a general request to continue as unlimited permission for persistent changes.

## 10. TRACEABILITY & EVIDENCE CONTROL

### 10.1. Purpose

Traceability establishes what was decided, on what basis, by whom, under which authority, and what happened afterwards.

### 10.2. Evidence classes

For historical and source reconciliation, the following evidence classes are used:

| Class | Meaning |
|---|---|
| A — DIRECT | Direct confirmation by an available primary source. |
| B — SUPPORTED | Content is supported by available history or records, but the exact original wording, numbering, or source location is not fully established. |
| C — RECONSTRUCTED | Meaning is reconstructed from indirect or incomplete materials. |
| D — UNRECOVERED | The original source or reliable content cannot be recovered. |

These classes describe the strength of historical evidence.

They do not determine the functional status of a decision.

For example, a decision may be functionally approved while its historical origin is classified as B or C. The uncertainty must remain visible.

### 10.3. Minimum traceability information

For material decisions and changes, record:

- source references;
- evidence class;
- analysis and rationale;
- approval record;
- revision history;
- transfer permission, where applicable;
- publication evidence;
- implementation evidence;
- unresolved uncertainty.

### 10.4. Evidence integrity

A summary or later reconstruction must not be presented as a verbatim primary source.

If the original source is unavailable, the record must state that limitation explicitly.

Missing evidence must not be replaced by invented wording, numbering, dates, or approval history.

## 11. TRANSFER READINESS & PUBLICATION CONTROL

### 11.1. Readiness is not publication

A package may be verified and ready for transfer while publication has not yet occurred.

The status VERIFIED / AWAITING TRANSFER means:

- the defined content has passed the required checks;
- the package is ready for the authorized transfer step;
- publication has not yet been confirmed.

### 11.2. Readiness checks

Before transfer, verify:

1. Package identity and version.
2. Content completeness.
3. Internal consistency.
4. Relevant source reconciliation.
5. Correct target paths and filenames.
6. Absence of unintended changes.
7. Required approvals.
8. Valid transfer permission.
9. Scope correspondence between permission and actual package.
10. Preservation of source materials.

### 11.3. Publication procedure

1. Confirm the exact package.
2. Confirm target locations.
3. Confirm that permission is valid and sufficient.
4. Execute only the authorized actions.
5. Record the actual result.
6. Verify the resulting files and versions.
7. Record any discrepancies.

### 11.4. Technical failure

A technical failure does not automatically invalidate an approved decision or a prepared package.

The failure must be recorded, the actual repository state established, and the next action determined.

### 11.5. Partial publication

If publication is partial:

- establish the actual state of every target file;
- identify successful, unsuccessful, and uncertain operations;
- do not repeat the entire package blindly;
- determine whether the existing permission still covers the remaining actions;
- record the recovery procedure.

UNKNOWN publication state must remain UNKNOWN until verified.

## 12. IMPLEMENTATION & VERIFICATION

### 12.1. Separate implementation lifecycle

Implementation is distinct from decision approval and document publication.

The following states are used:

| Status | Meaning |
|---|---|
| NOT_PLANNED | No implementation plan exists. |
| PLANNED | Implementation scope and approach have been defined. |
| IN_PROGRESS | Implementation has begun. |
| COMPLETED | The defined implementation work has been performed. |
| VERIFIED | The implementation has passed the required verification. |
| FAILED | Implementation or its verification has failed. |
| DEFERRED | Implementation has been postponed. |

### 12.2. Verification status

Verification has its own independent status:

- NOT_CHECKED;
- IN_PROGRESS;
- VERIFIED;
- FAILED.

A failed verification must be retained as part of the history.

After correction, a new verification attempt may be performed. The previous failure must not be erased.

### 12.3. Completion versus verification

COMPLETED means that the defined work was performed.

VERIFIED means that the result was checked against explicit acceptance criteria.

A completed action must not automatically be marked verified.

### 12.4. Verification record

A verification record should include:

- object and version checked;
- verification date;
- verification method;
- expected result;
- observed result;
- discrepancies;
- verifier;
- conclusion;
- links to supporting evidence.

## 13. PROJECT CONTINUITY & RECOVERY CONTROL

### 13.1. Purpose

This mechanism preserves the ability to resume work without restarting completed analysis or losing important decisions.

It applies to:

- long interruptions;
- transition to a new chat;
- changes of executor;
- changes of working environment;
- recovery after technical failure;
- transfer of responsibility.

### 13.2. Project State Snapshot

A snapshot should contain:

1. Snapshot ID and date.
2. Current project stage.
3. Current versions of relevant documents.
4. Approved decisions and revisions.
5. Open decisions and unresolved questions.
6. Completed reviews and their scope.
7. Prepared but unpublished packages.
8. Published documents and verified versions.
9. Implementation status.
10. Known conflicts and risks.
11. References to DRAGA1 and DRAGA.
12. Current task and next concrete action.
13. Applicable restrictions and permissions.
14. Known UNKNOWN states.

### 13.3. Recovery procedure

On resuming work:

1. Locate the latest available snapshot.
2. Check whether it is still current.
3. Verify the actual state of relevant documents and repositories.
4. Identify changes made after the snapshot.
5. Reconcile differences.
6. Confirm open issues and current permissions.
7. Establish the next authorized action.

A snapshot is a recovery aid, not proof that every listed state remains current.

### 13.4. Transfer of work

The following are separate events:

- materials transferred;
- receipt confirmed;
- materials reviewed;
- project state understood;
- responsibility accepted;
- continuation authorized.

Receiving materials does not automatically transfer decision-making authority or permission to modify persistent resources.

## 14. STATUS MODEL AND INDEPENDENT DIMENSIONS

The framework does not use one universal status to represent the entire state of a decision.

It uses independent dimensions.

| Dimension | Main statuses |
|---|---|
| Decision | PROPOSED, UNDER_ANALYSIS, OPEN, APPROVED, REJECTED, DEFERRED, SUPERSEDED |
| Verification | NOT_CHECKED, IN_PROGRESS, VERIFIED, FAILED |
| Documentation | NOT_CONSOLIDATED, CONSOLIDATED, READY_FOR_REVIEW, PUBLISHED, PUBLICATION_VERIFIED, SUPERSEDED, ARCHIVED |
| Transfer Permission | NOT_REQUESTED, PENDING, GRANTED, DENIED, REVOKED, EXPIRED |
| Implementation | NOT_PLANNED, PLANNED, IN_PROGRESS, COMPLETED, VERIFIED, FAILED, DEFERRED |
| Historical Evidence | A — DIRECT, B — SUPPORTED, C — RECONSTRUCTED, D — UNRECOVERED |

These dimensions must not be collapsed into a single status.

For example:

- Decision: APPROVED.
- Verification: VERIFIED.
- Documentation: CONSOLIDATED.
- Transfer Permission: PENDING.
- Implementation: NOT_PLANNED.
- Historical Evidence: B — SUPPORTED.

This is a valid state. It means the decision has been approved and checked, but transfer has not yet been authorized and implementation has not been planned.

### 14.1. Status transition rules

- Every transition must have a defined triggering event.
- A transition must be recorded.
- A status must not be advanced merely because a later step is expected.
- Failed checks remain in history.
- UNKNOWN must not be converted into a positive or negative status without evidence.
- A status change in one dimension does not automatically change another dimension.

## 15. CONTROL GATES

The following gates define the main control points.

| Gate | Name | Control question |
|---|---|---|
| G1 | CONTENT | Is the content sufficiently clear and accepted for the intended purpose? |
| G2 | CONSISTENCY | Is it consistent with relevant decisions, sources, and models? |
| G3 | READINESS | Is the exact package complete and ready for the intended action? |
| G4 | AUTHORITY | Is the required approval and permission present? |
| G5 | TRANSFER | Was the authorized transfer actually performed? |
| G6 | PUBLICATION | Is the published result present and verified in the target location? |
| G7 | IMPLEMENTATION | Has implementation been completed and independently verified against its criteria? |

A gate may be not applicable to a particular activity, but its non-applicability must be clear.

Passing one gate does not imply that subsequent gates have been passed.

## 16. EXCEPTIONS AND UNKNOWN STATES

### 16.1. UNKNOWN

UNKNOWN is used when the actual state cannot be reliably established.

Examples:

- publication result cannot be inspected;
- source origin is unavailable;
- permission scope is unclear;
- implementation result has not been checked;
- a previous operation may have succeeded but no evidence is available.

### 16.2. Handling UNKNOWN

1. Record what is unknown.
2. Identify why it is unknown.
3. Identify the evidence needed to resolve it.
4. Restrict actions that depend on the unknown state where necessary.
5. Resume only after the relevant condition is established.

### 16.3. No assumptions of success

The absence of an error message does not prove success.

A missing record does not prove that an action did not occur.

A request to perform an action does not prove that it was performed.

An approval of content does not prove that transfer permission was granted.

### 16.4. Exceptions

An exception must contain:

- description;
- reason;
- affected scope;
- risk assessment;
- responsible authority;
- temporary restrictions;
- resolution condition;
- closure evidence.

An exception must not silently become a permanent alternative to the framework.

## 17. CONTROL POINTS AND REPORTING

Control points should be created after significant events rather than after every individual message.

Typical control points include:

- completion of a decision package;
- acceptance of a functional model revision;
- completion of a significant source review;
- resolution of a material conflict;
- preparation of a transfer package;
- publication;
- implementation completion;
- implementation verification;
- project suspension or resumption;
- transfer of work or responsibility.

A control-point record should identify:

- current project state;
- completed work;
- unresolved matters;
- affected versions;
- evidence and references;
- permissions and restrictions;
- next authorized action.

### 17.1. Progress reporting

Reports should distinguish:

- what is completed;
- what is verified;
- what is approved;
- what is consolidated;
- what is published;
- what is implemented;
- what remains open;
- what is blocked;
- what is unknown.

Readiness percentages may be used as working estimates, but must not be presented as formal verification or certification.

## 18. ACCEPTANCE CRITERIA

The framework may be considered functionally ready for adoption when the following conditions are satisfied:

1. The lifecycle of a decision is unambiguous.
2. Approval and transfer permission are explicitly separated.
3. Revision of accepted decisions preserves historical integrity.
4. Conflicts have a defined classification and resolution process.
5. Repository roles and boundaries are clear.
6. Source evidence and uncertainty are represented explicitly.
7. Publication and implementation are separate processes.
8. Independent status dimensions are defined.
9. Partial publication and technical failure have recovery procedures.
10. Project continuity and handover are supported.
11. UNKNOWN states cannot be interpreted as success or approval.
12. The framework can be applied to real work without requiring excessive administrative overhead.

The framework should be assessed against practical use, not expanded indefinitely in anticipation of every hypothetical situation.

A functional completeness target of approximately 80% is sufficient to begin controlled application, provided that critical authority, traceability, data-integrity, and recovery requirements are covered.

Remaining refinements may be introduced on the basis of actual operating experience.

## 19. IMPLEMENTATION APPROACH

### 19.1. Adoption sequence

The recommended adoption sequence is:

1. Review and approve this framework.
2. Assign document ownership and responsibility for maintaining it.
3. Establish the minimum decision record and revision record.
4. Establish the transfer permission record.
5. Establish the independent status dimensions.
6. Introduce the Project State Snapshot.
7. Apply the framework to one real functional package.
8. Evaluate the practical result.
9. Correct unnecessary complexity or missing controls.
10. Extend application to other project areas.

### 19.2. Initial application

The first application should be limited to a real functional package with a manageable scope.

The purpose is to verify that the framework can control the full path:

**Decision → Evidence → Approval → Consolidation → Authorization → Transfer → Publication Verification → Implementation → Implementation Verification.**

The framework must not require every project activity to be repeated or reclassified retrospectively unless that is necessary to resolve a material risk or uncertainty.

### 19.3. Change to this framework

Changes to this framework itself must follow the same governance principles:

- identify the proposed change;
- explain its rationale;
- assess its consequences;
- preserve the previous revision;
- approve the new revision;
- obtain separate transfer permission where persistent modification is required;
- verify publication.

### 19.4. Final operating principle

The purpose of governance is not to create bureaucracy around every action.

Its purpose is to preserve the integrity of decisions, knowledge, authority, and results while allowing the project to move forward.

The system must be sufficiently controlled to prevent silent changes, unsupported claims, unauthorized actions, and loss of history — but sufficiently practical to support continuous development.

---

**END OF DOCUMENT**

**Document status:** FINAL REVIEW DRAFT  
**Approval status:** NOT YET APPROVED  
**Publication status:** NOT PUBLISHED  
**Implementation status:** NOT IMPLEMENTED
