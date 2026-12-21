# GY-GY ORCHESTRA — TASK EVENT, EVENT INTAKE AND CONTROL INTEGRITY

**Document ID:** TD-003-ARCH-EVT-002  
**Version:** 0.2.0  
**Date:** 2026-12-19  
**Status:** USER-AGREED ARCHITECTURAL RESULT — AMENDED; NORMATIVE DOCUMENT SYNCHRONIZATION PENDING  
**Parent:** TD-003 — Task and Execution Data Architecture  
**Scope:** Decisions №139–186  
**Normative baselines:** ORC-001 TASK MANAGEMENT SPECIFICATION v0.2.7; TRANSITION CONTRACT v0.2.5  
**Related working technical model:** GY-GY_ORCHESTRA_TASK_EVENT_FIELD_MODEL.md v0.1.1  
**Location:** `Development/SUPER_ORCHESTRA/GY-GY_ORCHESTRA_TASK_EVENT_AND_CONTROL_INTEGRITY_ARCHITECTURE.md`

---

## 1. Purpose, status and interpretation

This document consolidates the user-agreed architectural decisions №139–186 concerning the scope, integrity, registration, validation, recovery and control of TASK_EVENT, EVENT_INTAKE and related records.

It records an agreed architectural result. It is not a physical database schema, SQL migration, implementation specification, operational procedure, or evidence that any mechanism has been implemented, tested or deployed.

The document does not replace or independently amend ORC-001 or the Transition Contract.

The current normative baselines are:
- ORC-001 TASK MANAGEMENT SPECIFICATION v0.2.7;
- TRANSITION CONTRACT v0.2.5.

ORC-001 v0.2.7 incorporates the agreed expanded TASK_ATTEMPT execution model, the 27-type TASK_EVENT managed entity registry and the delivery architecture.

TRANSITION CONTRACT v0.2.5 incorporates the agreed lifecycle transition rules, including the ATT-020 clarification and the lifecycle models for delivery-related entities. The Transition Contract governs lifecycle rules only for the entities within its stated scope; it is not the field-model authority for all 27 registered entity types.

Further synchronization remains necessary for the complete TASK_EVENT applicability matrix, individual field models, control-entity models, documentation inventory and related technical-design records.

This document remains the consolidated architectural source for the decisions and control principles within its stated scope. It does not imply that all related field models or physical mechanisms have been completed or implemented.

The current TASK_EVENT FIELD MODEL v0.3.0 is a consolidated logical technical model. Its normative references and its coverage of the complete 27-type event applicability matrix still require controlled synchronization; it must not be read as a completed physical schema or as evidence that all technical mechanisms have been implemented.

### 1.1 Terms used

- **Authoritative history** — the one governed history used to establish registered changes to the managed entities.
- **Temporary/intake contour** — the controlled area in which incoming event material is received, preserved, checked and prepared before admission to the authoritative history.
- **Independent control log** — a separate protected append-only record of intake, control, queue, integrity and recovery activity. It is not an alternative source of current state for managed entities.
- **Registration** — the confirmed atomic recording of a change to a managed entity together with its corresponding TASK_EVENT.
- **Uncertainty** — a condition in which the available evidence does not establish whether an operation or registration completed. It must not be converted into success, failure or cancellation by assumption.

---

## 2. Architectural boundaries and ownership

### 2.1 TASK_EVENT

TASK_EVENT is the common authoritative append-only history for the ORCHESTRA-managed entities included in its controlled entity-type registry. It records confirmed changes and significant events according to the rules of the affected entity.

TASK_EVENT is a history mechanism. It does not become the owner of the entities whose events it records and does not create a common lifecycle for them.

Each entity retains its own:
- identity;
- owner and responsibility boundary;
- lifecycle and transition rules;
- record and schema versions;
- entity-specific event sequence;
- history and correction rules.

A TASK_EVENT entry identifies one affected entity. Correlation links may connect multiple events and entities, but do not merge their identities, histories or ownership.

### 2.2 EVENT_INTAKE

EVENT_INTAKE is a separate record of an incoming event received from an internal or external source. Receipt does not prove that the reported event occurred, that a requested change is valid, or that a target entity was changed.

### 2.3 QUEUED_OPERATION

QUEUED_OPERATION is a separate record of a proposed or pending change to a target entity. Its existence does not prove that the change is authorized, ready, applied or registered.

### 2.4 Independent control log

The independent control log preserves the trace of temporary and control-contour activity, including intake handling, validation, registration attempts, integrity checks, incidents, recovery and queued-operation processing.

It does not replace TASK_EVENT, does not create an alternative authoritative state for TASK/TASK_STAGE/TASK_OPERATION/TASK_ATTEMPT or other managed entities, and does not make an unconfirmed change successful.

### 2.5 Three distinct facts

The architecture must preserve the distinction:

1. an event or message was received;
2. a change was prepared or queued;
3. a change was actually committed and its TASK_EVENT registration confirmed.

These are separate facts with separate records and histories. None may be inferred from another.

---

## 3. TASK_EVENT controlled entity-type registry

### 3.1 Registry composition

The following 13-type registry represents the historical architectural baseline established before the subsequent expansion of the TASK_EVENT managed entity registry. It is retained to preserve the development history of the architecture and is not the current authoritative registry.

The current authoritative TASK_EVENT managed entity registry contains 27 types and is defined in §12 of this document.

The historical registry contained 13 entity types:

| Group | Entity types |
|---|---|
| Core task entities | `TASK`, `TASK_STAGE`, `TASK_OPERATION`, `TASK_ATTEMPT` |
| Evidence entities | `EVIDENCE`, `EVIDENCE_ASSESSMENT`, `EVIDENCE_USAGE`, `EVIDENCE_CONFLICT` |
| Control entities | `RECOVERY`, `INTEGRITY_CHECK`, `QUEUED_OPERATION`, `INTEGRITY_INCIDENT` |
| Intake entity | `EVENT_INTAKE` |

At that historical stage, the registry expanded from 12 to 13 types by adding EVENT_INTAKE.

### 3.2 Explicit exclusion of TASK_ARTIFACT

TASK_ARTIFACT remains outside the TASK_EVENT managed entity registry, including the current 27-type registry defined in §12.

It remains a supporting material/artifact record with its specialized artifact and storage history. EVIDENCE may refer to TASK_ARTIFACT, but this reference does not make TASK_ARTIFACT a TASK_EVENT entity type.

The exclusion is intentional and must not be interpreted as a prohibition on a later, separately justified architectural change.

### 3.3 Registry governance

The entity-type registry is centrally governed and versioned. Adding a type requires:
- an architectural rationale;
- identification of its owner and purpose;
- a defined identity and version model;
- lifecycle and event rules;
- a compatibility assessment against existing event records and consumers;
- approval under the applicable governance process.

Existing events retain the entity type under which they were registered. Registry changes must not rewrite old events or change the historical meaning of an existing type. Unknown or unregistered entity types are not admitted to the authoritative history; they are retained for controlled review in the intake/control contour.

The registry controls event-history participation; it does not transfer ownership to TASK_EVENT.

### 3.4 Control entity names and histories

The registry values are singular entity types: `RECOVERY`, `INTEGRITY_CHECK` and `QUEUED_OPERATION`. Expressions such as RECOVERY HISTORY, INTEGRITY CHECK HISTORY and QUEUE HISTORY refer to the corresponding entity/procedure records and their histories; they are not additional entity types in the registry.

The independent control log is a separate record stream and must not be confused with these TASK_EVENT entity types or their histories.

---

## 4. TASK_EVENT record structure and event semantics

### 4.1 Common identity and ordering fields

Each TASK_EVENT record must identify, at minimum:
- `event_id` — immutable unique event identifier;
- `entity_type` — registered affected-entity type;
- `entity_id` — identifier of the exact affected entity;
- `entity_sequence` — sequence within the history of that entity;
- `record_version_before` and `record_version_after`, where applicable;
- event `schema_version`;
- `correlation_id`, where the event belongs to a linked process or incident;
- the event's registration/recording time.

The entity-specific sequence is distinct from the global registration sequence. Neither sequence is reused or repaired by renumbering. A missing sequence or unexplained discontinuity is an integrity issue.

### 4.2 Global sequence

A global sequence provides a single order of committed TASK_EVENT registrations across entities.

- It is assigned only when the corresponding registration is committed.
- A transaction that fails must not leave a partially committed group of global sequence values or event records.
- Where one atomic transaction registers events for multiple entities, the group must be allocated and committed consistently as one atomic group.
- The global sequence expresses commit/registration order only. It does not prove when an underlying action began and does not, by itself, establish causation.
- Entity sequence remains independently necessary and is not replaced by the global sequence.

The exact allocation mechanism, transaction boundaries and storage implementation remain technical-design matters.

### 4.3 Change set

For a successful change, the principal event content is a structured change set, not a complete replacement snapshot of the entity.

The change set records:
- affected entity type and ID;
- fields changed;
- previous and new values, where safe and applicable;
- explicit indication of a field deletion or clearing;
- record-version values before and after;
- state-version values when a lifecycle transition occurred;
- event class/type and reason or governing basis;
- initiator and executor identities;
- represented identity or authority, where an actor acted on behalf of another subject;
- event registration time and, where known, the underlying occurrence time;
- correlation and relevant entity/evidence references.

A missing value, an unknown value, an empty value and a not-applicable value are distinct and must not be conflated.

Secrets and protected values (including passwords, tokens, private keys and equivalent credentials) must not be stored in clear text in the event payload. The event may record that a protected field changed and include safe metadata or a protected reference.

A full snapshot may be used for a separately governed checkpoint or recovery purpose, but it does not replace the event change set.

### 4.4 Event classification

The centralized, versioned event classifier includes at least:

- `ENTITY_CREATED`
- `FIELD_UPDATED`
- `STATE_TRANSITIONED`
- `ENTITY_ARCHIVED`
- `ENTITY_RESTORED`
- `RELATION_CREATED`
- `RELATION_UPDATED`
- `RELATION_CLOSED`
- `ASSESSMENT_RECORDED`
- `RESULT_RECORDED`
- `CORRECTION_RECORDED`
- `RESTRICTION_APPLIED`
- `RESTRICTION_CHANGED`
- `RESTRICTION_RELEASED`

The event class does not replace the affected entity's lifecycle state or its allowed transition matrix. Entity-specific event types and reason vocabularies remain governed. Unknown event classes are not silently accepted.

### 4.5 Mandatory and conditional content

The event identity, registered entity type, affected entity ID, entity sequence, schema version and registration time are mandatory.

Other fields are conditional on the event:
- version-before values apply when an existing record is changed;
- creation events have no prior record version;
- version-after values identify the committed resulting version;
- state-version fields apply only when the entity lifecycle state changes;
- a change set is required when record data changes;
- correlation is required for linked multi-record operations or incident chains;
- evidence and source references are required where the event relies on or records such material;
- initiator, executor, system/component, represented identity and authority are recorded as applicable; an allowed unknown must be explicitly represented as unknown, not silently omitted.

The exact field-level schema and SQL types are subject to the subsequent field-model revision and physical design.

### 4.6 Version semantics

- `record_version` changes on each successful record modification according to the entity's record-version rule.
- `state_version` changes only on a successful lifecycle transition.
- A transition that also changes other record fields updates the applicable versions atomically.
- A non-state change does not create a fictitious state transition.
- Version-before/version-after values in the event must match the committed record change.

### 4.7 Schema compatibility

Each event records the schema version under which it was created.

A structural change to the event format requires a new schema version. Old event records are not rewritten. Their original structure and meaning remain interpretable.

A new schema version must not silently reinterpret old values. Any conversion or normalized presentation of old records is a separate, traceable view or transformation; it does not alter the source event. Compatibility must be checked before release. An event that cannot be interpreted safely is held for controlled analysis rather than guessed or rewritten.

---

## 5. Atomicity, immutability and integrity of TASK_EVENT

### 5.1 Atomic registration

For an internal change, the target record update, applicable version increment, TASK_EVENT record and confirmation of registration form one atomic transaction.

The change is not successful if the corresponding authoritative event is not committed. Conversely, an event must not claim a successful change that did not commit.

Where a single transaction changes several fields of one entity, the entity receives one corresponding event/change set for that transaction. Where several entities are changed, each receives its own event; linked events share the appropriate correlation reference and are committed consistently within the atomic group.

### 5.2 Append-only history

TASK_EVENT is append-only:
- ordinary editing or deletion of registered events is prohibited;
- correction is a new event referencing the original event and stating the reason;
- the original event and values remain preserved;
- an integrity violation is separately recorded;
- remediation does not conceal or erase the violation.

### 5.3 Cryptographic integrity

Each event receives an integrity hash. Events for one entity are linked by a hash chain. Independent control anchors preserve checkpoint hashes outside the primary event-history storage so that silent rewriting and recalculation of a complete chain can be detected.

A checkpoint/snapshot identifies the entity, record/schema versions and the last included event and hash. A snapshot is checked against the event history and does not replace it.

### 5.4 Continuous and periodic controls

Integrity controls include:
- validation when each new event is registered;
- periodic review of historical ranges;
- entity-sequence and global-sequence continuity;
- record-version and applicable state-version consistency;
- change-set-to-record consistency;
- hash-chain and independent-anchor verification;
- schema and event-type compatibility;
- cross-reference and dependency checks;
- snapshot integrity and correspondence to the event boundary.

No automatic renumbering, rewriting or inferred completion is allowed to hide a discrepancy.

---

## 6. Event order, identity, time and context

### 6.1 Four time concepts

The design distinguishes:
1. **occurrence time** — when the underlying event/action occurred, if known;
2. **send time** — when a source transmitted the event;
3. **receipt time** — when ORCHESTRA received it into EVENT_INTAKE;
4. **registration time** — when the corresponding TASK_EVENT was committed to the authoritative history.

All stored timestamps use UTC. Unknown occurrence time remains explicitly unknown. Receipt or registration time must not be substituted for occurrence time. Events must not be backdated to make histories appear continuous.

Clock synchronization is controlled; detected clock drift is recorded and considered when interpreting time. A timestamp alone does not prove causation.

### 6.2 Identity and authority traceability

The event record distinguishes, as applicable:
- initiator — who or what requested or triggered the action;
- executor — who or what actually performed it;
- subject/entity affected;
- system or component that carried out the technical step;
- represented identity — the person/system on whose behalf an action was performed;
- authority or permission basis applicable at the time;
- external source and original request/message reference.

Unknown identity is represented as unknown and remains an uncertainty. The current owner or responsible party of an entity must not be substituted for the actual initiator or executor.

### 6.3 Basis and context

The event records the event type and the basis/context for the action:
- applicable rule, procedure or authorization;
- manual reason or instruction;
- related TASK, TASK_OPERATION, DECISION, RESULT_REVIEW, CONFLICT or other relevant record;
- source request/message and its version or hash, where applicable;
- evidence and supporting references.

Automatic actions cite the governing rule/procedure. Manual actions retain their stated reason. A correction references the event it corrects. Missing or insufficient basis is explicitly identified; the system does not invent a justification after the fact.

### 6.4 Correlation, causation and ordering

- `correlation_id` groups records belonging to the same process, incident or control chain.
- A causation reference, where used, identifies a specific preceding event.
- Global sequence records commit order.
- Entity sequence records order within one entity's history.
- Explicit dependencies represent required ordering or prerequisites.
- None of these alone makes every earlier event the cause of every later event.

A single correlation ID may link many events, entities, checks and recovery procedures. Independent incidents receive separate correlation IDs.

---

## 7. Parallel updates and optimistic concurrency

Every write checks the current `record_version` before applying a change and revalidates it before commit where required.

- A version mismatch is a record-version conflict; the attempted update must not overwrite the newer record.
- A record-version conflict is distinct from a semantic conflict between competing facts or decisions.
- Independent entities may be updated independently if no declared dependency or atomic group requires coordination.
- Changes that must remain consistent across entities are committed as an atomic group.
- A retry rechecks versions, authority, dependencies and idempotency; it does not assume the previous attempt failed.
- Incompatible changes are not automatically merged.
- Failed transactions do not create false successful TASK_EVENT entries.
- Conflicting proposals and their evidence are retained for controlled resolution.

The technical implementation of locking, isolation and transaction retries is deferred to physical design.

---

## 8. EVENT_INTAKE, QUEUED_OPERATION and registration flow

### 8.1 EVENT_INTAKE as an independent record

EVENT_INTAKE is created for each received event/message that enters the controlled intake process. It preserves the received source material or a protected reference to it, source identity, source event ID where present, receipt time, correlation data and processing history.

An incoming event is not inserted directly into the authoritative TASK_EVENT history merely because it was received.

One EVENT_INTAKE may lead to several QUEUED_OPERATION records if it contains several independent proposed changes. A single QUEUED_OPERATION may refer to multiple intake records where the common operation and provenance are established. Repeated receipt does not automatically create a second operation.

Each object has its own identity and history. None rewrites the history of the others.

### 8.2 QUEUED_OPERATION

QUEUED_OPERATION records a pending target change, including the target entity and version, source/intake references, initiator, time, idempotency key, required dependencies, processing state and reconciliation/conflict references.

The agreed queue states are:
- `QUEUED`
- `VALIDATING`
- `READY`
- `APPLIED`
- `CONFLICT`
- `REJECTED`
- `CANCELLED`

A queue item is not READY until required dependencies and conditions are confirmed. Immediately before application, the system revalidates:
- target record version;
- authority and permissions;
- dependencies;
- new restrictions or incidents;
- idempotency;
- continued validity of the operation.

The initial dependency set is preserved. Changes to dependencies are recorded as a new version or corrective record, not by rewriting the original basis. Dependency cycles are prohibited.

### 8.3 Waiting, priority and overdue control

The system monitors how long operations remain in QUEUED, VALIDATING or READY. Exceeding an established time limit produces a warning and control review; it does not automatically mean rejection or cancellation.

Priority considers operation type, criticality and impact on integrity. Equal-priority items follow registration order. Urgency does not waive validation, authority or integrity checks. Priority escalation occurs only under a defined rule or an authorized decision.

A READY operation is not indefinitely valid. Its conditions must be checked again immediately before application.

### 8.4 Atomic application

For an internal queued change, the target record update, record-version increment, TASK_EVENT insertion and transition of the queue record to APPLIED/result confirmation must be coordinated atomically as specified by the physical design. No partial success may be represented as complete.

Where the queue operation triggers an external action that cannot share the same transaction, the external-action rules in §11 apply.

### 8.5 Conflicts and failed reconciliation

If a queued operation conflicts with current history:
- both the proposal and the current authoritative state remain preserved;
- the conflict receives its own record and references;
- scope, versions, basis and evidence are recorded;
- no automatic overwrite or silent merge occurs;
- an authorized subject determines the disposition;
- the result is recorded separately.

Queue records and their histories are not deleted to make the queue appear clear.

---

## 9. EVENT_INTAKE validation and processing

### 9.1 Independent validation dimensions

Each intake is assessed across six independent dimensions:
1. structural correctness;
2. completeness;
3. provenance;
4. admissibility;
5. integrity;
6. semantic consistency.

Each check has its own result: `VERIFIED`, `FAILED` or `INCOMPLETE`. The overall admission result is derived from mandatory checks; a critical failure cannot be compensated by a majority of positive checks.

A repeated check creates a new check record/ID. The previous result remains preserved.

### 9.2 Consequences of check results

- A critical FAILED result blocks admission to the authoritative TASK_EVENT history.
- An INCOMPLETE result in a mandatory check suspends admission until resolved.
- Quarantine is used where there is suspicion, a material contradiction or an integrity concern requiring controlled review.
- Limited continuation is permitted only for operations independent of the affected intake/record and explicitly allowed by governing rules.
- A positive majority does not override a critical failure.
- Rejection requires a recorded basis and the required authority; quarantine or suspension is not itself proof that the incoming material is invalid.

### 9.3 Temporary intake processing contour

Each intake receives an immutable intake ID. The temporary contour preserves:
- original/raw received material or protected reference;
- source and source identifiers;
- receipt and source timestamps, where available;
- correlation and related request references;
- validation checks and their versions/results;
- registration attempts and their outcomes;
- restrictions, quarantine and review actions;
- final or currently unresolved processing disposition.

The temporary contour has its own protected history, sequence and integrity controls. It is not a second authoritative history of target entities.

### 9.4 Intake lifecycle, attempt result and processing outcome are separate

The architecture distinguishes four independent dimensions:

1. **EVENT_INTAKE lifecycle** — the stage reached in processing;
2. **check results** — VERIFIED / FAILED / INCOMPLETE for each validation dimension;
3. **registration-attempt result** — PENDING / SUCCEEDED / FAILED / OUTCOME_UNKNOWN;
4. **processing outcome** — the disposition of the intake, separately from its lifecycle and individual attempts.

The following processing outcomes were agreed as labels:
- `REGISTERED` — only after authoritative TASK_EVENT registration is confirmed;
- `REJECTED` — only with a recorded basis and required authority;
- `CANCELLED` — only with a recorded reason and required authority;
- `UNRESOLVED` — no final disposition has been established.

`UNRESOLVED` must not be interpreted as successful completion or as permission to discard the intake. The intake remains under control until its disposition is established or an authorized procedure determines otherwise.

The four-dimension separation is agreed. The exact final lifecycle vocabulary still requires normalization in the subsequent EVENT_INTAKE field model. In particular, the earlier candidate lifecycle label `VALIDATION_FAILED` duplicates the separate check-result dimension; its removal or replacement in the final lifecycle enumeration has not been separately finalized here. It must therefore not be treated as a settled lifecycle change solely on the basis of this consolidation. Likewise, the exact lifecycle transitions and terminality rules require a controlled field-model revision.

### 9.5 Intake versus authoritative history

The intake contour receives, preserves, validates and prepares. TASK_EVENT remains the authoritative history of confirmed registered changes.

Each successfully admitted intake is linked to its corresponding TASK_EVENT record(s). The link is protected and traceable. If a registration confirmation is lost, the intake must not be replayed blindly: the system checks the authoritative history and target record before any retry.

If the intake says registration was confirmed but the main history does not support that conclusion, an integrity incident is recorded and resolved through controlled reconciliation. The original intake and attempt records remain unchanged.

---

## 10. Registration uncertainty and Transition Contract

### 10.1 Registration outcomes

The registration attempt result is one of:
- `PENDING`;
- `SUCCEEDED`;
- `FAILED`;
- `OUTCOME_UNKNOWN`.

The registration processing result is explicitly distinguishable as:
- `REGISTERED`;
- `REGISTRATION_FAILED`;
- `REGISTRATION_OUTCOME_UNKNOWN`.

`REGISTERED` requires confirmation that the relevant TASK_EVENT and target change were committed. An unknown result is neither success nor failure.

### 10.2 REGISTRATION_OUTCOME_UNKNOWN

`REGISTRATION_OUTCOME_UNKNOWN` applies when a registration attempt has begun but its actual result cannot yet be established.

In this condition:
- do not retry blindly;
- do not report success or failure;
- inspect TASK_EVENT, the target record and versions, the original attempt and the independent control log;
- preserve the original attempt ID and correlation;
- link any late confirmation to the original attempt;
- use HOLD while material uncertainty remains unresolved.

A later confirmation does not create a new underlying operation. It resolves the status of the original attempt and is recorded without rewriting its history.

### 10.3 Transition Contract boundary

The established ORCHESTRA Transition Contract remains the authority for lifecycle transitions of the task-management entities. The intake/registration process must use its uncertainty and HOLD principles; it must not create a competing execution or lifecycle engine.

A registration uncertainty must not be converted automatically into FAILED or CANCELLED. Cancellation requires the applicable Transition Contract conditions, including the required certainty that the operation cannot restart, be monitored or resume automatically. External-action uncertainty is treated under the same governing principles.

---

## 11. Internal registration versus external action

### 11.1 Internal change

An internal change is complete only when the target record, its applicable versions, corresponding TASK_EVENT record and registration confirmation are committed atomically.

### 11.2 External action

An external action cannot be treated as part of the same internal database transaction where the external system does not support that transaction boundary.

The controlled sequence is:
1. record the internal intention and its unique operation/attempt reference;
2. validate authority, parameters, constraints and dependencies;
3. send the request with a unique ID and idempotency key;
4. preserve the source request and correlation references;
5. obtain and validate a separate external confirmation;
6. check provenance, authenticity and consistency of the confirmation;
7. record the confirmed result and its relationship to the original intention;
8. separately register any resulting internal entity change through the atomic TASK_EVENT process.

An internal event that records an intention does not prove that the external action occurred. An external confirmation does not, by itself, prove that the corresponding internal change was registered.

### 11.3 Unanswered requests and late confirmation

No response produces an uncertain outcome, not automatic failure. Do not repeat the external action blindly. Preserve the request and its ID, monitor for a late response and correlate that response to the original operation.

Late confirmation is checked for origin and validity and is recorded as a new fact. It does not rewrite the original request or earlier history. Use HOLD where uncertainty remains material.

### 11.4 No second execution mechanism

External execution uses the existing TASK_ATTEMPT / TASK_ATTEMPT_EXECUTION_ITEM model and Transition Contract. This architecture does not create a second execution engine or a parallel lifecycle contract.

---

## 12. Late, duplicate, out-of-order, incomplete and contradictory events

### 12.1 Late events

Preserve occurrence, send, receipt and registration times separately. Link the late event to its original request/operation where evidence supports the relationship. Check current versions and history before admission. Do not rewrite later events or backdate the late event. If the late event changes the interpretation of a prior result, use a correction, review or conflict procedure.

### 12.2 Duplicate and replayed events

Check source event IDs, operation IDs, idempotency keys and established correlations. Redelivery of the same identified event must not create a second independent change or duplicate event.

Identical content alone does not prove that two messages are the same event. If identity is uncertain, preserve the uncertainty and route the material to controlled review. A repeat may be recorded with a reference to the original; it must not cause a duplicate target change. Conflicting versions are preserved rather than overwritten.

### 12.3 Out-of-order events

Receipt order is not assumed to be occurrence order. Preserve all known timestamps and use event IDs, versions and explicit dependencies to assess ordering. Do not reorder the immutable registration history or renumber sequences. Missing or out-of-order sequence information is an integrity issue. Causal reconstruction requires evidence; it must not be inferred solely from timestamps or receipt order.

### 12.4 Contradictory events

Preserve all contradictory records. Independently assess source, authenticity, version, time and relation to the target operation. Do not prefer an event merely because it is newer, more numerous, from a higher-status source or registered later.

A material contradiction may produce an aggregate assessment of CONFLICTING or INCONCLUSIVE and a restriction on affected data. Resolution is a separate controlled decision by an authorized subject. Original events remain immutable; the resolution and its effects are separately recorded.

### 12.5 Incomplete or inadmissible intake

An event that fails mandatory structural, completeness, provenance, admissibility, integrity or semantic checks is not represented as a successful authoritative registration. Where permitted, the original material is retained in the temporary contour for controlled review. Incomplete intake data must not be silently completed with assumptions.

---

## 13. EVIDENCE and end-to-end provenance

### 13.1 EVIDENCE versus TASK_ARTIFACT

TASK_ARTIFACT is a material item: file, document, image, recording or other stored object. EVIDENCE is a governed record asserting that particular material or source supports a particular fact.

One TASK_ARTIFACT may be referenced by multiple EVIDENCE records. One EVIDENCE may refer to several materials when they jointly support the asserted fact. The two concepts are not interchangeable.

### 13.2 EVIDENCE and EVIDENCE_ASSESSMENT

EVIDENCE has its own ID, versions, lifecycle and history. Its registered content is immutable. A correction or clarification is a new version or a new EVIDENCE record when the asserted fact changes; it retains a traceable relationship to the earlier record.

EVIDENCE_ASSESSMENT is a separate record assessing a specific version of EVIDENCE. It identifies criteria, assessor, sources, time and rationale. Its result is one of:
- `VERIFIED`;
- `REJECTED`;
- `INCONCLUSIVE`.

A repeated assessment is a new record; it does not rewrite the previous assessment or the underlying evidence.

### 13.3 EVIDENCE_USAGE

EVIDENCE_USAGE records the use of a specific EVIDENCE version in a specific procedure/entity context. It records the fact being supported, procedure/entity reference, version used, initiator and time of inclusion, applicability and limitations.

The distinctions are:
- EVIDENCE_ASSESSMENT — whether the evidence is credible/valid under its assessment criteria;
- EVIDENCE_USAGE — where and for what assertion the evidence is used;
- applicability — whether the evidence is suitable for that specific assertion and context.

An assessment in one procedure does not automatically transfer to another. A new context requires a separate applicability assessment where necessary. Rejection or restriction in one usage context does not erase other usages.

### 13.4 EVIDENCE lifecycle and restrictions

The agreed lifecycle vocabulary includes:
- `REGISTERED`;
- `UNDER_ASSESSMENT`;
- `AVAILABLE`;
- `RESTRICTED`;
- `WITHDRAWN`;
- `SUPERSEDED`.

AVAILABLE does not mean automatically applicable to every procedure. Restriction, withdrawal and supersession are separately recorded; physical deletion is prohibited in the ordinary process. Existing usages remain preserved and affected procedures are identified for review. Decisions relying on affected evidence are not automatically reversed.

### 13.5 Source and material verification

Source assessment and evidence assessment are distinct. The process considers:
1. whether the source is genuine;
2. whether the source is competent to attest to the particular fact;
3. whether the received material is authentic and intact;
4. whether the material actually supports the asserted fact.

Authority or reputation does not by itself establish the truth of a particular item. Provenance, authenticity, competence, completeness, timeliness, independence and relation to the assertion are assessed.

Source changes, loss of access, ownership changes or compromise are recorded. A compromised source requires identification of the affected time range and related evidence, followed by review of dependent usages and procedures. Prior assessments and decisions are not rewritten.

### 13.6 Evidence provenance chain

The traceable chain is:

`SOURCE → ACQUISITION → TASK_ARTIFACT → EVIDENCE → EVIDENCE_ASSESSMENT → EVIDENCE_USAGE → RESULT_REVIEW / CONFLICT → DECISION → IMPLEMENTATION → VERIFICATION`

Each link has its own identity/history or a governed reference to its owner. Links identify the relevant versions. Missing links, broken references and provenance gaps are recorded; they are not filled by assumption.

### 13.7 EVIDENCE_CONFLICT

Contradictions between evidence records are registered as a separate EVIDENCE_CONFLICT. The original EVIDENCE records remain immutable. The conflict identifies the affected evidence versions, assertions, sources and procedures.

The lifecycle agreed for EVIDENCE_CONFLICT is:
`REGISTERED → UNDER_ANALYSIS → AWAITING_EVIDENCE → READY_FOR_DECISION → RESOLVED → CLOSED`, with `SUSPENDED` and `CANCELLED` as additional controlled states.

RESOLVED means an evidence-based decision has been made. CLOSED means the required follow-up actions have been completed and checked. Lack of additional evidence does not itself resolve a conflict. New evidence after closure may trigger a review; the earlier closure remains in history.

### 13.8 Restriction scope and restoration of trust

When a provenance or integrity issue is found, restriction begins with the damaged or uncertain link. The affected dependent evidence, usages and procedures are identified. Independent records are not blocked without reason. If the scope is not yet known, a temporary restriction may cover the plausible affected area until the scope is established.

After remediation, trust is restored only after:
- the cause is removed or its consequences are resolved;
- the affected link and dependent references are checked;
- evidence is reassessed where required;
- applicability in affected usages is reassessed;
- dependent reviews, conflicts, results and decisions are considered;
- required independent checks are completed.

A VERIFIED check may support a recommendation to lift a restriction; it does not replace an authorized administrative decision. Earlier violations and restrictions remain in the history.

---

## 14. Independent control log

### 14.1 Purpose and boundary

A separate protected append-only control log preserves the activity and results of the temporary and control contours, especially when TASK_EVENT is unavailable or when the integrity of TASK_EVENT itself is being checked.

It records control activity without becoming an alternative authoritative history of the managed entities.

### 14.2 Logical record structure

The agreed logical structure includes:

| Field | Purpose |
|---|---|
| `control_log_record_id` | Permanent unique identifier; never reused |
| `record_sequence` | Monotonic order of records in the control log |
| `record_type` | Controlled kind of control-log record |
| `source_entity_type` | Type of source/control object |
| `source_entity_id` | Identifier of the source/control object |
| `correlation_id` | Link to the incident/process chain, where applicable |
| `recorded_at` | UTC recording time |
| `actor` | Initiator/executor/system identity as applicable |
| `operation_reference` | Reference to the related operation or attempt |
| `payload` | Governed record content |
| `schema_version` | Version of the control-log record structure |
| `integrity_hash` | Hash of this record |
| `previous_record_hash` | Hash link to the preceding record |

`record_version` is deliberately excluded: control-log records are immutable. A correction or clarification is a new record with a reference to the earlier record. A schema change uses a new schema_version; old records remain interpretable. record_sequence is never renumbered.

### 14.3 Protected append-only behavior

The log uses sequential registration, hash chaining and independent hash anchors. Ordinary editing/deletion is prohibited. It has separately controlled access, backup and recovery tests.

The log can contain references to TASK_EVENT records and other entities, but those references do not make it the source of their current state. Its own integrity checks must not depend exclusively on the same log being checked or on TASK_EVENT.

### 14.4 What the control log preserves

As applicable, it records:
- EVENT_INTAKE receipt and processing;
- changes to temporary intake records;
- validation checks and results;
- registration attempts and their outcomes;
- uncertain registration outcomes and late confirmations;
- QUEUED_OPERATION processing and reconciliation;
- integrity checks, deviations and incidents;
- restrictions, recovery procedures and verification;
- backup and restoration test results;
- authorization, actor and correlation references.

### 14.5 Relationship to TASK_EVENT

In normal operation, changes to control entities are also registered through TASK_EVENT when the authoritative mechanism is available, while the independent control log preserves the control evidence required for independent traceability.

If TASK_EVENT is unavailable, the control log continues to record temporary/control activity. This does not authorize an alternative authoritative write path for managed entities. Changes without confirmed TASK_EVENT registration remain unconfirmed.

After TASK_EVENT is restored, the records are reconciled by IDs, versions, sequences, correlation and source references. Missing, duplicate and contradictory entries are identified. Only verified operations are registered or reconciled under controlled authorization. The system must not replay all control-log entries automatically.

The two histories remain distinct and cross-reference each other; neither rewrites the other.

---

## 15. Integrity checks, incidents, restrictions and recovery

### 15.1 Independent integrity checking

An INTEGRITY_CHECK has its own ID and history. Its record identifies:
- the checked entity or range;
- check type and basis;
- time and scope boundaries;
- relevant snapshot and event range;
- versions, sequences and hashes checked;
- deviations found;
- result and resulting restrictions/recommendations.

The initial record of a check must be preservable in an independent control contour so that a failure of TASK_EVENT does not erase the fact that the check occurred. A later TASK_EVENT reference may link the check to the authoritative history.

A check must not modify the data it checks. The checker cannot use the same unverified result stream as the sole proof of its own success. Rechecking creates a new check ID and preserves the earlier result.

### 15.2 Integrity-check results

Each required check direction returns `VERIFIED`, `FAILED` or `INCOMPLETE`. A critical FAILED result or a mandatory INCOMPLETE result prevents the relevant scope from being represented as fully verified.

The six intake validation dimensions in §9 and the broader integrity controls in §5 are separately evaluated. A positive overall label cannot conceal a critical failed check.

### 15.3 Incident and restriction levels

The control model uses:
- `WARNING`;
- `RESTRICTED`;
- `CRITICAL`.

The response is proportional to the affected scope and impact. Level changes are recorded. A downgrade requires cause resolution and the applicable verification. CRITICAL restrictions are not lifted solely on an ORCHESTRA recommendation.

Restrictions apply to the affected scope. A local issue does not automatically block unrelated entities. If the affected scope is unknown, temporary containment may cover the plausible scope until investigation narrows it.

### 15.4 Recovery authority and sequence

Recovery is a separate controlled procedure with its own `recovery_id` and history.

The procedure includes:
1. detection and registration of the incident;
2. identification of the affected scope and last confirmed state;
3. restrictions/blocking appropriate to the scope;
4. selection and verification of an eligible snapshot/backup and unchanged event range;
5. sequential reconstruction with version, sequence and hash checks;
6. preservation of original events and all evidence of the failure;
7. independent verification of the recovered result;
8. authorized confirmation before return to normal operation.

No missing event may be invented. Recovery must not rewrite the original event history. A partial recovery must not be presented as a trusted complete state. A recovery that fails, is interrupted or is cancelled remains recorded; a retry receives a new recovery ID and may reference the earlier procedure.

The agreed recovery outcomes are:
- `COMPLETED` — only after the required verification is VERIFIED;
- `FAILED`;
- `INTERRUPTED`;
- `CANCELLED`.

Only COMPLETED with VERIFIED outcome permits the applicable recovery restriction to be lifted, subject to the required authority.

### 15.5 Scope of blocking

- Independent local recovery may block one entity.
- Recovery involving parent relationships, dependencies or multi-record consistency blocks all affected entities needed to preserve consistency.
- During recovery, ordinary changes to the affected scope are prohibited; reads must carry an explicit recovery/check status.
- Related entities must not be exposed in a contradictory partially recovered state.
- If recovery fails, the scope remains restricted.

### 15.6 Post-recovery verification

Verification covers:
1. correspondence with TASK_EVENT;
2. continuity of record_version and applicable state_version;
3. parent relationships and dependencies;
4. references to supporting data;
5. hashes and independent control anchors.

Results are `VERIFIED`, `VERIFICATION_FAILED` or `VERIFICATION_INCOMPLETE`. Only VERIFIED permits release of the recovery block, with any additional authorization required by the incident level.

Recovery history and integrity-check history are protected control histories. Their records are not inserted into the change set of the entity being recovered or checked. A recovery procedure cannot rewrite its own history; a check cannot modify the history it checks.

---

## 16. Backup, storage failure and deferred operations

### 16.1 Independent backup

The primary event history and independent control log require protected backup in a technically and organizationally independent storage boundary.

Backups include the event records, snapshots, metadata and the integrity information required to validate them. Copies are protected against unnoticed alteration/deletion. Restoration is tested periodically, and test results are recorded separately.

A backup is not proof that its contents are true or complete. It is eligible for recovery only after integrity, completeness, relationship and test-restoration checks.

### 16.2 RPO, RTO and backup schedule

A backup schedule, Recovery Point Objective (RPO) and Recovery Time Objective (RTO) are mandatory technical-design parameters. Their numeric values, intervals and operational thresholds are not fixed by this architectural consolidation; they must be established in technical design and periodically reviewed and tested.

### 16.3 Primary storage failure

If primary storage fails:
- detect and register the incident;
- restrict risky writes and actions;
- establish the last confirmed state;
- determine the likely loss window against RPO;
- select a verified backup;
- restore in an isolated environment;
- verify events, versions, hashes, entity relationships and references;
- identify external actions that may have occurred but are not reflected in the recovered history;
- reconcile those actions without automatic repetition;
- obtain independent verification and authorized return-to-service approval.

Until these checks are complete, the restored data is not treated as a trusted operational source.

### 16.4 No competing write history during outage

If a single consistent sequence of events and versions cannot be guaranteed, the system must not continue normal writes into an alternative store.

A restricted mode is permitted. Unconfirmed operations are suspended or placed in a controlled queue with unique IDs, idempotency and subsequent reconciliation. The independent control log may preserve their receipt and handling, but does not become a second authoritative state history.

### 16.5 Deferred-operation records and reconciliation

Each deferred operation records:
- unique ID;
- target entity and version;
- source request/reference/hash;
- initiator and time;
- idempotency key;
- processing status;
- reconciliation result;
- conflict reference, if any.

Its queue history is protected and append-only. A conflict preserves both the queued proposal and the current authoritative state. Resolution requires analysis and an authorized decision; automatic overwrite is prohibited.

---

## 17. Responsibility, authority and separation of duties

The responsibilities are separated:

| Actor | Responsibility | Prohibited substitution |
|---|---|---|
| Technical mechanism | Receives, validates, sequences, stores, protects and executes authorized technical operations; records outcomes | Does not make discretionary management decisions |
| ORCHESTRA / AI | Detects deviations, analyzes evidence, assesses impact and recommends actions | Does not rewrite history, authorize exceptional recovery or exercise administrative authority |
| Control owner | Oversees the control process and ensures required procedures are addressed | Does not replace independent verification where required |
| Authorized Club actor | Makes decisions requiring Club authority, including exceptional recovery, conflict disposition and release of critical restrictions | Does not erase original records or bypass required evidence |
| Executor | Performs the authorized action and records its result | Does not unilaterally verify its own critical action |
| Independent verifier | Independently checks the required result and records findings | Must not be the sole executor/approver of the same critical action |

Access is separated by purpose: read, register, administer/control and verify. Exceptional access and overrides are logged. No actor is given unlimited ability to change protected history and serve as the sole verifier of that change.

Where independent verification is mandatory but unavailable, the operation cannot be represented as independently verified and ordinary closure is blocked.

---

## 18. Cross-cutting invariants

The following invariants apply across the architecture:

1. Receipt is not execution.
2. Preparation or queueing is not authorization.
3. Authorization is not proof of execution.
4. Execution is not proof of successful internal registration.
5. TASK_EVENT is the authoritative history of confirmed registered changes.
6. The independent control log preserves control evidence but is not an alternative source of entity state.
7. Every managed entity retains its own identity, owner, lifecycle, versions and history.
8. Correlation does not merge ownership or histories.
9. Global sequence, entity sequence, timestamps and causation are different concepts.
10. No event or history is silently edited, deleted, backdated or renumbered.
11. Corrections are new records with references to the original.
12. Uncertainty remains explicit until evidence resolves it.
13. Failed or incomplete checks cannot be hidden by averaging or majority.
14. Late, duplicate, out-of-order and contradictory events are preserved and assessed, not silently normalized.
15. Recovery does not invent missing events or erase the evidence of failure.
16. A backup does not establish truth; a successful restore requires independent validation.
17. ORCHESTRA analyzes and recommends; authorized Club actors decide where authority is required.
18. The executor does not independently verify their own critical work.
19. Physical implementation must preserve these invariants rather than weakening them for convenience.

---

## 19. Open technical-design items and explicit non-decisions

The following items remain for subsequent technical design. Their open status does not invalidate the architectural decisions recorded above:

1. Exact SQL types, table layouts, foreign keys, indexes, constraints and transaction isolation.
2. Final field-level TASK_EVENT model, including the current 27-type managed entity registry defined in §12, the full event applicability matrix, global sequence, actor model, timestamps, schema version and change-set representation.
3. Final EVENT_INTAKE field model and lifecycle enumeration. In particular, the exact disposition of the earlier candidate lifecycle label `VALIDATION_FAILED` requires explicit normalization; this document does not claim that its removal has already been separately approved.
4. Exact terminality and transition rules for the processing outcome `UNRESOLVED`; it is not to be treated as successful closure.
5. Exact field-level model and lifecycle definitions for the independent control log, RECOVERY, INTEGRITY_CHECK, QUEUED_OPERATION and INTEGRITY_INCIDENT.
6. Exact hash algorithm, key/anchor protection, checkpoint cadence and independent-anchor storage.
7. Physical mechanism for atomic global-sequence allocation across multi-entity transactions.
8. Queue time thresholds, retry limits, prioritization parameters and operational escalation intervals.
9. Numeric backup schedule, RPO, RTO and recovery-test frequency.
10. Retention, privacy, lawful deletion exceptions and archival policy.
11. Exact independent-verification criteria and role/competence controls for each risk class.
12. Further synchronization of this architectural result with ORC-001 v0.2.7, Transition Contract v0.2.5, TASK_EVENT field model, documentation inventory and decision log, including verification that all subsequent revisions preserve the agreed 27-type registry and associated history boundaries.

These items must be resolved in the appropriate technical or normative documents. They must not be filled with invented values or treated as already implemented.

---

## 20. Publication and completion boundary

This document consolidates the user-agreed architectural decisions №139–186. Its publication records the architectural result; it does not mean that all related technical models have been updated or that any mechanism has been implemented.

The following remain separate work:
- revise the TASK_EVENT field model to incorporate the expanded registry and later integration decisions;
- produce/align field models for EVENT_INTAKE, the independent control log and supporting control entities;
- reconcile the broader TASK_ATTEMPT and EXECUTION_ITEM model with the currently published technical draft;
- verify and maintain continued alignment with ORC-001 v0.2.7 and Transition Contract v0.2.5 through their respective controlled revision processes where further changes are required;
- synchronize the documentation inventory and decision log;
- complete physical design, implementation, tests, recovery exercises and deployment.

No database, Supabase project, application code, infrastructure or deployment is changed by this document.

---

## 21. Decision coverage index

This index preserves the historical scope of the individual architectural decisions.

Earlier registry milestones, including the 12-type and 13-type stages, are historical. The current authoritative TASK_EVENT managed entity registry contains 27 types as defined in §12.

Historical decision descriptions are retained and must not be interpreted as superseding the current registry.

| Decision | Consolidated coverage |
|---|---|
| №139 | Expanded TASK_EVENT scope; TASK_ARTIFACT explicitly excluded |
| №140 | Event identity, entity sequence, versions, schema version and correlation |
| №141 | Atomic registration and multi-entity event groups |
| №142 | Structured change set and secure handling of secrets |
| №143 | Append-only history, hashes, hash chains and independent anchors |
| №144 | Separation of technical, ORCHESTRA, authorized and verification roles |
| №145 | Continuous/periodic integrity checks and snapshots |
| №146 | WARNING / RESTRICTED / CRITICAL response levels |
| №147 | Authorized recovery and controlled restoration |
| №148 | Independent backups and tested restoration |
| №149 | Recovery after primary-storage failure |
| №150 | Controlled queueing while TASK_EVENT is unavailable |
| №151 | Separate control histories and non-recursive checking |
| №152 | 12-type control/core/evidence registry |
| №153 | Governed, versioned entity-type registry |
| №154 | Event schema compatibility |
| №155 | Entity-owned lifecycle; TASK_EVENT does not create a common lifecycle |
| №156 | Entity sequence, global order, correlation and dependencies |
| №157 | Parallel updates and optimistic concurrency |
| №158 | Occurrence, send, receipt and registration time |
| №159 | Initiator, executor, represented identity and authority |
| №160 | Event basis, reason and context |
| №161 | Centralized event classification |
| №162 | Mandatory and conditional event content |
| №163 | Late events |
| №164 | Duplicate and replayed events |
| №165 | Out-of-order events |
| №166 | Contradictory events |
| №167 | Completeness and admissibility checks |
| №168 | Temporary intake processing contour |
| №169 | Independent TASK_EVENT verification |
| №170 | Global commit sequence |
| №171 | Independent validation outcomes |
| №172 | EVENT_INTAKE lifecycle and history |
| №173 | Intake versus authoritative TASK_EVENT |
| №174 | Registration-attempt records and uncertainty |
| №175 | Intake processing completion and controlled reopening |
| №176 | EVENT_INTAKE / QUEUED_OPERATION / TASK_EVENT separation |
| №177 | Independent control log |
| №178 | Validation-result matrix and consequences |
| №179 | REGISTRATION_OUTCOME_UNKNOWN and Transition Contract alignment |
| №180 | EVENT_INTAKE added as the 13th registry type |
| №181 | Independent control-log logical structure |
| №182 | Four separate intake dimensions |
| №183 | Internal atomic registration versus external action |
| №184 | Processing outcome separated from lifecycle and checks |
| №185 | Reconciliation between TASK_EVENT and independent control log |
| №186 | Immutable control-log record and schema versioning |

---

## 22. Revision history

| Version | Date | Status | Changes |
|---|---|---|---|
| 0.1.0 | 2026-12-19 | USER-AGREED ARCHITECTURAL RESULT — CONSOLIDATED | First consolidated publication of decisions №139–186; records open technical items and pending synchronization with normative and field-model documents. |


---

## 12. User-agreed amendment — managed entity registry expanded to 27 types

**Amendment date:** 2026-12-19  
**Supersedes:** Earlier 13-type and subsequent 25-type registry counts where they conflict with this section.  
**Related consolidated amendment:** GY-GY_ORCHESTRA_ORC001_V024_ARCHITECTURAL_AMENDMENT.md v0.1.0.

The TASK_EVENT managed entity registry is now 27 types:

1. TASK
2. TASK_STAGE
3. TASK_OPERATION
4. TASK_ATTEMPT
5. TASK_ATTEMPT_EXECUTION_ITEM
6. EVIDENCE
7. EVIDENCE_ASSESSMENT
8. EVIDENCE_USAGE
9. EVIDENCE_CONFLICT
10. RECOVERY
11. INTEGRITY_CHECK
12. QUEUED_OPERATION
13. INTEGRITY_INCIDENT
14. EVENT_INTAKE
15. RESOURCE_ASSIGNMENT
16. RESULT_REVIEW
17. CONFLICT
18. DECISION
19. IMPLEMENTATION
20. IMPLEMENTATION_ATTEMPT
21. VERIFICATION
22. RESOLUTION_CHAIN
23. DECISION_REOPENING
24. TASK_DELIVERY
25. TASK_FEEDBACK
26. TASK_DELIVERY_ATTEMPT
27. TASK_DELIVERY_CONFIRMATION

TASK_ARTIFACT remains outside the TASK_EVENT entity registry and retains its specialized artifact/storage history. RECOVERY HISTORY and INTEGRITY CHECK HISTORY are not additional entity types. The independent control log is not an alternative entity-state history.

## 13. Additional delivery event catalogue

TASK_DELIVERY domain events:
- DELIVERY_PREPARED
- DELIVERY_DISPATCHED
- DELIVERY_IN_TRANSIT
- DELIVERY_RECEIVED
- DELIVERY_ACKNOWLEDGED
- DELIVERY_FAILED
- DELIVERY_OUTCOME_UNKNOWN
- DELIVERY_CANCELLED
- DELIVERY_ROUTE_CHANGED
- DELIVERY_MANIFEST_AMENDED

TASK_DELIVERY_ATTEMPT domain events:
- DELIVERY_ATTEMPT_DISPATCHED
- DELIVERY_ATTEMPT_IN_TRANSIT
- DELIVERY_ATTEMPT_DELIVERED
- DELIVERY_ATTEMPT_FAILED
- DELIVERY_ATTEMPT_OUTCOME_UNKNOWN
- DELIVERY_ATTEMPT_CANCELLED

TASK_DELIVERY_CONFIRMATION domain events:
- DELIVERY_CONFIRMATION_VALIDATION_STARTED
- DELIVERY_CONFIRMATION_VALIDATED
- DELIVERY_CONFIRMATION_REJECTED
- DELIVERY_CONFIRMATION_DISPUTED
- DELIVERY_CONFIRMATION_WITHDRAWN

Initial registration of each record uses ENTITY_REGISTERED. Do not create a duplicate domain-specific registration event for the same fact. A domain event that already describes a lifecycle transition includes the state change in its change_set; do not emit a duplicate STATE_TRANSITIONED for the same transition.

## 14. Delivery event application rules

1. TASK_DELIVERY owns the aggregate delivery lifecycle, initial manifest and overall delivery result.
2. TASK_DELIVERY_ATTEMPT owns one concrete send attempt and its outcome.
3. TASK_DELIVERY_CONFIRMATION owns one external confirmation and its provenance/validation lifecycle.
4. A single event identifies one changed entity. When a single internal transaction changes multiple delivery records, each receives its own event and all events share transaction_id.
5. A confirmation merely registered does not establish delivery. Only a validated, applicable confirmation or other sufficient evidence may support the corresponding item/attempt/aggregate result.
6. Partial receipt does not establish overall DELIVERED or ACKNOWLEDGED for the mandatory manifest scope.
7. Failure of one attempt does not automatically fail TASK_DELIVERY.
8. Late confirmation is registered as a new record/event linked to the original delivery and attempt. It does not rewrite prior events.
9. Contradictory confirmations are preserved; recency, count or source authority alone does not resolve them.
10. Substantive acceptance is performed through VERIFICATION, not a separate TASK_DELIVERY_ACCEPTANCE entity or delivery lifecycle state.
11. Archiving does not delete history or prohibit late confirmation intake; the physical archival intake mechanism remains a technical-design question.

## 15. Versioning and change-set alignment

The expanded registry follows the common event record and version rules:
- record_version BIGINT increments once per successful transaction changing the entity.
- state_version BIGINT increments only on lifecycle transition.
- schema_version belongs to the entity record.
- event_schema_version belongs to the TASK_EVENT record.
- event_catalog_version identifies the catalogue of event types, combinations and conditions.

These are independent version dimensions. The common event record includes the agreed 24 logical fields. Required/conditional rules and genesis handling for previous_entity_event_hash are specified in the corresponding TASK_EVENT field model and remain subject to technical closure where noted.

This amendment changes the agreed architectural catalogue. It does not imply that field models, SQL schemas, code or Supabase have already been updated or deployed.
