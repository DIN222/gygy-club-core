# GY-GY ORCHESTRA — CAPABILITY SPECIFICATION

**ID:** `SFW-001`  
**Name:** `FILE_CREATION`  
**Category:** `SOFTWARE`  
**Domain:** `SOFTWARE / FILE`  
**Qualification:** `ATOMIC`  
**Version:** `2.5.0`  
**Date:** `2026-12-05`  
**Status:** `DRAFT — QUALIFICATION, BOUNDARIES, RESULT/ERROR CONTRACTS, AUTHORITY, RISK GOVERNANCE, REVIEWER HANDOFF AND EVIDENCE ASSESSMENT PRINCIPLES CONFIRMED`

> The user has explicitly confirmed the ATOMIC qualification and the functional boundaries recorded in this version. This confirms the qualification and boundary decision for SFW-001; it does not by itself approve every specification detail or authorize implementation. The document remains DRAFT pending closure of the concrete artifact-reference resolution contract, detailed serialization and remaining specification checks.

---

## 1. Purpose

Создание нового цифрового файлового объекта из переданного содержимого и заданных технических параметров. Capability отвечает за получение сформированного содержимого в виде файла, но не за интеллектуальное создание самого содержимого, его долговременное хранение или последующую публикацию.

## 2. Functional scope

1. Создание нового файла из предоставленного содержимого или результата другой capability.
2. Создание файлов заданного поддерживаемого формата и технического представления.
3. Применение обязательных технических параметров файла: кодировка, MIME/type, структура контейнера и необходимые служебные метаданные.
4. Создание временного или подготовленного к передаче файлового объекта.
5. Возврат результата создания, технического статуса и идентификатора/ссылки на созданный объект в пределах контракта исполнителя.

## 3. Inputs

- Содержимое или структурированный объект, который требуется материализовать в файл.
- Целевой формат и технические параметры.
- Необходимые метаданные и ограничения создания.

## 4. Outputs

- Созданный файловый объект или поток/представление файла.
- Технический результат и сведения об ошибках.

## 5. Qualification review

The `ATOMIC` qualification for SFW-001 was explicitly confirmed by the user on 2026-12-05. Qualification is independent of resource availability, executor type, execution route and ORCHESTRA task lifecycle.

Qualification concerns the capability's functional composition. It is independent of resource availability, executor type, execution route and ORCHESTRA task lifecycle.

## 6. Boundaries and exclusions

- Генерация интеллектуального, литературного, аналитического или иного содержимого — соответствующие INT capabilities.
- Формирование структурированного документа — SFW-009 DOCUMENT_GENERATION.
- Преобразование существующего файла между форматами — SFW-002 FILE_CONVERSION.
- Проверка технической корректности — SFW-003 FILE_VALIDATION.
- Долговременное хранение, чтение, обновление и удаление файлов — SFW-004 FILE_STORAGE.
- Публикация, передача прав, согласование или управление доступом.

### 6.1 Boundary statement

SFW-001 создаёт файловый объект. SFW-004 управляет его хранением и жизненным циклом после создания. SFW-009 формирует структуру документа, а SFW-001 может материализовать готовый документ в DOCX/PDF/HTML и другом поддерживаемом формате.

## 7. Relationship with GY-GY ORCHESTRA

ORCHESTRA identifies the required capability, checks constraints and permissions, selects an eligible resource/binding, creates and manages TASK/ATTEMPT lifecycle under the applicable Transition Contract, and returns the result to the requesting workflow.

This capability performs only the operation described in this specification. It does not own provider selection, resource registry, capability registry, task decomposition, execution planning, global queues or TASK/ATTEMPT lifecycle.

## 8. Open points

- Specify the concrete resolver request/response and validity/availability reporting, preserving the distinction between the logical reference's validity and any temporary access mechanism's lifetime, without making SFW-001 responsible for downstream retention.
- Recheck the specification against any later changes to the authoritative catalogue or neighboring capability contracts.

## 9. Approval and change control

**Current status:** DRAFT — qualification, boundaries and core artifact-reference/access-abstraction principles confirmed; concrete resolver and serialization contracts remain open.  
**User decision:** ATOMIC qualification and the boundaries in §6 confirmed on 2026-12-05.  
**Architectural approval:** not asserted for the complete specification.  
**Implementation status:** not specified; this document does not authorize or claim implementation.


## 10. Confirmed user decisions

- **2026-12-05:** The user confirmed `ATOMIC` qualification for `SFW-001 FILE_CREATION` and accepted the stated boundary separation from `SFW-002 FILE_CONVERSION`, `SFW-003 FILE_VALIDATION`, `SFW-004 FILE_STORAGE` and `SFW-009 DOCUMENT_GENERATION`.
- **2026-12-05:** The user confirmed that the execution result must expose a unified `artifact_ref` for the created file object, independent of the underlying transfer/representation mechanism (local file, temporary object, cloud storage or stream). SFW-001 does not thereby assume responsibility for downstream retention or continued availability.
- **2026-12-05:** The user confirmed the minimum successful-result contract: `status` and `artifact_ref` are mandatory when `status = SUCCESS`; `file_name`, `media_type`, `format`, `size_bytes` and `checksum` are conditional fields included when applicable and reliably known; `warnings` is a diagnostic field and may be present when non-blocking warnings exist. Missing optional fields do not invalidate a successful result.
- The detailed error taxonomy is now confirmed by the user; the complete specification and implementation remain unapproved.

## 11. Artifact reference contract — confirmed principle

The executor returns a unified `artifact_ref` identifying or referencing the created file object. ORCHESTRA consumes this abstraction without depending on whether the underlying representation is a local file, temporary object, cloud-stored object or stream. The concrete reference scheme and resolution contract remain to be specified.

`SFW-001` is responsible for file creation and returning the reference. It is not responsible for downstream storage policy, retention period or continued availability after responsibility passes to the relevant storage/lifecycle mechanism. The precise result metadata serialization and reference-resolution contract remain open and must not be treated as approved merely because the `artifact_ref` principle is confirmed.


## 12. Minimum successful-result contract — confirmed

When creation succeeds, the result must contain:

| Field | Requirement | Meaning |
|---|---|---|
| `status` | Mandatory | `SUCCESS` |
| `artifact_ref` | Mandatory | Unified reference to the created file object |
| `file_name` | Conditional | Included when the object has a name |
| `media_type` | Conditional | Included when reliably determined |
| `format` | Conditional | Included when reliably determined |
| `size_bytes` | Conditional | Included when the size is reliably known |
| `checksum` | Conditional | Included when calculated |
| `warnings` | Diagnostic / optional | Non-blocking warnings; absence is valid |

Only `status` and `artifact_ref` are universally mandatory for a successful result. An absent conditional or diagnostic field does not convert success into failure. This decision defines the minimum result-field requirements; it does not yet define the exact serialization, checksum algorithm or reference-resolution protocol.


## 13. Error taxonomy — confirmed

The user confirmed the following error codes for failures within the responsibility of SFW-001:

| Error code | Meaning |
|---|---|
| `INVALID_INPUT` | Input content, structure or required creation parameters are invalid or incomplete |
| `UNSUPPORTED_FORMAT` | The requested output format or required technical representation is not supported by the selected executor |
| `CREATION_FAILED` | The file object could not be created despite valid input and supported parameters |
| `RESOURCE_LIMIT_EXCEEDED` | A resource or execution limit required for creation was exceeded |
| `INTERNAL_ERROR` | An unexpected internal executor error prevented creation |

### 13.1 Responsibility boundary for downstream failures

Errors in subsequent conversion, validation, transfer, storage, reading, updating or deletion are not reclassified as SFW-001 creation failures. They belong to the capability/operation responsible for that subsequent action. If SFW-001 reports successful creation, a later downstream failure does not retroactively change that creation result to `CREATION_FAILED`; the later operation must have its own result and history record.

This taxonomy and responsibility boundary are user-confirmed. Exact error payload serialization, retryability metadata and mapping of provider-specific errors remain open for later contract design.


## 14. Artifact reference opacity and resolution boundary — confirmed principle

**User decision:** The user confirmed that `artifact_ref` is an opaque logical identifier/reference to a file object. ORCHESTRA does not parse or interpret the reference's internal structure and passes it to a dedicated reference-resolution mechanism (`resolver`) without independently interpreting it.

The reference is an abstraction, not a physical path or a declaration of where the object is stored. Its internal representation must not create a dependency in ORCHESTRA on local paths, temporary-object details, cloud-provider identifiers or stream implementation details.

**Authorization boundary:** Possession of an `artifact_ref` does not itself grant permission to access the referenced object. Access authorization is a separate check and must not be inferred from the reference.

**Still open:** The resolver's interface and result contract, reference validity/expiry semantics, access-check integration, and exact serialization. These details require separate decisions. This principle does not approve an implementation or assign downstream retention responsibility to SFW-001.


## 15. Resolver access interface — confirmed principle

**User decision:** The resolver provides an abstract access mechanism for the referenced file object; it does not expose the object's physical path to ORCHESTRA. Depending on the object type and requested operation, this mechanism may be a temporary descriptor or an interface for reading/transferring the object.

ORCHESTRA must use the abstract access mechanism without depending on local filesystem paths, cloud-provider-specific storage identifiers or transport implementation details.

**Still open:** The concrete resolver request/response schema, descriptor/interface types, supported operations, lifetime and cleanup semantics, error model, and integration of authorization checks. This principle does not define a storage/retention policy and does not authorize implementation.


## 16. Logical reference validity and temporary access lifetime — confirmed distinction

**User decision (2026-12-05):** The logical artifact_ref and the temporary access mechanism returned by the resolver are separate concepts with potentially independent validity periods.

- artifact_ref identifies/references the logical file object. Its validity period is not required to equal the lifetime of any access descriptor or access session.
- A temporary access descriptor or equivalent mechanism may expire after a limited period. Expiry of that mechanism may require ORCHESTRA to request a fresh access mechanism from the resolver.
- Expiry of a temporary access mechanism does not, by itself, mean that the underlying object has been deleted, that its retention period has ended, or that the logical artifact_ref is invalid.
- Object existence, retention/deletion, logical-reference validity, authorization and temporary access-mechanism validity are distinct conditions. They must not be inferred from one another.

**Still open:** The concrete rules for determining/reporting logical-reference validity, object existence and retention; resolver renewal/reacquisition behavior; descriptor lifetime, revocation and cleanup; and exact request/response serialization. This decision confirms the conceptual separation only. It does not define implementation details or authorize implementation.


## 17. Resolver result: independent state dimensions — confirmed conceptual model

**User decision (2026-12-05):** Resolver reporting must distinguish three independent dimensions. The following names and values are the agreed conceptual vocabulary; the complete wire schema and transition rules remain open.

### 17.1 Object state (`object_status`)

- `EXISTS` — the object is confirmed to exist.
- `NOT_FOUND` — the object was not found.
- `UNKNOWN` — the resolver cannot reliably determine the object's state.

### 17.2 Authorization result (`access_status`)

- `GRANTED` — the requested access is authorized.
- `DENIED` — the requested access is not authorized.
- `NOT_CHECKED` — authorization has not been checked in this resolver operation.
- `UNAVAILABLE` — the authorization check could not currently be completed.

### 17.3 Access mechanism state (`access_mechanism_status`)

- `AVAILABLE` — an access mechanism has been issued and is currently usable.
- `EXPIRED` — the temporary access mechanism has expired.
- `REVOKED` — the access mechanism has been revoked.
- `NOT_ISSUED` — no access mechanism has been issued.

### 17.4 Security and interpretation rule

The three dimensions must not be collapsed into one status or inferred from one another. In particular, possession of `artifact_ref` does not imply authorization, and an expired/revoked/not-issued access mechanism does not by itself establish object deletion or logical-reference invalidity.

Where security policy prohibits disclosure of object existence to the requesting party, the resolver must not expose `EXISTS` or `NOT_FOUND` to that party. It must return a non-disclosing result, represented at this conceptual level as `object_status = UNKNOWN`, together with the applicable access result. The exact external response and anti-enumeration behavior remain to be specified.

**Still open:** Exact request/response schema; which operations perform authorization checks; whether status dimensions are returned together or selectively; status freshness and caching; error mapping; non-disclosing response behavior; and rules for issuing, renewing and revoking access mechanisms. This decision approves the conceptual separation and vocabulary only, not a production protocol or implementation.


## 18. Authorization-check timing and operation scope — confirmed architectural principle

**User decision (2026-12-05):** Authorization is not a one-time permission granted indefinitely by issuing a temporary access mechanism. Resolver/access control must apply checks at the relevant stages:

1. **Access-mechanism issuance:** before issuing a descriptor or equivalent mechanism, check whether providing the requested mechanism is permitted for the requesting party and stated purpose/scope.
2. **Operation execution:** when an operation is actually performed, check authorization for that specific operation. Permission to read does not imply permission to update or delete.
3. **Long-running operations:** apply additional checks at policy-defined control points where authorization may have changed during execution.
4. **Revocation or changed authorization:** prevent new operations that are no longer authorized. Treatment of an operation already in progress must follow separately defined safe completion, interruption or cancellation rules; see §19.

A descriptor/access mechanism establishes a technical means of access; it does not itself constitute an unlimited or permanent authorization. The authorization decision remains distinct from the existence of `artifact_ref`, object state and the validity of the access mechanism.

**Still open:** The authority/source of authorization policy; exact subject, purpose and operation attributes; policy-defined recheck points; revocation propagation and latency; treatment of in-flight operations; audit evidence and denial/error mapping; and how Resolver coordinates with the operation executor. This decision confirms the architectural principle only. It does not define implementation details or authorize implementation.


## 19. Handling operations already in progress after authorization revocation — confirmed architectural principle

**User decision (2026-12-05):** The user selected a risk- and operation-sensitive approach. Revocation of authorization must not cause unconditional interruption of every in-flight operation, nor grant every already-started operation an automatic right to finish. The treatment depends on the operation type, its current state, reversibility, potential harm and the consequences of continuation versus interruption.

Agreed principles:

1. **Block new unauthorized work:** after relevant authorization is revoked or changed, do not initiate a new operation that is no longer permitted.
2. **Assess the in-flight operation:** determine its operation type, current execution state, reversibility, potential impact, and the risks of both continuing and interrupting it.
3. **Permit safe completion only when justified:** an already-running operation may be allowed to complete only where the applicable policy permits it and the assessed continuation is safe.
4. **Interrupt or contain unsafe work:** stop, cancel or move an operation into a controlled state when continuation presents unacceptable risk or violates the applicable policy. Interruption itself must be handled safely, accounting for partial effects and consistency.
5. **Do not guess under uncertainty:** if the system cannot reliably determine a safe course, place the operation into a controlled uncertain/held state, prevent automatic continuation or restart, and require the applicable authorized decision or recovery procedure.

This principle does not itself define a universal priority matrix, exact risk thresholds, cancellation mechanics, compensation/rollback behavior or the authority permitted to decide exceptions. Those require separate policy and execution-contract design. It does not override the ORCHESTRA TASK/ATTEMPT lifecycle defined by the approved Transition Contract; the detailed mapping to those states remains to be specified.

**Still open:** Operation classes and risk tiers; criteria for safe completion versus interruption; safe-stop and partial-effect handling; deadlines and escalation; state mapping and event recording; behavior when revocation arrives during an irreversible external action. This decision confirms the risk-sensitive architectural principle only. It does not approve a complete SFW-001 specification or authorize implementation.


## 20. Authority separation for authorization-revocation exceptions

The following authority boundary is confirmed as an architectural principle:

### OFFICE — administrative authority
- Defines the applicable exception policy and the limits within which exceptions may be considered.
- Makes administrative exception decisions within its established competence.
- Authorizes or prohibits exceptions only where the applicable policy permits such a decision.
- Assigns responsible persons or roles to resolve disputes and cases requiring an authorized decision.
- Retains administrative authority; ORCHESTRA does not override or replace OFFICE decisions.

### ORCHESTRA — technical protection and orchestration authority
- Detects authorization revocation or change and assesses the technical state, operation type, reversibility and consequences.
- Prevents initiation of new operations that are no longer authorized.
- Recommends safe completion, interruption/cancellation/containment, or a controlled hold, with recorded reasons.
- Executes or coordinates only actions permitted by applicable policy and authorized decisions.
- Records the detected change, technical assessment, decision source, rationale, actions and outcome.
- Does not grant itself administrative exception authority and cannot override OFFICE.

### Executor — execution responsibility
- Performs the authorized operation and reports its actual state, results, errors and partial effects.
- Applies the permitted stop, containment or completion instruction.
- Does not infer administrative authorization from technical access and does not make administrative exception decisions.

### Immediate protective intervention
Where an immediate safety threat or unacceptable technical danger is present, ORCHESTRA may pause, contain or otherwise technically prevent dangerous continuation without waiting for an OFFICE decision. This is a protective intervention only: it does not authorize resumption. Resumption requires the applicable policy conditions and an authorized decision where one is required.

**Confirmed principle:** OFFICE holds administrative authority for exceptional decisions; ORCHESTRA holds technical authority to prevent dangerous continuation, maintain a controlled hold and coordinate execution of permitted decisions; the executor performs authorized actions and reports their actual effects.

This section establishes an authority boundary, not a complete exception workflow. Detailed policy, role mapping, escalation, decision records, risk thresholds, stop/rollback mechanics and TASK/ATTEMPT mapping remain to be specified. SFW-001 remains DRAFT. No implementation is authorized by this decision.


## 21. Risk-assessment dimensions for in-flight operations after authorization revocation

The user confirmed that ORCHESTRA's assessment of an in-flight operation affected by authorization revocation must consider the following seven dimensions:

1. **Safety:** whether continuation may harm a person, the environment or a system.
2. **Reversibility:** whether completed or ongoing effects can be undone, compensated for or safely contained.
3. **External consequences:** whether the operation affects external services, people, organizations or systems.
4. **Data integrity:** risk of data loss, corruption, inconsistency or partial writes.
5. **Confidentiality:** risk of unauthorized disclosure, exposure or onward transfer of information.
6. **Financial consequences:** costs, payments, commitments, liabilities or other economic effects.
7. **Execution state:** current progress, active sub-operations, completed steps and whether a safe interruption point exists.

These are mandatory assessment dimensions, not a single aggregate score. Additional criteria may be introduced for particular operation types or domains.

### Decision outcomes

The assessment supports three technical outcomes:
- **CONTINUE:** permit safe completion only when continuation is assessed as safe and allowed by applicable policy and authorization.
- **STOP / CONTAIN:** interrupt, cancel or contain work when continuation presents unacceptable risk; handle partial effects and consistency safely.
- **HOLD:** when information is insufficient or no safe course can be reliably determined, maintain a controlled hold. Uncertainty is not permission to continue; automatic continuation or restart is prohibited.

### Treatment of completed and partial work

The assessment must distinguish completed work from work still in progress and identify:
- completed steps and effects;
- active or pending work;
- changes already made and partial effects;
- results that can safely be retained;
- effects requiring compensation, reversal, isolation or other containment.

Revocation does not automatically erase or invalidate results that were validly produced before revocation. Their retention, use or transfer remains subject to applicable policy and authorization. This principle does not authorize onward disclosure or new use.

### Scope and remaining specification

The seven dimensions are mandatory baseline dimensions. They do not define numeric weights, a universal risk score, fixed thresholds or a universal priority order. Domain-specific additions, evaluation method, evidence requirements, decision thresholds, escalation and the detailed mapping to TASK/ATTEMPT remain open. SFW-001 remains DRAFT; this decision does not authorize implementation.


## 22. Non-compensatory risk assessment and severity scale

The user confirmed the following assessment principle: risk dimensions must not be collapsed into a single arithmetic sum in which a low risk in one dimension can compensate for a severe risk in another. The most severe identified risk constrains the permissible course of action.

Each applicable risk dimension is assessed independently using this qualitative scale:

- **LOW** — limited impact; ordinary safeguards are sufficient.
- **MODERATE** — meaningful but controlled impact; defined safeguards and monitoring are required.
- **HIGH** — substantial potential impact; continuation requires specific safeguards and an applicable policy basis, and may require an authorized decision.
- **CRITICAL** — unacceptable potential impact under the applicable policy; continuation must not proceed while the critical condition remains. Stop or containment is required where safe and feasible.
- **UNKNOWN** — available evidence is insufficient to determine the level reliably.

The overall assessment is not an average or sum. The highest applicable severity sets the risk boundary; a lower rating in another dimension cannot cancel it. The result must preserve the individual dimension ratings and their evidence/reasons, rather than reporting only a single overall label.

**UNKNOWN is not LOW.** Where an unknown dimension could materially change the safe course of action, ORCHESTRA must use HOLD until adequate evidence or an authorized policy-based resolution is available. If an immediate danger is already apparent, protective STOP / CONTAIN takes precedence over waiting for further assessment.

This scale establishes qualitative categories only. Numeric thresholds, domain-specific definitions/examples, evidence quality/confidence, rules for aggregating multiple simultaneous risks, and the exact mapping from severity to authorization/decision authority remain open. A HIGH or CRITICAL rating does not itself confer administrative decision authority on ORCHESTRA; OFFICE retains the authority boundary recorded in §20. SFW-001 remains DRAFT; no implementation is authorized.


## 23. Risk assessment authorship, evidence and review

The user confirmed the following responsibility model for assigning and reviewing risk ratings:

1. **Evidence collection:** ORCHESTRA gathers available facts, technical state, relevant policy inputs and supporting evidence for each applicable risk dimension.
2. **Preliminary assessment:** ORCHESTRA produces a preliminary rating for each dimension (LOW, MODERATE, HIGH, CRITICAL or UNKNOWN), with reasons and evidence references where available.
3. **Insufficient evidence:** ORCHESTRA assigns UNKNOWN when the evidence is insufficient for a reliable rating. It must not guess, silently default to LOW or conceal uncertainty.
4. **Review and escalation:** Critical, disputed or otherwise policy-designated cases are subject to review by an authorized person or an applicable OFFICE-defined rule. The exact triggers, roles and review procedure remain to be specified.
5. **History and traceability:** Ratings, evidence, reasons, assessor/source, review outcomes, overrides or adjustments, and subsequent changes must be recorded in the operation history. Earlier assessments must remain traceable; a new assessment supplements rather than silently erases the prior one.

ORCHESTRA's preliminary assessment is a technical assessment, not an administrative exception decision. Review or confirmation by an authorized person/rule does not transfer OFFICE's administrative authority to ORCHESTRA. Any override or adjustment must identify its authorized source and rationale.

The detailed evidence schema, confidence/provenance model, reviewer roles, mandatory review triggers, response deadlines, disagreement handling and mapping to TASK/ATTEMPT events remain open. SFW-001 remains DRAFT; this decision does not authorize implementation.


## 24. Disagreement between ORCHESTRA assessment and authorized human assessment

When ORCHESTRA's preliminary risk assessment differs from an assessment or decision made by an authorized person, the system must not silently replace one assessment with the other.

The record must preserve, separately:
- ORCHESTRA's original assessment, dimension ratings, evidence and rationale;
- the human assessment, identity/role or verifiable authority reference, dimension ratings (where supplied), evidence and rationale;
- the exact dimensions and points of disagreement;
- any additional evidence or clarification obtained;
- the final decision, its source and authority basis under OFFICE policy;
- the resulting operational action and outcome.

A human review or decision may resolve an administrative or policy question only within the reviewer's assigned authority and applicable OFFICE policy. The fact that a person disagrees with ORCHESTRA does not itself establish authority to approve an exception.

ORCHESTRA must retain its technical assessment and must not present the disagreement as consensus. Where the final authorized decision permits an action, ORCHESTRA may coordinate it only if the action is also technically safe and permitted by applicable policy. A protective STOP / CONTAIN imposed because of an immediate safety threat or unacceptable technical danger remains in effect until the relevant safety condition is resolved and resumption is permitted under the applicable policy and authority. Administrative approval alone does not erase the technical risk finding or automatically release a protective hold.

If authority, evidence or the resolution remains unclear, the operation stays in HOLD; no automatic continuation or restart is permitted.

The detailed dispute workflow, authority verification, required record fields, deadlines, escalation path and mapping to TASK/ATTEMPT remain open. SFW-001 remains DRAFT; this decision does not authorize implementation.


## 25. Event-triggered reassessment of operational risk

A risk assessment is not considered permanently valid for the entire lifetime of an operation. ORCHESTRA must reassess risk when a material event can change the operation's risk profile.

Mandatory reassessment triggers are:
1. a change to authorization, permission or applicable policy relevant to the operation;
2. receipt of new facts or evidence that may affect one or more risk dimensions;
3. a material change in the operation's execution state;
4. transition to a new operational stage;
5. an error, unexpected result, partial effect or other unplanned event;
6. immediately before an irreversible action or an action with external consequences.

The reassessment must identify the triggering event, the time/context, the dimensions reviewed, the updated ratings and supporting evidence, the rationale for any change, and the resulting decision/action. Earlier assessments must remain available in the history; a new assessment supplements rather than silently overwrites them.

The reassessment may be limited to affected dimensions where there is a reasoned basis for doing so. It must cover all dimensions that may reasonably be affected by the event. An unresolved material uncertainty remains UNKNOWN and is handled under the established HOLD / STOP / CONTAIN rules; it must not be silently treated as LOW.

Before an irreversible or externally consequential action, ORCHESTRA must confirm that the latest assessment remains applicable and that the action is authorized and technically safe. A material change after that check requires reassessment before proceeding.

The detailed event schema, thresholds for materiality, monitoring cadence for long-running operations, and TASK/ATTEMPT event mapping remain open. This principle does not define a fixed time-based review interval. SFW-001 remains DRAFT; no implementation is authorized.


## 26. Authorized initiators of an unscheduled risk reassessment

An unscheduled risk reassessment may be initiated by any of the following source classes:
1. **ORCHESTRA** — when it detects a material change, new evidence, an error or another risk-relevant condition;
2. **the operation executor** — when it reports an error, changed execution state, partial effect or potential danger;
3. **OFFICE** — when it initiates a review within its administrative and governance responsibilities;
4. **an external system signal** — when another system or technical monitoring mechanism reports a potentially risk-relevant event.

Initiating a reassessment is not the same as determining its result or authorizing an exception. The origin of a signal does not, by itself, establish that the signal is true, grant administrative authority, or authorize continuation of the operation.

ORCHESTRA must assess the relevance of the received information under the event-triggered reassessment principle and preserve the source of the trigger in the operation history. External signals are inputs to assessment, not instructions that automatically override policy or safety controls.

The existing division of authority remains unchanged: OFFICE retains administrative and policy authority within its competence; ORCHESTRA performs technical assessment and coordination; the executor reports and performs operational work within authorization. Protective STOP / CONTAIN and HOLD rules remain applicable regardless of who initiated the reassessment.

Detailed source authentication, signal validation, trust levels, duplicate/conflicting signal handling and event-schema mapping remain open. SFW-001 remains DRAFT; this decision does not authorize implementation.


## 27. Conflicting risk signals and evidence-based assessment — confirmed principle

**User decision (2026-12-05):** Conflicting risk signals must not be resolved by averaging their ratings or by automatically preferring a signal because its author has a higher organizational status.

ORCHESTRA must:
1. preserve the source and content of each relevant signal;
2. compare the supporting evidence, its relevance and its reliability;
3. assess each risk dimension independently, without allowing a low rating in one dimension to compensate for a high or critical rating in another;
4. record material disagreement and any remaining evidence gaps rather than silently selecting one account;
5. apply **HOLD** when a material uncertainty remains unresolved;
6. apply **STOP / CONTAIN** when there is an immediate danger, using the established protective-intervention rules.

The identity, role and authority of a signal's author may be relevant to provenance, access rights or who may make an administrative decision. They do not, by themselves, establish the factual truth of the signal or replace evidence-based risk assessment. OFFICE retains its administrative and policy authority within its competence; that authority does not erase technical evidence or remove a protective safety condition.

This principle governs assessment of conflicting signals; it does not define a numerical trust score, evidence-weighting formula, complete dispute-resolution workflow or final reviewer/decision procedure. Those details, along with signal-validation and TASK/ATTEMPT event mapping, remain open. SFW-001 remains DRAFT; no implementation is authorized.


## 28. Conflicting evidence and release of protective restrictions — confirmed principle

**User decision (2026-12-05):** A contradictory or exculpatory signal does not, by itself, establish that a danger has been eliminated and does not automatically release **HOLD** or **STOP / CONTAIN**.

Before changing a risk assessment or releasing a protective restriction, ORCHESTRA must assess the new evidence, including:
- provenance and authenticity;
- relevance to the specific risk dimension and condition under review;
- timeliness and whether it describes the current operational state;
- reliability and independence from other evidence;
- whether it actually resolves the contradiction or leaves a material evidence gap.

The reassessment must identify which risk dimension is affected and preserve the previous assessment, new evidence, remaining disagreement, rationale and resulting action in the operation history.

**HOLD** remains in force while material uncertainty is unresolved. **STOP / CONTAIN** remains in force while an immediate danger is confirmed or has not been sufficiently ruled out under the applicable protective criteria.

Release of a protective restriction is a separate, reasoned decision. It requires a documented reassessment of the relevant risk, sufficient supporting evidence and confirmation that the required authority/approval conditions are met. Critical cases require review by an authorized human. A new signal alone, an administrative status alone, or the mere passage of time is not sufficient.

This principle does not define exhaustive evidence thresholds, a complete release workflow, exact critical-case reviewer roles, deadlines, escalation or TASK/ATTEMPT event mapping. SFW-001 remains DRAFT; no implementation is authorized.


## 29. Unresolved disagreement between authorized risk assessors — confirmed principle

**User decision (2026-12-05):** If ORCHESTRA and authorized specialists, or authorized specialists among themselves, remain in material disagreement after evidence review, the disagreement must not be resolved by averaging ratings, majority vote, organizational rank alone, or silently selecting one assessment.

The system must:
1. preserve every assessment, its author/source, role and authority basis, evidence, assumptions, rationale and timestamp;
2. identify the precise points of disagreement, affected risk dimensions and evidence gaps;
3. record any administrative referral or decision by OFFICE, including the scope of the decision-maker's authority and the policy basis;
4. maintain **HOLD** while a material risk uncertainty remains unresolved;
5. maintain or apply **STOP / CONTAIN** where immediate danger is present or cannot be sufficiently excluded under the protective criteria.

OFFICE may designate or refer the administrative resolution to a person authorized under applicable policy. This does not allow an administrative decision to convert unresolved technical uncertainty into a finding of safety, erase a technical assessment, or authorize continuation contrary to protective requirements.

Resumption requires both: (a) sufficient evidence-based resolution of the material safety uncertainty, and (b) confirmation of all required authorization and approval conditions. If either condition is absent, the protective state remains. The person resolving an administrative issue cannot exceed their assigned authority.

Detailed escalation routes, role/competence matrix, deadlines, evidence sufficiency criteria, tie-break procedure where policy permits one, and TASK/ATTEMPT event mapping remain open. SFW-001 remains DRAFT; no implementation is authorized.


## 30. Appointment of a responsible reviewer and conflict-of-interest screening — confirmed principles

**User decisions (2026-12-05):** The responsible person for reviewing a material risk disagreement must be selected by reference to the competence-and-authority register established and approved by OFFICE. ORCHESTRA may identify and verify a suitable candidate against that register and the requirements of the particular case, but it may not grant, expand or independently assign that person's authority.

Selection must assess four distinct criteria:
1. **Competence:** relevant knowledge and experience for the affected risk domain.
2. **Authority:** explicit authorization under the OFFICE-approved register and applicable policy to make the decision in question.
3. **Independence:** absence of a material conflict of interest in the case.
4. **Availability:** ability to review the matter within the required timeframe.

A candidate's title, seniority or organizational status does not substitute for demonstrated competence, assigned authority or independence. All four criteria must be checked and the basis recorded.

### 30.1 Conflict-of-interest exclusion

ORCHESTRA must screen for material conflicts, including where a candidate:
- participates in the operation under review;
- is a party to the disagreement;
- may receive a personal or service-related benefit from the outcome; or
- is in a direct dependency relationship with one of the disputing parties that could compromise independent review.

A candidate with a relevant conflict must not be assigned as the sole reviewer/resolver of that dispute. ORCHESTRA must seek an independent eligible candidate from the OFFICE-approved register. If no suitable independent candidate is available, the matter is referred to OFFICE for handling under its governance authority; the protective state remains in force (HOLD, or STOP / CONTAIN where immediate danger requires it).

### 30.2 Authority and fallback boundaries

The register and its authority assignments are maintained and approved by OFFICE. ORCHESTRA may verify register entries, match competence and authority to the case, screen conflicts, propose/route an eligible candidate and record the handoff. It cannot create a register entry, confer authority, waive a conflict or convert an administrative referral into permission to resume the operation.

The appointment, screening result, register reference/version, competence and authority basis, conflict declaration or identified conflict, availability, referral and acceptance/decline must be traceable. Exact register schema, conflict categories and materiality thresholds, declaration/update cadence, substitution rules, response deadlines and TASK/ATTEMPT event mapping remain open. SFW-001 remains DRAFT; no implementation is authorized.


## 31. Reviewer substitution, continuity and acceptance of handoff — confirmed principles

**User decisions (2026-12-05):** The user confirmed the following rules for replacing an assigned reviewer and transferring an unresolved material risk disagreement.

### 31.1 OFFICE-defined substitution chain

OFFICE must establish and approve the reviewer substitution order in advance, including:
- the primary reviewer and reserve candidates;
- the order in which reserve candidates are approached;
- the conditions that permit moving to the next candidate; and
- the applicable response deadlines.

ORCHESTRA executes the approved sequence and records every handoff attempt and its outcome. When the approved chain is exhausted, ORCHESTRA escalates the matter to OFFICE. ORCHESTRA cannot invent or alter the substitution order or assign authority outside the approved register and rules.

### 31.2 Expired response deadline

When a candidate does not respond within the applicable deadline, ORCHESTRA records `NO_RESPONSE`. Silence is not consent, refusal, a decision on the merits or permission to continue the operation. ORCHESTRA proceeds to the next reserve candidate only as permitted by the OFFICE-approved sequence. If the chain is exhausted, it escalates to OFFICE.

The protective state remains in force throughout: HOLD, or STOP / CONTAIN where immediate danger requires it. Expiry of a response deadline does not release a protective restriction.

### 31.3 Reviewer becomes unavailable after starting

If an assigned reviewer becomes unavailable, stops responding or cannot complete the review after work has begun, ORCHESTRA records the event and the known reason, preserves the complete work product and transfers it through the approved substitution chain. The preserved package includes received materials, evidence, interim findings, comments, unresolved questions and the current review state.

The successor continues from the preserved record rather than restarting from zero. The successor is not bound by the predecessor's conclusions and may independently re-examine evidence and form a different assessment. Earlier assessments and their provenance remain immutable and traceable.

### 31.4 Explicit acceptance completes the handoff

A handoff is not complete merely because materials were sent or made available. The successor must explicitly confirm:
1. receipt of the complete case materials;
2. review of the prior history;
3. understanding of the current state and unresolved questions; and
4. acceptance of responsibility for the further review within the successor's assigned authority.

Until this confirmation is recorded, the handoff remains pending/incomplete and the protective state remains in force. Acceptance of the handoff does not imply agreement with prior findings, grant additional authority or authorize resumption of the underlying operation.

**Still open:** Exact register and substitution-chain schema; candidate-specific and risk-sensitive deadline rules; the event representation for `NO_RESPONSE`, unavailability, transfer and acceptance; acknowledgement timeout/escalation details; and TASK/ATTEMPT event mapping. These decisions establish architectural principles only. SFW-001 remains DRAFT; no implementation is authorized.


## 32. Separate assessment of evidence impact and uncertainty — confirmed principle

**User decision (2026-12-05):** The user confirmed that the assessment of evidence used in risk-sensitive decisions must keep **IMPACT** and **UNCERTAINTY** as separate, independent dimensions. They must not be collapsed into one score or allowed to compensate for one another.

### 32.1 Evidence impact (IMPACT)

IMPACT describes the potential reach and consequence of a change in the evidence assessment. Relevant considerations include:
- the number and scope of directly and indirectly dependent decisions;
- whether any dependent decision has critical consequences;
- the possible propagation of an erroneous or unsupported conclusion;
- the availability and sufficiency of independent alternative evidence; and
- the potential harm if the evidence is assessed incorrectly.

A single item may have high impact even if it affects only one decision, where that decision has serious consequences. Impact is not a measure of truthfulness or reliability.

### 32.2 Evidence uncertainty (UNCERTAINTY)

UNCERTAINTY describes the degree to which the evidence's reliability and evidential basis remain unresolved. Relevant considerations include:
- reliability and provenance of the original signal/source;
- independence of corroborating sources;
- completeness and traceability of the provenance chain;
- contradictions, missing information and unresolved dependencies; and
- the strength and limitations of verification.

Uncertainty is not a measure of the consequences of a decision. A highly influential source may be well supported; a low-impact source may remain highly uncertain.

### 32.3 Non-compensation and recordkeeping

IMPACT and UNCERTAINTY must be assessed separately, with their own evidence, rationale, provenance and known limitations. They must not be averaged or combined so that a low value in one dimension offsets a serious concern in the other. Unknown or unassessed values must remain explicitly unknown and must not be silently treated as low.

These dimensions inform prioritization and reassessment. They do not independently establish that a source is true or false, and they do not transfer administrative decision authority from OFFICE to ORCHESTRA.

## 33. Evidence freshness as a third independent dimension — confirmed principle

**User decision (2026-12-05):** The user confirmed that evidence assessment must additionally account for **FRESHNESS**: how current the information is in relation to the particular decision and the time at which that decision is made.

FRESHNESS is a third independent dimension, distinct from both IMPACT and UNCERTAINTY:
- **IMPACT** concerns the potential consequences and reach of relying on or changing the evidence.
- **UNCERTAINTY** concerns how well the evidence's reliability, provenance and meaning are established.
- **FRESHNESS** concerns whether the evidence remains temporally relevant to the state or question being assessed.

A source may be reliable and well corroborated but too old to describe the current state. Conversely, recent information is not automatically reliable or independently corroborated.

The freshness assessment must be contextual to the decision and, where available, consider the time the underlying fact/event occurred, the time the information was obtained or updated, the rate at which the relevant condition can change, and whether newer information supersedes or materially qualifies it. The event's actual time must not be silently replaced by its recording time.

FRESHNESS must be recorded separately, with its own supporting facts, rationale and limitations. It must not be averaged with IMPACT or UNCERTAINTY or used to compensate for them. If freshness cannot be established, it remains unknown; it is not presumed current.

**Still open:** The exact freshness vocabulary/statuses, domain-specific validity periods, thresholds, required timestamps, revalidation triggers, source-specific refresh policies and mapping to evidence/event schemas remain to be designed. These principles do not define a numerical score, automatic rejection rule or implementation. They do not change SFW-001's functional responsibility for file creation or make SFW-001 the owner of the cross-cutting evidence-governance process.


## 34. OFFICE-governed freshness policy and policy-change impact control — confirmed cross-cutting principles

**User decisions (2026-12-05):** The user confirmed that OFFICE approves freshness rules and that ORCHESTRA applies them without inventing policy thresholds or assuming administrative authority.

### 34.1 FRESHNESS POLICY governance

OFFICE approves separate freshness rules for relevant domains and evidence classes. Each policy version must identify:
- policy/version ID;
- approval time and effective date/time;
- covered domains and evidence classes;
- transition mode;
- treatment of open cases;
- handling of critical cases; and
- the version it replaces.

The agreed transition modes are:
- `IMMEDIATE` — immediate application;
- `SCHEDULED` — application from a specified future date/time;
- `PHASED` — staged application;
- `CASE_SPECIFIC` — a separately defined regime for identified cases.

ORCHESTRA applies the effective OFFICE-approved policy and records the policy version used for each assessment. If no applicable policy exists, ORCHESTRA must not invent a validity period; the gap is recorded as unknown/unresolved.

### 34.2 Effect on existing cases and historical assessments

A policy change does not rewrite or silently invalidate assessments and decisions made under an earlier version. ORCHESTRA identifies open cases and dependent decisions potentially affected by the new policy and marks relevant items `REASSESSMENT_REQUIRED`. Reassessment uses the new policy while preserving the previous assessment, its policy version, rationale and resulting decision history.

A policy change alone does not cancel a decision or authorize an operation to continue. Where the freshness of evidence is material to the safety or permissibility of a critical operation and reassessment is incomplete, apply `HOLD`; where there is immediate danger, apply `STOP / CONTAIN`. Other cases follow the OFFICE-approved transition regime. Completion of reassessment does not itself grant operational authorization.

### 34.3 POLICY IMPACT MAP

When a new policy is approved or becomes effective, ORCHESTRA builds a `POLICY IMPACT MAP` showing:
- affected open cases;
- evidence requiring reassessment;
- directly and indirectly dependent decisions;
- operations requiring protective states;
- critical-priority cases;
- reassessment progress/status; and
- old and new policy versions.

The map uses the evidence/dependency graph. Unknown dependencies are not treated as absent. Changes to the map are recorded. The map informs OFFICE but does not itself cancel decisions, grant exceptions or release protective restrictions.

### 34.4 IMPACT COVERAGE CHECK and continuous rechecking

ORCHESTRA checks the coverage of the impact map against all known in-scope cases, evidence, sources, dependent decisions, operations, domains and evidence classes, including inaccessible or unresolved links and search limitations.

The agreed coverage outcomes are:
- `COMPLETE` — all objects within the defined scope have been checked and no known coverage gaps remain;
- `PARTIAL` — incomplete data or unchecked objects remain;
- `FAILED` — the check could not reliably establish coverage;
- `UNKNOWN` — coverage cannot be determined reliably.

Only `COMPLETE` represents complete coverage within the defined and known scope at the time of the check. `PARTIAL`, `FAILED` and `UNKNOWN` must not be presented as complete. Reasons and specific gaps are recorded. Material uncertainty affecting a critical case requires `HOLD`; immediate danger requires `STOP / CONTAIN`.

Coverage checking is continuous, not a one-time approval-time action. Recheck when a new case, evidence item or source is registered; a dependency or evidence-decision relationship is discovered or changed; a dependent decision is created; an operation state changes; an in-scope object is newly discovered; or previously incomplete data is corrected or clarified. Each check records its trigger, changed objects/links, prior and new coverage result, gaps, protective measures, time and source.

A `COMPLETE` result is time- and scope-bounded. It does not guarantee coverage after new objects or relationships appear.

### 34.5 DETECTION LATENCY

ORCHESTRA measures the elapsed time between receipt of a significant item and its detection/recognition as potentially relevant to the policy impact map. Record, where available:
- `received_at` — when the information was received;
- `detected_at` — when its relevance was detected;
- `registered_at` — when it was registered in the system;
- `impact_map_updated_at` — when the impact map was updated;
- `detection_latency` — the measured delay, with its calculation basis;
- known reasons for delay; and
- consequences for affected cases and operations.

OFFICE sets acceptable detection timeframes according to criticality and domain. ORCHESTRA monitors and reports breaches. Delays must not be concealed or retrospectively backdated. Where delay creates immediate danger, use `STOP / CONTAIN`; where it creates material unresolved uncertainty, use `HOLD`. Record the breach and subsequent response.

**Still open:** Detailed policy schema and version lifecycle; domain/evidence-class freshness vocabulary and thresholds; exact transition mechanics for open cases; impact-map and coverage data contracts; coverage scope/denominator and discovery guarantees; detection-latency target values, clock semantics, alerting and event mapping; and any additional stage-specific latency metrics. No three-stage latency decomposition is approved by this decision. These are cross-cutting ORCHESTRA governance principles recorded in the SFW-001 review history; they do not expand SFW-001's file-creation responsibility or approve implementation.
