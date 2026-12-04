# GY-GY ORCHESTRA — ARCHITECTURE

**Document:** `GY-GY_ORCHESTRA_ARCHITECTURE.md`  
**Version:** 0.3.0  
**Date:** 2026-12-04  
**Status:** Initial design draft — for review  
**Location:** `Development/ORCHESTRA/`  
**Related architecture:** `Development/GY-GY_CLUB_COMMON_DATA_ARCHITECTURE.md` (§19.14); `Development/GY-GY_EDITOR/GY-GY_EDITOR_ARCHITECTURE.md`; `Development/PRINT_CORE/PRINT_CORE_ARCHITECTURE.md`

---

## 1. Purpose

GY-GY ORCHESTRA is the provider-independent intelligence infrastructure of GY-GY Club.

Its purpose is to receive a task from a Club system, understand what must be achieved, select and coordinate the appropriate execution capabilities, verify the result, and return it to the requesting Club system.

The first practical implementation scenario is AI-assisted print creation in ATELIER, with delivery of a verified result to GY-GY EDITOR.

ORCHESTRA is not a wrapper around one external AI provider. It is the coordinating system responsible for the complete task lifecycle.

## 2. Architectural baseline

The common data architecture (§19.14) establishes a preliminary three-block model:

1. **AI Block** — interaction with external AI environments and intelligent resources.
2. **Logical Block** — task analysis, planning, selection and coordination of execution resources, result verification, recovery and control.
3. **Club Block** — controlled interaction with GY-GY Club systems and functional domains.

This document develops that common model into a dedicated system architecture. It does not replace the common architecture and does not imply that the proposed mechanisms have already been implemented.

## 3. Core operating principle — Self-first

When ORCHESTRA receives a task, it must first assess whether the task can be completed using capabilities available within its own execution environment.

The assessment is an operational capability check, not an assumption that ORCHESTRA can perform every task itself.

The decision sequence is:

1. Understand the task and its acceptance criteria.
2. Identify the capabilities, tools and resources required.
3. Check which of those capabilities are actually available to ORCHESTRA internally.
4. If the internal capabilities are sufficient, execute the task internally.
5. If they are insufficient, unavailable, unsuitable or materially less effective, identify and select an appropriate external AI resource or combination of resources.
6. Coordinate execution and verify the returned result.
7. If the selected route fails or produces an unsuitable result, assess whether a safe retry or an alternative route is justified.

External AI is therefore an available execution resource, not the automatic first destination for every prompt.

ORCHESTRA must not claim that it can execute a task unless the required capability is actually available. It must not simulate successful execution or present an unverified output as a completed result.



## 3.1. Capability Assessment — Purpose

Before choosing an execution route, the Logical Block must determine which capabilities the task requires and whether those capabilities are actually available to ORCHESTRA at runtime.

The assessment must distinguish:

- understanding a task and preparing instructions;
- planning and coordinating operations;
- generating or transforming an image;
- inspecting and validating an output;
- converting or packaging a file;
- delivering a result to a Club system.

Possessing one capability does not imply possession of another. In particular, the ability to formulate a prompt does not establish the ability to generate an image from that prompt.

The assessment must be based on verifiable system capabilities and current availability, not on an unsupported statement by a language model that it can perform the task.

## 3.2. Capability Registry

ORCHESTRA must use a capability registry describing the internal and external execution resources available to it.

For each capability or connected resource, the registry should describe at least:

- capability identifier and functional description;
- execution location: internal runtime or external resource;
- supported task types and operations;
- accepted input types and required parameters;
- output types and relevant output characteristics;
- operational availability and health;
- access requirements and permission scope;
- known limitations and quality constraints;
- usage limits, expected latency and cost information where applicable;
- data handling restrictions;
- verification method or evidence of successful execution.

The registry is an operational description, not a marketing catalogue. A capability must not be treated as available merely because it has been proposed, discussed or listed as a future possibility.

The registry must distinguish configured resources from resources that have passed operational verification.

## 3.3. Runtime Availability Check

Before selecting an internal execution route, ORCHESTRA must check the current operational conditions relevant to the task.

Depending on the capability, checks may include:

- whether the required tool or service is connected;
- whether the required credentials and permissions are valid;
- whether the service is responding;
- whether usage limits or quotas permit the operation;
- whether the requested input and output formats are supported;
- whether the task can be completed within configured time and cost limits;
- whether the required user data may be processed by that resource.

A resource may be registered but temporarily unavailable. A resource may be available but unsuitable for a particular task. These are separate conditions and must be represented separately.

The existence of an image-generation capability in a ChatGPT conversation or another assistant interface does not, by itself, prove that the same capability is integrated into the deployed GY-GY ORCHESTRA runtime. Such integration must be implemented and tested explicitly.

## 3.4. Self-first Route Decision

The Logical Block must compare the task's mandatory requirements with the capabilities that have passed the runtime availability check.

The initial route outcomes are:

**INTERNAL** — the available internal capabilities cover all mandatory requirements at an acceptable level, and the task can proceed within configured limits.

**EXTERNAL** — one or more mandatory requirements cannot be met internally, or an available external resource is materially more suitable under the task's quality, reliability, time, permission and cost criteria.

**HYBRID** — internal and external capabilities are combined because different parts of the task are best handled by different resources.

**UNAVAILABLE** — no permitted and currently available route can meet the mandatory requirements. ORCHESTRA must not pretend to execute the task.

The Self-first principle establishes the order of assessment; it does not require internal execution when the internal route is demonstrably inadequate.

The decision must account for mandatory requirements first. Optional preferences may be balanced against quality, reliability, time and cost. A lower price or internal location must not justify a route that fails a mandatory requirement.

Where two or more routes are suitable, the Logical Block should select the most rational route under the configured priorities and limits. It should retain a concise operational reason for the selected route.

## 3.5. First Assessment Example — Print Generation

For the initial ATELIER print workflow, the Logical Block may identify the following requirements:

- interpret the author's task and prepared prompt;
- generate an image, not merely describe one;
- satisfy the required visual subject and composition;
- respect specified style and text requirements;
- produce an output in a format suitable for the next processing stage;
- provide a result that can be technically checked and delivered to GY-GY EDITOR.

The internal route is suitable only if ORCHESTRA has an integrated, currently available image-generation capability that can meet the mandatory requirements and return an output accessible to the Club workflow.

If ORCHESTRA can prepare and analyze the prompt but has no integrated image-generation capability, it must not classify the entire task as internally executable. It should select an appropriate external image-generation resource and continue through the controlled execution interface.

A hybrid route is also possible. For example, ORCHESTRA may perform prompt analysis, preparation, task decomposition and result verification internally while delegating image generation to an external resource.

This example defines the decision logic, not a claim that any image-generation tool is already connected to the deployed ORCHESTRA system.


## 3.6. Source Discovery & Selection

ORCHESTRA must be able to discover and select sources of information required to understand or execute a task. Source discovery is distinct from selecting an execution capability: an execution resource performs an operation, while an information source provides evidence, data, documentation or other content used by that operation.

A source may be, for example:

- an official website, public document or technical specification;
- a search engine or specialized information index;
- a connected Club document, database or catalog;
- an external API or structured data service;
- a language model or specialist knowledge service;
- a user-provided file, link or other explicitly supplied material.

The Logical Block must not assume that the first discovered source is the best source. It must identify candidate sources, check whether they are accessible and permitted for the task, evaluate their suitability, and retain the origin of information used in the result.

Source discovery must be provider-independent. The architecture must allow search engines, databases, APIs, models and other source types to be added, replaced or disabled without redesigning the task lifecycle.

## 3.7. Source Registry

The Source Registry describes information sources known to ORCHESTRA. A source record should include:

- source identifier, name and source type;
- the information domains and content types it can provide;
- access method and connection status;
- authority or provenance characteristics, where known;
- update frequency or freshness indicators, where relevant;
- geographic, language, date or other coverage limits;
- access permissions and data-handling restrictions;
- known limitations, reliability concerns and possible conflicts of interest;
- usage limits, latency and cost, where applicable;
- retrieval and verification methods.

The registry must distinguish a source that is merely known from one that is connected, currently accessible and operationally tested. It must also distinguish the source itself from the search or connector mechanism used to reach it.

## 3.8. Source Discovery Workflow

For an information-retrieval task, the Logical Block should:

1. Define the information need, scope, required level of certainty and freshness.
2. Determine whether the answer can be grounded in already available task context or requires additional sources.
3. Identify relevant source categories and discover candidate sources.
4. Check access, permissions, availability, coverage and applicable data restrictions.
5. Evaluate candidates for relevance, authority, recency, directness, completeness and independence.
6. Select one or more sources, using multiple sources when corroboration or broader coverage is necessary.
7. Retrieve the relevant material and preserve source identity, retrieval time and location within the source where available.
8. Compare evidence, identify gaps or contradictions, and avoid presenting unsupported conclusions as established facts.
9. Return the answer with traceable references and an explicit indication of unresolved uncertainty.

The selection policy must be task-sensitive. An official specification may be preferable for a technical requirement; current primary records may be preferable for a time-sensitive fact; independent sources may be needed to assess a disputed claim. Popularity or search ranking alone is not sufficient evidence of source quality.

## 3.9. Source Evaluation and Evidence

The initial evaluation dimensions are:

- **Relevance:** does the source directly address the information need?
- **Authority:** is the source responsible for, or demonstrably qualified to describe, the subject?
- **Directness:** does it provide primary evidence or repeat another source?
- **Freshness:** is it current enough for the task?
- **Coverage:** does it contain the required scope, detail and context?
- **Independence:** does it provide genuinely separate corroboration?
- **Traceability:** can the retrieved information be linked to an identifiable source and location?
- **Permission and safety:** may the source be accessed and its content used for this task?

These dimensions must not be collapsed into an unexplained single confidence score. If a score is introduced later, its components, weighting and limitations must be documented.

ORCHESTRA must distinguish retrieved facts, source interpretations, model-generated synthesis and unresolved inference. Conflicting evidence must be reported or investigated rather than silently averaged away.

## 3.10. Initial Test Arrangement — ChatGPT as an External Resource

The first practical test may use ChatGPT as an external intellectual resource, not as ORCHESTRA itself.

The test must distinguish at least three roles:

1. **Language and reasoning resource:** interprets the task, structures questions, compares evidence and prepares a synthesis.
2. **Information-retrieval capability:** searches for and retrieves external sources when the task requires current or source-grounded information.
3. **Evidence sources:** the actual documents, websites, datasets or other materials retrieved and cited.

ChatGPT's ability to reason or formulate a search request does not make ChatGPT itself the primary evidence for an external factual claim. Where external evidence is required, the test must identify the underlying sources and evaluate them.

For each test task, record the information need, discovered source candidates, selection rationale, access result, evidence retrieved, source references, conflicts or gaps, and final assessment. The test demonstrates a workflow in this assistant environment; it does not prove that the same connectors or capabilities have been integrated into the deployed ORCHESTRA runtime.

## 4. Functional blocks

### 4.1. Logical Block

The Logical Block coordinates the task lifecycle. Its responsibilities include:

- receiving and registering a task;
- interpreting the request, prompt, context and expected output;
- defining task requirements and acceptance criteria;
- assessing internal execution capability;
- deciding whether external resources are required;
- selecting and coordinating execution routes;
- managing sequential or parallel operations where justified;
- monitoring progress and handling timeouts, failures and retries;
- checking the result against the task requirements;
- preparing the result for delivery to the requesting Club system;
- preserving task status and sufficient history for recovery and traceability.

The Logical Block is the decision-making and orchestration core of ORCHESTRA. It does not acquire unrestricted authority over Club systems.

### 4.2. AI Block

The AI Block provides access to intelligent execution capabilities.

It may include:

- capabilities available within ORCHESTRA's own runtime;
- connected external AI models and services;
- image-generation and image-processing services;
- other specialist intelligent resources required by future approved tasks.

The AI Block exposes capabilities through controlled interfaces. Individual providers must remain replaceable; the architecture must not depend on one provider's proprietary workflow.

The AI Block executes assigned operations and returns outputs, metadata, status and error information. It does not independently decide Club permissions or publish content.

### 4.3. Club Block

The Club Block connects ORCHESTRA to internal Club systems through explicit, permission-controlled interfaces.

For the first ATELIER scenario, it must support:

- receiving the prepared task and prompt from ATELIER;
- receiving only the context required for that task;
- returning task status to the user interface;
- delivering a verified result to GY-GY EDITOR;
- receiving confirmation that the editor has successfully opened the result.

The Club Block must not bypass the responsibilities, permissions or ownership boundaries of connected systems.

## 5. First practical workflow — ATELIER print creation

### 5.1. Preparation

1. The participant describes the intended print in ATELIER.
2. The assistant helps formulate and refine the prompt.
3. The prepared prompt is shown to the participant.
4. When the prompt is ready, the interface activates **«Загрузить в ИИ ORCHESTRA»**.

The button submits the prepared task to ORCHESTRA as a whole. It does not address one provider or one functional block directly.

### 5.2. Task execution

After the participant activates the button:

1. ORCHESTRA accepts and registers the task.
2. The Logical Block analyzes the prompt and expected result.
3. ORCHESTRA checks its own available execution capabilities first.
4. It executes internally if those capabilities are sufficient.
5. Otherwise, it selects and coordinates suitable external resources.
6. It receives the output and checks its technical integrity and suitability for the next stage.
7. It prepares the result for transfer to GY-GY EDITOR.

The participant should not have to manually choose an external provider, copy the prompt into another service, download an intermediate file or upload the generated result into the editor.

### 5.3. Successful completion

A task is not considered successfully completed merely because an AI provider reports that generation has finished.

For this workflow, success requires that:

- a result has been received;
- the result passes the defined checks for the task;
- the result has been delivered to GY-GY EDITOR;
- the editor confirms that the result is available and can be opened.

After confirmed delivery:

- **«Загрузить в ИИ ORCHESTRA»** becomes inactive for that completed task;
- **«Графический редактор»** becomes available;
- the editor opens with the received result.

The exact UI state model and the handling of multiple attempts will be specified in the implementation contract.

## 6. Result ownership, delivery and storage boundaries

The following distinctions are mandatory.

### 6.1. Technical result delivery

ORCHESTRA must deliver the generated result to GY-GY EDITOR so that the author can continue working.

This delivery does not, by itself, mean that the result has been:

- saved to the participant's Personal Space or My Archive;
- published;
- transferred to a Club collection;
- accepted as Club property;
- licensed to the Club for production or other use.

### 6.2. No mandatory Club repository stage

The Club repository or Club collection is **not** a mandatory intermediate stage between ORCHESTRA and GY-GY EDITOR.

The basic logical flow is:

**ATELIER → ORCHESTRA → GY-GY EDITOR**

No automatic publication or transfer to a Club collection is permitted by this workflow.

### 6.3. Personal saving

Saving the author's work to Personal Space / My Archive is a separate operation governed by the relevant Personal Space and Editor mechanisms.

The technical delivery of a result to the editor must not be represented as proof that personal saving has occurred.

### 6.4. Voluntary transfer to a Club collection

A result may be offered for transfer to a Club collection only through a separate, explicit author decision and the applicable rights and permissions workflow.

The author's consent must identify the permitted scope of use. Using ORCHESTRA or GY-GY EDITOR does not itself transfer copyright or grant the Club usage rights.

### 6.5. Temporary technical representation — open design item

The transfer from ORCHESTRA to GY-GY EDITOR may require a temporary technical representation of the result, such as a session-bound object, transfer payload or short-lived file reference.

If such a mechanism is required, it must be distinguished from the Club repository and Club collection. Its location, lifetime, access rules, cleanup and recovery behavior are not yet specified and must be designed before implementation.

No particular storage technology or permanent storage location is approved by this draft.

## 7. Task lifecycle and status model

The implementation must expose clear task states. The initial logical lifecycle is:

1. **PREPARED** — prompt and task are ready in ATELIER.
2. **SUBMITTED** — ORCHESTRA has accepted the task.
3. **ANALYZING** — requirements and execution capabilities are being assessed.
4. **EXECUTING_INTERNAL** — task is being executed using internal capabilities.
5. **SELECTING_EXTERNAL** — an external resource is being selected because internal capabilities are insufficient or unsuitable.
6. **EXECUTING_EXTERNAL** — task is being executed by one or more external resources.
7. **VERIFYING** — output is being checked.
8. **DELIVERING** — verified output is being transferred to GY-GY EDITOR.
9. **READY_IN_EDITOR** — editor confirms that the result is available.
10. **RECOVERY** — a retry or alternative execution route is being evaluated or performed.
11. **FAILED_RECOVERABLE** — execution could not be completed, but the task information is retained for a possible later attempt.
12. **FAILED_FINAL** — available permitted recovery routes have been exhausted.

The implementation may refine these states, but it must preserve the distinctions between task acceptance, execution, verification, delivery and confirmed editor availability.

## 8. Failure handling and user communication

ORCHESTRA must retain the original task and prompt for as long as needed to support safe recovery. A failed attempt must not silently erase the task.

Depending on the error, ORCHESTRA may:

- retry an operation when safe and justified;
- restore a connection;
- check whether a usable partial result exists;
- select another suitable execution resource;
- repeat verification or delivery where appropriate.

Retries must not create uncontrolled duplicate outputs or uncontrolled paid operations.

If the task cannot be completed, the participant receives a short, clear and non-technical message. The interface must offer a practical alternative: choose a print from the Club Feed or from **«Мой архив»**.

The exact fallback phrase and retry controls will be specified in the user-interface contract.

## 9. Control, permissions and costs

ORCHESTRA may automate the operations explicitly allowed by its configuration and task policy.

The architecture must provide explicit controls for:

- which internal and external capabilities may be used;
- which data and files may be sent to an external provider;
- spending limits and paid operations;
- provider credentials and secrets;
- retries and maximum execution limits;
- operations requiring human confirmation;
- logging and auditability.

External AI resources must not receive unrestricted access to Club systems. They receive only the task data and context required for the authorized operation.

ORCHESTRA coordinates execution; it does not independently make final decisions about authorship, rights, Club membership, sanctions or administrative authority.

## 10. Observability and feedback

For each task, the system should retain sufficient operational information to understand:

- what task was submitted;
- which execution route was selected and why;
- which internal or external capabilities were used;
- the sequence and status of operations;
- whether retries or alternatives were used;
- whether the result passed verification;
- whether delivery to the editor was confirmed;
- what failure occurred, if any;
- relevant performance and cost information.

Sensitive prompt content, user files, provider credentials and personal data must be handled under the applicable Club security and privacy rules. Operational traceability does not justify unrestricted retention of user content.

## 11. Implementation boundaries

This document defines the system architecture and initial workflow. It does not claim that any of the following are already implemented:

- internal image-generation capability;
- external provider adapters;
- provider discovery and selection;
- orchestration runtime;
- task queue and persistent task state;
- temporary result-transfer mechanism;
- secure secret management;
- editor handoff API;
- automated result verification;
- cost controls and monitoring.

These capabilities must be investigated, designed, implemented and tested in stages.

The existing GY-GY EDITOR architecture remains the authority for editor responsibilities. PRINT CORE remains the common print workflow mechanism. ORCHESTRA must integrate with them rather than duplicate their functions.

## 12. Open design questions

The following questions remain open and must be resolved before the corresponding implementation:

1. What exact internal execution capabilities will be available to ORCHESTRA at runtime, and how will their availability be tested?
2. Which task requirements and quality criteria determine whether internal execution is sufficient?
3. How will external providers be registered, evaluated, authorized and replaced?
4. What is the approved temporary handoff mechanism from ORCHESTRA to GY-GY EDITOR, without making Club repository storage a mandatory stage?
5. How will a task and its result remain associated with the participant's active session?
6. What result formats, dimensions, transparency and metadata must be supported by the first print workflow?
7. Which checks are mandatory before a result is considered suitable for opening in the editor?
8. What are the retry, time, cost and escalation limits?
9. How are task cancellation, interrupted sessions and later recovery handled?
10. Which exact user-facing statuses and fallback wording will be used?

## 13. Development sequence

The proposed development sequence is:

1. Approve the logical architecture and boundaries.
2. Define the ATELIER ↔ ORCHESTRA task submission contract.
3. Define the internal capability assessment and Self-first decision policy.
4. Define the execution adapter contract for internal and external resources.
5. Define task states, recovery rules, limits and observability.
6. Define the ORCHESTRA ↔ GY-GY EDITOR delivery contract, including temporary transfer and confirmation.
7. Define the result verification requirements for print work.
8. Implement and test the first end-to-end ATELIER scenario.
9. Review the implementation against the common Club architecture and update the project state.

No database schema, storage migration or production integration should be introduced solely on the basis of this initial draft.

---

## Change history

- **0.1.0 — 2026-12-04:** Initial specialist architecture draft. Formalizes the Self-first operating principle, the three-block model, the first ATELIER workflow, result delivery to GY-GY EDITOR, separation of technical delivery from personal saving and voluntary Club collection transfer, and initial open design questions.
- **0.2.0 — 2026-12-04:** Adds the internal capability assessment model: capability registry, runtime availability checks, INTERNAL / EXTERNAL / HYBRID / UNAVAILABLE route outcomes, and the first print-generation assessment example.
- **0.3.0 — 2026-12-04:** Adds Source Discovery & Selection, the Source Registry, the source evaluation and evidence model, and a test arrangement using ChatGPT as an external resource rather than identifying it with ORCHESTRA.
