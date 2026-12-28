# GY-GY PRINT GENERATOR — EXECUTION COORDINATION FUNCTIONAL MODEL

- **Document:** GENERATOR_EXECUTION_COORDINATION_FUNCTIONAL_MODEL
- **Version:** 0.1.0
- **Date:** 2026-12-28
- **Status:** FUNCTIONAL ARCHITECTURAL MODEL — D-01–D-21 AGREED; TECHNICAL DESIGN NOT COMPLETED
- **Domain:** GY-GY PRINT GENERATOR
- **Source decision block:** T-01.D-01–T-01.D-21
- **Related architecture:** [GY-GY_PRINT_GENERATOR_ARCHITECTURE_CONCENTRATE.md](GY-GY_PRINT_GENERATOR_ARCHITECTURE_CONCENTRATE.md)
- **Related authorization model:** [AUTHORIZATION_CONTROL_SPECIFICATION.md](AUTHORIZATION_CONTROL_SPECIFICATION.md)
- **Repository:** `DIN222/gygy-club-core`
- **Location:** `Development/GY-GY_PRINT_GENERATOR/`

> This document consolidates the agreed functional architecture for dependencies, admission, concurrent execution and resource coordination. It is not a physical database schema, API specification, implementation design, or evidence that any control has been implemented or tested.

## 1. Purpose and scope

This model defines how GENERATION OPERATIONs are coordinated before and during execution, how their dependencies are evaluated, how concurrent work is controlled, and how shared technical resources are reserved, consumed, released and reconciled.

The model complements the Generator domain hierarchy:

**JOB → GENERATION OPERATION → ATTEMPT → EXECUTION OPERATION → RESULT**

It does not replace the Generator's authorization model, existing event/history architecture, or ORCHESTRA-owned technical execution and access-control mechanisms. Responsibilities that can be supplied by existing ORCHESTRA infrastructure should be reused through explicit contracts rather than duplicated.

## 2. Dependency model

### 2.1. DEPENDENCY as an independent entity

DEPENDENCY is a standalone entity, not merely a field on GENERATION OPERATION. Each dependency has its own `dependency_id` and explicit relationship to the dependent and prerequisite operations.

A GENERATION OPERATION may have multiple dependencies. One prerequisite operation may be referenced by multiple dependent operations. Self-dependencies and dependency cycles are prohibited.

The existing dependency taxonomy and evaluation vocabulary defined in the shared architecture baseline (§83) remain authoritative and are reused without renaming:

- Types: `PREREQUISITE`, `RESULT_DEPENDENCY`, `APPROVAL_DEPENDENCY`, `SYNCHRONIZATION`, `EXTERNAL_CONDITION`.
- Evaluation outcomes: `SATISFIED`, `BLOCKED`, `DEPENDENCY_FAILED`, `DEPENDENCY_UNKNOWN`.

### 2.2. Dependency evaluation

Evaluation is type-aware and does not itself mutate GENERATION OPERATION state.

- `RESULT_DEPENDENCY` requires an available RESULT that satisfies the defined condition; ENGINE success alone is insufficient.
- `APPROVAL_DEPENDENCY` requires valid approval from an authorized subject.
- `EXTERNAL_CONDITION` requires confirmation from an appropriate external source.
- Each evaluation records its time, basis and evidence.
- New facts may change the current evaluation, but previous evaluations remain in history.

A dependency configuration change is a distinct event. The previous and new configurations are retained and the affected dependency is reevaluated. Before an operation starts, the applicable current conditions govern admission. An already-running ATTEMPT retains its execution snapshot; whether a changed condition requires stopping, continuing or another decision is assessed separately. Completed actions are not retroactively changed.

### 2.3. Dependency graph and group logic

The dependency graph is a directed acyclic graph (DAG). GENERATION OPERATIONs are nodes and DEPENDENCY records are directed edges. The graph permits multiple incoming and outgoing edges and parallel independent branches. Every graph change is checked for cycles. The graph is a view over standalone dependency records, not a replacement for them.

Where dependencies form an explicit group, the group has a `dependency_group_id` and one of these evaluation modes:

- `ALL_REQUIRED` (AND);
- `ANY_REQUIRED` (OR);
- `THRESHOLD` (N-of-M).

Individual dependency evaluations are preserved; the group also has an aggregate evaluation. Membership changes are historized. A failed alternative does not block an ANY/THRESHOLD group while sufficient valid alternatives remain. A group becomes `DEPENDENCY_FAILED` only when all valid options required to satisfy its rule have been exhausted.

Failure of a prerequisite does not automatically mutate the state of downstream operations. Required failed dependencies prevent admission. Downstream effects are represented through dependency evaluation, not implicit state changes. After prerequisite recovery, affected dependencies and groups are reevaluated with full history retained.

## 3. Execution admission

### 3.1. EXECUTION ADMISSION GATE

The EXECUTION ADMISSION GATE is the logical control immediately before actual ENGINE execution. It evaluates, at minimum:

1. Authorization;
2. Specification;
3. Dependencies;
4. GENERATION OPERATION state;
5. ATTEMPT constraints;
6. Resource availability;
7. Execution eligibility.

Admission outcomes are `ADMITTED`, `DENIED` and `PENDING`.

`ADMITTED` means that the operation has passed the admission decision; it does not mean that the ENGINE has started. The decision, reasons and evidence are recorded. Critical conditions are rechecked when they change. Creating an ATTEMPT does not itself authorize execution.

### 3.2. ADMISSION SNAPSHOT

Each admitted ATTEMPT is linked to an `admission_id` and an immutable ADMISSION SNAPSHOT containing, as applicable:

- ATTEMPT identity;
- exact specification revision;
- dependency states and evaluations;
- authorization result;
- GENERATION OPERATION state;
- ATTEMPT constraints;
- resource availability;
- admission-rule version;
- timestamp and admission outcome.

ADMISSION SNAPSHOT and EXECUTION SNAPSHOT are distinct. The former records why execution was permitted; the latter records the actual execution parameters. An original snapshot is immutable. A critical pre-start change requires a new admission check and a new record.

### 3.3. Admission validity

An `ADMITTED` decision is not indefinite. Its validity is limited by any configured expiry and by relevant changes to critical conditions, including authorization revocation/change, required dependency changes, specification changes or execution-constraint changes.

Immediately before actual ENGINE start, the system verifies that the admission remains valid. Validity outcomes are:

- `VALID`;
- `EXPIRED`;
- `INVALIDATED`;
- `REVOKED`.

An expired, invalidated or revoked admission does not delete or rewrite the ATTEMPT. History is retained and a new admission decision is required before proceeding.

## 4. Concurrent execution and resource coordination

### 4.1. Concurrent execution

Independent GENERATION OPERATIONs may execute concurrently. Operations connected by mandatory dependencies follow the order established by the dependency graph. The permitted number of active ATTEMPTs is controlled separately for each operation.

Concurrent work must not cause conflicting changes to the same RESULT or another shared resource. A resource conflict is resolved before admission or execution. There is no universal concurrency limit: the applicable limit depends on ENGINE configuration, resource capacity and the execution environment.

Coordination decisions and outcomes are recorded in HISTORY.

### 4.2. RESOURCE LOCK

RESOURCE LOCK binds a resource to an owning GENERATION OPERATION or ATTEMPT. Supported lock modes are:

- `SHARED` — concurrent compatible use is permitted;
- `EXCLUSIVE` — exclusive ownership is required.

A lock has a validity period or release condition. Loss of connection with its owner does not prove that the resource is free. Potentially stale locks are detected by a separate control. Release, expiry and forced removal are recorded in HISTORY. A lock must not be removed solely on an assumption that execution has ended.

### 4.3. DEADLOCK detection

A DEADLOCK is a cycle of resource waits (for example, one operation holds resource X and waits for Y while another holds Y and waits for X).

The system detects the cycle, records the participating operations and resources, and prevents new locks from worsening the conflict. It determines possible resolution paths. Detection alone does not set any operation to `FAILED` and does not automatically interrupt active ATTEMPTs.

### 4.4. DEADLOCK resolution

The agreed resolution modes are:

- `WAIT` — continue waiting where the condition may resolve without intervention;
- `RELEASE` — release a lock only where it is confirmed that its owner no longer needs the resource;
- `ABORT` — controlled termination of a selected conflicting operation, only where safe and authorized;
- `MANUAL RESOLUTION` — refer the case to an authorized decision-maker.

An operation must not be selected for termination arbitrarily. Before `ABORT`, side effects and recovery possibilities are assessed. Resource ownership and lock history are not erased. Each resolution decision and its outcome has its own history record.

### 4.5. RESOURCE FAIRNESS

Resource allocation takes account of waiting time and request order. Priorities may affect queue order but must not bypass mandatory dependencies or safety restrictions. Prolonged waiting is surfaced as `RESOURCE_STARVATION`.

Increasing priority does not automatically interrupt an active ATTEMPT. Priority changes and allocation decisions are recorded in HISTORY. The allocation algorithm remains configurable; no universal algorithm is imposed by this model.

## 5. Resource capacity, usage and lifecycle

### 5.1. RESOURCE CAPACITY

Each managed resource has a description of its available capacity. An operation declares the amount it requires, and ADMISSION checks whether sufficient capacity is available.

Reservation and actual consumption are distinct. Actual use and release are tracked separately. A change in available capacity must not silently invalidate existing commitments.

Insufficient capacity may produce `PENDING` or `DENIED` at admission, depending on the reason and whether waiting is possible. Reservation, consumption and release history is retained. Free capacity alone does not authorize execution.

### 5.2. RESOURCE USAGE ACCOUNTING

The resource ledger distinguishes:

- `RESERVED` — amount reserved for an operation;
- `CONSUMED` — amount actually used;
- `RELEASED` — amount no longer held by the operation.

These measures are not interchangeable. Entries are linked to the resource, GENERATION OPERATION and ATTEMPT. Repeated consumption messages must not double-count usage. Corrections are separate records and do not rewrite history.

When the execution outcome is unknown, consumption must not automatically be treated as zero. Differences between reservation and observed use are sent to RECONCILIATION.

### 5.3. RESOURCE USAGE LIMITS

Limits may be defined at GENERATION OPERATION, ATTEMPT and JOB levels. Each limit is either:

- `SOFT LIMIT` — reaching the configured threshold generates a warning;
- `HARD LIMIT` — reaching the limit blocks further consumption or initiates a predefined safe-stop procedure.

Limit breaches are recorded as separate facts and are not hidden by ledger corrections. A limit change during execution preserves the previous configuration and the reason for change. Exceeding a limit does not automatically set the entire JOB to `FAILED`.

### 5.4. RESOURCE RELEASE

A resource is released when the end of its use is confirmed. Successful ATTEMPT completion does not automatically release every resource; some resources may still be needed for RESULT registration or subsequent processing.

For `FAILED`, `INTERRUPTED` and `UNKNOWN OUTCOME`, release is assessed separately for each resource. An unknown resource state is not treated as free without confirmation or reconciliation. Partial release is permitted and tracked separately.

Each release records the resource, owner, amount, basis and time. Repeated release of the same amount must not cause double accounting.

### 5.5. RESOURCE LEASE

RESOURCE LEASE is a time-bounded association between a resource and its owner. Renewal requires a separate confirmation. Expiry does not prove that actual execution has stopped.

After expiry, the system checks the owner's state and whether safe release is possible. If the owner's state is unknown, the resource is not released automatically. Reacquiring a LEASE must not conflict with an existing valid ownership claim.

Creation, renewal, expiry, revocation and release of a LEASE are recorded in HISTORY.

### 5.6. RESOURCE RECOVERY

Loss of connection to an ENGINE or resource owner triggers verification, not automatic release. Verification outcomes are:

- `USAGE_CONFIRMED`;
- `USAGE_NOT_CONFIRMED`;
- `USAGE_UNKNOWN`.

With `USAGE_UNKNOWN`, the resource remains protected against incompatible reuse. Confirmed cessation of use permits restoration of availability. Recovery does not rewrite previous locks, LEASE records or usage entries. Each recovery action has its own identity, basis and outcome in HISTORY.

### 5.7. RESOURCE RECONCILIATION

Reconciliation compares:

1. registered reservations;
2. active RESOURCE LOCKs;
3. RESOURCE LEASEs;
4. `RESERVED`, `CONSUMED` and `RELEASED` accounting;
5. actual resource state reported by the ENGINE or another trustworthy source.

Reconciliation outcomes are:

- `CONFIRMED` — accounting and actual state agree;
- `CONTRADICTED` — a confirmed discrepancy exists;
- `UNRESOLVED` — reliable evidence is insufficient.

For `CONTRADICTED` or `UNRESOLVED`, the system must not silently correct the ledger or treat the resource as free. A separate decision is required for correction or recovery. Source evidence, conclusions and corrections are retained in HISTORY.

## 6. History, evidence and integrity requirements

The model relies on immutable source facts and separately recorded decisions. At minimum, the relevant history must allow reconstruction of:

- dependency configuration changes, individual evaluations and group evaluations;
- admission decisions, reasons, evidence, rule version and snapshots;
- concurrency decisions and resource conflicts;
- lock acquisition, renewal, release, expiry and forced removal;
- DEADLOCK detection, participants, resolution mode and outcome;
- capacity observations, reservations, consumption, limits, breaches and releases;
- LEASE lifecycle;
- resource recovery and reconciliation, including source evidence and corrective decisions.

An evaluation or reconciliation result does not overwrite its source facts. Corrections and later findings are additional linked records.

## 7. Relationship to existing architecture

1. The shared DEPENDENCY model and its type/evaluation vocabulary remain authoritative; this document extends their application to GENERATION OPERATIONs.
2. Generator authorization remains governed by the companion AUTHORIZATION CONTROL SPECIFICATION. Admission includes authorization validation but does not replace it.
3. EVENT, STATE, HISTORY, idempotency, unknown-outcome handling, reconciliation and recovery principles remain aligned with the common architecture baseline.
4. ADMISSION SNAPSHOT and EXECUTION SNAPSHOT remain distinct records with different purposes.
5. The model does not imply a second task/event/audit subsystem. Existing ORCHESTRA services may supply shared technical mechanisms through explicit contracts; Generator retains its domain-specific responsibilities.

## 8. Open technical-design work

The following are intentionally not specified here and must be resolved during technical design rather than guessed:

- physical representation and ownership boundaries for resources, locks, leases and ledgers;
- exact lock compatibility matrix and resource identity model;
- lease renewal, expiry and safe-release algorithms;
- concurrency/queue policy and configurable fairness parameters;
- resource measurement units, sampling frequency and authoritative telemetry sources;
- exact thresholds and safe-stop behavior for HARD LIMIT;
- transaction boundaries, idempotency keys and consistency guarantees;
- integration contracts with ORCHESTRA execution, event, evidence and access-control services;
- operational and failure-injection acceptance tests.

The seven previously agreed Generator E2E scenarios remain the current validated set. Additional scenarios are deferred until actual GENERATOR operation provides evidence and practical cases.

## 9. Status boundary

T-01.D-01–T-01.D-21 are **AGREED at functional architectural level**. This publication records the model and its boundaries; it does not claim that technical design, implementation, automated enforcement, testing, deployment or operational readiness is complete.
