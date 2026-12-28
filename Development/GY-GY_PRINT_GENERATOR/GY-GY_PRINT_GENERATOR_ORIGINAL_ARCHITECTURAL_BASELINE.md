# GY-GY PRINT GENERATOR — ORIGINAL ARCHITECTURAL BASELINE

- **Document:** GY-GY_PRINT_GENERATOR_ORIGINAL_ARCHITECTURAL_BASELINE
- **Version:** 0.1.0
- **Date:** 2026-12-28
- **Status:** PRELIMINARY ARCHITECTURAL BASELINE — PRESERVED; MAPPING TO ARCHITECTURE CONCENTRATE REQUIRED
- **Source:** DRAGA1.md, §103, “Точка перехода №2 — GY-GY PRINT GENERATOR” (2026-12-25)
- **Related document:** [GY-GY PRINT GENERATOR — ARCHITECTURE CONCENTRATE v0.7.5](GY-GY_PRINT_GENERATOR_ARCHITECTURE_CONCENTRATE.md)
- **Repository location:** `Development/GY-GY_PRINT_GENERATOR/`
- **Document type:** Source architectural baseline; not a final architecture, technical specification, or implementation plan

## 1. Purpose and status

This document preserves the preliminary functional composition of GY-GY PRINT GENERATOR CORE recorded in DRAGA1 §103 before its functions were further distributed and detailed across the Architecture Concentrate.

It exists to prevent an earlier architectural grouping from disappearing during consolidation. It is a comparison baseline, not an instruction to restore the earlier structure unchanged and not proof that every listed module, layer, or mechanism has been finally approved.

The baseline is retained in three parts:

1. twelve proposed GENERATOR CORE modules;
2. three functional layers;
3. five cross-cutting mechanisms.

**Current status:** the baseline is preserved. Its correspondence with the current Architecture Concentrate v0.7.5 has not yet been fully mapped. Decisions to retain, merge, split, rename, relocate, or replace elements remain OPEN until that mapping and its evidence are reviewed.

## 2. Architectural position and responsibility boundaries

GY-GY PRINT GENERATOR is an independent creative functional system of GY-GY Club. It creates graphic content and manages generation, creative alternatives, and the continuity of the user's creative work.

The preliminary responsibility boundaries recorded in §103 are:

| System | Responsibility boundary |
|---|---|
| GY-GY PRINT GENERATOR | Creation of graphic content and management of generation |
| GY-GY EDITOR | Manual editing, objects/layers, project and editing result |
| PRINT Object | PRINT identity, versions, authorship, provenance, rights and lifecycle |
| PRINT CORE | PRINT-specific workflow, preservation and transfer |
| THE PRINT PARLOUR | Catalogue, review and publication |
| ATELIER | Product configuration and production |
| ORCHESTRA | Separate club-wide coordination architecture |

The Generator may interact with these systems through defined interfaces and contracts. Its independent creative responsibility must not be confused with the coordination, editing, rights, publication, or production responsibilities of those systems.

## 3. GENERATOR CORE — twelve preliminary modules

The following twelve-module composition is reproduced from DRAGA1 §103. The short role descriptions below are orientation glosses based on the module names and the §103 concept; they are not approved detailed specifications or final responsibility assignments.

| ID | Preliminary module | Working role indication | Mapping status |
|---|---|---|---|
| GCC-01 | REQUEST INTAKE | Receive and register the user's incoming creative request | REQUIRES MAPPING |
| GCC-02 | REQUEST INTERPRETER | Interpret the request and derive structured intent and requirements | REQUIRES MAPPING |
| GCC-03 | GENERATION SPECIFICATION | Form and maintain the structured generation specification | REQUIRES MAPPING |
| GCC-04 | GENERATION PLANNER | Plan the generation work and its required execution path | REQUIRES MAPPING |
| GCC-05 | ENGINE REGISTRY | Maintain information about available generation engines and their capabilities | REQUIRES MAPPING |
| GCC-06 | RESOURCE MANAGER | Coordinate the resources and execution modes required for generation | REQUIRES MAPPING |
| GCC-07 | JOB ORCHESTRATOR | Coordinate JOB-level work and the generation operations belonging to it | REQUIRES MAPPING |
| GCC-08 | ENGINE EXECUTION GATEWAY | Provide the controlled execution connection to generation engines | REQUIRES MAPPING |
| GCC-09 | RESULT INTAKE | Receive engine outputs and execution outcomes into the Generator domain | REQUIRES MAPPING |
| GCC-10 | RESULT VALIDATOR | Validate received results against applicable requirements and quality constraints | REQUIRES MAPPING |
| GCC-11 | RESULT & ITERATION MANAGER | Manage results and the continuity/development of creative alternatives | REQUIRES MAPPING |
| GCC-12 | PROVENANCE & HANDOFF MANAGER | Preserve provenance and coordinate transfer to the appropriate external system | REQUIRES MAPPING |

### 3.1. Interpretation constraints

- The twelve entries are a preliminary functional decomposition, not a declaration that twelve separately deployed services or technical components must exist.
- A module's function may be represented by several current entities, rules, workflows, or functional blocks.
- Several preliminary modules may later be consolidated into one current component, provided their responsibilities and control points remain explicit.
- A module may be split if the mapping demonstrates materially distinct responsibilities or lifecycles.
- No final one-to-one mapping between modules and the current concentrate sections is asserted by this document.

## 4. Three preliminary functional layers

DRAGA1 §103 records three functional layers:

1. **CONTROL LAYER**
2. **EXECUTION & RESULT LAYER**
3. **CREATIVE CONTINUITY LAYER**

These are preserved as architectural groupings. They must not automatically be interpreted as deployment tiers, software packages, process boundaries, or independent services.

The exact assignment of all twelve modules to these layers is not established in this baseline and remains part of the mapping work. The mapping must also determine whether the current Architecture Concentrate expresses these concerns as layers, distributed responsibilities, or another valid architectural arrangement.

## 5. Five preliminary cross-cutting mechanisms

DRAGA1 §103 records five mechanisms intended to operate across functional modules and layers:

1. **Identity & Correlation**
2. **State Management**
3. **Event & History**
4. **Error & Recovery**
5. **Access & Consent**

They are cross-cutting mechanisms, not additional entries in the twelve-module list. Their purpose is to ensure that identity and relationships, state transitions, event/history records, failure and recovery behavior, and access/consent controls remain coherent across the Generator.

Their exact boundaries, records, interfaces, and allocation between GENERATOR and shared ORCHESTRA capabilities require mapping. This baseline does not imply that every mechanism must be implemented independently inside GENERATOR; reuse through explicit contracts remains possible where the responsibility is genuinely shared.

## 6. Preliminary engine landscape and common contract

The §103 baseline names the following possible generation engines:

- VECTOR ENGINE
- AI ENGINE
- STYLE ENGINE
- VARIATION ENGINE
- COMPOSITION ENGINE
- TYPOGRAPHY ENGINE
- IMAGE PROCESSING ENGINE

The list describes a preliminary extensible engine landscape. It does not mean that all engines are implemented, selected for the first release, or required in the MVP.

A common **Generation Engine Contract** was also identified. Its expected coverage includes:

- engine capabilities;
- input requirements and accepted parameters;
- execution initiation and job identity;
- intermediate execution states;
- results and errors;
- resource and cost information;
- provenance;
- engine/version information and limitations.

The engine landscape and contract are recorded here as adjacent architectural context. They are not additional modules in the twelve-module CORE list. Their detailed current treatment is to be checked against the engine capability, selection, resource, and integration provisions in the Architecture Concentrate.

## 7. Relationship to the current Architecture Concentrate v0.7.5

The current concentrate contains substantial functional detail across its domain model, request/specification chain, execution lifecycle, engine selection, result lifecycle, creative continuity, system boundaries, and governance sections.

That distributed detail must be compared with this original grouping before any conclusion is made that a module, layer, or mechanism was intentionally removed, superseded, or redesigned.

The mapping must distinguish at least:

- **DIRECT** — the current architecture preserves substantially the same responsibility and boundary;
- **DISTRIBUTED** — the responsibility is present across multiple current sections/entities/rules;
- **TRANSFORMED** — the responsibility remains but its boundary, ownership, or lifecycle has materially changed;
- **NOT FOUND** — no adequate current representation has been identified;
- **UNRESOLVED** — evidence is insufficient to determine the relationship.

A mere difference in document organization or level of detail is not, by itself, an architectural contradiction.

## 8. Required mapping and decision process

The next review must produce a traceable mapping with, at minimum, these columns:

`ORIGINAL ELEMENT → ORIGINAL RESPONSIBILITY → CURRENT FUNCTIONAL BLOCK / ENTITY / RULE → CURRENT DOCUMENT LOCATION → RELATIONSHIP STATUS → GAP / CHANGE → REQUIRED DECISION`

The review is to be completed in three passes:

1. **Twelve modules:** map each GCC-01–GCC-12 to the current functional blocks, entities, lifecycle rules, and interfaces.
2. **Three layers:** determine whether the current architecture preserves the layer concerns and whether the earlier layer grouping remains useful.
3. **Five mechanisms:** map each mechanism across current identity, state, event/history, recovery, access, and consent provisions; distinguish Generator-owned responsibilities from shared infrastructure.

For every material difference, record whether it is:
- an intentional and justified architectural evolution;
- a valid redistribution of responsibility;
- an omission or loss during consolidation;
- a duplication or boundary conflict;
- or an unresolved issue requiring a new decision.

Only after the mapping is reviewed should the architecture decide what to retain, merge, split, rename, relocate, or replace.

## 9. Explicit non-claims and implementation boundary

This document does **not** claim that:

- the twelve modules are a final approved decomposition;
- the three layers have a final module allocation;
- the five mechanisms have final internal specifications;
- the engine list is a committed implementation scope;
- the Generation Engine Contract is fully specified or implemented;
- the Generator technical design or implementation is complete.

The baseline is an architectural preservation and traceability artifact. It does not authorize implementation changes or modify the normative status of the Architecture Concentrate.

## 10. Change control

Changes to this baseline must preserve its source traceability to DRAGA1 §103. If later mapping demonstrates that an element has been superseded, retain the original baseline and record the disposition and rationale rather than silently rewriting the historical source composition.

Any future change to repository files remains subject to the user's explicit authorization.
