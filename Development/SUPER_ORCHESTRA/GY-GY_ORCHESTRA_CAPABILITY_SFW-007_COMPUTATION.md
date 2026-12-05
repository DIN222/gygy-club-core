# GY-GY ORCHESTRA — CAPABILITY SPECIFICATION

**ID:** `SFW-007`  
**Name:** `COMPUTATION`  
**Qualification:** `ATOMIC`  
**Domain:** `SOFTWARE / COMPUTATION`  
**Version:** `1.0.0`  
**Date:** `2026-12-05`  
**Status:** ARCHITECTURALLY APPROVED

---

## 1. Purpose

`SFW-007 COMPUTATION` is an atomic software capability that executes arithmetic, mathematical, numerical and algorithmic operations on input values and data sets according to supplied formulas, rules and algorithms, producing computational results.

The capability performs computation. It does not independently interpret the meaning or business implications of the result, decide what action should follow, or design a new intellectual or scientific model.

## 2. Functional scope

The capability includes:

1. Arithmetic operations: addition, subtraction, multiplication, division, powers, roots, percentages and other standard numeric operations.
2. Evaluation of mathematical expressions, formulas and functions supplied as part of the task.
3. Numerical computation using specified methods, including iterative and approximation methods.
4. Execution of predefined computational algorithms.
5. Sequential and parallel execution of computational operations.
6. Batch computation over collections, tables and large data sets.
7. Scalar calculations and calculations returning collections or structured computational results.
8. Intermediate computational steps required to obtain the requested result.
9. Repeated execution of the same calculation for multiple input values or records.
10. Computational precision, rounding and numeric representation according to supplied requirements and the selected execution environment.
11. Reporting computational completion, errors and relevant technical execution information.

The listed modes and scales describe ways of executing the same capability. Parallelism, batch size or data volume do not by themselves change its `ATOMIC` qualification.

## 3. Inputs

Depending on the task, inputs may include:

- numeric values and variables;
- collections, arrays, tables or other data sets;
- formulas and mathematical expressions;
- predefined algorithms and computational methods;
- parameters, constants, units and precision requirements;
- execution constraints and requested output structure.

The capability may receive prepared inputs from other capabilities. It is not responsible for independently generating the intellectual content of formulas or interpreting source information.

## 4. Outputs

Outputs may include:

- a scalar numeric result;
- a collection or table of computed values;
- a structured computational result;
- intermediate values when requested or required;
- technical execution status, errors and precision-related information.

The result may be passed to another capability or to the ORCHESTRA task context.

## 5. Qualification rationale — ATOMIC

`COMPUTATION` is classified as `ATOMIC` because its defining responsibility is one coherent functional operation: executing specified computation and returning its result.

The operation may contain many arithmetic steps, process many records, or use parallel execution. Such internal complexity does not make it a composite capability: the capability does not independently coordinate distinct business functions or combine separate capability responsibilities.

## 6. Boundaries with neighboring capabilities

### 6.1 Data and file capabilities

- `SFW-005 DATA_TRANSFORMATION` changes the structure, organization or representation of data according to rules. `COMPUTATION` calculates values. A larger workflow may use both.
- `SFW-006 DATA_VALIDATION` checks data against schemas, types, constraints and quality rules. It does not replace computation.
- `SFW-003 FILE_VALIDATION` checks technical correctness of a file. It is distinct from checking input data or calculating results.
- `SFW-002 FILE_CONVERSION` changes a file format or representation; it is not a computational task merely because conversion uses algorithms.
- `SFW-001 FILE_CREATION` creates a file. Materializing a computational result as a file is a separate file-creation responsibility.
- `SFW-004 FILE_STORAGE` manages file-object storage lifecycle, not calculation.

### 6.2 Data aggregation

`SFW-005 DATA_TRANSFORMATION` may select, group, filter or organize records and define the data set to be aggregated. `SFW-007 COMPUTATION` performs the numeric calculation over the supplied values, such as a sum, mean or other indicator. A task may invoke both capabilities without merging their responsibilities.

### 6.3 Intelligent capabilities

- `INT-001` and other intelligent generation capabilities may create intellectual content, models or proposed formulas. `SFW-007` executes a supplied formula or algorithm; it does not independently invent the intellectual method.
- `INT-002` rewriting and `INT-006` summarization are semantic language operations, not computation.
- `INT-009` image analysis and `INT-010` image recognition interpret image content. Numeric calculations used internally by those capabilities do not transfer their semantic responsibility to `SFW-007`.

### 6.4 Database capabilities

Database reading, writing and transaction management remain separate capabilities, including `SFW-031 DATABASE_READ`, `SFW-032 DATABASE_WRITE` and `SFW-033 DATABASE_TRANSACTION`. Computation may consume data obtained from a database, but does not thereby own database access or transaction management.

### 6.5 Task decomposition and execution planning

- `SFW-018 TASK_DECOMPOSITION` is responsible for decomposing a task into constituent tasks.
- `SFW-019 EXECUTION_PLANNING` is responsible for planning execution order, dependencies and resources.
- `SFW-007` executes the specified computation; it does not decompose the overall task or plan the global route.

## 7. Relationship with GY-GY ORCHESTRA

ORCHESTRA identifies the required capability, selects an eligible executor/resource and manages the ORCHESTRA task and attempt lifecycle under the applicable transition contract.

`SFW-007 COMPUTATION` performs the computational operation assigned to it and returns its result and technical outcome. It does not own the capability registry, resource registry, global queues, provider selection, task decomposition, execution planning or ORCHESTRA `TASK/ATTEMPT` lifecycle.

A computational resource is an execution mechanism; it is not itself the capability. A `CAPABILITY_BINDING` associates an eligible mechanism with a capability, while a `BINDING_INSTANCE` represents a concrete binding instance.

## 8. Exclusions and limitations

The capability does not, by itself:

- invent or intellectually design new formulas, scientific theories or computational models;
- interpret the semantic meaning, business significance or policy implications of a result;
- decide business actions based on the result;
- transform the semantic content of data;
- validate files or independently validate source data;
- create, convert or persist files;
- read or write databases or manage database transactions;
- decompose the overall task or plan its global execution;
- select an AI provider or manage ORCHESTRA task lifecycle.

These exclusions do not prevent an implementation from using internal algorithms or numerical methods to perform its assigned calculation.

## 9. Internal consistency review

The capability's responsibility is calculation, not data restructuring, validation, file handling, semantic interpretation, database management or global orchestration. Its `ATOMIC` qualification remains consistent even when a calculation is parallel, repeated or performed over a large data set.

The distinction between data aggregation and numeric computation is preserved: data preparation/aggregation and calculation may cooperate in one workflow while remaining separate responsibilities.

This specification records the approved boundaries among the neighboring capabilities identified above. It does not claim a fresh exhaustive audit of every active entry in the 111-record common capability catalogue.

## 10. Approval and change control

This specification records the architecturally approved definition of `SFW-007 COMPUTATION`. Changes to its purpose, qualification, domain or responsibility boundaries require a separately reviewed architectural change. Publication of this document does not authorize implementation changes in application code or Supabase.
