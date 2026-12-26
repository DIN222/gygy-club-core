# GY-GY PRINT GENERATOR — AUTHORIZATION CONTROL SPECIFICATION

- **Document:** AUTHORIZATION_CONTROL_SPECIFICATION
- **Version:** 0.1.2
- **Date:** 2026-12-26
- **Status:** Functional model consolidated and synchronized with architecture concentrate; technical design not completed
- **Repository:** `DIN222/gygy-club-core`
- **Branch:** `main`
- **Related baseline:** [GY-GY_PRINT_GENERATOR_ARCHITECTURE_CONCENTRATE.md](./GY-GY_PRINT_GENERATOR_ARCHITECTURE_CONCENTRATE.md), v0.7.2

> This document records the agreed functional authorization model. It is not an implementation specification, executable policy, API contract, database schema, or permission to begin coding. The exact wording of decisions 2.9–2.12 was not recoverable from the source material available during this consolidation. Those four entries are explicitly marked as source-reconciliation gaps rather than reconstructed by assumption. The document must not be treated as a complete verbatim transcript of the discussion.

## 1. Purpose and scope

The AUTHORIZATION control model ensures that every actual generation operation is explicitly authorized, remains within the authorized scope and resource limits, and has a traceable execution history. It separates the user's permission from system admission, actual engine start, consumption, result creation, acceptance, and closure.

The model covers:
- authorization creation, scope, validity, amendment, revocation and delegation;
- authorization checks and execution admission;
- quantity and resource reservations and reconciliation;
- system-imposed and legal blocks;
- resumption, technical retry and engine fallback;
- cost accounting and financial closure;
- execution, financial and legal closure dimensions;
- append-only event history and auditability.

The model applies to GY-GY PRINT GENERATOR from its first implementation phase. Implementation may be simplified only where the agreed invariants remain intact.

## 2. Core terms and identity boundaries

- **JOB:** the authorized generation work package, bound to an exact GENERATION SPECIFICATION revision.
- **GENERATION OPERATION:** one logical generation action within a JOB.
- **ATTEMPT:** one concrete technical execution attempt of a GENERATION OPERATION.
- **RESUMPTION:** continuation of the same logical operation after interruption or blocking; it is not a new creative variant.
- **TECHNICAL RETRY:** a new ATTEMPT for the same operation, with unchanged requirements.
- **RESULT:** an independently identified output. Generation success, quality checks and user acceptance remain distinct.
- **AUTHORIZATION:** an explicit permission issued by the JOB OWNER or a properly empowered delegate, for a specific JOB and exact specification revision.
- **RESERVATION:** temporary allocation of an authorized quantity or resource budget before execution. Reservation is not consumption.
- **ADMISSION:** the system's atomic decision that an operation may proceed after all required checks and reservations.
- **ACTUAL START:** a confirmed fact that the engine began execution. It is the authorization-quantity consumption point.
- **BLOCK:** an independent restriction preventing execution; it does not silently rewrite or revoke the user's authorization.

Identity boundaries are mandatory: JOB, GENERATION OPERATION, ATTEMPT, AUTHORIZATION, RESULT, reservation, admission and actual start are not interchangeable records or events.

## 3. Agreed functional decisions

### 3.1 Explicit permission, scope and lifecycle

**2.1 — EXPLICIT USER AUTHORIZATION**
- Every JOB that entails actual generation requires explicit user authorization.
- Authorization cannot be inferred from receiving a request, specification readiness, selecting a variant, or agreeing to another task.
- It applies to one specific JOB and exact GENERATION SPECIFICATION revision.
- One explicit action may authorize multiple variants only when they are enumerated in that exact specification.

**2.2 — AUTHORIZATION SCOPE**
Authorization has three independent dimensions:
1. CONTENT SCOPE — what may be created.
2. EXECUTION SCOPE — which engines, methods and permitted substitutions may be used.
3. QUANTITY SCOPE — how many creative variants/results are permitted.
Technical attempts are not creative variants. Permission for three variants does not permit a fourth. Technical retries that do not change requirements do not create an additional creative variant.

**2.3 — AUTHORIZATION LIFECYCLE**
The authorization lifecycle labels are PENDING, AUTHORIZED, REVOKED and EXPIRED. BLOCKED is represented on the independent AUTHORIZATION AVAILABILITY axis. CONSUMED is not a lifecycle state; it belongs to the independent AUTHORIZATION QUANTITY STATE axis and means that the authorized creative quantity has been consumed. Transition history must be retained. The final technical representation (including whether PENDING is an object status or workflow state) remains a technical-design item.

**2.4 — AUTHORIZATION REVOCATION PROPAGATION**
- Revocation prevents new operations under that authorization.
- Running operations receive a stop instruction.
- Actual execution state is recorded independently; the system must not claim immediate stop without confirmation.
- Completed operations and existing RESULTs remain preserved.
- Unused quantity is not automatically transferred.
- Revocation does not itself delete data.

**2.5 — AUTHORIZATION VALIDITY**
Two validity modes are agreed:
- LIMITED AUTHORIZATION — valid until a specified expiry.
- UNTIL REVOKED — remains valid until revoked; it does not expire merely because QUANTITY SCOPE is exhausted.
Both are bound to a specific JOB and exact GENERATION SPECIFICATION revision. Validity is rechecked before every ATTEMPT.

Quantity exhaustion does not terminate authorization validity for a GENERATION OPERATION whose first ACTUAL START has been reliably confirmed. Such validity does not extend an expiry date, override revocation or active blocks, expand scope, or permit execution after JOB EXECUTION CLOSURE. It does not authorize a new GENERATION OPERATION.

**2.6 — AUTHORITY SEPARATION**
- JOB OWNER issues and revokes permission for their JOB.
- AUTHORIZED DELEGATE may act only within explicitly delegated powers.
- SYSTEM may block execution for technical, security or legal reasons, but cannot grant permission on the user's behalf.
- ADMINISTRATOR does not gain generation-authorization authority merely by holding an administrative role.

**2.7 — AUTHORIZATION EVENT LOG + APPEND-ONLY**
Maintain a distinct AUTHORIZATION EVENT LOG for issuance, status changes, revocation, expiry, blocking/unblocking, actor, time and reason. Ordinary operations are append-only and do not rewrite or delete prior events. Mandatory legal erasure takes precedence; the log must not retain content that the law requires to be erased.

**2.8 — AUTHORIZATION GATE**
The AUTHORIZATION GATE is evaluated before every ATTEMPT. It must identify which admission path applies.

**A. NEW GENERATION OPERATION**
- Verify permission, authority, JOB and exact specification revision.
- Verify lifecycle and validity, blocks, CONTENT SCOPE, EXECUTION SCOPE and QUANTITY SCOPE.
- Require an available creative quantity unit and atomically reserve it before admission.

**B. PRE-START RETRY**
- Applies only when the same GENERATION OPERATION has no reliably confirmed first ACTUAL START and the preceding ATTEMPT is reliably confirmed as NON-START.
- Release the prior creative quantity reservation and require a new atomic reservation for the next ATTEMPT.
- Recheck authorization, authority, JOB, exact specification revision, unchanged material requirements, scope and blocks.
- If no creative quantity remains, reject the launch.

**C. POST-START RETRY / RESUMPTION**
- Applies only after the first ACTUAL START of the same GENERATION OPERATION has been reliably confirmed.
- Preserve the same GENERATION OPERATION ID, JOB, exact specification revision and materially unchanged creative requirements.
- Recheck authorization validity, authority, scope, blocks and that JOB EXECUTION CLOSURE has not occurred.
- Do not reserve or consume another creative quantity unit.
- Recheck and reserve applicable compute, budget, provider and other technical resources for the new ATTEMPT as required.

**UNKNOWN**
- Retain the applicable reservation and reconcile before another launch.
- UNKNOWN is neither NON-START nor confirmed ACTUAL START and cannot qualify for post-start continuation.

A material change in creative intent or requirements requires a new GENERATION OPERATION. If any mandatory check fails, execution is prohibited: FAIL = NO EXECUTION.

**2.9 — ATOMIC AUTHORIZATION CONSUMPTION**
The agreed functional substance has been recovered from the saved working summary; the exact original wording is not available, so this is a controlled reconstruction rather than a verbatim quotation:
- When several operations may run concurrently, the remaining QUANTITY SCOPE must be reserved atomically.
- Two operations must never reserve the same authorized quantity unit.
- Reservation and actual consumption are separate facts and must be accounted for independently.
- A reservation associated with a failed/non-started launch is handled under the reservation-release and reconciliation rules; UNKNOWN does not permit automatic release.
- The quantity limit must not be exceeded under parallel execution.
- Technical ATTEMPT count and creative-variant quantity are tracked separately.

**2.10–2.12 — SOURCE RECONCILIATION REQUIRED**
The exact titles and approved substance of decisions 2.10, 2.11 and 2.12 have not been recovered from the available primary or saved records. No requirements are inferred from similarly numbered ORCHESTRA, TASK Management or other documents. These three decision IDs remain open for source reconciliation and must be restored from the original discussion or user-provided source before the specification is declared source-complete.

### 3.2 Quantity, multiple permissions and delegation

**2.13 — AUTHORIZATION RESERVATION RECONCILIATION**
- A reservation is not automatically released while execution state is UNKNOWN.
- Reconcile with the engine first.
- If launch did not occur, release the reservation.
- If execution began, account for actual consumption.
- If state cannot be established, retain the reservation until uncertainty is resolved.
- A repeated command must not cause duplicate execution or consumption.

**2.14 — AUTHORIZATION AMENDMENT**
- Never rewrite the original authorization.
- Record amendments as separate events/revisions while preserving original scope and history.
- Material scope changes require explicit renewed confirmation.
- Do not recalculate already executed operations retroactively.
- Track quantity increases separately from content/method scope expansion.

**2.15 — MULTIPLE AUTHORIZATIONS PER JOB**
- One JOB may have multiple independent authorizations.
- Each has its own ID, scope and history.
- Every operation refers unambiguously to the authorization used.
- Revoking one does not automatically revoke others.
- Remaining quantities from separate authorizations are not combined without an explicit basis.

**2.16 — AUTHORIZATION SCOPE ISOLATION**
- Each authorization applies only to explicitly linked operations.
- Scopes are not automatically summed.
- Conflicts are not resolved arbitrarily.
- If an operation cannot be linked unambiguously to one valid authorization, block it pending clarification.
- A new authorization does not retroactively change conditions for operations already underway.

**2.17 — DELEGATED AUTHORIZATION SCOPE**
- JOB OWNER may explicitly delegate limited powers.
- Delegation is bound to the JOB, specification revision and permitted actions.
- A delegate cannot expand or further delegate powers without separate permission.
- Revocation prevents new delegate actions.
- Already-running operations follow revocation/stop rules.
- Record actions with delegate identity and authority basis.

**2.18 — DELEGATION VALIDITY**
- Delegation has its own validity period: limited term or until revoked.
- Revocation of the parent authorization automatically ends dependent delegation.
- Expiry prevents new actions while preserving history.
- Delegation cannot outlast its parent authorization.
- Both validity periods are checked before every new operation.

**2.19 — DELEGATION REVOCATION PROPAGATION**
- Once revocation is registered, new delegate operations are blocked.
- Running operations receive a stop instruction; actual state is recorded separately.
- Existing RESULTs remain preserved.
- Quantity reservations and actual consumption are reconciled separately.
- Revoking delegation does not revoke the JOB OWNER's underlying authorization.

### 3.3 System blocks and resumption

**2.20 — SYSTEM-IMPOSED AUTHORIZATION BLOCK**
- SYSTEM may block execution for technical, security or legal reasons.
- A system block is not the same as user revocation.
- Record reason, initiator, time and scope.
- While active, no new operation may start.
- Removing the block neither creates new permission nor expands existing scope.
- Running operations are handled according to the block reason.
- Resumption requires confirmation that the cause has been resolved.

**2.21 — INDEPENDENT BLOCK REASONS**
- Record each block reason independently.
- Removing one does not remove any other.
- Execution is permitted only after every active block has been cleared.
- Each block retains its own status, basis and history.
- Consolidation must not destroy provenance.

**2.22 — BLOCK RELEASE AUTHORITY**
- Only the role/subsystem responsible for a block reason may release it.
- A user may request review but cannot personally remove technical, security or legal restrictions.
- Release requires confirmation that the cause has been resolved.
- For multiple blocks, each responsible authority clears its own block.
- Decisions are logged.

**2.23 — BLOCK-AWARE RESERVATION MANAGEMENT**
- A new block prohibits operation launch.
- A not-yet-started operation retains its reservation until a safe outcome is known.
- If launch did not occur, release the reservation.
- If launch occurred, account for actual execution.
- UNKNOWN retains the reservation pending reconciliation.
- Clearing a block never starts an operation automatically; the AUTHORIZATION GATE must run again.

**2.24 — AUTHORIZATION BLOCK PRECEDENCE**
- Legal blocks take precedence over security and ordinary technical restrictions.
- Security blocks take precedence over ordinary technical restrictions.
- A block cannot be cleared by an actor lacking the required authority.
- All independent reasons remain effective simultaneously.
- Conflict or uncertainty results in BLOCKED.
- Precedence governs handling priority; it does not merge independent reasons.

**2.25 — POST-BLOCK AUTHORIZATION REVALIDATION**
After the last active block is cleared, recheck:
- parent authorization, lifecycle and validity;
- JOB and exact specification revision;
- initiator/delegate authority;
- absence of other blocks;
- whether requirements changed during the block;
- actual execution history and whether the GENERATION OPERATION has a reliably confirmed first ACTUAL START;
- the applicable quantity path and current reservation state;
- required technical resource reservations and limits.

Apply the NEW GENERATION OPERATION, PRE-START RETRY or POST-START RETRY / RESUMPTION path defined in 2.8. An unresolved UNKNOWN state requires reconciliation. Revalidation itself does not reserve quantity, admit an ATTEMPT or restart execution. If any mandatory check fails, execution remains blocked.

**2.26 — NO IMPLICIT RESUMPTION**
- Clearing a block and passing revalidation do not automatically restart an operation.
- Use READY FOR RESUMPTION as the intermediate state.
- Continuing requires a separate confirmation within the existing authorization.
- Expiry, revocation or an active block prevents execution, including continuation.
- QUANTITY SCOPE exhaustion prevents admission of a new GENERATION OPERATION and a pre-start retry requiring a new reservation; it does not by itself prevent a qualifying post-start retry/resumption of the same GENERATION OPERATION.
- Prior confirmation is not perpetual; all authorization and technical checks are repeated before the new ATTEMPT.

**2.27 — RESUMPTION AUTHORIZATION BOUNDARY**
- Resumption confirmation permits only continuation of the same operation.
- It does not authorize new creative variants.
- It cannot change PROMPT, STYLE, OUTPUT PROFILE or other material requirements.
- It does not expand any authorization scope.
- Material change requires a new specification revision, JOB and authorization.
- Confirmation and its scope are logged.

### 3.4 Retry and engine fallback

**2.28 — RESUMPTION VS TECHNICAL RETRY**
- RESUMPTION continues the same unfinished GENERATION OPERATION after interruption or blocking; TECHNICAL RETRY is a new ATTEMPT for that same operation after a technical failure or confirmed NON-START.
- Both remain within the original JOB, exact GENERATION SPECIFICATION revision and materially unchanged creative requirements.
- Each receives its own ATTEMPT ID and execution history while retaining the same GENERATION OPERATION ID.
- Neither creates a creative variant or a new GENERATION OPERATION by itself.
- Both pass the AUTHORIZATION GATE again and follow the applicable quantity path in 2.8.
- Before first reliably confirmed ACTUAL START, confirmed NON-START releases the prior creative quantity reservation and the next ATTEMPT requires a new reservation.
- After first reliably confirmed ACTUAL START, RETRY / RESUMPTION does not require another creative quantity reservation or consumption, but authorization, scope, JOB execution status, blocks and technical resource checks remain mandatory.
- A material change in creative intent or requirements is not a RETRY / RESUMPTION; it requires a new GENERATION OPERATION.
- Reconcile a prior UNKNOWN attempt before retrying.

**2.29 — TECHNICAL RETRY LIMIT**
- Retry count is limited by a reliability policy.
- Policy defines limits, intervals and permitted causes.
- Exceeding the limit stops automatic retries.
- System reports cause and actual state.
- A new creative variant must not be disguised as a retry.
- Additional user permission does not override reliability controls or quantity scope.

**2.30 — RETRY EXHAUSTION HANDLING**
- After retry limit exhaustion, mark the operation RETRY EXHAUSTED.
- Preserve JOB and all created RESULTs.
- Produce a report of causes and actual state.
- Do not launch further execution automatically.
- User chooses a new strategy.
- Technical substitution within existing permission may create a new ATTEMPT.
- Material requirement/scope change requires a new specification and authorization.

**2.31 — ENGINE FALLBACK AUTHORIZATION**
- Automatic engine substitution is allowed only within pre-authorized EXECUTION SCOPE.
- Substitution preserves creative and file requirements.
- If engine change affects expected output characteristics, notify the user before launch.
- Going beyond authorization requires new confirmation.
- Record every transition in ATTEMPT and provenance.
- Failure of one engine does not automatically authorize another.

**2.32 — ENGINE FALLBACK DISCLOSURE**
- Disclose the reason for substitution before it occurs.
- Identify original and fallback engines.
- State known capability/limitation differences and affected requirements.
- If impact is unknown or potentially material, pause for user decision.
- Preserve notice and decision in JOB history.

**2.33 — FALLBACK RESULT ACCEPTANCE SEPARATION**
- A fallback engine's output is not automatically accepted.
- Successful generation, QC and USER ACCEPTANCE are independent.
- Create a distinct RESULT ID.
- Provenance records engine and substitution reason.
- User independently accepts or rejects.
- Rejection does not erase history or automatically authorize another variant.

**2.34 — ENGINE FALLBACK CHAIN CONTROL**
- Fallback engines form a predefined sequence.
- Chain is limited by EXECUTION SCOPE.
- Move to the next engine only after recording the prior stage's outcome.
- Infinite switching is prohibited.
- Record each transition, reason and prior attempt outcome.
- Exhaustion is recorded distinctly or through RETRY EXHAUSTED; exact state representation remains for technical design.
- Extending the chain beyond authorization requires confirmation.

**2.35 — ENGINE AVAILABILITY CHANGE HANDLING**
- Check engine availability before launch.
- Unavailability before start is not a completed operation.
- A failure after start is recorded against the actual ATTEMPT.
- Fallback is allowed only within the authorized chain.
- UNKNOWN requires reconciliation.
- If all permitted engines are unavailable, the system must not choose a new one autonomously.

### 3.5 Budget and resource controls

**2.36 — EXECUTION COST & RESOURCE BOUNDARY**
- Engine permission does not mean unlimited expenditure.
- JOB may define budget, time and compute-resource limits.
- Check limits before launch.
- Exceeding a limit blocks new execution.
- A more expensive engine is prohibited without permission.
- Changes to budget/resources require confirmation.
- Expenses are tracked separately from creative-variant quantity.

**2.37 — ATOMIC RESOURCE BUDGET RESERVATION**
- Reserve estimated budget and required resources before launch.
- Reservation is atomic.
- Concurrent operations cannot reserve the same remaining balance.
- Actual expenditure is tracked separately from reservations.
- Confirmed non-launch releases reservation.
- UNKNOWN retains reservation pending reconciliation.
- Unused balance returns to available budget after completion.

**2.38 — EXECUTION COST VARIANCE CONTROL**
- Show estimated cost before launch.
- Track actual expenditure during execution.
- A forecast overrun blocks further expenditure.
- Incurred costs remain visible.
- Switching to a more expensive engine requires permission.
- Record planned/actual cost and variance reason.
- If cost cannot be reliably determined, continue only within a predefined safe limit.

**2.39 — UNKNOWN COST RECONCILIATION**
- Unknown cost is not zero.
- Do not release reservation automatically.
- Request provider data.
- Until reconciliation, block additional launches that may incur further cost.
- Record confirmed expenses separately.
- Release remaining reservation only after reliable reconciliation.
- If exact data remain unavailable, record estimate and uncertainty; further action requires a user decision within the budget.

**2.40 — PARTIAL EXECUTION COST ACCOUNTING**
- Account for expenditure regardless of whether RESULT is complete or partial.
- A partial RESULT does not imply automatic refund.
- Do not hide costs of incomplete work behind FAILED.
- Separate successful/failed portions and retries where provider data permit.
- Show JOB total and ATTEMPT detail.
- Partial execution and acceptance of a partial result are independent.

**2.41 — FINANCIAL RECONCILIATION & AUDIT**
- Reconcile internal accounting with provider data.
- Preserve source data and reconciliation results.
- Never silently correct discrepancies.
- Record adjustments as separate events with reasons.
- Preserve original expenditure entries.
- A material unresolved discrepancy blocks new JOB expenditure.
- Report amount and reason to user.

**2.42 — JOB FINANCIAL CLOSURE**
- Close the JOB financial dimension only after reconciling ATTEMPTs, reservations, expenses and provider data.
- Resolve uncertain amounts or explicitly mark them unresolved.
- Financial closure does not mean RESULT acceptance.
- No new JOB expenditure is allowed after closure.
- Late corrections are separate events and do not rewrite closed accounting.
- Provide the user with a final statement.

**2.43 — POST-CLOSURE FINANCIAL ADJUSTMENT**
- Ordinary operations do not rewrite a closed financial record.
- Late provider information becomes a separate FINANCIAL ADJUSTMENT EVENT.
- Adjustment references original entry and includes reason, amount, source and time.
- Preserve original statement; provide a current view including adjustments.
- Adjustment does not authorize new generation expenditure.
- Notify user of material adjustment.

**2.44 — JOB AUTHORIZATION & RESOURCE LEDGER**
Maintain one JOB-level summary while keeping permission and resource ledgers distinct:
- quantity: authorized, reserved, consumed, remaining;
- finance: limit, reserved, actual expenditure, remaining;
- each operation links to its authorization, ATTEMPT and resource reservation;
- summary does not replace event logs or merge authorizations;
- user can inspect state before and after operations.

**2.45 — AUTHORIZATION & RESOURCE THRESHOLD ALERTS**
- Warn as quantity, financial and compute limits approach.
- Thresholds are independently configurable.
- Warning does not change a limit.
- Show forecast remaining capacity and consequences.
- At a limit, block new operations regardless of whether warning was viewed.
- Record alerts and responses in JOB history.

**2.46 — AUTHORIZATION EXHAUSTION NOTICE**
- Notify user when a limit is exhausted.
- Identify the specific cause: quantity, budget, compute limit or validity period.
- Show completed, incomplete and blocked operations.
- Never expand scope automatically.
- User may amend permission or issue a new authorization.
- Preserve notice in JOB history.

**2.47 — MULTI-LIMIT EXHAUSTION HANDLING**
- Track each exhausted limit independently.
- Do not merge multiple causes into one.
- Resume only when every blocking limit has been addressed.
- Changing one limit does not clear others.
- Present the overall state while preserving each limit's history.

### 3.6 Concurrency, legal controls and closure integrity

**2.48 — ATOMIC EXECUTION ADMISSION & REVOCATION RACE CONTROL**
- Authorization check, quantity/resource reservation and admission form one coordinated procedure.
- Do not start if authorization is revoked, expired, blocked or exhausted before admission.
- Concurrent start, revocation, expiry and block events must not permit execution under invalid permission.
- Partially completed reservations are safely released if admission fails.
- UNKNOWN is never treated as successful admission.
- Record decisions/transitions in authorization and execution logs.
- Exact atomicity/synchronization mechanism is a technical-design item.

**2.49 — OPERATION–ATTEMPT IDENTITY SEPARATION**
- GENERATION OPERATION is a logical operation within JOB.
- ATTEMPT is one technical execution attempt.
- Technical retry creates a new ATTEMPT, not a new GENERATION OPERATION.
- RESUMPTION continues the same logical operation and links to prior ATTEMPTs.
- A new creative variant creates a new GENERATION OPERATION within separately authorized quantity.
- Each ATTEMPT has its own state, engine, costs, errors and provenance.
- All ATTEMPTs for an operation share its GENERATION OPERATION ID.

**2.50 — AUTHORIZATION REVOCATION EXECUTION BARRIER**
- Revocation has an unambiguous effective point.
- After that point, new and not-yet-admitted operations cannot start.
- Operations already past atomic admission are recorded separately and handled under stop rules.
- Revocation registration and admission recording must be coordinated.
- Never report an operation stopped without actual-state confirmation.
- Concurrent events receive an unambiguous order in the log.

**2.51 — LEGAL BLOCK EXECUTION RESPONSE**
- Legal block overrides user permission and ordinary technical authorization.
- Once registered, it blocks new operations.
- Running operations follow the stop policy applicable to the legal basis.
- If immediate cessation is required, do not wait for ordinary generation completion.
- If stop cannot be instantaneous, record command, time and actual state.
- SYSTEM cannot independently cancel the legal block.
- Only an authorized source/mechanism may release it after confirming the basis.

**2.52 — LEGAL BLOCK SOURCE VALIDATION**
- Legal block must identify its source and basis.
- Verify source authority and applicability to affected data, JOB or operations.
- An unverified message does not automatically become a legal block.
- Where uncertain, a separate temporary security block may be applied pending verification.
- Record source, basis, scope, receipt time and validation outcome.
- Release requires confirmation from the proper source or authorized mechanism.

**2.53 — LEGAL BLOCK SCOPE ISOLATION**
- Apply a legal block only to specified data, JOBs, RESULTs, operations or material categories.
- Blocking one object does not automatically block unrelated objects.
- Identify derived materials through provenance and assess applicability.
- Where scope is unclear, temporarily block affected operations pending clarification.
- Releasing one object's restriction does not release others.
- Record scope and all changes.

**2.54 — LEGAL BLOCK DATA HANDLING**
- Blocking execution does not automatically delete data.
- If retention is legally required, store data under restricted access.
- If deletion is required, apply mandatory LEGAL ERASURE.
- Data prohibited from use must not participate in generation, training, processing or transfer.
- Keep separate statuses for access block, processing restriction, retention and deletion.
- Log actions on source and derived materials to the extent legally permitted.

**2.55 — LEGAL RETENTION–ERASURE CONFLICT RESOLUTION**
- Detect conflicts between retention and erasure requirements.
- Do not resolve the conflict arbitrarily.
- Until resolved, prohibit ordinary use of affected data.
- A confirmed mandatory retention requirement limits erasure only to the necessary scope and period.
- After the retention basis ends, erase without undue delay.
- Exceptions and deadlines require documented basis.
- Preserve the decision sequence in the log.

**2.56 — LEGAL ERASURE VERIFICATION**
- Erasure is complete only after checking all affected storage locations.
- Check originals, derivatives, versions, indexes, caches, temporary files and available backups.
- If any data remain, do not report complete erasure.
- Record deleted and remaining objects, reasons and deadlines.
- After confirmed deletion, do not restore erased materials from internal backups.
- Provide a factual completion report.

**2.57 — EXTERNAL PROVIDER ERASURE CONFIRMATION**
- If materials were sent to an external engine/provider, include them in the erasure chain.
- Send deletion request according to applicable rules and contractual capabilities.
- Store provider confirmation separately from Generator's internal confirmation.
- No response is not proof of deletion.
- Report inability to confirm deletion.
- Prohibit further transfer of affected data until resolved unless a separate lawful basis exists.

**2.58 — LEGAL COMPLIANCE CLOSURE**
- Legal block, processing restriction and erasure each have their own status.
- Legal closure occurs only after mandatory actions are complete or legally permissible exceptions are documented.
- Internal deletion and external-provider confirmation are assessed separately.
- Missing provider confirmation must not be presented as successful completion.
- Late information is recorded as separate events without rewriting history.
- User receives a report of the actual status of each required action.

**2.59 — AUTHORIZATION STATUS DIMENSION SEPARATION**
Three independent axes:
1. AUTHORIZATION LIFECYCLE — PENDING, AUTHORIZED, REVOKED, EXPIRED.
2. AUTHORIZATION AVAILABILITY — AVAILABLE, BLOCKED.
3. AUTHORIZATION QUANTITY STATE — UNUSED, PARTIALLY CONSUMED, CONSUMED.

CONSUMED is a quantity state, not an authorization lifecycle state.

Additionally:
- quantity exhaustion is not revocation or expiry;
- blocking does not change lifecycle;
- clearing a block does not restore consumed quantity;
- independent block reasons remain separate;
- an exhausted quantity scope may coexist with a still-valid authorization for a qualifying already-started GENERATION OPERATION;
- AUTHORIZATION GATE evaluates all axes with the applicable admission path and all other admission conditions.

**2.60 — ATOMIC EXECUTION ADMISSION**
- Before each ATTEMPT launch, check authorization, initiator authority, JOB and specification identity, active blocks, applicable scopes and JOB EXECUTION CLOSURE.
- Determine the quantity-admission path: NEW GENERATION OPERATION, PRE-START RETRY or POST-START RETRY / RESUMPTION.
- Atomically reserve creative quantity only where required: for a new operation and a pre-start retry after confirmed NON-START. Do not reserve creative quantity again for a qualifying post-start retry/resumption.
- Independently check and reserve budget, compute capacity and other technical resources as required for every ATTEMPT.
- Admission has an unambiguous outcome: ADMITTED or REJECTED.
- Launch is allowed only after ADMITTED and final start validation.
- If any mandatory applicable reservation or check fails, reject admission and safely release partial reservations.
- UNKNOWN retains applicable reservations pending reconciliation.
- Atomicity/synchronization implementation is for technical design.

**2.61 — FINANCIAL CLOSURE & LATE ADJUSTMENT**
- Initial financial statement is immutable after closure.
- Late information is recorded as a separate FINANCIAL ADJUSTMENT EVENT.
- Each adjustment references the original operation and expense record.
- Preserve original and adjusted amounts, source, time and basis.
- Current statement reflects all confirmed adjustments.
- Adjustment does not reopen JOB or authorize new expenditure.
- Unresolved discrepancies remain explicitly visible.

**2.62 — ADMITTED-TO-EXECUTION BOUNDARY**
- ADMITTED records successful admission and reservations required by the applicable admission path.
- READY TO START is a separate intermediate state.
- FINAL START VALIDATION occurs immediately before each actual launch.
- Validate authorization lifecycle and validity, authority, JOB and exact specification identity, unchanged requirements, active blocks, scope, JOB EXECUTION CLOSURE and the applicable creative quantity path.
- For NEW GENERATION OPERATION and PRE-START RETRY, verify the required creative quantity reservation remains valid.
- For POST-START RETRY / RESUMPTION, verify reliable evidence of the first ACTUAL START for the same GENERATION OPERATION; do not require a second creative quantity reservation.
- Verify required technical resource reservations independently for each ATTEMPT.
- Revocation, expiry or block before start prevents launch.
- Concurrent events receive an unambiguous recorded order.
- Unknown launch state is UNKNOWN START STATE.
- UNKNOWN retains applicable reservations pending reconciliation.
- Do not repeat launch command until prior command state is known.

**2.63 — AUTHORIZATION RESERVATION CONSUMPTION POINT**
- Reservation is not consumption of an authorized unit.
- Creative quantity is consumed only after reliable confirmation of the first ACTUAL START for a GENERATION OPERATION.
- Consumption is idempotent at GENERATION OPERATION level, not ATTEMPT level; multiple ATTEMPTs for one operation can never consume more than one creative quantity unit.
- Confirmation links to the GENERATION OPERATION, JOB, exact specification revision and the ATTEMPT that established the first ACTUAL START.
- A confirmed NON-START before the first ACTUAL START releases the applicable creative quantity reservation.
- A subsequent pre-start ATTEMPT requires a new creative quantity reservation.
- After first ACTUAL START, subsequent RETRY / RESUMPTION ATTEMPTs for the same operation require no additional creative quantity reservation or consumption.
- UNKNOWN retains the applicable reservation pending reconciliation and cannot be treated as either NON-START or ACTUAL START.
- Duplicate or delayed confirmation cannot cause duplicate consumption.
- Record all transitions as separate events.
- Technical resource expenditure and reservations remain separately accounted for on each ATTEMPT.

**2.64 — AUTHORIZATION STATE TRANSITION VALIDATION**
- Permit transitions only from valid source states.
- Block invalid combinations of the three status axes.
- REVOKED and EXPIRED cannot return to AUTHORIZED through an ordinary status edit.
- CONSUMED cannot return to UNUSED.
- Clearing a block changes only AVAILABILITY.
- Scope expansion uses a separate amendment or new authorization.
- Validate and record transitions in an append-only log.
- Correct erroneous records with separate events, never by rewriting history.

**2.65 — JOB CLOSURE WITH UNRESOLVED OPERATIONS**
- Do not declare JOB fully closed while any operation has unresolved UNKNOWN state.
- Reconcile unfinished ATTEMPTs with engine or explicitly classify them as unresolved.
- Reconcile quantity and resource reservations.
- Account for expenses or mark them uncertain.
- Legal blocks and erasure obligations survive JOB closure independently.
- If closure cannot be completed, mark CLOSURE BLOCKED.
- Report unresolved operations and reasons to user.
- Late financial corrections follow 2.61 and do not reopen JOB.
- Generation completion, financial closure and legal closure are separate outcomes.

**2.66 — JOB CLOSURE DIMENSION SEPARATION**
Three independent JOB closure axes:
1. EXECUTION CLOSURE — all operations/ATTEMPTs completed or classified.
2. FINANCIAL CLOSURE — expenses, reservations and obligations reconciled.
3. LEGAL COMPLIANCE CLOSURE — legal requirements completed or permissible exceptions documented.
Additionally:
- closing one axis does not close the others;
- each axis has its own status and history;
- overall JOB status reflects all three;
- CLOSURE BLOCKED identifies the affected axis and reason;
- late financial/legal events do not rewrite prior closure history.

**2.67 — CLOSURE REOPENING & POST-CLOSURE EVENTS**
- Ordinary status changes do not reopen a closed JOB axis.
- New information is recorded as separate POST-CLOSURE EVENTS.
- Each event references the original closed record.
- Original closure outcome remains immutable.
- Current view may reflect later events separately.
- Late adjustment does not authorize new operations or costs.
- Once JOB EXECUTION CLOSURE is recorded, no further GENERATION OPERATION or ATTEMPT may be created in that JOB, including RETRY or RESUMPTION.
- Any further generation execution requires a new JOB and new authorization.
- Financial and legal closure remain independent and do not reopen execution.
- New legal obligations are handled independently without rewriting prior closure history.

**2.68 — AUTHORIZATION MODEL FINAL INVARIANTS**
1. No GENERATION OPERATION executes without valid authorization.
2. No operation exceeds CONTENT, EXECUTION or QUANTITY SCOPE.
3. Quantity and resource limits are never exceeded.
4. Every ATTEMPT remains linked to its GENERATION OPERATION and JOB.
5. Successful generation does not automatically mean RESULT acceptance.
6. Only properly authorized actors release blocks.
7. UNKNOWN is neither confirmed success nor confirmed failure.
8. Closed records are not rewritten through ordinary operations.
9. Mandatory legal erasure takes precedence over ordinary retention and processing.
10. Material decisions and transitions have traceable history.

## 4. Functional entities and responsibility boundaries

| Entity / record | Responsibility | Must remain distinct from |
|---|---|---|
| AUTHORIZATION | Permission, scope, lifecycle, validity | Admission, start, consumption |
| AUTHORIZATION EVENT | Append-only authorization history | Current-state projection |
| DELEGATION | Limited delegated authority and validity | Parent authorization |
| BLOCK / BLOCK REASON | Independent execution restriction | Revocation and lifecycle |
| GENERATION OPERATION | Logical creative operation | ATTEMPT |
| ATTEMPT | Concrete engine execution attempt | Operation and RESULT |
| QUANTITY RESERVATION | Temporary reservation of creative quantity | Actual consumption |
| RESOURCE RESERVATION | Budget/compute reservation | Actual expenditure |
| ADMISSION RECORD | Atomic authorization/resource gate outcome | Actual engine start |
| START CONFIRMATION | Evidence of actual engine start | Admission |
| COST / RECONCILIATION EVENT | Expense facts and adjustments | Authorization quantity |
| CLOSURE RECORD | Closure state for a separate axis | Other closure axes |
| LEGAL ERASURE RECORD | Internal/external erasure actions and evidence | Ordinary block or JOB closure |

These are functional boundaries. Physical tables, aggregates, services and event schemas remain to be designed.

## 5. Control flow and mandatory execution gates

The logical control sequence is:

1. Resolve JOB, exact specification revision, operation and initiator.
2. Validate authorization lifecycle, availability, validity, authority and all scopes.
3. Validate legal/security/technical blocks and resource limits.
4. Atomically reserve authorized quantity and required resources.
5. Record ADMITTED or REJECTED.
6. Record READY TO START where applicable.
7. Perform FINAL START VALIDATION to handle revocation/block/expiry races.
8. Issue engine command and reconcile its outcome.
9. Record actual start only on reliable confirmation; then consume the reserved quantity.
10. Track ATTEMPT state, cost, engine provenance, output and errors.
11. Keep generation/QC/user acceptance independent.
12. Reconcile all operations, reservations, costs and legal obligations before their respective closure axes can close.

No implicit execution is allowed after block release, retry exhaustion, fallback discovery, resumption readiness or a late adjustment.

## 6. Status dimensions — do not collapse

| Dimension | Examples / agreed labels | Independence rule |
|---|---|---|
| Authorization lifecycle | PENDING, AUTHORIZED, REVOKED, EXPIRED | Does not encode block or quantity exhaustion |
| Authorization availability | AVAILABLE, BLOCKED | Block release does not restore quantity |
| Quantity state | UNUSED, PARTIALLY CONSUMED, CONSUMED | Consumption is based on confirmed actual start |
| Admission | ADMITTED, REJECTED | Does not prove actual engine start |
| Start | READY TO START, UNKNOWN START STATE, confirmed started | Separate from admission |
| Operation / attempt | Includes RETRY EXHAUSTED and UNKNOWN handling | Logical operation differs from attempt |
| RESULT quality | Defined by Generator quality profiles | Does not imply user acceptance |
| Financial closure | Open/closed with adjustment history | Does not imply execution or legal closure |
| Legal compliance | Independent block/retention/erasure/closure states | Can continue after JOB completion |
| JOB closure | Execution, financial, legal axes | Overall closure depends on all applicable axes |

Final technical state enums and transition tables must be specified during technical design; the labels above are functional requirements, not a complete state machine.

## 7. Decision-to-functional-block traceability

### 7.1 Decision allocation matrix

| Decision range | Decision coverage | Target block(s) |
|---|---|---|
| 2.1–2.3 | Explicit authorization, scope and lifecycle | A, B |
| 2.4–2.5 | Revocation and validity period | C |
| 2.6–2.8 | Separation of authority, event log and AUTHORIZATION GATE | A, B |
| 2.9–2.13 | Quantity limits, atomic reservation and UNKNOWN reconciliation | D |
| 2.14–2.16 | Authorization amendments, multiple authorizations and scope isolation | A, E |
| 2.17–2.19 | Delegation, validity and revocation | F |
| 2.20–2.27 | System blocks, release authority, revalidation and resumption | C, G |
| 2.28–2.35 | Retry, retry exhaustion and engine fallback | H |
| 2.36–2.43 | Budget, reservations, financial reconciliation and closure | I |
| 2.44–2.47 | Unified ledger, alerts and limit exhaustion | I |
| 2.48 | Atomic admission and race-condition control | D, K |
| 2.49 | GENERATION OPERATION / ATTEMPT identity separation | K |
| 2.50 | Revocation barrier between authorization and execution | C, K |
| 2.51–2.58 | Legal blocks, scope, erasure, confirmation and legal closure | J |
| 2.59 | Independent authorization status dimensions | B |
| 2.60 | ATOMIC EXECUTION ADMISSION | D, K |
| 2.61 | FINANCIAL CLOSURE & LATE ADJUSTMENT | I, L |
| 2.62 | Admission boundary and actual execution start | K |
| 2.63 | Consumption point for a reserved authorization unit | D, K |
| 2.64 | Validation of allowed state transitions | B |
| 2.65–2.67 | JOB closure, independent closure dimensions and post-closure events | L |
| 2.68 | General architectural invariants | M |

**Allocation result: 68 of 68 numbered decisions (2.1–2.68) are assigned to one or more functional blocks.**

This confirms allocation coverage only. It does not mean that every decision's original wording has been independently recovered or that every requirement has already been traced to a technical component and test.

**Source-reconciliation qualification:** the exact approved content of decisions 2.10–2.12 remains unrecovered in the source material available for this document. Their range is allocated to block D as part of 2.9–2.13, but this allocation does not reconstruct or validate their missing decision text. The source-reconciliation gap remains open.

### 7.2 Functional block coverage

**A — Authorization issuance and scope**

Decision coverage: 2.1, 2.2, 2.6, 2.14.

**B — Lifecycle and status dimensions**

Decision coverage: 2.3, 2.7, 2.59, 2.64.

**C — Revocation, expiry and blocks**

Decision coverage: 2.4, 2.5, 2.20–2.27, 2.50.

**D — Quantity limits and atomic reservations**

Decision coverage: 2.9–2.13, 2.48, 2.60, 2.63.

**E — Multiple authorizations**

Decision coverage: 2.15–2.16.

**F — Delegation**

Decision coverage: 2.17–2.19.

**G — Revalidation and resumption**

Decision coverage: 2.25–2.28.

**H — Retry and engine fallback**

Decision coverage: 2.28–2.35.

**I — Budget and financial accounting**

Decision coverage: 2.36–2.47, 2.61.

**J — Legal restrictions and erasure**

Decision coverage: 2.51–2.58.

**K — Admission and actual execution start**

Decision coverage: 2.8, 2.48–2.50, 2.60, 2.62–2.63.

**L — JOB closure and post-closure events**

Decision coverage: 2.42–2.43, 2.61, 2.65–2.67.

**M — Architectural invariants**

Decision coverage: 2.68.

### 7.3 Overlapping block relationships

A decision may be assigned to more than one block where it establishes a rule spanning multiple functional responsibilities. In particular:

- 2.25–2.28 connect revalidation/resumption with retry control.
- 2.48 and 2.60 connect quantity/resource reservation with atomic admission and event ordering.
- 2.50 connects authorization revocation with the execution barrier.
- 2.61 connects financial closure with post-closure reconciliation.
- 2.62–2.63 distinguish admission, actual start and authorization-unit consumption.

These overlaps are intentional and do not duplicate or multiply the underlying decision.

### 7.4 Limits of this traceability matrix

This is a decision-to-functional-block allocation matrix. It is not yet a full requirement-level verification matrix. Technical design must extend traceability from each decision to:
- the responsible entities and data fields;
- operations and state transitions;
- API and integration contracts;
- failure and recovery behavior;
- acceptance criteria and automated tests.

## 8. Functional validation performed

The model was reviewed against seven end-to-end scenarios:
A. Ordinary generation.
B. Two concurrent launches.
C. Authorization revocation during generation.
D. Engine failure / UNKNOWN state.
E. Engine substitution.
F. System-imposed block.
G. Financial closure.

A functional cross-contour review covered:
- REQUEST & SPECIFICATION;
- TASK/JOB;
- GENERATION OPERATION / ATTEMPT;
- ENGINE MANAGEMENT;
- QUALITY CONTROL;
- RESULT / FEED & ARCHIVE;
- DATA & SECURITY;
- FILE & PRINT PRODUCTION;
- INTEGRATION / ORCHESTRA.

No critical functional contradiction was identified in the reviewed material. This is a logical review, not proof of implementation correctness, security certification, concurrency correctness or legal compliance.

Three explicit review cautions:
1. Do not collapse user authorization, operation admission, actual engine start, actual quantity consumption and execution completion. They are five different facts.
2. Quantity and financial/resource reservations participate in one coordinated admission procedure but remain different accounting dimensions.
3. Legal compliance closure is not reducible to JOB closure; legal obligations may continue after generation and financial reconciliation finish.

## 9. Open technical-design work

Before implementation, define and verify at minimum:

1. Canonical data model and ownership for AUTHORIZATION, DELEGATION, BLOCK, reservations, admission, start confirmation, events and closure records.
2. Formal state machines and allowed transitions for all independent status dimensions.
3. Transaction/locking/idempotency strategy for atomic admission and race handling.
4. Exact ordering semantics for concurrent admission, revocation, expiry and block events.
5. Provider protocol for start confirmation, stop requests, status reconciliation and UNKNOWN resolution.
6. Quantity reservation lifecycle and its relation to creative variant accounting.
7. Budget/compute reservation, provider billing reconciliation and safe limits for unknown costs.
8. Retry policy parameters, retry exhaustion, fallback chain and resumption contracts.
9. Legal-block source verification, jurisdiction/scope handling, retention/erasure workflows and external-provider evidence.
10. Append-only event integrity, correction events, retention and legally required erasure boundaries.
11. User-facing authorization, amendment, revocation, resumption, fallback, alerts and closure disclosures.
12. Automated acceptance tests for the seven reviewed scenarios plus failure injection, race conditions, duplicate commands and post-closure events.
13. Recovery and operational procedures for unresolved UNKNOWN states.
14. Reconcile the exact approved content of decisions 2.9–2.12 from DRAGA1/original discussion and update this document before claiming source completeness.

## 10. Readiness and change control

**Current status:** FUNCTIONAL MODEL CONSOLIDATED — TECHNICAL DESIGN NOT COMPLETED — SOURCE RECONCILIATION REQUIRED FOR 2.9–2.12.

This document does not establish READY FOR IMPLEMENTATION. That status requires completed technical design, resolved source gaps, defined contracts and schemas, testable transition rules, and a successful readiness review.

Any later amendment must:
- preserve the original decision history;
- identify the affected decision IDs and dependent sections;
- distinguish confirmed decisions from proposals and unresolved items;
- update traceability and validation evidence;
- retain the document's version/change history.

The publication of this specification records the functional decisions; it does not authorize coding, deployment, external data processing, or expansion of user authorization.
