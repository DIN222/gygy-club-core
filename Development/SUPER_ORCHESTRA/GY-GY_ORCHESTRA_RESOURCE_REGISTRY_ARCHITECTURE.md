# GY-GY ORCHESTRA — RESOURCE REGISTRY ARCHITECTURE

**Version:** 0.3.0  
**Date:** 2026-12-12  
**Status:** APPROVED ARCHITECTURAL BASELINE — DETAILED DESIGN OPEN  
**Related document:** `GY-GY_ORCHESTRA_CAPABILITY_REGISTRY_ARCHITECTURE.md` v0.1.5

> This document defines the RESOURCE and RESOURCE_INSTANCE responsibility boundary. CAPABILITY_BINDING and BINDING_INSTANCE remain normatively owned by CAPABILITY REGISTRY. This document does not redefine their contracts. Field-level schemas and lifecycle transition matrices remain future design work.

---

## 1. Purpose

RESOURCE REGISTRY describes the execution resources that ORCHESTRA may consider for performing operations.

A RESOURCE is an identifiable execution subject, service, system, device, software component, human participant or production unit that may provide one or more capabilities under defined conditions.

The registry allows ORCHESTRA to identify:
- what the resource is and what role it performs;
- who provides, owns, operates or maintains it;
- which concrete instances exist;
- what capabilities may be bound to it;
- what technical, organizational, qualification, availability and usage constraints apply;
- whether new assignments are permitted;
- which historical execution facts must remain traceable.

RESOURCE does not itself describe the capability being performed. That responsibility belongs to CAPABILITY REGISTRY.

### 1.1. Normative ownership and registry boundary

RESOURCE REGISTRY is the sole normative source for RESOURCE and RESOURCE_INSTANCE identity, profiles, provider/owner/operator/maintainer facts, configuration, state and lifecycle.

CAPABILITY REGISTRY is the sole normative source for CAPABILITY, CAPABILITY_BINDING and BINDING_INSTANCE, including the capability provision contract, INTERNAL / EXTERNAL classification and binding-level lifecycle.

The cross-registry responsibilities are:

- QUALIFICATION: CAPABILITY REGISTRY defines qualification requirements and criteria; RESOURCE REGISTRY maintains qualification confirmations for RESOURCE and RESOURCE_INSTANCE; binding-level qualification is maintained in the CAPABILITY REGISTRY context.
- AVAILABILITY: RESOURCE REGISTRY maintains availability facts for RESOURCE and RESOURCE_INSTANCE; CAPABILITY REGISTRY maintains binding-level applicability and restrictions. ORCHESTRA evaluates all required levels together for a specific execution.
- RESOURCE_ASSIGNMENT: owned by ORCHESTRA / ORC-001. RESOURCE REGISTRY supplies resource and instance facts; CAPABILITY REGISTRY supplies capability and binding facts. ORC-001 owns the task-specific assignment decision, its lifecycle and history.

References or read-only indexes in another registry do not create a second normative owner. No registry may silently redefine another registry's entity contract.

## 2. RESOURCE and CAPABILITY

The two entities must remain distinct:

- **CAPABILITY** describes what can be done.
- **RESOURCE** describes who or what can do it.

One RESOURCE may provide multiple CAPABILITY records through separate CAPABILITY_BINDING records. One CAPABILITY may be provided by multiple RESOURCES.

A RESOURCE record does not prove that the resource is currently available, qualified, authorized or suitable for a specific task.

## 3. Resource categories and profiles

The registry must support different resource profiles without forcing all resources into one identical technical shape.

Known profiles include:
- AI/model/service resources;
- software modules and internal execution services;
- external API/SaaS services;
- HUMAN resources;
- EQUIPMENT;
- PRODUCTION_UNIT.

### 3.1 HUMAN

For a HUMAN resource, RESOURCE identifies the person as an execution subject. Assignment to a task is represented separately by RESOURCE_ASSIGNMENT; a person does not become a new RESOURCE_INSTANCE merely because they receive a work assignment.

A stable canonical subject identity is required. It must not be equated with a changeable club passport number, login or external account identifier. External specialists may be registered when there is a legitimate basis for participation even if they do not have a club passport.

The registry should minimize copied personal data and use controlled references to the club identity model.

A person's participation does not automatically grant governance authority. Role, competence, qualification, availability, scope of responsibility and permitted actions are checked separately.

### 3.2 EQUIPMENT

EQUIPMENT describes a specific machine, device or technical unit. Its operational state, configuration, location, maintenance and capability bindings may be tracked independently.

### 3.3 PRODUCTION_UNIT

PRODUCTION_UNIT describes a production entity that may contain equipment, processes and other resources. It is not interchangeable with an individual piece of equipment.

The existence of a machine inside a production unit does not automatically create a duplicate independent executor record. Whether both entities can be assigned is determined by their own bindings and operating rules.

## 4. RESOURCE_INSTANCE

RESOURCE_INSTANCE represents a concrete instance of a logical RESOURCE.

Examples:
- a particular API connection or service deployment;
- a specific model configuration or endpoint;
- a particular software module in a defined environment;
- a specific machine or production unit;
- for HUMAN, the concrete person as the resource subject.

RESOURCE_INSTANCE may carry instance-specific:
- configuration and version;
- location and environment;
- technical condition;
- connection state;
- availability;
- limitations and constraints;
- qualification evidence;
- operational parameters.

Each RESOURCE_INSTANCE belongs to one logical RESOURCE.

## 5. RESOURCE_ASSIGNMENT

RESOURCE_ASSIGNMENT records the assignment of a resource to a TASK, TASK_STAGE or TASK_OPERATION for a defined period and purpose. Its normative ownership belongs to ORCHESTRA / ORC-001, not RESOURCE REGISTRY.

Assignment is not the same as resource identity or capability binding. ORC-001 owns the task-specific assignment decision, lifecycle, cancellation semantics and history. The assignment process must use current facts from RESOURCE REGISTRY and capability/binding facts from CAPABILITY REGISTRY, and check instance state, qualification, availability, constraints and permissions.

This section defines the boundary only. The exact field-level contract and assignment lifecycle remain open design work under ORC-001. RESOURCE REGISTRY may expose assignment references or resource-use history where required, but such references do not transfer ownership of RESOURCE_ASSIGNMENT to this registry.

## 6. CAPABILITY_BINDING boundary

CAPABILITY_BINDING is the relationship between a CAPABILITY and a RESOURCE that describes how the resource provides that capability.

The CAPABILITY REGISTRY is the sole normative owner of CAPABILITY_BINDING and BINDING_INSTANCE, including their schemas, execution contracts and lifecycles. RESOURCE REGISTRY does not redefine these entities; it exposes the RESOURCE and RESOURCE_INSTANCE identities to which their references resolve.

The conceptual relationship is:

`CAPABILITY ↔ CAPABILITY_BINDING ↔ RESOURCE`

`RESOURCE → RESOURCE_INSTANCE`

`CAPABILITY_BINDING → BINDING_INSTANCE`

`RESOURCE / RESOURCE_INSTANCE → RESOURCE_ASSIGNMENT → TASK execution`

Normative ownership is fixed as follows: CAPABILITY, CAPABILITY_BINDING and BINDING_INSTANCE belong to CAPABILITY REGISTRY; RESOURCE and RESOURCE_INSTANCE belong to RESOURCE REGISTRY; RESOURCE_ASSIGNMENT belongs to ORCHESTRA / ORC-001. Relationship cardinalities and field-level contracts remain to be designed, but do not reopen this ownership allocation.

## 7. Lifecycle and state separation

Independent lifecycles are required, with normative ownership separated as follows:
- RESOURCE and RESOURCE_INSTANCE — RESOURCE REGISTRY;
- CAPABILITY_BINDING and BINDING_INSTANCE — CAPABILITY REGISTRY;
- RESOURCE_ASSIGNMENT — ORCHESTRA / ORC-001;
- QUALIFICATION and AVAILABILITY — maintained by the owning registry for the relevant entity level, under the cross-registry responsibility rules in §1.1.

A positive state at one level must not automatically override a negative or unavailable state at another level.

Deactivation or retirement of a resource or instance blocks new assignments within its scope. It does not by itself prove that an already dispatched external operation has stopped.

For active or uncertain execution:
- preserve the TASK_ATTEMPT execution snapshot;
- record the resource status change as a new event;
- do not rewrite the attempt history;
- let State Manager apply the Transition Contract;
- keep uncertain external outcomes under observation;
- do not create a replacement attempt until a repeat is determined safe and permitted.

Formal state names and transition matrices remain open design work.

## 8. Provider, owner, operator and maintainer roles

The following roles may be held by different subjects:
- PROVIDER — supplies the resource;
- OWNER — owns the resource;
- OPERATOR — operates the resource;
- MAINTAINER — maintains the resource.

Role assignment does not automatically grant authority over ORCHESTRA task states or club governance decisions.

## 9. INTERNAL and EXTERNAL execution

The current Capability Registry Architecture defines the distinction between INTERNAL and EXTERNAL at the CAPABILITY_BINDING/execution-contract level, based on control over the substantive execution function rather than physical hosting alone.

The Resource Registry records the facts needed for that assessment, but should not independently override the classification rules defined by Capability Registry Architecture.

## 10. Governance and data integrity

Resource registration, qualification, assignment, suspension and retirement must be governed by authorized processes.

ORCHESTRA may discover resources, assess their properties and recommend changes. It must not silently grant qualifications, rights or administrative permissions.

Historical task snapshots must remain interpretable even when the current resource record or configuration changes.

## 11. Open design decisions

1. Final field-level RESOURCE and RESOURCE_INSTANCE schemas.
2. Formal resource categories, profile-specific fields and stable identifier policy.
3. RESOURCE and RESOURCE_INSTANCE lifecycle states and transition authority.
4. RESOURCE_ASSIGNMENT schema, lifecycle and cancellation semantics.
5. Detailed cross-registry qualification and availability contracts at resource, instance, binding and binding-instance levels, consistent with the agreed ownership allocation in §1.1.
6. Resource and instance eligibility facts and their versioning when consumed by ORC-001 assignment decisions.
7. Identity and privacy contract for HUMAN resources.
8. Equipment/production-unit composition and assignment rules.
9. Resource version/configuration snapshot requirements.
10. Registry event history, audit and retention requirements.

## 12. Approval and implementation status

The responsibility allocation between RESOURCE REGISTRY, CAPABILITY REGISTRY and ORCHESTRA / ORC-001 has been reconciled at the architectural level and confirmed by the user on 2026-12-12. This document is the normative architecture for RESOURCE and RESOURCE_INSTANCE only. It does not redefine the normative entities owned by CAPABILITY REGISTRY or ORC-001.

The architectural responsibility boundary and entity ownership defined by this document are approved. Field-level schemas, lifecycle transitions, qualification/availability contracts, identity/privacy details and resource composition remain open for subsequent detailed design.

**Architecture status:** APPROVED ARCHITECTURAL BASELINE — DETAILED DESIGN OPEN.  
**Implementation status:** not asserted.  
**Database/Supabase changes:** none.

---

## 13. Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-12-05 | Initial Resource Registry responsibility-separation draft |
| 0.2.0 | 2026-12-12 | Reconciled normative ownership: RESOURCE / RESOURCE_INSTANCE in this registry; CAPABILITY_BINDING / BINDING_INSTANCE in Capability Registry; RESOURCE_ASSIGNMENT in ORCHESTRA / ORC-001; qualification and availability responsibilities clarified |
| 0.3.0 | 2026-12-12 | Approved the architectural baseline for RESOURCE and RESOURCE_INSTANCE; confirmed registry ownership boundaries and retained detailed schemas, lifecycle matrices and technical contracts as future design work |
