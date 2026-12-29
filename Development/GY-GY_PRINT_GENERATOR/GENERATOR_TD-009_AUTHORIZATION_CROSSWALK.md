# GY-GY PRINT GENERATOR — TD-009 AUTHORIZATION & EXECUTION CROSSWALK

- **Document:** GENERATOR_TD-009_AUTHORIZATION_CROSSWALK
- **Version:** 0.1.1
- **Date:** 2026-12-29
- **Status:** USER-AGREED ARCHITECTURAL REQUIREMENTS — CROSSWALK DRAFT — TECHNICAL DESIGN / IMPLEMENTATION NOT VERIFIED
- **Repository:** `DIN222/gygy-club-core`
- **Branch:** `main`
- **Primary functional model:** [AUTHORIZATION_CONTROL_SPECIFICATION.md](./AUTHORIZATION_CONTROL_SPECIFICATION.md)
- **Related architecture:** TD-009 / DEC-13; SFW-013 Access Control Architecture; SFW-010 API Integration; Common Data Architecture §§3.11 and 15.

> This document preserves the agreed connection between the TD-009 / DEC-13 authorization-enforcement work and the actual GY-GY PRINT GENERATOR lifecycle. It is not a replacement for the Generator Authorization Control Specification, a general Club security policy, a technical implementation specification, or evidence that any enforcement mechanism has been implemented.

## 1. Why this crosswalk exists

The TD-009 discussion produced a substantial set of authorization, identity, enforcement, execution, data-protection and evidence requirements. Their value to the Generator is practical only when each requirement is connected to a Generator-owned operation, entity, boundary or user-visible scenario.

The Generator remains the implementation target. TD-009 supplies technical enforcement requirements and integration boundaries; it does not become a separate Generator product or take ownership of Generator permissions.

The existing [AUTHORIZATION_CONTROL_SPECIFICATION](./AUTHORIZATION_CONTROL_SPECIFICATION.md) remains the Generator-specific functional authority for creative authorization, scope, quantity, admission, actual start, retry/resumption, RESULT and JOB closure. This crosswalk connects that model to technical enforcement and shared Club architecture. It must not duplicate or silently amend the existing functional decisions.

## 2. Ownership and entity boundaries

The Generator owns the creative domain and its authorization decisions. ORCHESTRA coordinates technical work but cannot issue or enlarge creative permission.

| Generator entity / boundary | Generator responsibility | TD-009 enforcement consequence |
|---|---|---|
| **JOB** | Authorized generation work package, owner/initiator, exact specification binding, lifecycle and closure | Resolve the real subject and authority basis; validate JOB identity, owner, scope, status and closure before protected actions. |
| **GENERATION OPERATION (GO)** | One logical creative operation within a JOB | Bind authorization and quantity admission to the exact operation; distinguish new operation from retry/resumption. |
| **GENERATOR ATTEMPT** | One concrete Generator execution attempt for a GO | Revalidate authority and conditions for every launch; retain attempt identity, executor, engine provenance and outcome. |
| **EXECUTION OPERATION** | Actual technical execution activity coordinated through the execution/runtime boundary | Enforce technical identity, resource, environment and route constraints immediately before execution; technical task assignment is not creative authorization. |
| **RESULT** | Independently identified generated output and its quality/acceptance/transfer lifecycle | Protect creation, read, transformation, transfer, publication, archive and deletion as distinct actions; preserve provenance and version binding. |

The Generator hierarchy and ORCHESTRA task hierarchy remain distinct. Any coordination uses explicit identifiers and contracts. A TASK, TASK_ATTEMPT, resource assignment, service identity or successful technical execution does not itself grant permission to create a Generator result.

## 3. Enforcement architecture

The agreed enforcement model has six logical layers. These are control responsibilities, not a requirement to deploy six separate services.

1. **User interface — supportive only.** The UI may display available actions, request confirmation and explain decisions. Hiding or disabling a control is not a security boundary and must not be the only enforcement.
2. **API / backend — mandatory.** Every protected request is authenticated, context-validated and authorized server-side. Direct API calls cannot bypass the UI's intended flow.
3. **Database / RLS — mandatory.** Data access and mutation must be constrained independently at the persistence boundary. Backend checks alone do not justify unrestricted database access.
4. **Storage — mandatory.** File/object access, retrieval, overwrite, transfer and deletion require applicable identity, scope and object/version checks.
5. **Execution runtime — mandatory before execution.** The runtime validates the execution identity, current authorization/admission, operation binding, environment and resource constraints immediately before a launch.
6. **Routing / integration — mandatory.** Alternate routes, callbacks, webhooks, provider interfaces and inter-service calls cannot become bypass paths. The receiver verifies source authenticity and authorization context.

Event exchange must preserve and validate actor/authority context and message authenticity in coordination with TD-006. It is not a seventh independent permission system. A message or event is evidence/input, not authorization by itself.

## 4. Authorization decision and context

A technical authorization decision must be bound to, at minimum:

- subject and trusted identity;
- action;
- object/resource and exact version where applicable;
- scope and purpose;
- relevant context and conditions;
- authority basis / delegation chain;
- applicable policy version;
- decision identifier and evidence reference.

The decision outcome is **ALLOW**, **DENY** or **CONDITIONAL**. CONDITIONAL is not permission to start: every condition must be explicit, bounded and verifiably satisfied, followed by a fresh decision.

Three facts must remain separate:

1. **Permission / authority** — whether the actor is entitled to request the action.
2. **Authorization decision / admission** — whether the protected action is allowed now under the applicable conditions and reservations.
3. **Execution and business outcome** — what actually happened, including UNKNOWN where the result cannot yet be established.

Passing an authorization check does not prove execution started; an admitted operation does not prove a RESULT was produced or accepted.

## 5. Context propagation and revalidation

The authorization context is composed of three related parts:

- **IDENTITY CONTEXT** — the authenticated user, service, runtime or agent identity that actually makes the call;
- **AUTHORITY CONTEXT** — the permission, delegation or other authority basis under which the action is requested;
- **OPERATION CONTEXT** — the JOB, GO, ATTEMPT, execution operation, resource, purpose, scope and relevant exact version.

Context propagation carries evidence and constraints; it does not transfer or enlarge authority. When a service acts on behalf of an initiator, preserve both the actual service identity and the originating initiator.

Revalidate when the subject/executor, participant, route, environment, resource owner, policy, authorization, version, recovery state or other material context changes. A changed executor does not inherit the previous executor's rights. If the required identity, authority, freshness or binding cannot be verified, the protected action is denied or held pending reconciliation; it must never be converted into ALLOW by a fallback.

Context validity must be bounded and bound to the intended operation/resource. Replay protection, freshness checks and single-use semantics apply where required. Concrete token formats, cryptographic algorithms and providers remain undecided technical-design items.

## 6. Contract set preserved from DEC-13

The following contracts are agreed architectural requirements. They are grouped here by their practical Generator effect; they are not represented as implemented or as a complete physical/API schema.

### 6.1 Identity, authority and decision contracts

1. **Authorization Context Contract.** Carry identity, authority and operation context; preserve both service identity and originating initiator.
2. **Context Validity & Replay Protection.** Bound validity to the operation/resource; verify freshness and prevent replay; use single-use controls where required.
3. **Executor Change & Reauthorization.** A changed executor must pass its own identity and authority checks; no automatic rights inheritance.
4. **Authorization Denial & Escalation Responsibility.** ORCHESTRA cannot override DENY; retry cannot turn DENY into ALLOW; escalation goes to the authorized owner.
5. **Authorization Decision Response.** Preserve decision ID, outcome, policy version, authority reference, conditions, validity, reason code and audit reference; protect sensitive denial details.
6. **Conditional Authorization & Satisfaction Verification.** CONDITIONAL blocks execution until explicit conditions are verified and a fresh authorization decision is made.
7. **AI Agent Identity & Authorization Boundaries.** AI agents are distinct actors with their own permissions; user permissions are not inherited automatically; recommendations are not authorization.
8. **Manual Intervention & Operator Authorization.** Human intervention and operator actions require their own authority; an operator cannot silently bypass a control.
9. **Operation Participant Change & Authorization.** Each added participant is checked independently; removal blocks future access while preserving historical attribution.
10. **Privileged & Administrative Action Authorization.** Administrative capability does not imply unlimited access to Generator content, execution or results.

### 6.2 Execution lifecycle and concurrency contracts

11. **Mid-Execution Revocation & Controlled Interruption.** Revocation blocks new protected actions; running work is interrupted according to safety and reversibility; completed history remains immutable.
12. **Authorization / Execution / Business Outcome Separation.** Permission, execution facts and business outcomes remain independent and linked by explicit IDs.
13. **Concurrent Operations & Authorization Consistency.** Each operation is checked independently; material policy/authority/resource changes trigger revalidation; unresolved conflicts block.
14. **Batch Authorization & Per-Item Enforcement.** Batch permission does not automatically authorize every item; each item is checked; partial success is allowed only when expressly supported.
15. **Nested Operations & Authority Constraint Propagation.** Parent permission does not automatically grant child rights; restrictions may propagate; authority chains remain traceable.
16. **Deferred Execution & Just-in-Time Authorization.** A planning-time ALLOW is not a future launch permission; recheck immediately before execution.
17. **Retry Authorization & Attempt Revalidation.** Each new ATTEMPT is revalidated; a technical retry does not create new creative authority; materially changed requirements require a new specification/JOB; reconcile UNKNOWN first.
18. **Recovery & Authorization Revalidation.** Restoring infrastructure does not restore authority; reconcile UNKNOWN, recheck policy and identity, and authorize resumption separately.
19. **Security Failure Handling.** Fail closed for protected actions, do not silently fall back, preserve evidence and require controlled recovery.

### 6.3 Data, artifact and resource contracts

20. **Data / Artifact Version Binding & Authorized Transfer.** Bind authorization to the exact version/state; modification can invalidate applicability; verify transfer and recipient independently.
21. **External Data Transfer & Export Authorization.** Export, publish or external transfer is a distinct protected action; validate recipient, purpose, content, channel and amount.
22. **Data Lifecycle Action Authorization.** Read, archive, delete, anonymize, retention and restore are distinct actions; restore must not reintroduce data whose deletion remains mandatory.
23. **Resource Ownership & Shared Access Authorization.** Ownership, permission and delegation remain distinct; shared use does not grant every participant access.
24. **Data Read & Disclosure Authorization.** Read, search, view, download and disclosure are separately controlled; field-level or partial access may apply.
25. **Data Transformation & Derived Result Authorization.** Transformation is separately authorized; derived outputs retain source/provenance links and applicable restrictions; publication is separate.
26. **Environment Isolation & Cross-Environment Authorization.** Test and production identities, configuration and permissions remain separated; cross-environment data movement requires authorization.
27. **Secrets & Keys Lifecycle.** Credentials and cryptographic keys are centrally governed, purpose/service/environment separated, least-privileged, rotated and revocable; secrets are never exposed in audit evidence.
28. **Inter-System Identity & Authorization.** System authentication does not grant in-system permissions; inbound requests are independently authorized using SFW-010 and SFW-013 boundaries.
29. **Event / Message Authenticity & Authorization.** Verify source, integrity, context and replay/deduplication; an event or message is not an authorization grant.

### 6.4 Configuration and policy change authorization

30. **Configuration & Policy Change Authorization.** Configuration changes and policy changes are independently protected actions. Authorization to perform an operational Generator action does not itself grant authority to modify configuration or policy. The change must be bound to the authenticated actor, the affected configuration or policy object, the applicable authority and policy version, and the proposed change. Policy modification requires the distinct authority assigned to the policy owner or governance role. The resulting decision and change evidence must be retained. Where a material change affects the applicability of earlier authorization decisions, those decisions must be revalidated before further protected actions. If authority or applicability cannot be verified, the change is held or denied.

This contract is the Crosswalk destination for **DRAGA1 §106.6 source contract 17**. The functional wording above is an architectural elaboration for traceability; it is not presented as a verbatim quotation of the original source entry.

### 6.5 Source traceability — DRAGA1 §106.6

The source numbering below is preserved independently of the Crosswalk's internal contract numbering. This table prevents later regrouping of Crosswalk contracts from obscuring the original 29 source contracts.

| DRAGA1 §106.6 source no. | Original source contract title | Crosswalk contract no. | Traceability |
|---:|---|---:|---|
| 1 | Authorization Context Contract | 1 | Direct |
| 2 | Context Validity & Replay Protection | 2 | Direct |
| 3 | Executor Change & Reauthorization | 3 | Direct |
| 4 | Authorization Denial & Escalation Responsibility | 4 | Direct |
| 5 | Authorization Decision Response | 5 | Direct |
| 6 | Authorization / Execution / Business Outcome Separation | 12 | Direct; regrouped |
| 7 | Conditional Authorization & Satisfaction Verification | 6 | Direct; regrouped |
| 8 | Concurrent Operations & Authorization Consistency | 13 | Direct; regrouped |
| 9 | Batch Authorization & Per-Item Enforcement | 14 | Direct; regrouped |
| 10 | Nested Operations & Authority Constraint Propagation | 15 | Direct; regrouped |
| 11 | Deferred Execution & Just-in-Time Authorization | 16 | Direct; regrouped |
| 12 | Retry Authorization & Attempt Revalidation | 17 | Direct; regrouped |
| 13 | Manual Intervention & Operator Authorization | 8 | Direct; regrouped |
| 14 | Data / Artifact Version Binding & Authorized Transfer | 20 | Direct; regrouped |
| 15 | External Data Transfer & Export Authorization | 21 | Direct; regrouped |
| 16 | Data Lifecycle Action Authorization | 22 | Direct; regrouped |
| 17 | Configuration & Policy Change Authorization | 30 | Restored as a standalone Crosswalk contract |
| 18 | AI Agent Identity & Authorization Boundaries | 7 | Direct; regrouped |
| 19 | Resource Ownership & Shared Access Authorization | 23 | Direct; regrouped |
| 20 | Inter-System Identity & Authorization | 28 | Direct; regrouped |
| 21 | Event / Message Authenticity & Authorization | 29 | Direct; regrouped |
| 22 | Data Read & Disclosure Authorization | 24 | Direct; regrouped |
| 23 | Privileged & Administrative Action Authorization | 10 | Direct; regrouped |
| 24 | Environment Isolation & Cross-Environment Authorization | 26 | Direct; regrouped |
| 25 | Recovery & Authorization Revalidation | 18 | Direct; regrouped |
| 26 | Operation Participant Change & Authorization | 9 | Direct; regrouped |
| 27 | Data Transformation & Derived Result Authorization | 25 | Direct; regrouped |
| 28 | Mid-Execution Revocation & Controlled Interruption | 11 | Direct; regrouped |
| 29 | Security Failure Handling | 19 | Direct; regrouped |

**Traceability result:** all 29 numbered source contracts have an explicit Crosswalk destination. Crosswalk contract 27, **Secrets & Keys Lifecycle**, remains an additional standalone refinement of the wider DEC-13 requirements recorded after the numbered source-contract list; it is not a replacement for any of the 29 source contracts.

The wider DEC-13 work also preserves policy governance/versioning, trust boundaries, emergency access, incident response, audit/evidence integrity and privacy enforcement. These requirements use the established shared authorities rather than creating parallel Club-wide systems.

## 7. Generator lifecycle application

| Lifecycle point | Required check / evidence | Generator-specific invariant |
|---|---|---|
| JOB creation / authorization | Initiator identity, JOB owner, exact specification revision, explicit authorization and scope | A request or specification readiness is not permission to generate. |
| GO creation | Link to JOB and authorization; classify as new operation, retry or resumption | A new creative operation cannot be disguised as a technical retry. |
| ATTEMPT admission | Fresh authority, validity, blocks, scope, quantity path and technical resource reservations | Each ATTEMPT passes the Generator Authorization Gate and the technical enforcement checks. |
| Execution launch | Just-in-time final validation, executor/service identity, environment, route and resource checks | No engine command before successful admission and final start validation. |
| Retry / resumption | Reconcile prior outcome; verify unchanged requirements and first-start evidence where relevant; revalidate authority | UNKNOWN is neither NON-START nor ACTUAL START; do not repeat an uncertain launch. |
| RESULT creation | Bind RESULT to JOB, GO, ATTEMPT, exact specification and provenance | Generation success, RESULT quality and user acceptance remain distinct. |
| RESULT read / transform / export | Check action, recipient, purpose, object/version, data restrictions and channel | Possessing a RESULT reference does not grant unrestricted access or permission to publish it. |
| Feed / archive / deletion | Check owner, visibility, retention, archive and erasure requirements | Removing an item from a working feed is not deletion of its underlying RESULT; archive and legal erasure remain distinct. |
| JOB closure / recovery | Reconcile ATTEMPTs, UNKNOWN states, reservations, costs and independent closure axes | No silent resumption or closure while material execution uncertainty remains unresolved. |

## 8. Shared architecture and ownership boundaries

- **SFW-013** remains the functional access-control architecture and authority for roles, permissions, applicability, delegation, conflicts, contextual access and auditability.
- **SFW-010** supplies system/service authentication, protected credential exchange, API-level controls, expiry/refresh, callback authenticity and integration validation. It does not replace SFW-013.
- **Common Data Architecture §3.11** supplies the shared EVENT/AUDIT foundation. Do not create a parallel global event/audit log.
- **Common Data Architecture §15** supplies the shared privacy/data-protection foundation. Do not create a parallel privacy architecture.
- **TD-006** owns event/message exchange and delivery behavior; TD-009 ensures that identity, authority, authenticity and authorization context are preserved and checked.
- **TD-008** owns execution/runtime architecture; TD-009 supplies authorization requirements at the execution boundary.
- **TD-010** owns routing, monitoring, recovery and failover; those mechanisms must not bypass authorization or automatically restore authority.
- **ORCHESTRA** coordinates technical work and enforces its own technical boundaries; it does not issue Generator creative permission, alter domain policy or override a denial.
- **Generator Authorization Gate** remains a Generator-owned mandatory gate. Technical task assignment, resource allocation, service authentication or ORCHESTRA admission cannot replace it.

## 9. Required failure and validation scenarios

Each test follows: entry conditions → bypass/change attempt → enforcement point → expected result → audit evidence → PASS/FAIL.

At minimum, validate:

1. Direct API/backend access that bypasses the UI.
2. Expired, revoked or stale authorization/context.
3. Spoofed user, service, executor or agent identity.
4. Privilege escalation through delegation, nested tasks or operator intervention.
5. Cross-component, alternate-route, callback or provider bypass.
6. Recovery/resumption after interruption, failover or UNKNOWN outcome.
7. Audit/evidence alteration, omission or broken correlation.
8. Partial enforcement failure at one mandatory layer.
9. RESULT version changed after authorization but before transfer.
10. Unauthorized read, export, publication, archive or deletion.
11. Batch/parallel launch racing for the same creative quantity.
12. Executor/participant/environment change between admission and launch.

A successful UI test alone is insufficient. Tests must exercise the relevant backend, database/RLS, storage, runtime and routing/integration boundaries.

## 10. Technical decisions intentionally left open

The following are not selected or verified by this crosswalk:

- concrete token/session/context representation and cryptographic algorithms;
- service identity provider and credential/key management product;
- database/RLS policy structure and transaction/locking mechanism;
- storage provider and object-level enforcement mechanism;
- runtime enforcement implementation and engine/provider protocol;
- route, callback and message-signature mechanisms;
- exact policy evaluation engine and policy deployment/versioning mechanism;
- event/audit integrity implementation and retention mechanics;
- concurrency, fencing, lease and idempotency implementation details;
- automated test harness, operational monitoring and incident tooling.

These must be decided in the relevant technical design documents and tested against the Generator lifecycle. This crosswalk does not authorize implementation or technology selection.

## 11. Status and next practical step

**Current status:** architectural requirements agreed and connected to Generator lifecycle; existing Generator Authorization Control Specification remains the functional baseline; TD-009 technical details and implementation are not verified.

The next practical work is not to expand this crosswalk into a general security program. It is to inspect the existing Generator Authorization Control Specification against the lifecycle table in §7, identify only concrete missing technical controls, then select the smallest implementable vertical slice:

1. create/authorize one JOB and exact specification;
2. create one GO;
3. pass the Generator Authorization Gate and technical pre-execution checks;
4. launch one ATTEMPT through one permitted engine;
5. capture the RESULT with provenance;
6. verify that unauthorized direct access and retry cannot bypass the controls.

Only after the vertical slice is technically specified should its implementation tasks and tests be created. Preserve the distinction between architectural agreement, technical design, implementation and verified operation.
