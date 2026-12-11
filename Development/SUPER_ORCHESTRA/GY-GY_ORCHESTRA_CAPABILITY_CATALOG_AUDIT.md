# GY-GY ORCHESTRA — CAPABILITY CATALOG ROW-BY-ROW AUDIT

**Version:** 2.8.0  
**Date:** 2026-12-11  
**Status:** IN PROGRESS — PARTIAL AUDIT  
**Baseline:** CAPABILITY REGISTRY ARCHITECTURE v0.1.3 (APPROVED BASELINE)  
**Source catalogue:** GY-GY_ORCHESTRA_CAPABILITY_CATALOG_SOURCE_v0.1.0.md  
**Repository:** DIN222/gygy-club-core  
**Scope:** 111 active CAPABILITY records

---

## 1. Purpose and audit rules

This document is the durable working record of the semantic, row-by-row audit of the 111 active CAPABILITY records.

The recovered v0.1.0 catalogue is treated as the historical row-level source. The user-approved Registry Architecture v0.1.3 governs the adopted active catalogue, category counts, lifecycle, governance and boundary principles.

The audit distinguishes:
- **catalogue presence** — the record exists in the active catalogue;
- **specification presence** — a standalone capability document exists;
- **semantic verification** — purpose, boundaries and overlaps have been examined;
- **qualification** — ATOMIC or COMPOSITE classification;
- **approval status** — whether the record-level specification is explicitly approved;
- **implementation** — not assessed or implied by this documentation audit.

A draft or reconstructed specification is not treated as an approved capability. A catalogue entry is not evidence of implementation, qualification, availability, permission or execution readiness.

## 2. Audit checklist per record

Each row is checked for:
1. exact ID and name against the recovered catalogue and approved baseline;
2. category and capability domain;
3. purpose and functional responsibility;
4. ATOMIC / COMPOSITE qualification and rationale;
5. boundaries with adjacent capabilities;
6. duplicate or overlapping responsibility;
7. standalone specification and its status;
8. unresolved questions and required decision.

## 3. Progress summary

| Measure | Current result |
|---|---:|
| Active catalogue records in approved baseline | 111 |
| Active records examined at source-row level | 111 |
| Records with full standalone-specification review | 10 |
| Additional records with preliminary source-row review only | 101 |
| Records with standalone specifications among examined | 10 |
| Records with ARCHITECTURALLY APPROVED standalone specifications among examined | 4 |
| Records with reconstructed DRAFT specifications among examined | 6 |
| Active records not yet examined at source-row level | 0 |

The first ten records with standalone specifications are SFW-001 through SFW-010. All 111 active records have received a preliminary source-row review; detailed specification review is a separate, ongoing layer.

## 4. Row-by-row findings — SOFTWARE SFW-001 to SFW-010

| ID | Catalogue name | Category / domain | Qualification in specification | Standalone specification | Audit result |
|---|---|---|---|---|---|
| SFW-001 | FILE_CREATION | SOFTWARE / FILE | ATOMIC — CONFIRMED BY USER | Exists; v0.8.0 DRAFT — qualification, boundaries, success result, error taxonomy and core artifact-reference/resolver principles confirmed | User confirmed ATOMIC; neighboring boundaries; unified opaque artifact_ref; minimum success result; error taxonomy; resolver-provided abstract access; and the distinction between logical-reference validity and temporary access-mechanism lifetime. Concrete resolver/serialization rules and complete specification approval remain open; implementation is not implied. |
| SFW-002 | FILE_CONVERSION | SOFTWARE / FILE | ATOMIC | Exists; DRAFT reconstructed | Scope coherent. Converts an existing file's format/technical representation. Distinct from data transformation, image editing, document composition and new-file creation. Record-level approval evidence still required. |
| SFW-003 | FILE_VALIDATION | SOFTWARE / FILE | ATOMIC | Exists; DRAFT reconstructed | Scope coherent. Checks technical file structure, format, readability and integrity. Must remain distinct from SFW-006 DATA_VALIDATION, which checks data/schema/value rules. Record-level approval evidence still required. |
| SFW-004 | FILE_STORAGE | SOFTWARE / STORAGE | COMPOSITE (provisional) | Exists; DRAFT reconstructed | Functional scope combines write, read, update, delete and storage-location management. COMPOSITE is plausible but still explicitly provisional; confirm decomposition and boundaries against database capabilities SFW-031–033. |
| SFW-005 | DATA_TRANSFORMATION | SOFTWARE / DATA | COMPOSITE (provisional) | Exists; DRAFT reconstructed | Functional scope combines mapping, normalization, aggregation, filtering, enrichment and restructuring. COMPOSITE is plausible but provisional. Preserve boundary: numerical calculations belong to SFW-007; semantic rewriting/interpretation and source discovery are not automatically included. |
| SFW-006 | DATA_VALIDATION | SOFTWARE / DATA | ATOMIC | Exists; DRAFT reconstructed | Scope coherent. Checks data structure, types, required fields, constraints, logical rules and formal consistency. Does not establish factual truth or replace semantic/quality assessment. Distinct from SFW-003 FILE_VALIDATION. Record-level approval evidence still required. |
| SFW-007 | COMPUTATION | SOFTWARE / COMPUTATION | ATOMIC | Exists; v1.0.0 ARCHITECTURALLY APPROVED | Reviewed against its approved specification. Computes supplied formulas, numeric operations and predefined algorithms; does not interpret business meaning or choose subsequent action. Boundary with SFW-005 aggregation is explicitly recorded. |
| SFW-008 | IMAGE_PROCESSING | SOFTWARE / IMAGE_PROCESSING | COMPOSITE | Exists; v1.0.0 ARCHITECTURALLY APPROVED | Reviewed against its approved specification. Technical processing of existing image data. Keep distinct from INT-007 IMAGE_GENERATION, INT-008 IMAGE_EDITING and INT-009/010 image analysis/recognition. |
| SFW-009 | DOCUMENT_GENERATION | SOFTWARE / DOCUMENT_GENERATION | COMPOSITE | Exists; v1.0.0 ARCHITECTURALLY APPROVED | Reviewed against its approved specification. Composes a document object from supplied content, data, templates and media. Does not own intellectual content generation, translation, file conversion or storage. |
| SFW-010 | API_INTEGRATION | SOFTWARE / API_INTEGRATION | COMPOSITE | Exists; v1.0.0 ARCHITECTURALLY APPROVED | Reviewed against its approved specification. Technical API interaction and integration lifecycle; does not take ownership of the business operation performed through the API. |

## 5. Cross-record boundary findings — first ten records

### 5.1 File lifecycle and document materialization

- SFW-009 forms the logical/structured document object.
- SFW-001 materializes supplied content or a completed document object as a file.
- SFW-002 converts an existing file between formats or technical representations.
- SFW-003 checks technical correctness of a file.
- SFW-004 owns file-object persistence and lifecycle operations.

These are distinct stages/responsibilities. A single end-to-end user request may invoke several capabilities, but that does not merge their definitions.

### 5.2 File validation versus data validation

- SFW-003 asks whether the file object is technically readable, structurally valid and consistent with its file format/profile.
- SFW-006 asks whether data inside a data object conforms to a schema, types, required fields, constraints and logical rules.

The same input may require both checks; they are not duplicates.

### 5.3 Data transformation versus computation

- SFW-005 transforms the organization, structure and representation of data.
- SFW-007 performs calculations according to supplied formulas, rules or algorithms.
- Aggregating/grouping records may be SFW-005; calculating a sum, average or other numerical measure is SFW-007.

### 5.4 Image processing versus intelligent image capabilities

- SFW-008 technically modifies existing image data.
- INT-007 creates images.
- INT-008 performs intelligent/semantic image editing.
- INT-009 analyses image content/composition.
- INT-010 recognizes objects/elements.

The distinction is by operation and responsibility, not by whether the same tool can technically perform multiple operations.

### 5.5 API integration as a technical cross-cutting capability

SFW-010 may technically support many other capabilities, but it does not absorb their domain responsibility. An API call that creates a participant, publishes content, processes a payment or reads a database remains an integration mechanism around the relevant business/data capability.


## 5. Additional source-row review — SOFTWARE SFW-011 to SFW-020

This segment uses the recovered catalogue rows and the approved v0.1.3 architecture. The repository directory was checked: no standalone capability specification exists for SFW-011 or SFW-013–SFW-020. SFW-012 is historical/deprecated and is not one of the 111 active records. Therefore the following are preliminary semantic findings, not final qualification or record-level approval.

| ID | Catalogue name | Catalogue purpose | Preliminary boundary / overlap finding | Specification / qualification status |
|---|---|---|---|---|
| SFW-011 | SYSTEM_AUTOMATION | Автоматизация системных операций | Must describe execution of technical/system operations. Keep distinct from OPS-022 WORKFLOW_COORDINATION (coordination of club processes), SFW-019 EXECUTION_PLANNING (planning), and SFW-021 EXECUTION_ROUTING (route choice). Exact scope and automation boundary require a standalone specification. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-012 | DATABASE_OPERATIONS | Устаревшая широкая запись; заменена специализированными возможностями | Historical DEPRECATED record only. It must not be counted among the active 111. Its successor responsibilities are separated into SFW-031 DATABASE_READ, SFW-032 DATABASE_WRITE and SFW-033 DATABASE_TRANSACTION. | Historical; excluded from active audit count; no active qualification. |
| SFW-013 | ACCESS_CONTROL | Техническая проверка и применение прав доступа | Must remain technical enforcement/checking of access. Distinguish from OPS-019 ACCESS_REQUEST_HANDLING (handling a request), OPS-002 IDENTITY_MANAGEMENT (identity), OPS-026 CONSENT_MANAGEMENT (consent), and rights/permission policy decisions. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-014 | BACKUP_RECOVERY | Резервное копирование и восстановление | Distinct from SFW-004 FILE_STORAGE: backup/recovery protects and restores data/system state; ordinary file persistence and lifecycle are storage. Exact scope across files, databases and system state needs specification. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-015 | CODE_EXECUTION | Выполнение программного кода | Distinguish execution of a program/code artifact in a runtime from SFW-007 COMPUTATION, which performs supplied calculations/algorithms. Runtime isolation, permissions, resource limits and execution result contract require explicit scope. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-016 | TECHNICAL_MONITORING | Технический мониторинг | Must monitor technical health/metrics/logs of systems/resources. Distinguish from SFW-023 EXECUTION_MONITORING (progress/state of a particular execution), INF-012 INFORMATION_MONITORING (changes in information) and OPS-012 NOTIFICATION_DELIVERY (delivery of notifications). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-017 | TASK_REGISTRATION | Регистрация задач | Must register/create a TASK object under the ORCHESTRA task contract. Distinguish from OPS-010 REQUEST_INTAKE (receiving an incoming request) and from task-state management SFW-022. Its ownership must align with ORC-001 and Transition Contract. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-018 | TASK_DECOMPOSITION | Разложение задач на операции и этапы | Decomposition produces constituent operations/stages and dependencies; it is not the same as SFW-019 execution ordering/planning, SFW-020 resource selection or SFW-021 routing. Avoid duplicating TASK_STAGE / TASK_OPERATION data ownership in ORC-001. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-019 | EXECUTION_PLANNING | Планирование исполнения | Planning determines feasible order, dependencies and execution plan. Distinguish from SFW-018 decomposition (what parts exist), SFW-020 resource selection (who/what executes), and SFW-021 routing (how/through which route). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-020 | RESOURCE_SELECTION | Выбор ресурсов | Selects an eligible resource according to capability, qualification, availability, constraints and permissions. Distinguish from SFW-021 route selection and from Resource Registry, which stores resource facts rather than making the task-specific selection. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |

### 5.1. Findings requiring architectural discipline

1. SFW-017–SFW-027 describe orchestration/task execution functions. They must not be allowed to create a second owner for TASK/TASK_STAGE/TASK_OPERATION/TASK_ATTEMPT state or bypass the approved Transition Contract.
2. SFW-018, SFW-019, SFW-020 and SFW-021 must have non-overlapping definitions: decomposition, planning, resource selection and route selection are different decisions.
3. SFW-016 and SFW-023 must be separated by monitoring target: system/resource health versus a specific execution's progress and state.
4. SFW-014 must not be treated as ordinary storage CRUD; recovery semantics and consistency guarantees need separate definition.

## 6. Open items from this segment

1. SFW-001 ATOMIC qualification and boundaries are confirmed by the user; close its remaining output-contract/error-taxonomy details. Confirm final qualification and record-level acceptance evidence for SFW-002, SFW-003 and SFW-006; their documents remain DRAFT.
2. Confirm COMPOSITE qualification and decomposition for SFW-004 FILE_STORAGE.
3. Confirm COMPOSITE qualification and decomposition for SFW-005 DATA_TRANSFORMATION.
4. Verify the full detailed scope of SFW-004 against SFW-031 DATABASE_READ, SFW-032 DATABASE_WRITE and SFW-033 DATABASE_TRANSACTION. File storage must not silently absorb database operations.
5. The source-row review is complete for all 111 active records. Continue detailed specification-level review and qualification confirmation for the 101 records that do not yet have a reviewed standalone specification. The preliminary source-row findings for those records must not be mistaken for final approval.


## 6. Additional source-row review — SOFTWARE SFW-021 to SFW-033

As in the previous segment, these findings are based on the recovered catalogue rows and the approved Registry Architecture v0.1.3. No standalone specifications for SFW-021–SFW-033 were found in the repository directory. The classifications below are therefore not asserted as approved; detailed specifications and qualification evidence remain outstanding.

| ID | Catalogue name | Catalogue purpose | Preliminary boundary / overlap finding | Specification / qualification status |
|---|---|---|---|---|
| SFW-021 | EXECUTION_ROUTING | Выбор маршрута исполнения | Selects the execution route/path after task and resource constraints are understood. Distinguish from SFW-019 planning (order/dependencies) and SFW-020 resource selection (specific eligible resource). Route classification must follow v0.1.3 control-based INTERNAL/EXTERNAL criteria, not physical hosting alone. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-022 | TASK_STATE_MANAGEMENT | Управление состояниями через State Manager | Coordinates task state through the State Manager, but must be implemented strictly under Transition Contract v0.2.0. It must not introduce competing state transitions or independent lifecycle rules in Capability Registry. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-023 | EXECUTION_MONITORING | Мониторинг исполнения | Monitors progress and status of a specific execution/TASK_ATTEMPT. Distinguish from SFW-016 TECHNICAL_MONITORING (system/resource health) and SFW-027 EXECUTION_HISTORY_MANAGEMENT (durable history). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-024 | RETRY_AND_RECOVERY_COORDINATION | Координация повторов и восстановления | Coordinates retry/recovery decisions, but cannot independently create a repeat attempt or override Transition Contract restrictions, especially OUTCOME_UNKNOWN and unresolved external outcomes. Distinguish technical/system recovery SFW-014 from execution retry coordination. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-025 | CANCELLATION_COORDINATION | Координация отмены | Coordinates cancellation requests and observation of cancellation outcomes. Must preserve CANCEL_REQUESTED before CANCELLED and must not equate request acceptance with confirmed cancellation. Transition Contract remains authoritative. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-026 | RESULT_VALIDATION_COORDINATION | Организация проверки результата | Coordinates the validation/assessment of a produced result; it is not itself every domain-specific validation capability. Distinguish coordination from SFW-003 FILE_VALIDATION, SFW-006 DATA_VALIDATION and INT-015 QUALITY_ASSESSMENT. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-027 | EXECUTION_HISTORY_MANAGEMENT | Управление историей исполнения | Manages/coordinates durable execution history and significant events. Must preserve immutable historical facts and not overwrite prior attempts/events. Distinguish live monitoring (SFW-023) and task state ownership (SFW-022). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-028 | FEEDBACK_COLLECTION | Сбор обратной связи | Collects feedback signals from users/systems. Distinguish from INT-015 QUALITY_ASSESSMENT (interpreting/evaluating quality) and from OPS-018 MEMBER_SUPPORT (support interaction). Feedback storage, consent and provenance need explicit boundaries. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-029 | EVENT_DELIVERY_MANAGEMENT | Доставка и подтверждение межсистемных событий | Covers technical delivery/acknowledgement of inter-system events. Explicitly distinct from OPS-012 NOTIFICATION_DELIVERY, which delivers notifications to participants. Must define retries, ordering, idempotency and acknowledgement semantics consistently with task lifecycle. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-030 | RESOURCE_MAINTENANCE_TRACKING | Учёт технического обслуживания и неисправностей | Tracks maintenance, service state and faults; does not itself perform physical maintenance. Distinguish from SFW-016 technical monitoring (detecting conditions) and OPS-024 inventory/materials accounting. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-031 | DATABASE_READ | Чтение и получение данных | Database read/query capability. Successor to the read portion of deprecated SFW-012. Distinguish from SFW-004 FILE_STORAGE and INF-011 KNOWLEDGE_RETRIEVAL; database access remains subject to access/permission constraints. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-032 | DATABASE_WRITE | Создание и изменение данных | Database insert/update/delete or other authorized write operations. Successor to the write portion of deprecated SFW-012. Must not absorb file storage or business workflow ownership; authorization and audit requirements are essential. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| SFW-033 | DATABASE_TRANSACTION | Управление транзакциями и согласованностью операций | Coordinates database transaction boundaries and consistency/atomicity across database operations. Distinct from SFW-032 data mutation itself and SFW-024 execution retry/recovery. Must define transaction scope, commit/rollback and failure handling. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |

### 6.1. Findings requiring architectural discipline

1. SFW-022, SFW-024 and SFW-025 are constrained by Transition Contract v0.2.0. Capability descriptions cannot create alternative state, retry or cancellation semantics.
2. SFW-023 (live execution monitoring), SFW-027 (history management) and SFW-016 (technical monitoring) have different monitoring targets and retention responsibilities.
3. SFW-026 coordinates result validation; it must not duplicate the actual validation/assessment capabilities that perform domain-specific checks.
4. SFW-029 must remain inter-system event transport, not participant notification delivery (OPS-012).
5. SFW-030 records maintenance/fault information; it does not imply authority or capability to repair equipment.
6. SFW-031–SFW-033 provide the specialized database responsibilities replacing deprecated SFW-012. They must remain distinct from file-object lifecycle SFW-004.


## 7. Source-row review — INTELLIGENCE INT-001 to INT-018

The complete INTELLIGENCE catalogue group contains 18 active rows. The repository directory was checked and no standalone INT capability specifications were found. The following review checks the catalogue definitions and obvious responsibility boundaries only. It does not approve any qualification or replace detailed specifications.

| ID | Catalogue name | Catalogue purpose | Preliminary boundary / overlap finding | Specification / qualification status |
|---|---|---|---|---|
| INT-001 | TEXT_GENERATION | Создание текстов | Produces new text/content. Distinguish from INT-002 rewriting existing text, INT-005 translation, INT-006 summarization and INT-014 recommendation generation. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-002 | TEXT_REWRITING | Переработка и редактирование текстов | Transforms supplied text while retaining or intentionally changing its content according to instructions. Distinguish from creating new content (INT-001), translation (INT-005), summarization (INT-006) and technical document composition (SFW-009). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-003 | TEXT_ANALYSIS | Анализ содержания и смысла | Interprets meaning, themes, argumentation and content properties of text. Distinguish from mechanical classification (INT-004), fact verification (INF-005) and structured data analysis (INT-012). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-004 | TEXT_CLASSIFICATION | Классификация текстов и обращений | Assigns text/request to defined categories or labels. Distinguish from deeper semantic analysis (INT-003) and club request intake/routing (OPS-010/011). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-005 | TRANSLATION | Перевод | Transfers content between languages. Distinguish from cultural adaptation/localization if that requires rewriting beyond translation (INT-002/001); document layout/composition remains SFW-009. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-006 | SUMMARIZATION | Сжатие и структурирование информации | Produces a condensed representation of supplied information. Distinguish from general rewriting (INT-002), analysis (INT-003), extraction (INF-007) and formatting/composition (SFW-009). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-007 | IMAGE_GENERATION | Создание изображений | Generates new image content. Distinguish from technical processing of existing image data (SFW-008), intelligent editing of an existing image (INT-008), analysis (INT-009) and recognition (INT-010). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-008 | IMAGE_EDITING | Интеллектуальное изменение изображений | Semantically/intelligently changes image content, not merely pixel/geometry operations. Distinguish from SFW-008 technical image processing and INT-007 new image generation. Boundary needs precise definition of what constitutes semantic editing. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-009 | IMAGE_ANALYSIS | Анализ содержания и композиции изображения | Interprets image content, composition and visual characteristics. Distinguish from object identification (INT-010) and image transformation (SFW-008/INT-008). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-010 | IMAGE_RECOGNITION | Распознавание объектов и элементов | Identifies objects/elements in image data. Distinguish from broader image interpretation (INT-009) and technical image processing (SFW-008). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-011 | DOCUMENT_ANALYSIS | Анализ документов | Interprets/extracts meaning and structure from documents. Distinguish from document assembly (SFW-009), file technical validation (SFW-003), information extraction (INF-007) and data analysis (INT-012). Exact boundary with INF-007 requires specification. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-012 | DATA_ANALYSIS | Анализ структурированных данных | Interprets and analyzes structured datasets. Distinguish from technical transformation (SFW-005), computation (SFW-007), formal data validation (SFW-006) and pattern detection (INT-013). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-013 | PATTERN_DETECTION | Поиск закономерностей | Detects recurring patterns, correlations or anomalies in supplied data. Distinguish from general data analysis (INT-012) and source/fact verification (INF group). Need define whether statistical computation is delegated to SFW-007. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-014 | RECOMMENDATION_GENERATION | Подготовка рекомендаций | Generates proposed recommendations from supplied context/criteria. Distinguish from decision support (INT-018), which frames alternatives/arguments for a human decision, and from governance authority (HUM-010). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-015 | QUALITY_ASSESSMENT | Интеллектуальная оценка качества по критериям | Evaluates quality against criteria. Distinguish from product inspection (PRD-009), process quality control (PRD-010), human quality inspection (HUM-006) and technical/formal validation. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-016 | PROMPT_ENGINEERING | Подготовка и оптимизация запросов к ИИ | Prepares and optimizes prompts/instructions for AI resources. Distinguish from task decomposition/planning (SFW-018/019) and from the actual downstream generation/analysis capability. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-017 | MULTIMODAL_ANALYSIS | Совместный анализ разных типов данных | Analyses combined inputs across modalities. Must define whether this is a genuinely distinct capability or a composite orchestration of INT-003/009/011/012 and related capabilities. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INT-018 | DECISION_SUPPORT | Подготовка вариантов и аргументов для решения человеком | Structures alternatives, arguments, consequences and decision context for a human decision. Must not make or approve the club's governance decision; distinguish from INT-014 recommendations and HUM-010 GOVERNANCE_DECISION. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |

### 7.1. Findings requiring architectural discipline

1. INT-001, INT-002, INT-005 and INT-006 must be separated by operation: create, rewrite, translate and summarize.
2. INT-007–INT-010 require a stable distinction between generation, semantic editing, image analysis and object recognition, while SFW-008 remains technical image processing.
3. INT-011 DOCUMENT_ANALYSIS and INF-007 INFORMATION_EXTRACTION have a likely boundary overlap; the former should own document-level interpretation while the latter should describe extraction across source types, if that is the intended model.
4. INT-012 DATA_ANALYSIS and INT-013 PATTERN_DETECTION may overlap; the latter needs a demonstrably narrower pattern/anomaly detection responsibility or should be reconsidered as a sub-capability.
5. INT-014 and INT-018 must not confer decision authority. HUM-010 remains the human governance decision capability.
6. INT-017 MULTIMODAL_ANALYSIS requires a qualification test: if it only coordinates multiple atomic analysis capabilities, it may be a composite capability; if it is only a task route, it may not belong as a distinct capability.


## 8. Source-row review — INFORMATION INF-001 to INF-012

The INFORMATION category contains 12 active catalogue rows. No standalone INF capability specifications were found in the inspected repository directory. Findings below are preliminary source-row and boundary checks; they do not establish ATOMIC/COMPOSITE qualification or record-level approval.

| ID | Catalogue name | Catalogue purpose | Preliminary boundary / overlap finding | Specification / qualification status |
|---|---|---|---|---|
| INF-001 | WEB_SEARCH | Поиск информации в интернете | Locates potentially relevant external information. Distinguish from source identification (INF-003), source verification (INF-004), fact checking (INF-005) and information monitoring (INF-012). Search results are not automatically verified facts. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INF-002 | INTERNAL_SEARCH | Поиск во внутренних материалах клуба | Searches club-controlled documents/materials. Distinguish from INF-011 KNOWLEDGE_RETRIEVAL, which retrieves from structured knowledge, and from file storage (SFW-004), which stores objects rather than finding semantic content. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INF-003 | SOURCE_IDENTIFICATION | Определение источников информации | Identifies/locates the sources relevant to a question or claim. Distinguish from INF-001/002 search mechanisms and INF-004 evaluation of source authenticity/credibility. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INF-004 | SOURCE_VERIFICATION | Проверка достоверности и подлинности источников | Evaluates whether a source is authentic, credible and fit for use. Distinguish from INF-005, which checks factual claims, and INF-010, which tracks provenance/lineage. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INF-005 | FACT_CHECKING | Проверка фактических утверждений | Tests factual claims against available evidence. Distinguish from source-level verification (INF-004) and source comparison (INF-006); a credible source can still contain an incorrect claim. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INF-006 | CROSS_SOURCE_COMPARISON | Сопоставление разных источников | Compares statements/data across sources, identifying agreement, disagreement and divergence. Distinguish from INF-005 claim verification and INF-004 source credibility assessment. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INF-007 | INFORMATION_EXTRACTION | Извлечение информации | Extracts relevant information from source materials. Distinguish from INT-011 DOCUMENT_ANALYSIS (document-level interpretation) and INF-008 structuring of already extracted information. Exact document boundary needs coordination with INT-011. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INF-008 | INFORMATION_STRUCTURING | Структурирование информации | Organizes extracted information into a defined structure. Distinguish from INT-006 summarization (content reduction), SFW-005 DATA_TRANSFORMATION (technical data structure transformation) and SFW-009 document composition. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INF-009 | INFORMATION_UPDATE | Получение и регистрация актуальных сведений | Obtains/registers current information. Approved Registry Architecture §20.2 explicitly states this is not editing the primary source. Distinguish from source monitoring (INF-012) and provenance tracking (INF-010). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INF-010 | PROVENANCE_TRACKING | Отслеживание происхождения сведений | Tracks origin, lineage and transformations of information. Distinguish from source identification/verification and from execution history (SFW-027); provenance is about information origin, not task lifecycle. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INF-011 | KNOWLEDGE_RETRIEVAL | Поиск в структурированных знаниях | Retrieves information from structured knowledge representations. Distinguish from broad internal search (INF-002) and external web search (INF-001). Must define what qualifies as a structured knowledge source. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| INF-012 | INFORMATION_MONITORING | Мониторинг изменений информации | Detects changes in information sources or knowledge. Distinguish from SFW-016 TECHNICAL_MONITORING (system health) and SFW-023 EXECUTION_MONITORING (task/execution progress). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |

### 8.1. Findings requiring architectural discipline

1. Search, source identification, source verification and fact checking are separate stages; a search result must not be presented as verified evidence by default.
2. INF-004 verifies source quality/authenticity; INF-005 verifies claims; INF-006 compares source statements. Their outputs and evidence requirements should be specified separately.
3. INF-007 INFORMATION_EXTRACTION overlaps with INT-011 DOCUMENT_ANALYSIS and requires a clear rule for which capability owns extraction versus semantic interpretation.
4. INF-008 INFORMATION_STRUCTURING must not absorb content summarization, technical data transformation or document composition.
5. INF-009 is acquisition/registration of current information, not modification of the original source.
6. INF-010 concerns information provenance; it is not a substitute for SFW-027 execution history.
7. INF-011 requires a precise definition of structured knowledge stores and its relationship with INF-002 internal search.


## 9. Source-row review — PRODUCTION PRD-001 to PRD-012

The PRODUCTION category contains 12 active catalogue rows. No standalone PRD capability specifications were found in the inspected repository directory. The following are preliminary semantic and boundary findings based on the recovered catalogue and approved v0.1.3 baseline.

| ID | Catalogue name | Catalogue purpose | Preliminary boundary / overlap finding | Specification / qualification status |
|---|---|---|---|---|
| PRD-001 | PRINT_FILE_PREPARATION | Подготовка файла к печати | Prepares an existing design/file for a specific print process and technical profile. Distinguish from SFW-008 image processing (general image operations), SFW-002 file conversion and PRD-002 print-specific technical validation. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| PRD-002 | PRINT_TECHNICAL_VALIDATION | Техническая проверка печатного файла | Checks print-specific technical requirements such as dimensions, resolution, color/profile and production constraints. Distinguish from SFW-003 general file validation, SFW-006 data validation and PRD-010 process quality control. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| PRD-003 | DTF_PRINTING | DTF-печать | Performs DTF printing as a specific production operation. Distinguish from preparation/validation (PRD-001/002), transfer/finishing or generic physical production (PRD-007), and order ownership (PRD-011). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| PRD-004 | EMBROIDERY_PRODUCTION | Производство вышивки | Performs embroidery production. Distinguish from design preparation, material preparation (PRD-005), production setup (PRD-006), and generic physical production (PRD-007). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| PRD-005 | MATERIAL_PREPARATION | Подготовка материалов | Prepares materials for a production run. Distinguish from inventory accounting (OPS-024), supply management (OPS-025) and physical product manufacture (PRD-007). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| PRD-006 | PRODUCTION_SETUP | Подготовка производственного процесса | Configures/prepares equipment, parameters and workspace for a production operation. Distinguish from SFW-011 SYSTEM_AUTOMATION (technical automation), PRD-005 material preparation and actual production execution. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| PRD-007 | PHYSICAL_PRODUCTION | Изготовление физических изделий | Generic capability for physical manufacture. Its relationship to specialized PRD-003 DTF_PRINTING and PRD-004 EMBROIDERY_PRODUCTION must be explicit: general umbrella versus separate specialized capabilities, avoiding duplicate counting of the same operation. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| PRD-008 | PRODUCT_ASSEMBLY | Сборка изделий | Combines components into a finished or intermediate product. Distinguish from manufacturing components (PRD-007) and inspection (PRD-009). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| PRD-009 | PRODUCT_INSPECTION | Осмотр готового изделия | Inspects the physical product after production. Approved Registry Architecture §20.2 distinguishes this from INT-015 QUALITY_ASSESSMENT, PRD-010 process control and HUM-006 human quality inspection. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| PRD-010 | PRODUCTION_QUALITY_CONTROL | Контроль производственных параметров и качества | Controls quality/parameters of the production process. Distinguish from final product inspection (PRD-009), technical print-file validation (PRD-002) and general intellectual assessment (INT-015). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| PRD-011 | PRODUCTION_ORDER_EXECUTION | Исполнение производственного заказа | Executes the production work described by an order. Approved Registry Architecture §19.6 states this does not transfer ownership of the order to ORCHESTRA; Atelier retains production-order ownership. Distinguish from OPS-013 ORDER_MANAGEMENT. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| PRD-012 | PRODUCTION_CAPACITY_ASSESSMENT | Оценка производственных мощностей | Assesses production capacity/throughput and constraints. Distinguish from OPS-023 RESOURCE_SCHEDULING (allocating time/load) and from resource availability/qualification records. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |

### 9.1. Findings requiring architectural discipline

1. PRD-003 and PRD-004 are specific production methods; PRD-007 must be defined so it does not duplicate their actual work.
2. Preparation, technical validation, setup, production, assembly and inspection are distinct stages and should not be collapsed into a single production capability.
3. PRD-009 concerns the product; PRD-010 concerns the production process. HUM-006 adds a human expert's inspection, while INT-015 provides intellectual assessment against criteria.
4. PRD-011 does not own the order record or its commercial/administrative lifecycle; OPS-013 and the Atelier workflow retain their respective responsibilities.
5. PRD-012 assesses capacity; OPS-023 schedules resources. Assessment is not scheduling or assignment.


## 10. Source-row review — HUMAN HUM-001 to HUM-012

The HUMAN source group contains nine active records and three historical/excluded/deferred records. The approved v0.1.3 baseline governs their adopted status: HUM-005 is excluded as a duplicate of PRODUCTION capabilities; HUM-008 and HUM-012 are deferred. No standalone HUMAN capability specifications were found in the inspected repository directory.

| ID | Catalogue name | Catalogue purpose | Preliminary boundary / overlap finding | Adopted status / specification |
|---|---|---|---|---|
| HUM-001 | EXPERT_REVIEW | Экспертное рассмотрение | Human expert examination and professional judgment. Distinguish from automated/intellectual assessment (INT-015), manual verification (HUM-002) and formal approval (HUM-009). | ACTIVE; no standalone spec; qualification not evidenced. |
| HUM-002 | MANUAL_VERIFICATION | Ручная проверка | Human-performed verification against specified facts/rules/evidence. Distinguish from expert judgment (HUM-001), human product/quality inspection (HUM-006) and automated validation capabilities. | ACTIVE; no standalone spec; qualification not evidenced. |
| HUM-003 | CREATIVE_WORK | Самостоятельная творческая работа человека | Human-originated creative production. Distinguish from AI content/image generation (INT-001/007), design review (HUM-004) and physical production (PRD group). Rights, authorship and consent are constraints, not part of creative execution itself. | ACTIVE; no standalone spec; qualification not evidenced. |
| HUM-004 | DESIGN_REVIEW | Рассмотрение и оценка дизайна | Human review of a design. Distinguish from INT-015 general quality assessment, HUM-001 broad expert review and HUM-009 formal approval. Must define whether it is advisory or an approval gate in a specific workflow. | ACTIVE; no standalone spec; qualification not evidenced. |
| HUM-005 | PRODUCTION_WORK | Содержание покрывается производственными возможностями категории PRODUCTION и профилем HUMAN-ресурса | Duplicates production capabilities and the HUMAN resource profile; must not remain an active capability. | EXCLUDED from active catalogue by approved v0.1.3; historical only. |
| HUM-006 | QUALITY_INSPECTION | Человеческий осмотр и профессиональная оценка качества | Human physical/professional inspection. Approved Registry Architecture §20.2 distinguishes it from INT-015 intellectual quality assessment, PRD-009 product inspection and PRD-010 process quality control. The human judgment aspect must be explicit. | ACTIVE; no standalone spec; qualification not evidenced. |
| HUM-007 | CONSULTATION | Консультация | Human consultation/advice. Distinguish from HUM-001 expert review (formal examination of a subject) and HUM-010 governance decision (authority to decide). Advice is not approval or execution authority. | ACTIVE; no standalone spec; qualification not evidenced. |
| HUM-008 | COMMUNICATION | Слишком широкая запись; конкретные коммуникационные операции должны описываться в соответствующих процессах | Too broad as a standalone capability; concrete communication operations belong in the relevant process/capability. | DEFERRED by approved v0.1.3; excluded from active 111. |
| HUM-009 | APPROVAL | Утверждение уполномоченным лицом | Formal approval by an authorized person within delegated authority. Approved Registry Architecture §20.2 distinguishes this from HUM-010 governance decision. Approval is not automatically equivalent to a new policy/governance decision. | ACTIVE; no standalone spec; qualification not evidenced. |
| HUM-010 | GOVERNANCE_DECISION | Управленческое решение | Human governance decision within club authority. Must remain outside AI authority; distinguish from INT-014 recommendations, INT-018 decision support and HUM-009 approval. | ACTIVE; no standalone spec; qualification not evidenced. |
| HUM-011 | DISPUTE_REVIEW | Рассмотрение спора | Human examination of a dispute and relevant positions/evidence. Distinguish from HUM-001 expert review, HUM-009 approval and HUM-010 governance decision; authority and outcome contract need explicit definition. | ACTIVE; no standalone spec; qualification not evidenced. |
| HUM-012 | MANUAL_OPERATION | Слишком широкая запись без определённого результата исполнения | Too broad without a defined operation/result and executor scope. Specific manual work should be represented by the appropriate capability and HUMAN resource profile. | DEFERRED by approved v0.1.3; excluded from active 111. |

### 10.1. Findings requiring architectural discipline

1. HUMAN capabilities describe human-provided work/decision functions, not a second identity model. HUMAN identity remains separate from mutable club passport/account identifiers under v0.1.3.
2. HUM-001, HUM-002, HUM-004, HUM-006 and HUM-011 must be separated by the kind of human judgment or review performed.
3. HUM-009 APPROVAL and HUM-010 GOVERNANCE_DECISION must not be conflated. The former confirms/approves within delegated authority; the latter is the governance decision itself.
4. HUM-003 creative work raises authorship/rights constraints, but does not itself grant GY-GY rights to store, publish or reuse the work.
5. HUM-005 remains historical/excluded; HUM-008 and HUM-012 remain deferred. None is counted among the active 111.


## 11. Source-row review — CLUB_OPERATIONAL OPS-001 to OPS-028

The CLUB_OPERATIONAL category contains 28 active catalogue rows. No standalone OPS capability specifications were found in the inspected repository directory. The following is the source-row review of the final category. It identifies responsibility boundaries but does not approve ATOMIC/COMPOSITE qualifications or imply implementation.

| ID | Catalogue name | Catalogue purpose | Preliminary boundary / overlap finding | Specification / qualification status |
|---|---|---|---|---|
| OPS-001 | PARTICIPANT_REGISTRATION | Регистрация участников | Registers a participant in club processes. Distinguish from OPS-002 identity management, OPS-003 profile management and SFW-017 task registration. Registration must follow the club's identity/passport governance rules. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-002 | IDENTITY_MANAGEMENT | Управление идентичностью | Manages participant identity records and identity linkage. Distinguish from profile data (OPS-003), technical access enforcement (SFW-013) and registration workflow (OPS-001). Must align with the stable HUMAN identity and mutable club passport distinction. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-003 | PROFILE_MANAGEMENT | Управление профилями | Manages participant profile information. Distinguish from identity/authentication (OPS-002) and access control (SFW-013). A profile or avatar must not itself grant authorization. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-004 | CONTENT_PUBLICATION | Публикация материалов | Publishes content to club surfaces/channels. Distinguish from SFW-009 document generation and SFW-004 file storage. Publication must respect author consent, rights (OPS-007) and applicable moderation (OPS-005). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-005 | CONTENT_MODERATION | Модерация материалов | Applies club content moderation processes. Distinguish from INT-004 text classification (which may assist), INT-015 quality assessment and HUM/Office authority for decisions/sanctions. AI recommendations do not automatically become moderation decisions. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-006 | CONTENT_ARCHIVING | Архивирование материалов | Archives club content as a content lifecycle operation. Distinguish from SFW-004 generic file storage and SFW-027 execution history; archiving must preserve content context, rights and retention rules. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-007 | CONTENT_RIGHTS_MANAGEMENT | Учёт и применение сведений о правах | Tracks and applies rights concerning works/content. Approved Registry Architecture §20.2 distinguishes this from OPS-026 CONSENT_MANAGEMENT, which concerns consent to data processing/transfer. It must not infer ownership from mere upload or storage. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-008 | BOOKMARK_MANAGEMENT | Управление закладками | Manages user bookmarks/saved references. Distinguish from content archiving (OPS-006), file storage (SFW-004) and content publication (OPS-004). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-009 | CHAT_MANAGEMENT | Управление чатами | Manages club chat spaces and their operational lifecycle. Distinguish from SFW-029 technical event delivery and OPS-012 notification delivery. Deferred HUM-008 COMMUNICATION does not become an active generic communication capability. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-010 | REQUEST_INTAKE | Приём обращений и запросов | Receives/records incoming requests. Distinguish from SFW-017 TASK_REGISTRATION (creation of an ORCHESTRA TASK object) and OPS-011 REQUEST_ROUTING (directing the request). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-011 | REQUEST_ROUTING | Направление запросов | Routes incoming club requests to the responsible process/role. Distinguish from SFW-021 EXECUTION_ROUTING (technical execution route) and OPS-022 WORKFLOW_COORDINATION (coordination of a club process). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-012 | NOTIFICATION_DELIVERY | Доставка уведомлений | Delivers notifications to participants. Approved Registry Architecture §20.2 distinguishes it from SFW-029 EVENT_DELIVERY_MANAGEMENT, which transports/acknowledges inter-system events. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-013 | ORDER_MANAGEMENT | Управление заказами | Owns the club order lifecycle. Distinguish from PRD-011 PRODUCTION_ORDER_EXECUTION (performing production work) and payment processing (OPS-014). Atelier retains ownership of its production-order workflow. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-014 | PAYMENT_PROCESSING | Обработка платежей | Coordinates payment processing through authorized payment systems/providers. Approved Registry Architecture §20.2 states this does not make ORCHESTRA a bank or payment provider. Distinguish from accounting records (OPS-015) and order management (OPS-013). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-015 | ACCOUNTING_OPERATIONS | Бухгалтерские операции | Performs/coordinates accounting operations and records. Distinguish from payment processing (OPS-014), cost estimation (OPS-028) and order management (OPS-013). ORCHESTRA does not become the authoritative accounting system merely by coordinating access. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-016 | ADMINISTRATIVE_WORKFLOW | Координация административных процедур | Coordinates administrative procedures and their steps. Distinguish from OPS-022 general workflow coordination and from HUM-009/HUM-010 human approval/governance authority. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-017 | EVENT_MANAGEMENT | Управление мероприятиями | Manages club events as operational objects/processes. Distinguish from SFW-029 event-message transport and OPS-012 participant notifications. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-018 | MEMBER_SUPPORT | Поддержка участников | Provides participant support and routes support needs. Distinguish from HUM-007 CONSULTATION (human advisory service), OPS-010 request intake and OPS-020 appeal handling. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-019 | ACCESS_REQUEST_HANDLING | Обработка запросов доступа | Handles requests for access and routes them for authorized review. Distinguish from SFW-013 ACCESS_CONTROL (technical enforcement) and OPS-026 CONSENT_MANAGEMENT. Handling a request is not granting access. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-020 | APPEAL_HANDLING | Обработка апелляций | Receives and coordinates appeals. Distinguish from OPS-019 access requests, HUM-011 dispute review and HUM-010 governance decision; an appeal process does not itself confer decision authority on ORCHESTRA. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-021 | CLUB_ASSET_MANAGEMENT | Управление активами клуба | Manages club asset records and lifecycle. Distinguish from OPS-024 inventory/material stock, SFW-030 maintenance tracking and SFW-004 digital file storage. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-022 | WORKFLOW_COORDINATION | Координация клубных процессов | Coordinates club business workflows. Distinguish from SFW-019 technical execution planning, SFW-011 system automation and OPS-016 administrative workflow. Workflow ownership remains with the relevant functional system/process owner. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-023 | RESOURCE_SCHEDULING | Планирование расписания и загрузки ресурсов | Schedules resource time/capacity. Distinguish from SFW-020 task-specific resource selection and PRD-012 production capacity assessment. Scheduling is not qualification or permission. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-024 | INVENTORY_MANAGEMENT | Учёт запасов и материалов | Manages stock/material inventory. Distinguish from OPS-021 club assets, OPS-025 supply management and PRD-005 material preparation. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-025 | SUPPLY_MANAGEMENT | Управление поставками | Coordinates supply/procurement and replenishment processes. Distinguish from stock accounting (OPS-024), material preparation (PRD-005) and order management (OPS-013). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-026 | CONSENT_MANAGEMENT | Учёт и управление согласиями | Records and manages consent for data processing/transfer and related permitted uses. Approved Registry Architecture §20.2 distinguishes this from OPS-007 content/works rights. Consent is not the same as technical access enforcement (SFW-013). | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-027 | DECISION_EXECUTION_TRACKING | Контроль исполнения принятых решений | Tracks execution of decisions already made. Approved Registry Architecture §20.2 explicitly states this is not decision-making. Distinguish from SFW-027 execution history and SFW-023 execution monitoring; this capability tracks the club decision's implementation. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |
| OPS-028 | COST_ESTIMATION | Предварительная оценка стоимости операций и заказов | Estimates costs for operations/orders. Approved Registry Architecture §20.2 states it is not expense approval, accounting entry or price-setting. Distinguish from SFW-007 computation (calculation mechanism) and OPS-015 accounting. | No standalone spec found; ATOMIC/COMPOSITE not evidenced. |

### 11.1. Findings requiring architectural discipline

1. Identity, registration, profile and access are separate: OPS-001, OPS-002, OPS-003 and SFW-013 must not be collapsed.
2. Publication, moderation, archiving, rights and consent are separate content lifecycle/governance concerns. Uploading or storing content does not grant publication rights.
3. Request intake/routing and ORCHESTRA task registration/execution routing are separate layers: OPS-010/011 are club request operations; SFW-017/SFW-021 are ORCHESTRA execution functions.
4. OPS-012 participant notifications and SFW-029 inter-system event delivery are explicitly distinct.
5. OPS-013 owns order management; PRD-011 performs production-order execution. The production capability does not take ownership of the order.
6. Payment, accounting and cost estimation are separate and do not transfer financial authority to ORCHESTRA.
7. OPS-022 coordinates club workflows; it does not replace the owning functional systems or the technical execution planning mechanism.
8. OPS-023 schedules resources; SFW-020 selects a task-specific eligible resource; PRD-012 assesses production capacity.
9. OPS-027 tracks execution of an already adopted decision; it does not make that decision.

## 12. Audit status vocabulary

- **CONFIRMED — APPROVED SPEC:** specification exists and its scope is consistent with the catalogue and approved architecture.
- **SCOPE COHERENT — DRAFT:** scope is sufficiently clear for the present comparison, but record-level approval is not evidenced.
- **QUALIFICATION OPEN:** ATOMIC/COMPOSITE decision or its rationale remains unresolved.
- **BOUNDARY OPEN:** overlap or responsibility boundary requires a decision.
- **NOT REVIEWED:** no row-level semantic audit has yet been performed.

## 8. Change history

**v0.1.9 — 2026-12-05**
- Added detailed specification-level review of SFW-001–SFW-006, including scope, boundary, qualification recommendations and remaining approval points.
- Confirmed proposed classifications: SFW-001/002/003/006 ATOMIC; SFW-004/005 COMPOSITE, subject to user confirmation.
- Kept all six records DRAFT; no approval inferred.

**v0.1.8 — 2026-12-05**
- Completed source-row review of all 28 CLUB_OPERATIONAL records (OPS-001–OPS-028).
- All 111 active catalogue entries have now received a source-row review across all six categories.
- 10 records have additionally received full standalone-specification review; the remaining 101 still require detailed qualification, boundary validation and/or standalone specifications.

**v0.1.7 — 2026-12-05**
- Added source-row review of the complete HUMAN group, including adopted status for HUM-005, HUM-008 and HUM-012.
- Recorded distinctions between expert review, manual verification, design review, quality inspection, approval, governance decision and dispute review.
- Updated progress to 83 of 111 active records examined at source-row level.

**v0.1.6 — 2026-12-05**
- Added source-row review of all 12 PRODUCTION records (PRD-001–PRD-012).
- Recorded production-specific boundaries and the relationship between PRD-011 and Atelier/OPS-013 order ownership.
- Updated progress to 74 of 111 active records examined at source-row level.

**v0.1.5 — 2026-12-05**
- Added source-row review of all 12 INFORMATION records (INF-001–INF-012).
- Identified boundaries between search, source identification, source verification, fact checking, extraction, structuring, provenance and monitoring.
- Updated progress to 62 of 111 active records examined at source-row level.

**v0.1.4 — 2026-12-05**
- Added source-row review of all 18 INTELLIGENCE records (INT-001–INT-018).
- Identified boundary questions around document analysis/information extraction, data analysis/pattern detection, and recommendation/decision support.
- Updated progress to 50 of 111 active records examined at source-row level.

**v0.1.3 — 2026-12-05**
- Corrected the progress counters after the complete SOFTWARE category review: 32 active records examined, 79 remain.
- Clarified that 10 records received standalone-specification review and 22 additional records received preliminary source-row review only.

**v0.1.2 — 2026-12-05**
- Added preliminary source-row review for SFW-021–SFW-033.
- Recorded key lifecycle boundaries with Transition Contract, event delivery/notifications, maintenance tracking, file storage and database operations.

**v0.1.1 — 2026-12-05**
- Added preliminary source-row review for SFW-011 and SFW-013–SFW-020.
- Confirmed SFW-012 as historical/deprecated and excluded it from the 111 active records.
- Identified task-orchestration boundary risks requiring explicit separation.

**v0.1.0 — 2026-12-05**
- Created the audit register.
- Recorded the first ten SOFTWARE capabilities, SFW-001 through SFW-010.
- Recorded cross-record boundary findings and explicit open items.
- No changes made to application code or Supabase.


## 10. User decision record — SFW-001

**Date:** 2026-12-05  
**Decision:** Confirmed `ATOMIC` qualification for `SFW-001 FILE_CREATION` and accepted the boundary separation from `SFW-002 FILE_CONVERSION`, `SFW-003 FILE_VALIDATION`, `SFW-004 FILE_STORAGE` and `SFW-009 DOCUMENT_GENERATION`.  
**Effect:** Qualification and boundaries are no longer open for SFW-001. The standalone specification remains DRAFT while output-contract and error-taxonomy details remain open. No implementation approval is implied.

**Audit change v0.2.0:** Recorded the explicit user decision for SFW-001; updated its specification to v0.2.0 DRAFT and narrowed the remaining open work. No other SFW-001–SFW-006 decision was changed.

**Audit change v0.2.1:** Recorded the user's confirmation that SFW-001 returns a unified `artifact_ref`, independent of the underlying file representation/transfer mechanism, and does not own downstream retention or continued availability. Detailed metadata fields, reference resolution and error taxonomy remain open.

**Audit change v0.2.2:** Recorded the user's confirmation of the minimum successful-result fields: mandatory `status=SUCCESS` and `artifact_ref`; conditional `file_name`, `media_type`, `format`, `size_bytes`, `checksum`; optional diagnostic `warnings`. Missing optional fields do not invalidate success.

**Audit change v0.2.3:** Recorded the user's confirmation of the SFW-001 error taxonomy (`INVALID_INPUT`, `UNSUPPORTED_FORMAT`, `CREATION_FAILED`, `RESOURCE_LIMIT_EXCEEDED`, `INTERNAL_ERROR`) and the rule that downstream operation failures do not retroactively change a successful creation result.


## 11. Additional user decision — SFW-001 artifact reference

**Date:** 2026-12-05  
**Confirmed principle:** The result exposes a unified `artifact_ref`; the abstraction is independent of whether the underlying file is represented/transferred as a local file, temporary object, cloud object or stream.  
**Responsibility boundary:** SFW-001 creates the file and returns the reference. It does not own downstream retention or continued availability.  
**Still open:** Concrete reference/resolution contract, detailed result metadata schema and error taxonomy. This decision does not approve unconfirmed fields or implementation.


## 12. Additional user decision — SFW-001 minimum success result

**Date:** 2026-12-05  
**Mandatory on success:** `status = SUCCESS`, `artifact_ref`.  
**Conditional:** `file_name`, `media_type`, `format`, `size_bytes`, `checksum` — include when applicable and reliably known.  
**Diagnostic/optional:** `warnings` — may report non-blocking issues.  
**Rule:** Missing conditional or diagnostic fields do not invalidate a successful result.  
**Still open:** Error taxonomy and detailed serialization/reference-resolution protocol. No implementation approval is implied.


## 13. Additional user decision — SFW-001 error taxonomy

**Date:** 2026-12-05  
**Confirmed error codes:** `INVALID_INPUT`, `UNSUPPORTED_FORMAT`, `CREATION_FAILED`, `RESOURCE_LIMIT_EXCEEDED`, `INTERNAL_ERROR`.  
**Responsibility boundary:** The taxonomy covers failures to perform file creation. Conversion, validation, transfer, storage, reading, updating and deletion failures belong to the corresponding downstream capability/operation.  
**History rule:** A successful SFW-001 creation result is not retroactively changed to `CREATION_FAILED` because a later operation fails.  
**Still open:** Exact error payload serialization, retryability metadata and provider-error mapping. No implementation approval is implied.


## 14. User decision — opaque artifact_ref and resolver boundary

**Date:** 2026-12-05  
**Decision:** Confirmed that `artifact_ref` is an opaque logical reference. ORCHESTRA must not parse or interpret its internal structure; it passes the reference to a dedicated resolver without independently interpreting it.  
**Authorization boundary:** The reference itself is not an access permission or authorization token. Access rights must be checked separately.  
**Audit effect:** The opacity and non-authorization principles are closed. Resolver interface/result, validity and expiry semantics, access-check integration and serialization remain open. No implementation approval is implied.

**Audit change v0.2.4:** Recorded the user's confirmation of the opaque `artifact_ref` and resolver boundary. SFW-001 remains DRAFT; concrete resolver and serialization contracts remain open.


## 15. User decision — resolver returns abstract access, not physical path

**Date:** 2026-12-05  
**Decision:** Confirmed that the resolver provides an abstract mechanism for accessing the file object rather than returning its physical path to ORCHESTRA. Depending on the object and operation, this may be a temporary descriptor or a read/transfer interface.  
**Boundary:** ORCHESTRA remains independent of local filesystem paths, cloud-provider storage identifiers and transport details. Authorization remains a separate check, as recorded in §14.  
**Still open:** Resolver request/response schema, concrete descriptor/interface types, supported operations, lifetime/cleanup, error model and authorization integration. No implementation approval is implied.

**Audit change v0.2.5:** Recorded the user's confirmation of the abstract resolver-access principle. SFW-001 remains DRAFT pending concrete resolver and serialization contracts.


## 16. User decision — logical reference validity versus temporary access lifetime

**Date:** 2026-12-05  
**Decision:** Confirmed that the logical artifact_ref and a temporary access descriptor/mechanism returned by the resolver are separate concepts and may have independent validity periods.  
**Consequences:** Expiry of a temporary access mechanism may require reacquiring access from the resolver. That expiry alone does not establish object deletion, retention expiry or invalidity of the logical artifact_ref. Object existence, retention/deletion, logical-reference validity, authorization and temporary access validity must be treated as distinct conditions.  
**Still open:** Exact rules and reporting for reference validity and object existence/retention; resolver renewal, revocation and cleanup behavior; detailed request/response schema and serialization. SFW-001 remains DRAFT; no implementation approval is implied.

**Audit change v0.2.6:** Recorded the user's confirmation of the logical-reference versus temporary-access-lifetime distinction and indexed SFW-001 v0.8.0. No implementation or Supabase changes.


## 17. User decision — independent Resolver state dimensions

**Date:** 2026-12-05  
**Decision:** Confirmed the conceptual separation of three independent Resolver result dimensions:

1. `object_status`: `EXISTS`, `NOT_FOUND`, `UNKNOWN`.
2. `access_status`: `GRANTED`, `DENIED`, `NOT_CHECKED`, `UNAVAILABLE`.
3. `access_mechanism_status`: `AVAILABLE`, `EXPIRED`, `REVOKED`, `NOT_ISSUED`.

**Security rule:** These dimensions must not be collapsed or inferred from one another. Where policy prohibits disclosing object existence, Resolver must not expose `EXISTS` or `NOT_FOUND` to the requesting party; at the conceptual level it reports `object_status = UNKNOWN` and the applicable access result. Exact anti-enumeration response behavior remains open.

**Still open:** Wire schema, authorization-check scope, selective versus combined reporting, status freshness/caching, error mapping, non-disclosing response behavior and access-mechanism issuance/renewal/revocation rules. SFW-001 remains DRAFT; no implementation approval is implied.

**Audit change v0.2.7:** Recorded the user's confirmation of the three independent Resolver state dimensions and indexed SFW-001 v0.9.0. No code or Supabase changes.


## 18. User decision — authorization checks across the access lifecycle

**Date:** 2026-12-05  
**Decision:** Confirmed the architectural principle that authorization must not be treated as a permanent grant merely because a temporary access mechanism was issued. Checks apply at the relevant stages:

1. Before issuing an access mechanism, verify permission to provide the requested mechanism for the requester and stated scope/purpose.
2. At actual operation execution, verify authorization for that specific operation; read permission does not imply update or delete permission.
3. For long-running operations, recheck at policy-defined control points where authorization may have changed.
4. After revocation or changed authorization, prevent newly initiated operations that are no longer permitted. Handling of already-running operations requires separately defined safe completion/interruption/cancellation rules.

A descriptor is a technical access mechanism, not an unlimited authorization. The principle preserves separation between authorization, object existence, logical-reference validity and access-mechanism validity.

**Still open:** Policy authority and attributes, recheck points, revocation propagation/latency, in-flight operation handling, audit evidence, denial/error mapping and coordination with the executor. SFW-001 remains DRAFT; no implementation approval is implied.

**Audit change v0.2.8:** Recorded the user's confirmation of authorization-check timing and operation scope; indexed SFW-001 v1.0.0. No code or Supabase changes.


## 19. User decision — risk-sensitive handling of in-flight operations after authorization revocation

**Date:** 2026-12-05  
**Decision:** The user selected the third option: treatment of an operation already in progress when authorization is revoked depends on operation type, current state and potential harm.

Agreed principles:
- prevent initiation of new operations that are no longer authorized;
- assess the in-flight operation, its reversibility, current state, and the consequences/risks of continuation and interruption;
- allow safe completion only where policy permits and continuation is assessed as safe;
- interrupt, cancel or contain work whose continuation presents unacceptable risk, while handling partial effects safely;
- where a safe course cannot be determined reliably, hold the operation in a controlled uncertain state; do not automatically continue or restart it.

**Still open:** Operation classes/risk tiers, decision thresholds and authority, safe-stop/rollback/compensation behavior, escalation, mapping to TASK/ATTEMPT states, event/audit requirements and irreversible external actions. SFW-001 remains DRAFT; no implementation approval is implied.

**Audit change v0.2.9:** Recorded the user's decision on risk-sensitive handling of in-flight operations after authorization revocation. No code or Supabase changes.


**Authority decision — in-flight operation after authorization revocation**

**Date:** 2026-12-05  
**Decision:** The user confirmed the separation of administrative authority, technical protective authority and execution responsibility.

Agreed boundary:
- **OFFICE** defines exception policy and makes administrative exception decisions within its competence; it may authorize or prohibit exceptions only where policy permits.
- **ORCHESTRA** detects revocation/change, assesses technical state and risk, blocks new unauthorized operations, and recommends/coordinates safe completion, interruption, containment or controlled hold. It records the decision source, rationale, action and outcome, but cannot override OFFICE or grant itself administrative exception authority.
- **Executor** performs authorized actions and reports actual state, results and partial effects; it does not make administrative exception decisions or infer such authorization from technical access.
- In an immediate safety threat, ORCHESTRA may technically pause or contain dangerous work without waiting for OFFICE. This protective action does not authorize resumption.

The detailed exception workflow, role mapping, escalation, risk thresholds, stop/rollback mechanics and TASK/ATTEMPT mapping remain open. SFW-001 remains DRAFT; no implementation approval is implied.

**Audit change v0.3.0:** Recorded the user's confirmation of authority separation for authorization-revocation exceptions. Documentation-only; no code or Supabase changes.


**Risk-assessment decision — mandatory dimensions for in-flight operations**

**Date:** 2026-12-05  
**Decision:** The user confirmed seven mandatory assessment dimensions for an in-flight operation affected by authorization revocation:
1. safety;
2. reversibility;
3. external consequences;
4. data integrity;
5. confidentiality;
6. financial consequences;
7. execution state and availability of a safe interruption point.

The dimensions are independent assessment inputs, not a single aggregate score. Operation-specific criteria may be added.

Three technical outcomes are confirmed: **CONTINUE** only when safe and permitted; **STOP / CONTAIN** when continuation presents unacceptable risk; **HOLD** when no safe course can be reliably determined. Uncertainty is not permission to continue, and automatic continuation/restart is prohibited in HOLD.

The assessment must distinguish completed work, active work and partial effects, and determine what can safely be retained or requires containment/compensation. Revocation does not automatically erase or invalidate results validly produced before revocation; their further retention, use or transfer remains subject to policy and authorization.

Numeric weights, universal scores/thresholds, priority order, domain-specific criteria, evidence requirements, escalation and TASK/ATTEMPT mapping remain open. SFW-001 remains DRAFT; no implementation approval is implied.

**Audit change v0.4.0:** Recorded the user's confirmation of mandatory risk-assessment dimensions and the CONTINUE / STOP-CONTAIN / HOLD outcomes. Documentation-only; no code or Supabase changes.


**Risk-severity decision — non-compensatory assessment**

**Date:** 2026-12-05  
**Decision:** The user confirmed that risk dimensions are assessed independently and must not be collapsed into a compensatory arithmetic score. The most severe identified risk constrains the permissible course of action; low risk in another dimension cannot offset a more severe risk.

Confirmed qualitative scale:
- **LOW** — limited impact; ordinary safeguards.
- **MODERATE** — meaningful but controlled impact; defined safeguards/monitoring.
- **HIGH** — substantial potential impact; specific safeguards and applicable policy basis, potentially an authorized decision.
- **CRITICAL** — unacceptable potential impact under applicable policy; continuation must not proceed while the critical condition remains; stop/contain where safe and feasible.
- **UNKNOWN** — insufficient evidence for reliable assessment.

The individual dimension ratings and supporting reasons/evidence must be retained; the assessment is not represented solely by an average or sum. UNKNOWN is not LOW. If an unknown dimension could materially change the safe course, use HOLD pending evidence or authorized policy-based resolution. If immediate danger is apparent, protective STOP / CONTAIN takes precedence.

Numeric thresholds, domain-specific definitions, evidence confidence, simultaneous-risk handling and exact severity-to-authority mapping remain open. OFFICE retains administrative authority; risk ratings do not grant ORCHESTRA administrative powers. SFW-001 remains DRAFT; no implementation approval is implied.

**Audit change v0.5.0:** Recorded the user's confirmation of a non-compensatory risk model and five qualitative severity states. Documentation-only; no code or Supabase changes.


**Risk-assessment responsibility decision — evidence, preliminary rating and review**

**Date:** 2026-12-05  
**Decision:** The user confirmed the responsibility model for risk ratings:
- ORCHESTRA gathers available facts, technical state, policy inputs and evidence for each applicable dimension.
- ORCHESTRA assigns a preliminary rating per dimension and records its reasons/evidence.
- Insufficient evidence must result in **UNKNOWN**, not a guess or silent LOW default.
- Critical, disputed and policy-designated cases are reviewed by an authorized person or under an applicable OFFICE-defined rule.
- Ratings, evidence, reasons, assessment source, review outcomes, overrides/adjustments and subsequent changes are recorded in operation history; earlier assessments remain traceable.

ORCHESTRA's assessment is technical, not an administrative exception decision. Any adjustment/override must identify its authorized source and rationale. OFFICE retains the administrative authority already confirmed.

Exact evidence schema, confidence/provenance, reviewer roles, review triggers/deadlines, disagreement handling and TASK/ATTEMPT event mapping remain open. SFW-001 remains DRAFT; no implementation approval is implied.

**Audit change v0.6.0:** Recorded the user's confirmation of risk-assessment responsibility, evidence, UNKNOWN handling, review and history requirements. Documentation-only; no code or Supabase changes.


**Disagreement-handling decision — ORCHESTRA versus authorized human assessment**

**Date:** 2026-12-05  
**Decision:** The user confirmed that disagreement between ORCHESTRA's assessment and an authorized person's assessment must not be resolved by silently overwriting either assessment.

The record must preserve ORCHESTRA's original ratings/evidence/reasons; the human assessment and verifiable authority reference; the dimensions and points of disagreement; additional evidence; the final decision, source and authority basis under OFFICE policy; and the resulting action/outcome.

A human review resolves administrative or policy questions only within the person's assigned authority and applicable OFFICE policy. Disagreement alone does not confer exception authority. ORCHESTRA retains its technical assessment and must not report consensus where disagreement exists.

ORCHESTRA may coordinate an action permitted by an authorized decision only where the action is also technically safe and policy-permitted. A protective STOP / CONTAIN imposed for immediate safety threat or unacceptable technical danger is not automatically released by administrative approval; the safety condition must be resolved and resumption permitted under policy and authority. If authority, evidence or resolution is unclear, maintain HOLD without automatic continuation/restart.

Detailed dispute workflow, authority verification, record schema, deadlines, escalation and TASK/ATTEMPT mapping remain open. SFW-001 remains DRAFT; no implementation approval is implied.

**Audit change v0.7.0:** Recorded the user's confirmation of non-destructive disagreement handling and preservation of both assessments. Documentation-only; no code or Supabase changes.


**Event-triggered risk reassessment — confirmed**

**Date:** 2026-12-05  
**Decision:** The user confirmed mandatory reassessment when a material event may change the operation's risk profile. Triggers:
- change in relevant authorization, permission or policy;
- new facts/evidence affecting risk;
- material change in execution state;
- transition to a new operational stage;
- error, unexpected result, partial effect or other unplanned event;
- immediately before an irreversible or externally consequential action.

The record must preserve the trigger, context/time, dimensions reviewed, updated ratings/evidence, rationale for changes and resulting decision/action. Earlier assessments remain immutable/traceable; reassessment supplements rather than silently overwrites. Review may focus on affected dimensions only where justified, but must include all reasonably affected dimensions. Material unresolved uncertainty remains UNKNOWN and follows HOLD / STOP / CONTAIN rules.

Before an irreversible or externally consequential action, ORCHESTRA confirms that the latest assessment remains applicable and that the action is authorized and technically safe. A material change after the check requires reassessment.

Detailed event schema, materiality thresholds, monitoring cadence for long-running operations and TASK/ATTEMPT mapping remain open. No fixed time-based interval was approved. SFW-001 remains DRAFT; documentation-only, no implementation authorization.

**Audit change v0.8.0:** Added the confirmed event-triggered reassessment principle.


**Initiators of unscheduled risk reassessment — confirmed**

**Date:** 2026-12-05  
**Decision:** The user confirmed four permissible source classes for initiating an unscheduled risk reassessment:
- ORCHESTRA;
- the operation executor;
- OFFICE;
- an external system signal (another system or technical monitoring mechanism).

Initiation is not authority to determine the outcome or approve an exception. A signal's origin alone does not establish its truth or authorize continuation. ORCHESTRA assesses relevance under the event-triggered reassessment principle and records the trigger source. External signals are assessment inputs, not commands that override policy or safety controls.

The existing authority boundaries and STOP / CONTAIN / HOLD rules remain unchanged. Detailed source authentication, signal validation, trust levels, duplicate/conflicting signal handling and event-schema mapping remain open. SFW-001 remains DRAFT; documentation-only, no implementation authorization.

**Audit change v0.9.0:** Added the confirmed initiator classes and preserved authority separation.


## Additional user decision — conflicting risk signals

**Date:** 2026-12-05  
**Decision:** The user confirmed that conflicting risk signals must not be averaged and must not be resolved by automatically preferring the author with the higher organizational status.

ORCHESTRA compares the supporting evidence and assesses each risk dimension independently. It preserves the signal sources, evidence, disagreements and unresolved gaps. A materially unresolved uncertainty requires **HOLD**; immediate danger requires **STOP / CONTAIN**. The author's role may matter for provenance and administrative authority, but does not by itself prove the factual content of a signal or replace evidence.

OFFICE retains its administrative and policy authority within its competence. That authority does not erase technical evidence or automatically release a protective safety condition.

A numerical trust/weighting model, complete dispute workflow, reviewer/decision procedure, signal-validation rules and TASK/ATTEMPT event mapping remain open. SFW-001 remains DRAFT; no implementation approval is implied.

**Audit change v1.0.0:** Recorded the confirmed evidence-based handling of conflicting risk signals, with no averaging or status-based automatic preference. Documentation-only; no code or Supabase changes.


## Additional user decision — contradictory evidence and release of protective restrictions

**Date:** 2026-12-05  
**Decision:** A contradictory or exculpatory signal alone does not prove that danger has been eliminated and does not automatically release HOLD or STOP / CONTAIN.

Before revising the assessment or releasing a protective restriction, ORCHESTRA checks the evidence's provenance/authenticity, relevance to the affected risk dimension, timeliness, reliability and independence, and whether it resolves the material contradiction. It records the affected dimension, prior assessment, new evidence, remaining gaps, rationale and resulting action.

HOLD remains while material uncertainty is unresolved. STOP / CONTAIN remains while immediate danger is confirmed or has not been sufficiently ruled out under applicable protective criteria. Release is a separate reasoned decision requiring documented reassessment, sufficient evidence and confirmation of required authority/approval conditions. Critical cases require authorized human review.

Exact evidence thresholds, release workflow, reviewer roles, deadlines, escalation and TASK/ATTEMPT event mapping remain open. SFW-001 remains DRAFT; no implementation approval is implied.

**Audit change v1.1.0:** Recorded the confirmed evidence requirements for reassessment and release of protective restrictions. Documentation-only; no code or Supabase changes.


## Additional user decision — unresolved disagreement between authorized risk assessors

**Date:** 2026-12-05  
**Decision:** Material disagreement remaining after evidence review is not resolved by averaging, majority vote, organizational rank alone or silent selection of one assessment.

All assessments, sources/authors, roles and authority bases, evidence, assumptions, rationales and timestamps must be preserved. ORCHESTRA identifies the disputed points, affected risk dimensions and evidence gaps. OFFICE may designate or refer the administrative resolution to an appropriately authorized person under applicable policy, but this cannot erase technical evidence or turn unresolved technical uncertainty into a safety finding.

HOLD remains while material risk uncertainty is unresolved. STOP / CONTAIN applies where immediate danger is present or cannot be sufficiently excluded. Resumption requires both sufficient evidence-based resolution of material safety uncertainty and confirmation of required authorization/approval conditions. Administrative resolution alone is insufficient.

Escalation routes, role/competence matrix, deadlines, evidence sufficiency criteria, any policy-permitted tie-break procedure and TASK/ATTEMPT event mapping remain open. SFW-001 remains DRAFT; no implementation approval is implied.

**Audit change v1.2.0:** Recorded the confirmed non-destructive handling of unresolved disagreement and the dual conditions for resumption. Documentation-only; no code or Supabase changes.


## Additional user decision — OFFICE-approved reviewer register and conflict-of-interest screening

**Date:** 2026-12-05  
**Decision:** The responsible reviewer is selected against an OFFICE-maintained and OFFICE-approved competence-and-authority register. ORCHESTRA checks case-specific competence, assigned authority, independence and availability; it may propose/route a candidate but cannot confer or expand authority. Seniority or title alone is not a substitute for competence, authority or independence.

Candidates with a material conflict of interest—including participation in the operation, being a party to the dispute, a potential personal/service benefit, or a direct dependency relationship compromising independence—must not act as the sole reviewer. ORCHESTRA seeks an independent eligible candidate. If none is available, the matter is referred to OFFICE and the protective state remains HOLD, or STOP / CONTAIN where immediate danger requires it.

The register remains under OFFICE governance. Screening, register reference/version, competence and authority basis, conflict and availability checks, handoff and response must be traceable. Register schema, conflict materiality, declaration/update rules, substitution, deadlines and TASK/ATTEMPT event mapping remain open. SFW-001 remains DRAFT; documentation-only, no code or Supabase changes.

**Audit change v1.3.0:** Recorded the confirmed OFFICE register-based reviewer selection and conflict-of-interest exclusion principles. Documentation-only; no code or Supabase changes.


## Additional user decision — reviewer substitution, continuity and explicit handoff acceptance

**Date:** 2026-12-05  
**Decision:** The user confirmed that OFFICE must approve the reviewer substitution chain in advance: primary reviewer, reserve candidates, order of approach, conditions for moving to the next candidate and response deadlines. ORCHESTRA executes and records the approved sequence; when exhausted, it escalates to OFFICE.

Expiry of a response deadline is recorded as `NO_RESPONSE`. Silence is not consent, refusal, a merits decision or permission to continue. ORCHESTRA may proceed to the next reserve only under the approved chain. HOLD or STOP / CONTAIN remains in force; deadline expiry does not release a protective state.

If a reviewer becomes unavailable or stops responding after beginning work, ORCHESTRA preserves the complete review record—including materials, evidence, interim findings, comments, unresolved questions and current state—and transfers it to the next eligible candidate. The successor continues from that record but may independently reassess evidence and reject prior conclusions. Earlier assessments remain immutable and traceable.

A handoff is complete only after the successor explicitly confirms receipt of the complete materials, review of prior history, understanding of current state and unresolved questions, and acceptance of responsibility within assigned authority. Until confirmation, handoff remains incomplete and the protective state remains. Acceptance does not authorize resumption.

Exact substitution schema, risk-sensitive deadlines, event mapping and TASK/ATTEMPT integration remain open. SFW-001 remains DRAFT. Documentation-only; no code or Supabase changes.

**Audit change v1.4.0:** Recorded the confirmed reviewer substitution, no-response, continuity and explicit handoff-acceptance principles. Documentation-only; no code or Supabase changes.


## Additional user decisions — separate evidence impact, uncertainty and freshness dimensions

**Date:** 2026-12-05  
**Decision:** The user confirmed that evidence assessment must distinguish three independent dimensions rather than collapse them into one composite score.

### Evidence impact (IMPACT)

IMPACT describes the potential consequences and reach of relying on or changing an evidence item. Assessment considers the number and scope of dependent decisions, critical consequences, propagation of an unsupported conclusion, independent alternatives and potential harm. A single item can have high impact if it affects one decision with serious consequences. Impact does not establish evidence reliability.

### Evidence uncertainty (UNCERTAINTY)

UNCERTAINTY describes unresolved questions about source reliability, provenance, independent corroboration, completeness, contradictions and verification. It is separate from the consequences of relying on the evidence. A highly influential source can be well supported; a low-impact source can remain uncertain.

### Evidence freshness (FRESHNESS)

FRESHNESS describes whether information remains temporally relevant to the particular decision and the time at which it is made. A reliable and corroborated source may nevertheless be outdated; recent information is not automatically reliable. Contextual assessment should consider when the underlying fact/event occurred, when information was obtained or updated, how quickly the relevant condition can change, and whether newer information supersedes or qualifies it. Actual event time must not be silently replaced by record time.

### Common rules

IMPACT, UNCERTAINTY and FRESHNESS are recorded separately, each with its own evidence, rationale and limitations. They are not averaged or used to compensate for one another. Unknown values remain unknown, not low or presumed current. The dimensions inform review priorities and reassessment but do not independently prove truth or falsity, and do not transfer OFFICE's administrative authority to ORCHESTRA.

Exact freshness statuses, domain-specific validity periods, thresholds, timestamp requirements, refresh/revalidation triggers and evidence/event schema remain open. No numerical score, automatic rejection rule or implementation is approved. Documentation-only; no code or Supabase changes.

**Audit change v1.5.0:** Recorded the user's confirmation of separate evidence IMPACT and UNCERTAINTY dimensions and FRESHNESS as a third independent dimension.


## Additional user decisions — OFFICE freshness policy, policy impact map, continuous coverage and detection latency

**Date:** 2026-12-05  
**Decision:** The user confirmed a governance model in which OFFICE approves freshness rules for domains/evidence classes and ORCHESTRA applies the effective version while preserving administrative authority boundaries.

Each `FRESHNESS POLICY` version must record its identity, approval and effective times, covered scope, transition regime, open-case/critical-case treatment and replaced version. Permitted transition modes are `IMMEDIATE`, `SCHEDULED`, `PHASED` and `CASE_SPECIFIC`. If no applicable rule exists, ORCHESTRA must not invent a freshness period.

A policy change does not rewrite prior assessments. ORCHESTRA identifies affected open cases and dependent decisions, marks relevant items `REASSESSMENT_REQUIRED`, and reassesses under the new version while retaining old and new assessments and their rationales. Material freshness uncertainty for a critical operation requires `HOLD`; immediate danger requires `STOP / CONTAIN`. Other cases follow the OFFICE-approved transition regime. Reassessment completion alone does not authorize continuation.

ORCHESTRA creates a `POLICY IMPACT MAP` of affected cases, evidence, dependent decisions, protective states, critical priorities, reassessment status and old/new policy versions. It also performs an `IMPACT COVERAGE CHECK` with outcomes `COMPLETE`, `PARTIAL`, `FAILED` and `UNKNOWN`; only COMPLETE means no known gaps within the defined scope at that point in time. Coverage is rechecked on new cases/evidence/sources, newly discovered or changed dependencies, new dependent decisions, operation-state changes, newly discovered in-scope objects and corrections to incomplete data. A prior COMPLETE result is not a permanent guarantee.

The user also confirmed measurement of `DETECTION LATENCY` between receipt of significant information and detection of its relevance to the impact map. Record `received_at`, `detected_at`, `registered_at`, `impact_map_updated_at`, the latency and calculation basis, known delay reasons and consequences. OFFICE sets acceptable timeframes by criticality/domain; ORCHESTRA monitors and reports breaches. Delay is not concealed or backdated; apply HOLD for material unresolved uncertainty and STOP / CONTAIN for immediate danger.

Exact policy, map, coverage and event schemas; freshness thresholds; transition mechanics; coverage guarantees; latency targets and detailed implementation remain open. The proposed decomposition into three separate latency metrics was not decided in this approval. Documentation-only; no code or Supabase changes.

**Audit change v1.6.0:** Recorded the user's confirmation of OFFICE-governed freshness policy, versioned transition rules, policy impact mapping, continuous coverage checking and detection-latency measurement.


## 6. Focused reconciliation — TECHNICAL_CONFIGURATION_MANAGEMENT — 2026-12-07

### 6.1. Review scope and result

A focused cross-catalogue reconciliation was completed for the candidate `TECHNICAL_CONFIGURATION_MANAGEMENT`. The user confirmed the proposed boundaries across the following groups:

1. `SFW-011 SYSTEM_AUTOMATION`, `SFW-013 ACCESS_CONTROL`, `SFW-014 BACKUP_RECOVERY`, `SFW-016 TECHNICAL_MONITORING`.
2. `SFW-023 EXECUTION_MONITORING`, `SFW-027 EXECUTION_HISTORY_MANAGEMENT`, `SFW-030 RESOURCE_MAINTENANCE_TRACKING`.
3. `SFW-004 FILE_STORAGE`, `SFW-031 DATABASE_READ`, `SFW-032 DATABASE_WRITE`, `SFW-033 DATABASE_TRANSACTION`.
4. `PRD-006 PRODUCTION_SETUP`, `PRD-010 PRODUCTION_QUALITY_CONTROL`.
5. `OPS-002 IDENTITY_MANAGEMENT`, `SFW-013 ACCESS_CONTROL`, `INF-004 SOURCE_VERIFICATION`, `INF-010 PROVENANCE_TRACKING`.
6. `INT-015 QUALITY_ASSESSMENT`, `OPS-022 WORKFLOW_COORDINATION`, `OPS-027 DECISION_EXECUTION_TRACKING`.
7. Software development, source/version control, build, testing, release and deployment responsibilities.

No unacceptable duplication was identified in the focused set. The reviewed existing capabilities retain their own subjects and responsibilities. The candidate manages technical configuration states, baselines, dependencies, conformance and configuration changes; it does not absorb the execution of general system operations, access enforcement, backup/recovery, technical monitoring, task execution/history, resource maintenance, file/database operations, production setup/quality, identity, information provenance, general quality assessment, workflow coordination, decision-execution tracking or software lifecycle responsibilities.

### 6.2. Confirmed boundary principles

- Configuration-change history is distinct from task/attempt execution history and resource-maintenance records.
- Configuration of file, database and storage mechanisms is distinct from file persistence, database read/write and transaction operations. It does not confer ownership of stored data or its meaning.
- Persistent technical equipment configuration is distinct from setup for a particular production order and production-quality control.
- Validation of an external configuration source is distinct from general source verification and information provenance.
- Configuration conformance is distinct from general quality assessment, workflow coordination and tracking the execution of decisions.
- Technical configuration of environments and release parameters is distinct from ownership of software development, testing, build, release and deployment.

### 6.3. Agreed candidate classification and identifier

The user confirmed the following classification against Registry Architecture v0.1.3:

| Attribute | Value |
|---|---|
| Category | `SOFTWARE` |
| `capability_domain` | `FUNCTIONAL` |
| `capability_type` | `COMPOSITE` |
| Working code | `TECHNICAL_CONFIGURATION_MANAGEMENT` |
| Candidate identifier | `SFW-034` |
| Lifecycle status | DRAFT candidate; not an active catalogue record |

The candidate identifier `SFW-034` is the proposed next sequential SOFTWARE identifier after `SFW-033`. It is recorded in the working DRAFT documents but does not constitute activation in the approved catalogue.

### 6.4. Published DRAFT documents

The following two files were published in `Development/SUPER_ORCHESTRA/` and fetched again for verification:

- `GY-GY_ORCHESTRA_CAPABILITY_CATALOG_ENTRY_SFW-034_TECHNICAL_CONFIGURATION_MANAGEMENT.md` — proposed catalogue entry, DRAFT.
- `GY-GY_ORCHESTRA_CAPABILITY_SFW-034_TECHNICAL_CONFIGURATION_MANAGEMENT.md` — standalone architecture specification v0.1.0, DRAFT — ARCHITECTURAL CONTENT AGREED.

The specification contains 13 architectural sections. It preserves the agreed authority boundaries: governance applies established standards but does not approve them; change authorization checks the presence of required approvals but does not grant them; source-of-truth management tracks authoritative sources but does not assign authority.

### 6.5. Audit status and limitations

The focused reconciliation is complete for the listed overlap groups. This does not constitute a full standalone-specification review of the 111 active records, nor does it establish implementation, qualification or availability of any resource.

The active catalogue remains at 111 records. `SFW-034` is not included in that count and must not be represented as active. Both newly published documents remain DRAFT; final approval, detailed decomposition and any active-catalogue change require their own review and authorization.

**Audit change v1.8.0:** Recorded the agreed candidate identifier `SFW-034`, classification and publication/verification of its two DRAFT documents. Documentation-only; no active catalogue, code or Supabase changes.


---

## Focused completeness review and consolidated specification — SFW-034 — 2026-12-07

### 7.1. Completeness review

The user confirmed that the candidate's main responsibility areas, responsibility boundaries, end-to-end lifecycle and exceptional operating conditions are sufficiently covered. The review found no material architectural gap requiring a new top-level section or separate CAPABILITY.

The completeness criterion is coverage of distinct management subjects and responsibilities, not the number of enumerated sub-functions. Related detailed aspects are grouped within the established areas.

### 7.2. Consolidation result

The 13-section architecture specification was consolidated as v0.2.0. The consolidated coverage includes configuration discovery and reconciliation; baselines and standards application; dependencies, compatibility and impact; environment and platform configuration; sensitive parameters and technical security configuration; compliance, integrity, evidence, ownership and source provenance; distributed/federated configuration; lifecycle and decommissioning; and the full change-request/change lifecycle through post-change observation, closure and follow-up.

Authority boundaries remain explicit:
- SFW-034 applies approved standards and rules but does not establish or approve them;
- it verifies required authorizations and approval evidence but does not itself approve;
- it tracks source authority and provenance but does not assign authority;
- it does not replace specialist authority for access, security, secrets, backup/recovery, monitoring, incident management, release, infrastructure, data or external-provider governance.

### 7.3. Published documents

- `GY-GY_ORCHESTRA_CAPABILITY_SFW-034_TECHNICAL_CONFIGURATION_MANAGEMENT.md` — v0.2.0; DRAFT — CONSOLIDATED FOR REVIEW.
- `GY-GY_ORCHESTRA_CAPABILITY_CATALOG_ENTRY_SFW-034_TECHNICAL_CONFIGURATION_MANAGEMENT.md` — DRAFT; aligned with specification v0.2.0.

Both remain candidate documentation. The active catalogue remains at 111 records; SFW-034 is not active.

**Audit change v1.9.0:** Recorded completion of the SFW-034 completeness review, consolidation and publication of specification v0.2.0, and the continued DRAFT/non-active status. Documentation-only; no active catalogue, code or Supabase changes.


---

## 8. Current reconciliation checkpoint — 2026-12-10

This checkpoint supersedes earlier progress counters where later approved standalone specifications have changed the review population. Historical entries are retained as the audit trail.

### 8.1. Updated specification-review population

| Measure | Current result |
|---|---:|
| Active catalogue records in approved baseline | 111 |
| Active records examined at source-row level | 111 |
| Records with standalone specification review | 12 |
| Architecturally approved standalone specifications among those 12 | 6 |
| DRAFT standalone specifications among those 12 | 6 |
| Active records without this standalone-specification review layer | 99 |
| Active records not examined at source-row level | 0 |

The 12 reviewed records are SFW-001–SFW-010, SFW-011 and SFW-013. The six architecturally approved specifications are SFW-007, SFW-008, SFW-009, SFW-010, SFW-011 and SFW-013. SFW-001–SFW-006 remain DRAFT; the individual open points and qualification/approval conditions in their specifications remain applicable.

SFW-011 SYSTEM_AUTOMATION v1.0.0 and SFW-013 ACCESS_CONTROL v1.0.0 are approved COMPOSITE specifications. Their scope and responsibility boundaries are reflected in their standalone documents. SFW-012 remains deprecated and excluded from the active catalogue.

SFW-034 TECHNICAL_CONFIGURATION_MANAGEMENT remains a DRAFT candidate outside the active catalogue of 111. Its consolidated v0.2.0 specification and proposed catalogue entry do not activate the capability.

### 8.2. Scope boundary of this audit closeout

The closeout of Stage 1 is an architectural audit conclusion. It does not claim that the standalone specification audit of all 111 active records is complete. The remaining 99 records require the later specification-level work allocated to Stage 3, with the appropriate individual decisions and evidence.

Likewise, source-row review completion must not be confused with semantic/qualification approval, and either form of documentation review must not be confused with implementation or operational readiness.

### 8.3. Stage 1 conclusion

The architectural audit has established the current architecture baseline, principal responsibility boundaries, material overlap controls, known gaps and explicit residual questions. Seven Service Management cross-group boundary questions remain open in the approved register; they are not confirmed duplicates. The consolidated final procedure catalogue and full catalogue completeness review remain open and are assigned to later documentary/specification work.

The Stage 1 result is recorded in `GY-GY_SUPER_ORCHESTRA_ARCHITECTURE_AUDIT_CONCLUSION.md`.

**Audit change v2.0.0:** Reconciled the current standalone-specification review count to 12, recognized SFW-011 and SFW-013 as approved, corrected the remaining population to 99, and separated Stage 1 architectural closeout from Stage 3 detailed specification review. Documentation-only; no implementation or Supabase changes.

---

## 9. Production capability responsibility review and cross-catalogue reconciliation — 2026-12-11

### 9.1. Review status and evidence boundary

A focused responsibility review was completed in discussion with the user for PRD-001–PRD-009 and PRD-011–PRD-012. PRD-010 was not re-opened because it had been reviewed previously. The review considered the input to each capability, its principal operation, its immediate result and its boundaries with adjacent capabilities.

The user confirmed the preliminary responsibility boundaries recorded below. These confirmations are architectural working decisions for the audit. They do **not** constitute approval of standalone functional specifications, ATOMIC/COMPOSITE qualification, implementation, changes to Supabase, or operational readiness.

The review also compared the production questions with existing capabilities in the SOFTWARE, INTELLIGENCE, INFORMATION, HUMAN and CLUB_OPERATIONAL groups. The findings below identify likely responsibility owners and remaining contract questions; they do not claim that the relevant standalone specifications have already been completed.

### 9.2. User-confirmed preliminary responsibility boundaries

| ID | Input / prerequisites | Principal responsibility | Immediate result | Explicit boundary |
|---|---|---|---|---|
| PRD-001 PRINT_FILE_PREPARATION | Original design or file | Prepare design/file content and representation for a specified print process | Prepared file for technical validation | Does not certify technical print readiness; that is PRD-002 |
| PRD-002 PRINT_TECHNICAL_VALIDATION | Prepared print file and applicable technical requirements | Check print-specific requirements, including dimensions, resolution, colour/profile and process constraints | Technical conformity result or list of nonconformities | Does not edit the design or perform printing |
| PRD-003 DTF_PRINTING | Technically suitable file, required materials and production task | Perform the DTF printing operation | Printed DTF material | Does not own the entire finished-product lifecycle or automatically include subsequent transfer/finishing |
| PRD-004 EMBROIDERY_PRODUCTION | Prepared embroidery file, materials and production task | Perform the embroidery operation | Embroidered component or product | Does not own material preparation or the entire production cycle |
| PRD-005 MATERIAL_PREPARATION | Production task, material specification and required materials | Select, check completeness/suitability and prepare materials for the particular job | Materials prepared for production | Does not perform inventory accounting, procurement or production setup |
| PRD-006 PRODUCTION_SETUP | Production task, prepared materials, product parameters and process requirements | Prepare the particular production process, work area and job-specific equipment parameters | Production process ready to start | Distinct from persistent technical configuration/maintenance and from manufacturing itself |
| PRD-007 PHYSICAL_PRODUCTION | Production task, materials and prepared process | Perform independent physical-manufacturing operations outside the DTF-printing and embroidery operations assigned to PRD-003 and PRD-004 | Manufactured physical component or product | Exact operation list remains open; it must not duplicate PRD-003/004 |
| PRD-008 PRODUCT_ASSEMBLY | Manufactured components, materials and product/assembly specification | Join and assemble components into an intermediate or finished product | Assembled product | Does not manufacture the components or inspect the finished product |
| PRD-009 PRODUCT_INSPECTION | Physical product and inspection criteria | Inspect the particular product and record findings | Inspection record, nonconformities and inspection status | Does not control production-process parameters or itself perform defect correction |
| PRD-011 PRODUCTION_ORDER_EXECUTION | Authorized production order/task | Execute the production work and record progress/results/deviations | Production results and execution information/status | Does not own the order lifecycle or make commercial/administrative decisions; Atelier retains production-order ownership |
| PRD-012 PRODUCTION_CAPACITY_ASSESSMENT | Resource, throughput, availability and constraint data for a planning period | Assess production capacity and constraints | Capacity assessment and identified constraints | Does not schedule resources, select a specific resource or perform maintenance |

PRD-010 PRODUCTION_QUALITY_CONTROL remains a previously reviewed capability: its subject is production-process parameters and quality, distinct from PRD-009 inspection of a particular product. This section does not replace or silently revise its earlier review.

### 9.3. Production-chain relationship map

The following is a functional relationship map, not a mandatory linear workflow for every order:

1. Print-file path: PRD-001 preparation → PRD-002 print-specific technical validation → PRD-003 DTF printing.
2. Job preparation: PRD-005 material preparation and PRD-006 production setup support the applicable production operation.
3. Production methods: PRD-003 DTF printing, PRD-004 embroidery and PRD-007 other defined physical-manufacturing operations are distinct production responsibilities.
4. Product completion: output from applicable production operations may proceed to PRD-008 assembly → PRD-009 product inspection.
5. Cross-cutting production functions: PRD-010 controls process quality; PRD-011 executes the production work described by an order; PRD-012 assesses production capacity.

Not every product requires every operation. In particular, a DTF-only or embroidery-only job must not be forced through unrelated production stages merely because they appear in this map.

### 9.4. Cross-catalogue reconciliation of five production questions

The following existing capabilities were identified as relevant. No new top-level capability is proposed on the current evidence.

| Question | Existing capability relationships | Preliminary conclusion / remaining contract |
|---|---|---|
| Rework and repeat production after a defect | PRD-009, PRD-011, OPS-013, OPS-022, SFW-024 | No separate retry capability is justified yet. Define who authorizes rework, how it is represented in the production order, and how an execution retry is coordinated. SFW-024 must not make the domain decision to rework a product. |
| Decision to repair, remake or reject a product | HUM-001, HUM-006, HUM-009, HUM-010, INT-018, with PRD-009 findings | Preserve separation between expert review, human quality judgment, delegated approval, governance decision and AI decision support. The competent technical/operational authority for disposition remains to be specified; HUM-010 is not automatically the owner of every technical disposition. |
| Relationship between product inspection and process quality control | PRD-009, PRD-010, INT-015, HUM-006, SFW-026, SFW-027 | No new capability is indicated. Define how product-level findings and process-level control results are correlated, assessed and retained. SFW-026 coordinates result validation; it does not replace domain-specific inspection/control. |
| Production status and order ownership | PRD-011, OPS-013, OPS-022, SFW-023, SFW-027, SFW-029 | No separate status-transfer capability is indicated. Define the status/result exchange contract and authoritative source for each status. Atelier retains production-order ownership; ORCHESTRA does not become the order owner. |
| Capacity assessment and scheduling | PRD-012, OPS-023, SFW-020, SFW-030, OPS-024, OPS-025 | Existing boundaries are sufficient at catalogue level: assess capacity, schedule load, select an eligible resource, track maintenance, manage inventory and manage supply are distinct responsibilities. Define PRD-012 inputs/output and its handoff to OPS-023. |

### 9.5. Additional boundary question: DTF transfer and finishing

The review identified a specific unresolved production boundary after PRD-003:

- PRD-003 is responsible for DTF printing and its immediate output: printed DTF material.
- Transfer of the image onto a garment/product, heat pressing and subsequent physical finishing are not automatically included merely because DTF printing has occurred.
- PRD-007 may be the appropriate existing capability for independent physical operations outside DTF printing and embroidery, but its exact scope has not yet been agreed.
- The relationship to PRD-008 assembly and PRD-009 inspection must be defined where those operations apply.

No new capability is proposed at this point. The next review should identify which post-print operations actually occur in the GY-GY production model and determine whether they belong within PRD-007 or another already existing capability.

### 9.6. Consolidated open questions for the next specification work

1. **Rework authorization:** who authorizes repair, repeat production or remanufacture after an inspection/control finding, and how is that authorization recorded in the order?
2. **Product disposition:** which competent role/authority decides repair, remake, conditional acceptance or rejection, and what evidence/approval is required?
3. **Quality correlation:** how are PRD-009 product inspection findings linked to PRD-010 process-control records and any INT-015/HUM-006 assessment?
4. **Order status contract:** which production events and statuses does PRD-011 report to Atelier/OPS-013, and which system is authoritative for each status?
5. **Capacity handoff:** what inputs, time horizon, assumptions and output structure does PRD-012 provide to OPS-023?
6. **Post-DTF operations:** which operations follow DTF printing (transfer, heat pressing, finishing, preparation for assembly/inspection), and which existing capability owns each one?

These are open specification/contract questions, not evidence that six new capabilities are missing.

### 9.7. Audit conclusion and limits

- The preliminary responsibility boundaries for the reviewed PRD records are user-confirmed as recorded in §9.2.
- The production group has a coherent preliminary responsibility map; no basis to merge the reviewed capabilities was identified.
- The cross-catalogue check found existing candidate owners for the five previously identified production questions. No new capability is justified on the current evidence.
- PRD-007's operation list remains open, especially the post-DTF transfer/finishing boundary.
- PRD-007 and PRD-011 require particular care during standalone functional-specification work.
- This is not a full standalone-specification audit of PRD-001–PRD-012, does not determine ATOMIC/COMPOSITE qualification, and does not close the full 111-record audit.
- Documentation-only change. No application code, Supabase schema/data, active catalogue membership or production workflow was changed.

**Audit change v2.1.0 — 2026-12-11:** Added the user-confirmed preliminary production responsibility review, the production-chain relationship map, cross-catalogue reconciliation of five production questions, and the post-DTF transfer/finishing boundary question. The audit remains IN PROGRESS — PARTIAL AUDIT. No implementation or Supabase changes.


---

## 10. PRD-011 production execution responsibility and cross-catalogue boundary review — 2026-12-11

### 10.1. Review status and evidence boundary

A detailed preliminary architectural review of PRD-011 PRODUCTION_ORDER_EXECUTION was completed through iterative user-confirmed decisions. The review examined the execution lifecycle, readiness conditions, operation coordination, partial execution, retries, deviations, resource dependencies, evidence/history, results, and interfaces with related production, operational, software, human and intelligence capabilities.

The boundaries in this section are user-confirmed architectural working decisions. They refine §9.2 and §9.4 for PRD-011. They do **not** constitute a standalone functional specification, final ATOMIC/COMPOSITE qualification, implementation approval, production readiness, or authorization to change application code or Supabase.

### 10.2. PRD-011 responsibility and ownership

PRD-011 owns the coordination and factual record of execution of an authorized production task/order. Atelier remains the owner of the production order. OPS-013 ORDER_MANAGEMENT owns the order lifecycle. ORCHESTRA is not the owner of the production order.

PRD-011 includes:
- receiving an authorized production task with an unambiguous identifier and required production information;
- checking execution readiness without taking over the owner's authorization responsibility;
- coordinating the approved production route, its required operations, dependencies and permitted parallel branches;
- dispatching work to the applicable specialized production capabilities and receiving their results/statuses;
- recording execution progress, pauses, blocks, deviations, delays and inability to continue;
- coordinating permitted resumption and separately authorized changes to the production route;
- coordinating partial execution by product, unit or batch where the route allows it;
- tracking repeat attempts while preserving the identity and history of prior attempts;
- confirming the factual completion of required production operations and transmitting production results/statuses to Atelier and OPS-013.

PRD-011 does not perform or absorb the specialized operations PRD-001–PRD-010, does not own the commercial/administrative lifecycle of the order, and does not make decisions reserved to Atelier or other authorized human/management roles.

### 10.3. Entry conditions, route and execution coordination

Execution may start only when the production task:
1. has been authorized by the order owner;
2. has an unambiguous identifier;
3. contains the production requirements necessary for the applicable work;
4. has an established execution route, or a permitted procedure for forming that route; and
5. has no unresolved blocking condition.

PRD-011 checks readiness; it does not authorize the order on behalf of Atelier.

PRD-011 coordinates operations according to the approved route. The route need not contain every PRD capability; it includes only operations applicable to the product/order. Independent branches may run in parallel where the approved route permits, resources are available and dependencies are explicit. PRD-011 waits for required branches before coordinating dependent/combined work.

A route change requires a recorded reason and authorization by the competent person/role (for example, Atelier within its authority). ORCHESTRA may analyze and propose an alternative but cannot approve or apply the change independently. A newly authorized route is versioned; completed operations remain recorded, and unaffected work may continue only where the new route permits.

### 10.4. Execution states, results and completion

The production execution states are:
- `NOT_STARTED`
- `IN_PROGRESS`
- `PAUSED`
- `BLOCKED`
- `COMPLETED`
- `FAILED`
- `CANCELLED`

PRD-011 owns the production meaning and coordination of these execution states. Technical task-state transitions remain subject to SFW-022 TASK_STATE_MANAGEMENT and the approved Transition Contract; the production status of an order must not be confused with the technical state of a TASK.

A pause records its reason, time, initiator and conditions for resumption. Resumption requires the cause to be addressed and the relevant conditions rechecked. A block remains until the obstacle is removed or an authorized decision is made. Neither state silently changes the approved route.

Execution state and execution outcome are separate:
- `SUCCESS`
- `SUCCESS_WITH_DEVIATION`
- `FAILED`

SUCCESS_WITH_DEVIATION is permissible only for deviations that do not block completion and are accepted under an authorized procedure. PRD-011 records facts and applies the authorized outcome; it does not independently waive requirements or declare a product acceptable.

Completion requires all mandatory operations and applicable order parts to be confirmed, no unresolved blocking condition, and the required results/deviations to be recorded and transmitted. Completion of PRD-011 does not itself mean product acceptance, commercial/order closure, inventory write-off or any other administrative disposition.

Partial units/batches may have their own execution statuses and completion evidence. The overall order execution is not complete until all mandatory parts are complete.

### 10.5. Deviations, retries, approvals and history

PRD-011 records deviations in the categories:
- `TECHNICAL`
- `MATERIAL`
- `PROCESS`
- `RESOURCE`

It identifies affected operations and routes the information to the responsible capabilities/roles. It does not infer fault, declare scrap, authorize rework or cancel the order automatically.

A failed attempt is retained as a separate attempt with its own identifier and a link to the original task/order. A repeat is allowed only under the applicable authorization. Prior attempts and their results are not deleted or overwritten. PRD-011 coordinates the production-level repeat; SFW-024 coordinates the technical retry/recovery mechanism and must comply with the Transition Contract, including unresolved/unknown external outcomes.

The execution history includes, as applicable:
- original task and its version;
- approved route and route versions;
- operations, dependencies, performers and resources;
- start, pause, block, resumption and completion events;
- deviations, delays, repeat attempts and their outcomes;
- production confirmations, evidence and handoffs;
- recommendations and consequential decisions.

Historical records are not silently rewritten or removed. Corrections are separate events identifying author, time and reason. Each record must be traceable to the Atelier order, task/version, product/unit/batch/component, route version, operation/specialized capability, performer/resource, attempt, result, deviation and evidence as applicable.

### 10.6. Resource and technical dependencies

PRD-011 considers the availability and constraints of equipment, materials, performers and other resources, records shortages/constraints and passes the relevant needs or events to the responsible capabilities. It does not own resources or their lifecycle.

- OPS-023 RESOURCE_SCHEDULING owns scheduling and allocation of resource load; PRD-011 consumes availability/schedule information and reports execution changes or demand. Schedule changes do not silently rewrite an approved production route.
- PRD-012 PRODUCTION_CAPACITY_ASSESSMENT assesses capacity/productivity/constraints; PRD-011 uses assessments and provides actual load/delay/constraint information. PRD-012 does not execute or schedule the order.
- SFW-020 RESOURCE_SELECTION selects eligible resources; PRD-011 supplies operation requirements and uses the selection result. Selection does not change the production route or technology.
- SFW-030 RESOURCE_MAINTENANCE_TRACKING tracks maintenance, faults and service constraints; PRD-011 reports encountered faults and does not certify equipment readiness or return it to service.
- SFW-034 TECHNICAL_CONFIGURATION_MANAGEMENT owns persistent technical configuration; PRD-011 considers confirmed technical state but does not change configuration. PRD-006 owns job-specific production setup/parameters.
- PRD-005 MATERIAL_PREPARATION prepares materials for a particular job; PRD-011 checks readiness and reports shortages/unsuitability.
- OPS-024 INVENTORY_MANAGEMENT owns stock, movements and write-off; PRD-011 provides factual consumption data but does not change stock balances or authorize write-off.
- OPS-025 SUPPLY_MANAGEMENT owns replenishment and supply; PRD-011 reports shortages and production impact. Material receipt alone does not establish production readiness; PRD-005 preparation still applies.

### 10.7. Confirmed cross-catalogue responsibility boundaries

| Related capability | Confirmed boundary with PRD-011 |
|---|---|
| PRD-001 PRINT_FILE_PREPARATION | Prepares the print file and provides its identifier/version. PRD-011 links the prepared artifact to the order/task and coordinates its use; it does not edit or prepare the file. |
| PRD-002 PRINT_TECHNICAL_VALIDATION | Validates print-specific technical suitability. PRD-011 checks/uses the required validation result before the relevant print operation; it does not validate the file itself. |
| PRD-003 DTF_PRINTING | Performs DTF printing and produces printed DTF material. PRD-011 coordinates this operation and receives result, consumption and deviation facts; successful printing does not complete the product/order. |
| PRD-004 EMBROIDERY_PRODUCTION | Performs embroidery. PRD-011 coordinates it as a route operation and receives its result, consumption and deviations. |
| PRD-005 MATERIAL_PREPARATION | Prepares job-specific materials. PRD-011 consumes readiness information and reports material obstacles. |
| PRD-006 PRODUCTION_SETUP | Establishes job-specific process setup/parameters. PRD-011 checks readiness and coordinates start; it does not set process parameters. |
| PRD-007 PHYSICAL_PRODUCTION | Performs physical manufacturing operations outside DTF printing and embroidery, including DTF transfer to the product and subsequent physical finishing where applicable. PRD-011 coordinates these operations and receives results, consumption and deviations. |
| PRD-008 PRODUCT_ASSEMBLY | Assembles/compiles components. PRD-011 coordinates assembly in the route and uses its result; assembly completion alone does not complete the order. |
| PRD-009 PRODUCT_INSPECTION | Inspects the particular product and provides `CONFORMING`, `NON_CONFORMING` or `ADDITIONAL_INSPECTION_REQUIRED`. PRD-011 records and uses the inspection conclusion but does not alter it or replace the inspector. |
| PRD-010 PRODUCTION_QUALITY_CONTROL | Controls production-process parameters and quality. PRD-011 considers reported process deviations/risks; it does not set quality criteria or replace process control. |
| PRD-012 PRODUCTION_CAPACITY_ASSESSMENT | Assesses production capacity. PRD-011 uses the assessment and returns actual execution/load information; it does not perform capacity assessment. |
| OPS-013 ORDER_MANAGEMENT | Owns the order lifecycle. PRD-011 owns factual production execution. Execution completion does not automatically close the order; order-status changes do not rewrite execution history. |
| OPS-022 WORKFLOW_COORDINATION | Coordinates cross-functional club workflows. It may consume production events but does not manage individual production operations; PRD-011 does not own general club workflows. |
| OPS-023 RESOURCE_SCHEDULING | Owns resource scheduling/load planning. PRD-011 uses availability and reports production demand/delays; it does not own the general schedule. |
| SFW-019 EXECUTION_PLANNING | Technically plans task execution order/dependencies. PRD-011 supplies production stages, mandatory operations and constraints; technical planning does not authorize a production-route change. |
| SFW-020 RESOURCE_SELECTION | Technically selects eligible resources. PRD-011 defines operation-specific resource needs and uses the selection result; selection does not alter production technology/route. |
| SFW-021 EXECUTION_ROUTING | Provides technical routing to execution capabilities/resources. PRD-011 determines the next production operation under the approved route; technical routing must not silently change production requirements. |
| SFW-022 TASK_STATE_MANAGEMENT | Manages technical TASK states and valid transitions under the Transition Contract. PRD-011 defines production execution meaning; production order status and technical TASK state remain distinct. |
| SFW-023 EXECUTION_MONITORING | Monitors technical execution/attempt progress, errors, hangs and missing responses. PRD-011 monitors production progress and uses these signals; technical monitoring does not determine product quality or order completion. |
| SFW-024 RETRY_AND_RECOVERY_COORDINATION | Coordinates technical retry/recovery. PRD-011 identifies production need for a repeat; the repeat still requires applicable production authorization. SFW-024 does not decide rework, remake or scrap. |
| SFW-026 RESULT_VALIDATION_COORDINATION | Coordinates technical validation of results/data. PRD-011 owns completeness and production meaning of execution evidence; technical validity alone does not prove that the operation occurred. |
| SFW-027 EXECUTION_HISTORY_MANAGEMENT | Provides technical execution-history management/persistence. PRD-011 supplies production facts; history management does not decide production meaning or order disposition. |
| SFW-029 EVENT_DELIVERY_MANAGEMENT | Delivers and acknowledges inter-system events technically. PRD-011 originates production events; OPS-012 NOTIFICATION_DELIVERY handles participant notifications. Delivery failure does not erase the production event or undo completed work. |
| SFW-030 RESOURCE_MAINTENANCE_TRACKING | Tracks resource maintenance/fault/service status. PRD-011 reports production-observed problems and uses readiness information; it does not authorize return to service. |
| SFW-034 TECHNICAL_CONFIGURATION_MANAGEMENT | Owns persistent technical configuration. PRD-011 consumes confirmed configuration/state; PRD-006 remains responsible for job-specific setup. |
| HUM-006 QUALITY_INSPECTION | Provides professional human quality assessment when required. PRD-011 records/uses the conclusion but does not replace professional judgment. |
| HUM-009 APPROVAL | Provides approval within delegated authority. PRD-011 waits for required approval and records/uses the decision; it does not approve matters reserved to an authorized person. |
| HUM-010 MANAGEMENT_DECISION | Provides management decisions within authority. PRD-011 supplies production facts and coordinates execution in light of the decision; it does not decide order disposition, write-off, changes to obligations or sanctions. |
| INT-018 DECISION_SUPPORT | Analyses options, consequences and risks and provides decision support. PRD-011 may use recommendations but cannot treat them as authorization. |
| ORCHESTRA | Analyses progress, delays, deviations, resource load and risks and may recommend route/sequence/resource alternatives. It does not start, pause, cancel or independently alter production execution or approved requirements. PRD-011 remains the production-execution coordinator. |

### 10.8. Production events, technical delivery and status exchange

PRD-011 forms domain production events, including execution start, pause, block, resumption, completion and critical deviations. SFW-029 provides technical inter-system event delivery and acknowledgement. OPS-012 delivers participant-facing notifications under the applicable notification rules. OPS-013 uses production results/statuses for order lifecycle management; OPS-022 may use them as inputs to broader cross-functional workflows.

The production event, its technical delivery, a participant notification and an order-lifecycle status are distinct records/responsibilities. A delivery error must not erase or reverse the underlying production fact. Event channels, frequency, retry/idempotency and detailed payload contracts remain for the relevant functional specifications.

### 10.9. Reconciliation of earlier open production questions

The detailed review resolves or narrows the following earlier audit questions:

1. **Post-DTF operations:** the boundary is now clarified at the architectural level. PRD-003 ends with printed DTF material; PRD-007 includes transfer onto the product and subsequent applicable physical finishing. The exact operation/equipment list remains for PRD-007 functional specification. This supersedes the unresolved boundary wording in §9.5 and narrows open question 6 in §9.6.
2. **Production/order status ownership:** PRD-011 owns execution facts/statuses; OPS-013 owns order lifecycle; SFW-029 transports inter-system events; OPS-012 delivers participant notifications; OPS-022 coordinates wider club workflows. Detailed payloads and authoritative fields remain for interface specifications.
3. **Capacity/scheduling/resource boundaries:** PRD-012 assessment, OPS-023 scheduling, SFW-020 selection, SFW-030 maintenance tracking, OPS-024 inventory and OPS-025 supply are separate responsibilities. Their detailed data contracts remain open.
4. **Retry/rework boundary:** PRD-011 identifies and coordinates production repeats only after applicable authorization; SFW-024 coordinates technical retries/recovery. The competent role and evidence required for each type of rework/disposition must be detailed in the relevant Atelier/approval procedures; no automatic AI or technical retry authorization is implied.
5. **Inspection/process quality:** PRD-009 product inspection, PRD-010 process quality control and HUM-006 professional human assessment remain distinct. PRD-011 consumes their findings without changing their conclusions.

### 10.10. Audit conclusion and limits

- PRD-011's preliminary responsibility, lifecycle and cross-catalogue boundaries have been user-confirmed.
- The production-execution owner (PRD-011), order-lifecycle owner (OPS-013), broad workflow coordinator (OPS-022), technical event-delivery mechanism (SFW-029) and participant notification function (OPS-012) are distinct.
- Specialized production capabilities remain owners of their respective operations; PRD-011 coordinates the order-level execution and does not absorb them.
- No new CAPABILITY or merger is justified by this review on the evidence considered.
- Detailed interface contracts, exact event payloads, complete PRD-007 operation/equipment inventory, delegated approval matrix and standalone functional specifications remain future work.
- This review does not change active catalogue membership, approve standalone specifications or assert implementation/operational readiness.

**Audit change v2.2.0 — 2026-12-11:** Added the user-confirmed detailed PRD-011 responsibility review and cross-catalogue boundary matrix; clarified production execution versus order lifecycle, general workflow, technical event delivery and participant notifications; and resolved the PRD-003/PRD-007 post-DTF transfer boundary at the architectural level. Documentation-only; no application code, Supabase schema/data or active catalogue membership changed.


---

## 11. PRD-012 production capacity assessment and cross-catalogue boundary review — 2026-12-11

### 11.1. Review status and evidence boundary

A preliminary architectural review of PRD-012 PRODUCTION_CAPACITY_ASSESSMENT was completed through user-confirmed cross-catalogue boundary decisions. The review examined its relationship with resource scheduling, resource selection, maintenance tracking, production execution, inventory management and supply management.

The boundaries in this section are user-confirmed architectural working decisions. They do **not** constitute a standalone functional specification, final ATOMIC/COMPOSITE qualification, implementation approval, production readiness, or authorization to change application code or Supabase.

### 11.2. PRD-012 responsibility

PRD-012 assesses production capacity: available production capability/productivity and the constraints that affect the volume or rate of work that can be performed. Its assessment may address current and prospective capacity and must account for relevant equipment, material and workforce/resource constraints.

PRD-012 provides capacity assessments, constraints and expected productivity information to capabilities that plan or execute work. It may use actual loading, execution duration, operational constraints, equipment status, stock availability and expected supply information to refine its assessments.

PRD-012 does not schedule individual orders, select specific resources, manage equipment maintenance, execute production orders, manage inventory or arrange procurement/supply.

### 11.3. Confirmed cross-catalogue responsibility boundaries

| Related capability | Confirmed boundary with PRD-012 |
|---|---|
| OPS-023 RESOURCE_SCHEDULING | PRD-012 assesses available capacity, productivity and constraints. OPS-023 plans schedules and allocates resource load against deadlines, priorities and availability. OPS-023 uses PRD-012 assessments and may return actual loading information to refine them. PRD-012 does not assign time slots or allocate orders/resources; OPS-023 does not replace capacity assessment. |
| SFW-020 RESOURCE_SELECTION | PRD-012 provides capacity and constraint information. SFW-020 selects specific eligible resources for a task using requirements, characteristics and availability. PRD-012 does not choose particular equipment or performers; SFW-020 does not calculate overall production capacity. |
| SFW-030 RESOURCE_MAINTENANCE_TRACKING | SFW-030 tracks maintenance, faults, repairs and equipment service status, and provides downtime, restrictions and restored-availability information. PRD-012 uses those facts when assessing available capacity. PRD-012 does not manage maintenance or repairs; SFW-030 does not assess overall production capacity. |
| PRD-011 PRODUCTION_ORDER_EXECUTION | PRD-012 assesses potential production capacity and constraints; PRD-011 executes a specific authorized production task and records actual results. PRD-011 may provide actual loading, duration and operation-result information to refine PRD-012 assessments. PRD-012 does not manage order execution; PRD-011 does not assess overall production capacity. |
| OPS-024 INVENTORY_MANAGEMENT | OPS-024 owns stock accounting, balances, reservations and material movements, and provides facts about available materials and stock constraints. PRD-012 uses those facts when assessing realizable production capacity. PRD-012 does not manage stock or reservations; OPS-024 does not calculate production capacity. |
| OPS-025 SUPPLY_MANAGEMENT | OPS-025 manages procurement/supply needs, suppliers, supply orders and their fulfilment, and provides expected deliveries, timing and supply risks. PRD-012 uses this information to assess prospective capacity as well as current capacity. PRD-012 does not organize procurement or deliveries; OPS-025 does not calculate production capacity. |

### 11.4. Information exchange and responsibility integrity

The reviewed relationships are information exchanges between distinct responsibilities, not transfers of ownership:
- scheduling and actual loading information may refine capacity assessments;
- resource eligibility/selection remains separate from capacity estimation;
- maintenance and service facts inform capacity without transferring maintenance responsibility;
- production execution supplies actual operational facts without transferring execution ownership;
- stock and supply information inform material-constrained and prospective capacity without transferring inventory or procurement responsibility.

The detailed data contracts, calculation methods, forecast horizons, units of measure, confidence/uncertainty representation, update triggers and reconciliation rules remain for subsequent functional and technical design.

### 11.5. Audit conclusion and limits

- PRD-012's preliminary responsibility as the production-capacity assessment capability and the six cross-catalogue boundaries above have been user-confirmed.
- Capacity assessment remains distinct from scheduling, resource selection, maintenance tracking, production execution, inventory management and supply management.
- No new CAPABILITY or merger is justified by this review on the evidence considered.
- Detailed assessment methodology, data contracts, forecast rules, treatment of uncertainty and standalone functional specification remain future work.
- This review does not change active catalogue membership, approve a standalone specification or assert implementation/operational readiness.

**Audit change v2.3.0 — 2026-12-11:** Added the user-confirmed preliminary PRD-012 production-capacity responsibility review and six cross-catalogue boundaries. Documentation-only; no application code, Supabase schema/data or active catalogue membership changed.

---

## 12. PRD-007 physical production and cross-catalogue boundary review — 2026-12-11

### 12.1. Review status and evidence boundary

The architectural cross-catalogue review of PRD-007 PHYSICAL_PRODUCTION was completed through user-confirmed responsibility boundaries. The review considered specialized production capabilities, adjacent production stages, order/workflow coordination, resource and technical services, inventory and supply, human review/approval/decision functions, intelligence capabilities and ORCHESTRA.

The decisions in this section are user-confirmed architectural working boundaries. They do **not** constitute a standalone functional specification, final ATOMIC/COMPOSITE qualification, implementation approval, production readiness, or authorization to change application code or Supabase.

### 12.2. PRD-007 responsibility

PRD-007 performs physical manufacturing operations that are not themselves the specialized DTF-printing operation owned by PRD-003 or the embroidery-production operation owned by PRD-004. Its scope includes transferring printed DTF material onto a product and applicable subsequent physical processing/finishing, as well as other independent physical manufacturing operations within its defined remit.

PRD-003 ends with production of the printed DTF material. PRD-007 owns the subsequent physical transfer onto the product and applicable physical finishing. PRD-004 owns embroidery operations; PRD-007 must not duplicate those operations, although it may perform distinct physical operations before or after embroidery when the approved production route requires them.

The exact operation and equipment inventory, operation parameters, evidence requirements and internal decomposition remain for the future PRD-007 functional specification. The source catalogue and this architectural review do not establish that inventory.

### 12.3. Confirmed production-stage boundaries

| Related capability | Confirmed boundary with PRD-007 |
|---|---|
| PRD-003 DTF_PRINTING | PRD-003 performs DTF printing and produces printed DTF material. PRD-007 transfers that material onto the product and performs applicable subsequent physical finishing. The printing operation and the physical transfer/finishing operation are distinct. |
| PRD-004 EMBROIDERY_PRODUCTION | PRD-004 owns specialized embroidery production. PRD-007 does not duplicate embroidery, but may perform other distinct physical operations before or after it where the production route requires them. |
| PRD-005 MATERIAL_PREPARATION | PRD-005 prepares materials for a specific production job. PRD-007 uses prepared materials, records actual use/consumption and reports shortages or unsuitability. Preparation and physical use are separate responsibilities. |
| PRD-006 PRODUCTION_SETUP | PRD-006 prepares the production process and establishes job-specific setup/parameters. PRD-007 performs the operation using the applicable approved setup; it does not own job setup or persistent equipment configuration. |
| PRD-008 PRODUCT_ASSEMBLY | PRD-007 manufactures physical components and performs its defined physical operations. PRD-008 joins or assembles already manufactured components into an intermediate or finished product. PRD-007 does not absorb assembly; PRD-008 does not manufacture components in place of PRD-007. |
| PRD-009 PRODUCT_INSPECTION | PRD-007 performs and records the physical operation and its factual result. PRD-009 inspects the product against applicable criteria and records the inspection outcome. Production execution does not constitute product inspection or determine its outcome. |
| PRD-010 PRODUCTION_QUALITY_CONTROL | PRD-007 performs the operation. PRD-010 controls production-process parameters and quality against the applicable controls. PRD-007 does not replace process quality control or independently decide disposition of a deviation. |
| PRD-011 PRODUCTION_ORDER_EXECUTION | PRD-011 coordinates execution of the authorized production task/route. PRD-007 performs the physical manufacturing operations assigned within that task and returns factual results, states, material consumption and deviations. Coordination of the order execution and technological performance of the operation remain distinct. |
| PRD-012 PRODUCTION_CAPACITY_ASSESSMENT | PRD-012 assesses available production capacity, productivity and constraints. PRD-007 provides actual operation duration, equipment loading, resource consumption and encountered constraints as operational facts. PRD-012 uses relevant facts to refine assessments; PRD-007 does not assess overall capacity. |

### 12.4. Confirmed operational, resource and technical boundaries

| Related capability | Confirmed boundary with PRD-007 |
|---|---|
| OPS-023 RESOURCE_SCHEDULING | OPS-023 plans schedules and allocates resource load. PRD-007 performs assigned operations and reports actual starts, completions, delays and needs for schedule adjustment. PRD-007 does not own resource scheduling. |
| SFW-020 RESOURCE_SELECTION | SFW-020 selects eligible equipment and other resources for an operation. PRD-007 uses assigned resources and reports their observed suitability or mismatch. Reporting a mismatch does not make PRD-007 the resource-selection function. |
| SFW-030 RESOURCE_MAINTENANCE_TRACKING | SFW-030 tracks maintenance, faults, repairs and service status. PRD-007 reports faults, downtime and production impact and uses equipment availability/restriction information. PRD-007 does not manage maintenance or repair. |
| SFW-034 TECHNICAL_CONFIGURATION_MANAGEMENT | SFW-034 owns persistent technical configuration, including settings, versions, dependencies and component state. PRD-007 uses the applicable current configuration and reports discrepancies; it does not independently change persistent configuration. PRD-006 remains responsible for job-specific setup/parameters. |
| OPS-024 INVENTORY_MANAGEMENT | OPS-024 owns stock balances, movements, reservations and inventory accounting. PRD-007 records actual material use/consumption and discrepancies and provides those facts to inventory management. Production use does not itself constitute stock accounting or authorize write-off. |
| OPS-025 SUPPLY_MANAGEMENT | OPS-025 manages suppliers, procurement/supply orders, delivery timing and supply risks. PRD-007 reports material needs, shortages and production impact and uses available materials. It does not manage procurement or suppliers. |
| OPS-013 ORDER_MANAGEMENT | OPS-013 owns the order lifecycle, statuses, changes, confirmations and closure. PRD-007 performs physical operations within the production task and supplies results/deviations. Completion of a PRD-007 operation does not automatically complete or close the order. |
| OPS-022 WORKFLOW_COORDINATION | OPS-022 coordinates broader cross-functional club workflows and stage transitions. PRD-007 performs the assigned physical operation and reports results, blocks and deviations. Workflow coordination does not determine manufacturing technology or replace the operation. |
| SFW-029 EVENT_DELIVERY_MANAGEMENT | PRD-007 originates factual domain events about operation start/completion, results, deviations and faults. SFW-029 technically delivers and acknowledges inter-system events, handling delivery errors/retries as specified. It does not alter the production meaning of an event. |
| OPS-012 NOTIFICATION_DELIVERY | PRD-007 supplies production facts that may require participant attention. OPS-012 determines recipients/channels and delivers participant notifications. Participant notification delivery is distinct from inter-system event transport and from production execution. |

### 12.5. Confirmed human, intelligence and orchestration boundaries

| Related capability | Confirmed boundary with PRD-007 |
|---|---|
| HUM-006 QUALITY_INSPECTION | PRD-007 records operation facts and deviations. HUM-006 provides professional human assessment where required. Human expert judgment does not replace physical execution, and production execution does not replace expert assessment. |
| HUM-009 APPROVAL | PRD-007 acts within received permissions and approved requirements. HUM-009 provides formal approval by an authorized person. Where approval is required for a change or further action, PRD-007 waits for that approval and does not expand its own authority. |
| HUM-010 GOVERNANCE_DECISION | PRD-007 records factual results, deviations and technical constraints. HUM-010 provides authorized management decisions, including decisions concerning rework, repeat manufacture or write-off where applicable. PRD-007 does not make such decisions automatically and only executes an authorized action within its remit. |
| INT-015 QUALITY_ASSESSMENT | INT-015 may provide an intellectual assessment against supplied criteria. It does not perform physical production or replace the distinct product-inspection, process-control or human-review responsibilities. |
| INT-018 DECISION_SUPPORT | INT-018 structures alternatives, arguments and consequences for a human decision. Its recommendations are not authorization for PRD-007 to change technology, rework, repeat manufacture or disposition. |
| SFW-019 EXECUTION_PLANNING | SFW-019 determines technical execution order/dependencies. It does not define the manufacturing technology or authorize a change to the approved production route. |
| SFW-021 EXECUTION_ROUTING | SFW-021 provides technical execution routing to capabilities/resources. Routing does not alter PRD-007's approved operation requirements or transfer its production responsibility. |
| SFW-022 TASK_STATE_MANAGEMENT | SFW-022 manages technical TASK states under the approved Transition Contract. Technical task state is distinct from the production meaning/result of a PRD-007 operation. |
| SFW-023 EXECUTION_MONITORING | SFW-023 monitors technical execution/attempt progress. PRD-007 supplies and interprets production-operation facts; technical monitoring does not determine physical product quality or disposition. |
| SFW-024 RETRY_AND_RECOVERY_COORDINATION | SFW-024 coordinates technical retries/recovery under the Transition Contract. It does not authorize production rework or repeat manufacture. PRD-007 identifies factual production needs; applicable human/production authorization remains required. |
| SFW-026 RESULT_VALIDATION_COORDINATION | SFW-026 coordinates result validation. It does not replace domain-specific product inspection (PRD-009), process quality control (PRD-010) or professional human assessment (HUM-006). |
| SFW-027 EXECUTION_HISTORY_MANAGEMENT | SFW-027 manages durable technical execution history. PRD-007 supplies production facts; history management preserves records but does not determine their production meaning or disposition. |
| ORCHESTRA | ORCHESTRA analyses requests, selects/coordinates capabilities and may recommend routes, resources or changes within its authority. PRD-007 performs the physical operations and returns factual results. ORCHESTRA does not own the production order, approve reserved human decisions or replace PRD-007's technological responsibility. |

### 12.6. Additional boundary scan and findings

The source-row and architecture review also considered adjacent capabilities whose responsibilities can participate in the same end-to-end process without becoming part of PRD-007:

- SFW-018 TASK_DECOMPOSITION identifies constituent operations/stages; SFW-019 plans execution order/dependencies; SFW-020 selects eligible resources; SFW-021 routes execution. These are separate orchestration decisions, not physical manufacturing.
- SFW-022 TASK_STATE_MANAGEMENT, SFW-023 EXECUTION_MONITORING and SFW-027 EXECUTION_HISTORY_MANAGEMENT manage technical task state, live progress and durable history respectively. They do not own the physical production result.
- SFW-024 RETRY_AND_RECOVERY_COORDINATION coordinates technical retry/recovery and cannot independently authorize production rework or repeat manufacture.
- SFW-026 RESULT_VALIDATION_COORDINATION coordinates validation but does not replace domain-specific inspection, process control or human assessment.
- INT-015 QUALITY_ASSESSMENT and INT-018 DECISION_SUPPORT can contribute assessments or decision material, but neither has production execution or human governance authority.

No additional standalone PRD-007 responsibility, catalogue merger or new CAPABILITY is justified by the evidence reviewed. These relationships are interfaces between distinct responsibilities, not reasons to enlarge PRD-007.

### 12.7. Audit conclusion and limits

- PRD-007's architectural responsibility for physical manufacturing operations outside specialized DTF printing and embroidery has been user-confirmed.
- The boundary between PRD-003 DTF printing and PRD-007 DTF transfer/physical finishing has been clarified.
- PRD-004 remains the specialized embroidery capability; PRD-007 does not duplicate embroidery.
- Preparation, setup, assembly, inspection, process quality control and order execution remain distinct production responsibilities.
- Scheduling, resource selection, maintenance, persistent technical configuration, inventory, supply, order lifecycle, workflow coordination, event delivery and participant notification remain separate.
- Human expert assessment, approval and governance decisions remain outside PRD-007's authority. AI assessment, decision support and ORCHESTRA coordination do not grant production or governance authority.
- No new CAPABILITY or merger is justified by this review on the evidence considered.
- The exact physical-operation/equipment inventory and internal decomposition remain for the future functional specification. The suggested COMPOSITE qualification has **not** been finally approved by the user.
- This review does not change active catalogue membership, approve a standalone functional specification or assert implementation/operational readiness.

**Audit change v2.4.0 — 2026-12-11:** Added the user-confirmed architectural PRD-007 physical-production responsibility review and cross-catalogue boundaries, including the DTF print/transfer distinction, embroidery exclusion, production-stage interfaces, operational/resource/technical services, human decision authority and ORCHESTRA limits. Documentation-only; no application code, Supabase schema/data or active catalogue membership changed.


---

## 13. PRD-008 product assembly and cross-catalogue boundary review — 2026-12-11

### 13.1. Review status and evidence boundary

The architectural cross-catalogue review of PRD-008 PRODUCT_ASSEMBLY was completed through user-confirmed responsibility boundaries and a final scan against the source catalogue and the existing audit findings.

The decisions in this section are user-confirmed architectural working boundaries. They do **not** constitute a standalone functional specification, final ATOMIC/COMPOSITE qualification, implementation approval, production readiness, or authorization to change application code or Supabase.

### 13.2. PRD-008 responsibility

PRD-008 performs the direct technological assembly of prepared/manufactured components into intermediate or finished products. Its responsibility includes assembly execution and factual recording of the composition, operations, states, results, deviations, resources, participants and evidence associated with each assembled item.

The reviewed scope includes:
- checking completeness, identity, compatibility and eligibility of components before use;
- joining and assembling components in sequential, parallel, staged, batch, distributed-site and partial-assembly arrangements where the approved technology permits;
- recording the actual bill of materials, component quantities, substitutions, removals, returns, losses, provenance, batches and individual component identities;
- preserving product, subassembly, kit and batch identities and their relationships;
- executing approved assembly instructions, configurations and individual routes, with version traceability;
- recording operation-level performers, handovers, work time, equipment, tools, fixtures, actual technological parameters, environmental conditions and relevant calibration status;
- recording defects, damage, nonconformities, intermediate checks, functional tests, measurements and documentary evidence;
- supporting pause, resume, cancellation, disassembly, reassembly, rework execution where authorized, and transfer of unfinished work while preserving the complete history and responsibility chain;
- observing applicable safety, qualification, ESD, cleanliness, hazardous-material, storage, transport, preparation, shelf-life, resource-life, compatibility and other approved technological restrictions;
- recording applicable software/firmware and electronic-component versions, markings, packaging and post-assembly protection, and maintenance/disassembly-relevant assembly details;
- supporting prototypes, experimental builds, customer-specific approved configurations, reference-sample comparisons and regulated traceability where applicable.

These are architectural scope findings, not a complete list of operations, equipment, data fields, validation rules or detailed process steps. Specific scenarios are to be addressed when they arise during functional specification and implementation, rather than by continuing to expand this audit with hypothetical cases.

### 13.3. Confirmed production-stage boundaries

| Related capability | Confirmed boundary with PRD-008 |
|---|---|
| PRD-003 DTF_PRINTING | PRD-003 produces printed DTF material. PRD-007 performs physical transfer/finishing where applicable. PRD-008 uses prepared components/products in subsequent assembly and does not duplicate printing or transfer. |
| PRD-004 EMBROIDERY_PRODUCTION | PRD-004 owns specialized embroidery operations. PRD-008 uses completed embroidered components/products where required and does not perform embroidery in place of PRD-004. |
| PRD-005 MATERIAL_PREPARATION | PRD-005 prepares materials/components for the specific production task and confirms readiness. PRD-008 checks completeness/compatibility for assembly, uses the components and reports shortages or unsuitability. |
| PRD-006 PRODUCTION_SETUP | PRD-006 establishes job-specific production setup, parameters and conditions. PRD-008 performs assembly under the approved setup and reports a need for change; it does not change approved parameters independently. |
| PRD-007 PHYSICAL_PRODUCTION | PRD-007 manufactures physical components and performs its defined physical operations. PRD-008 joins/assembles manufactured components into intermediate or finished products. Neither capability absorbs the other's operation. |
| PRD-009 PRODUCT_INSPECTION | PRD-008 performs and records assembly. PRD-009 independently inspects the product against applicable criteria and records the inspection outcome. Assembly completion or an in-process check does not replace independent product inspection. |
| PRD-010 PRODUCTION_QUALITY_CONTROL | PRD-010 controls production-process parameters and quality. PRD-008 performs assembly and supplies actual process/operation data; it does not replace process quality control. |
| PRD-011 PRODUCTION_ORDER_EXECUTION | PRD-011 coordinates execution of the authorized production task/route. PRD-008 performs assembly operations and returns actual states, results, labor/resource facts, deviations and blocks. Assembly completion does not close the production order. |
| PRD-012 PRODUCTION_CAPACITY_ASSESSMENT | PRD-012 assesses production capacity, productivity and constraints. PRD-008 supplies actual assembly duration, resource loading, component consumption, throughput and constraint facts; it does not assess overall capacity. |

### 13.4. Confirmed operational, resource, inventory and technical boundaries

| Related capability | Confirmed boundary with PRD-008 |
|---|---|
| OPS-023 RESOURCE_SCHEDULING | OPS-023 schedules work and allocates people/resources. PRD-008 performs assigned assembly and reports actual progress, labor, downtime, delays and schedule-impacting facts. |
| SFW-020 RESOURCE_SELECTION | SFW-020 selects eligible components/resources against requirements. PRD-008 verifies component completeness/compatibility before use and reports mismatches; it does not own task-specific resource selection. |
| SFW-030 RESOURCE_MAINTENANCE_TRACKING | SFW-030 tracks maintenance, faults, repairs and service state. PRD-008 reports equipment faults/downtime and their assembly impact and observes availability restrictions; it does not manage maintenance. |
| SFW-034 TECHNICAL_CONFIGURATION_MANAGEMENT | SFW-034 owns persistent technical configurations of equipment/tools. PRD-008 uses the applicable configuration and reports discrepancies; it does not independently change persistent configuration. Job-specific parameters remain with PRD-006. |
| OPS-024 INVENTORY_MANAGEMENT | OPS-024 owns stock balances, movements, reservations and inventory accounting. PRD-008 records actual component use, returns and losses and supplies those facts to inventory management; it does not perform stock accounting or authorize write-off. |
| OPS-025 SUPPLY_MANAGEMENT | OPS-025 manages suppliers, procurement/supply orders, delivery timing and supply risks. PRD-008 reports component needs, shortages and assembly impact; it does not manage suppliers or procurement. |
| OPS-013 ORDER_MANAGEMENT | OPS-013 owns the order lifecycle and order status/closure. PRD-008 supplies assembly results, states, delays, deviations and cancellation facts. Assembly completion does not automatically close an order, and order-status changes do not rewrite assembly history. |
| OPS-022 WORKFLOW_COORDINATION | OPS-022 coordinates broader workflows and transitions. PRD-008 owns the technological content and execution of assembly operations and reports results, blocks and deviations; workflow coordination does not define assembly technology. |
| SFW-029 EVENT_DELIVERY_MANAGEMENT | PRD-008 originates factual domain events about assembly. SFW-029 technically delivers/acknowledges inter-system events and handles delivery errors/retries; it does not own the assembly meaning of events. |
| OPS-012 NOTIFICATION_DELIVERY | PRD-008 supplies facts that may require attention. OPS-012 determines recipients/channels and delivers participant notifications; notification delivery is distinct from assembly execution and inter-system event transport. |

### 13.5. Confirmed orchestration, execution-support and human-decision boundaries

| Related capability | Confirmed boundary with PRD-008 |
|---|---|
| SFW-019 EXECUTION_PLANNING | SFW-019 technically plans execution order/dependencies. PRD-008 defines and performs the assembly technology and operations; technical planning does not replace that domain responsibility. |
| SFW-021 EXECUTION_ROUTING | SFW-021 technically organizes the execution route. PRD-008 performs the approved assembly operations and reports when continuation or route change is needed; it does not independently change the approved route. |
| SFW-022 TASK_STATE_MANAGEMENT | SFW-022 manages technical TASK states. PRD-008 supplies domain-specific assembly states such as stages, blocks, pause, resume, completion and cancellation. |
| SFW-023 EXECUTION_MONITORING | SFW-023 monitors technical execution progress. PRD-008 supplies factual assembly progress, deviations, delays and issues; technical monitoring does not determine the assembly result. |
| SFW-024 RETRY_AND_RECOVERY_COORDINATION | SFW-024 coordinates technical retries/recovery. PRD-008 assesses the factual possibility of continuing and performs repeat assembly operations only with the required authorization. A technical retry is not itself a decision to rework or rebuild. |
| SFW-026 RESULT_VALIDATION_COORDINATION | SFW-026 coordinates technical result validation. PRD-008 supplies assembly facts and does not replace PRD-009 inspection or PRD-010 process quality control. |
| SFW-027 EXECUTION_HISTORY_MANAGEMENT | SFW-027 manages technical execution history. PRD-008 originates the domain records of assembly operations, components, substitutions, deviations and results; history management does not determine their production meaning. |
| INT-015 QUALITY_ASSESSMENT | INT-015 may intellectually assess quality patterns/signals. PRD-008 supplies factual assembly data; intellectual assessment does not replace inspection or process quality control. |
| INT-018 DECISION_SUPPORT | INT-018 prepares analysis and decision material. PRD-008 provides facts and executes only authorized decisions; analytical recommendations are not authorization. |
| HUM-006 QUALITY_INSPECTION | PRD-008 records assembly facts and technical issues. HUM-006 provides professional human assessment where required; an expert recommendation is not automatically an administrative decision. |
| HUM-009 APPROVAL | HUM-009 provides approval by authorized persons. PRD-008 waits for required approval and executes only the approved variant; it does not expand its own authority. |
| HUM-010 GOVERNANCE_DECISION | HUM-010 provides authorized management decisions, including disposition decisions where applicable. PRD-008 records the situation and executes an authorized action within its remit; it does not independently decide rework, repeat assembly, substitution, write-off or disposal. |
| ORCHESTRA | ORCHESTRA analyses requests, selects/coordinates capabilities and may propose routes or changes. PRD-008 owns the technological execution of assembly and returns factual results. ORCHESTRA does not own the assembly/order and does not approve reserved human decisions. |

### 13.6. Additional boundary scan and findings

The review also considered technical task decomposition, state, monitoring, recovery, validation and history functions; resource selection and maintenance; inventory and supply; human expertise, approval and governance; quality assessment and decision support; and ORCHESTRA coordination.

The confirmed relationships are interfaces between distinct responsibilities. They do not justify merging PRD-008 with these capabilities or adding a new standalone CAPABILITY on the evidence reviewed.

The specific assembly scenarios confirmed during the review include, among others, traceability of individual components and batches; versioned instructions/configurations; parallel and multi-site work; transfer of unfinished work; approved customer-specific and prototype builds; electronic/software components; regulated records; limited-life and recovered components; special storage/handling, cleanliness, ESD and safety requirements; intermediate tests; identification/marking; packaging; maintainability; automation; and operation-level measurements/evidence. This breadth is an architectural coverage record, not a mandate to implement every scenario in every context.

### 13.7. Audit conclusion, open items and limits

- PRD-008's architectural responsibility for direct technological product assembly has been user-confirmed.
- The boundary between component manufacture, material preparation, job setup, assembly, product inspection, process quality control and production-order coordination is explicit.
- Operational scheduling, resource selection, maintenance, persistent technical configuration, inventory, supply, order lifecycle, workflow coordination, event delivery and participant notification remain separate responsibilities.
- Technical execution support, intellectual assessment, human expertise, approval and governance decisions do not transfer assembly ownership or grant PRD-008 additional decision authority.
- No new CAPABILITY or merger is justified by the evidence reviewed.
- Final ATOMIC/COMPOSITE qualification remains open.
- Detailed operation/equipment inventory, internal decomposition, data/event contracts, technology-specific rules and detailed validation/blocking logic remain for the future functional specification and implementation design.
- Additional specific requirements are to be considered when they arise; this audit will not be expanded indefinitely with hypothetical cases.
- This review does not approve a standalone functional specification, change active catalogue membership, or assert implementation/operational readiness.

**Audit change v2.5.0 — 2026-12-11:** Added the user-approved architectural PRD-008 PRODUCT_ASSEMBLY responsibility review, confirmed cross-catalogue boundaries, audit conclusion and future-work limits. Documentation-only; no application code, Supabase schema/data or active catalogue membership changed.

---

## 14. PRD-009 product inspection and cross-catalogue boundary review — 2026-12-11

### 14.1. Review status and evidence boundary

The architectural cross-catalogue review of PRD-009 PRODUCT_INSPECTION was completed through user-confirmed responsibility boundaries and a bounded review of adjacent production and supporting capabilities.

The decisions in this section are user-confirmed architectural working boundaries. They do **not** constitute a standalone functional specification, final ATOMIC/COMPOSITE qualification, implementation approval, production readiness, or authorization to change application code or Supabase.

### 14.2. PRD-009 responsibility

PRD-009 independently inspects finished products against approved requirements and acceptance criteria, records inspection results and nonconformities, and retains supporting evidence.

The reviewed scope includes:
- visual, functional, measurement-based and instrumented checks where required by the approved acceptance criteria;
- sampling, 100% inspection and multi-stage inspection;
- inspection of finished products, individual assemblies/components and product batches, with every result linked to the inspected object;
- re-inspection after defects have been addressed;
- traceability of the applicable acceptance-criteria and inspection-method versions, measurement instruments and their calibration status at the time of inspection;
- recording inspection conditions that may affect result validity, such as temperature, lighting, humidity, product position or measurement conditions;
- identification and classification of nonconformities, including severity, defect nature and location, affected quantity, and potential impact on safety and product suitability;
- independent findings by multiple specialists, recording disagreements and referring disputed results for additional expert review;
- retaining photographs, video, measurement records, documents, electronic records and other evidence linked to the relevant product, defect and inspection result;
- recording who performed and confirmed an inspection, when it occurred, which method and criteria were used, and which changes or subsequent inspections followed;
- producing a distinct overall inspection conclusion.

These are architectural scope findings, not a complete list of inspection methods, defect codes, sampling rules, forms, data fields or detailed process steps. Specific scenarios are to be addressed when they arise during functional specification and implementation, rather than by continuing to expand this audit with hypothetical cases.

### 14.3. Inspection outcomes and decision authority

PRD-009 records the inspection conclusion using distinct outcomes:
- `CONFORMING` — the inspected product meets the applicable acceptance criteria;
- `NON_CONFORMING` — one or more nonconformities have been identified;
- `ADDITIONAL_INSPECTION_REQUIRED` — the available evidence is insufficient for a supported conclusion and further inspection is required.

The inspection conclusion describes the result of the inspection. It does not itself authorize use, release, repair, rework, repeat production, write-off or disposal.

PRD-009 identifies and classifies nonconformities but does not decide their disposition. Such decisions remain with the appropriate CAPABILITY and authorized human decision-makers. Multiple expert opinions and disagreements must remain traceable; they are not silently averaged or automatically resolved by selecting one opinion.

### 14.4. Confirmed production-stage boundaries

| Related capability | Confirmed boundary with PRD-009 |
|---|---|
| PRD-003 DTF_PRINTING | PRD-003 produces printed DTF material. It does not inspect the finished product as a substitute for PRD-009. |
| PRD-004 EMBROIDERY_PRODUCTION | PRD-004 performs specialized embroidery operations. PRD-009 may inspect the resulting embroidery as part of the finished product against applicable criteria; inspection does not become embroidery production. |
| PRD-005 MATERIAL_PREPARATION | PRD-005 prepares materials/components and confirms their readiness for production. PRD-009 inspects the finished product against its acceptance criteria, not the preparation process. |
| PRD-006 PRODUCTION_SETUP | PRD-006 establishes job-specific setup, parameters and conditions. PRD-009 verifies the finished product against approved requirements and criteria; it does not set or alter production parameters. |
| PRD-007 PHYSICAL_PRODUCTION | PRD-007 performs physical manufacturing operations. Its operational checks do not replace independent inspection of the finished product by PRD-009. |
| PRD-008 PRODUCT_ASSEMBLY | PRD-008 performs and records assembly. Assembly completion and intermediate checks do not replace independent product inspection by PRD-009. |
| PRD-010 PRODUCTION_QUALITY_CONTROL | PRD-010 controls production-process parameters and process quality. PRD-009 inspects the finished product. Product inspection does not replace process control, and process control does not by itself establish that each inspected finished product meets its acceptance criteria. |
| PRD-011 PRODUCTION_ORDER_EXECUTION | PRD-011 coordinates execution of the production task/route. PRD-009 supplies inspection outcomes; an inspection result does not itself close the production order. |
| PRD-012 PRODUCTION_CAPACITY_ASSESSMENT | PRD-012 assesses production capacity and constraints. PRD-009 supplies inspection-result and nonconformity facts where relevant; it does not assess production capacity. |

### 14.5. Confirmed supporting-capability and governance boundaries

- **SFW-026 RESULT_VALIDATION_COORDINATION** may coordinate technical validation activities, but does not replace domain-specific product inspection or own the inspection criteria and product-level conclusion.
- **SFW-027 EXECUTION_HISTORY_MANAGEMENT** preserves technical execution history. PRD-009 originates the domain-specific inspection records and conclusions; technical history management does not determine their inspection meaning.
- **INT-015 QUALITY_ASSESSMENT** may analyse quality signals or patterns, but does not replace physical/functional product inspection or issue an authoritative acceptance decision.
- **INT-018 DECISION_SUPPORT** may prepare analysis and alternatives concerning nonconformities, but its recommendations are not authorization to release, repair, rework, repeat manufacture, write off or dispose of a product.
- **HUM-006 QUALITY_INSPECTION** provides professional human assessment where applicable. Its expert opinion is recorded as such and does not automatically become an administrative or disposition decision.
- **HUM-009 APPROVAL** provides approval by authorized persons where required. PRD-009 records inspection facts and outcomes; it does not assume the approval authority.
- **HUM-010 GOVERNANCE_DECISION** retains authorized governance/disposition decisions. PRD-009 does not independently decide the further fate of a nonconforming product.
- **ORCHESTRA** may coordinate capabilities and present evidence or recommendations. It does not own product inspection, override expert disagreement or make reserved human acceptance/disposition decisions.

### 14.6. Audit conclusion, open items and limits

- PRD-009's independent responsibility for inspection of finished products against approved requirements and acceptance criteria has been user-confirmed.
- The distinction between physical production, assembly, product inspection and production-process quality control is explicit.
- The inspection scope includes applicable visual, functional, measurement-based and instrumented checks; sampling and 100% inspection; multi-stage and repeat inspection; and inspection at product, component/assembly and batch levels.
- Inspection criteria, methods, instrument calibration status, relevant inspection conditions, performers, confirmations, evidence, nonconformities, expert disagreements and subsequent inspections are subject to traceability.
- PRD-009 records inspection outcomes and nonconformities but does not authorize product disposition or replace human approval/governance.
- No new CAPABILITY or merger is justified by the evidence reviewed.
- Final ATOMIC/COMPOSITE qualification remains open.
- Detailed inspection procedures, sampling plans, defect taxonomies, data/event contracts, forms, validation rules and special cases remain for the future functional specification and implementation design.
- Additional specific requirements are to be considered when they arise; this audit will not be expanded indefinitely with hypothetical cases.
- This review does not approve a standalone functional specification, change active catalogue membership, or assert implementation/operational readiness.

**Audit change v2.6.0 — 2026-12-11:** Added the user-confirmed architectural PRD-009 PRODUCT_INSPECTION responsibility review, inspection outcomes, decision-authority limits and cross-catalogue boundaries. Documentation-only; no application code, Supabase schema/data or active catalogue membership changed.

---

## 15. PRD-010 production quality control and cross-catalogue boundary review — 2026-12-11

### 15.1. Review status and evidence boundary

The architectural cross-catalogue review of PRD-010 PRODUCTION_QUALITY_CONTROL was completed through user-confirmed responsibility boundaries and a bounded review of adjacent production and supporting capabilities.

The decisions in this section are user-confirmed architectural working boundaries. They do **not** constitute a standalone functional specification, final ATOMIC/COMPOSITE qualification, implementation approval, production readiness, or authorization to change application code or Supabase.

### 15.2. PRD-010 responsibility

PRD-010 controls production-process parameters and process quality during production. It detects, classifies and records deviations from applicable technological requirements and control criteria.

The confirmed scope includes:

- control of continuous parameters, such as temperature, pressure, speed and time;
- control of discrete checkpoints, such as correct setup, operation sequence, presence of required components and compliance with technological conditions;
- real-time monitoring, periodic checks and checks at predefined control points, depending on the process and its requirements;
- recording actual parameter values, applicable normative values and permissible ranges, measurement/check time, data source and control instruments;
- receiving data automatically from equipment and sensors, as well as accepting manually entered control results, while preserving data provenance;
- detecting deviations and generating warnings or signals that intervention may be required;
- classifying deviations by severity, duration, frequency, scale, recurrence and potential impact on safety, quality and product suitability;
- tracking corrective actions in the context of quality control, including assigned actions, responsible persons, deadlines, execution status and subsequent control results;
- analysing trends and recurring deviations, identifying systematic problems and deterioration in process stability, and comparing results across production tasks, batches and periods;
- preserving the history of control activities, findings, signals, subsequent checks and their results without overwriting previous records;
- linking control records to the relevant equipment, production task, batch, product, component, operation and performer, as applicable;
- preserving the versions of technological requirements, norms, control plans and methods applicable at the time of each check;
- supporting independent findings by multiple controllers, recording disagreements and referring disputed cases for additional review;
- retaining supporting evidence, including photographs, video, measurement protocols, equipment logs, documents and electronic records;
- producing an overall assessment of the production-process condition.

These are architectural scope findings, not a complete list of parameters, measurement methods, defect codes, control plans, data fields or detailed process steps.

### 15.3. Process assessment and decision authority

The following preliminary process-assessment statuses were discussed:

- `WITHIN_LIMITS` — monitored parameters are within applicable limits;
- `DEVIATION_DETECTED` — a deviation has been detected;
- `CRITICAL_DEVIATION` — a critical deviation has been detected;
- `CONTROL_INCOMPLETE` — the required control has not been completed or is insufficient.

These statuses describe the production-process control result. They do not constitute permission to continue production, release a product or accept a finished product.

PRD-010 detects and reports deviations but does not independently decide to stop production, change technological parameters or methods, authorize continuation, or determine product disposition.

Corrective-action tracking does not transfer ownership of corrective-action execution or root-cause elimination to PRD-010. Those responsibilities remain with the appropriate CAPABILITY and authorized decision-makers.

Independent findings and disagreements between controllers must remain traceable. Different conclusions must not be automatically averaged or silently resolved by selecting one of them.

### 15.4. Confirmed production-stage boundaries

| Related capability | Confirmed boundary with PRD-010 |
|---|---|
| PRD-003 DTF_PRINTING | PRD-003 performs DTF printing operations. PRD-010 controls relevant production-process parameters and quality; it does not perform printing. |
| PRD-004 EMBROIDERY_PRODUCTION | PRD-004 performs embroidery operations. PRD-010 controls relevant process parameters and quality; it does not perform embroidery. |
| PRD-005 MATERIAL_PREPARATION | PRD-005 prepares materials and components. PRD-010 controls production-process quality and does not replace material preparation or readiness confirmation. |
| PRD-006 PRODUCTION_SETUP | PRD-006 establishes job-specific production setup, parameters and conditions. PRD-010 checks compliance with applicable requirements and records deviations; it does not independently redefine approved setup parameters. |
| PRD-007 PHYSICAL_PRODUCTION | PRD-007 performs physical manufacturing operations. PRD-010 controls the quality and parameters of those operations; control does not become physical production. |
| PRD-008 PRODUCT_ASSEMBLY | PRD-008 performs and records assembly operations and supplies actual operation/process data. PRD-010 controls process quality; assembly completion and operational checks do not replace process quality control. |
| PRD-009 PRODUCT_INSPECTION | PRD-010 controls the production process and its parameters. PRD-009 independently inspects finished products against approved acceptance criteria. Process control does not replace finished-product inspection, and product inspection does not replace process control. |
| PRD-011 PRODUCTION_ORDER_EXECUTION | PRD-011 coordinates execution of the authorized production task and route. PRD-010 supplies process-control results, deviations and warnings; it does not own production-order execution or closure. |
| PRD-012 PRODUCTION_CAPACITY_ASSESSMENT | PRD-012 assesses production capacity and constraints. PRD-010 supplies process-quality and deviation data where relevant; it does not assess overall production capacity. |

### 15.5. Confirmed supporting-capability and governance boundaries

- **SFW-016 TECHNICAL_MONITORING** monitors technical health and system/resource conditions. PRD-010 owns the production-domain meaning of process-quality parameters and deviations; technical monitoring does not replace production quality control.
- **SFW-023 EXECUTION_MONITORING** monitors technical execution progress and state. PRD-010 records production-process control results; execution monitoring does not determine process quality.
- **SFW-027 EXECUTION_HISTORY_MANAGEMENT** manages technical execution history. PRD-010 originates domain-specific process-control records and assessments; history management does not determine their production-quality meaning.
- **SFW-030 RESOURCE_MAINTENANCE_TRACKING** tracks equipment maintenance, faults and service state. PRD-010 may record process deviations associated with equipment conditions, but does not manage maintenance or repairs.
- **SFW-034 TECHNICAL_CONFIGURATION_MANAGEMENT** owns persistent technical configurations of equipment and systems. PRD-010 checks process compliance against applicable requirements and reports discrepancies; it does not independently change persistent technical configuration.
- **INT-015 QUALITY_ASSESSMENT** may analyse quality signals and patterns. PRD-010 provides factual process-control results; intellectual quality assessment does not replace production control.
- **INT-018 DECISION_SUPPORT** may prepare analysis and recommendations concerning deviations. Its recommendations do not authorize production stoppage, parameter changes, continuation or product release.
- **HUM-006 QUALITY_INSPECTION** provides professional human assessment where applicable. Independent human findings remain attributable to their authors and do not automatically become administrative decisions.
- **HUM-009 APPROVAL** provides approval by authorized persons where required. PRD-010 records control facts and assessments but does not assume approval authority.
- **HUM-010 GOVERNANCE_DECISION** retains authorized management and disposition decisions. PRD-010 does not independently make reserved production or product-disposition decisions.
- **ORCHESTRA** may coordinate capabilities, route control information and present warnings or recommendations. It does not own production quality control and does not make reserved human decisions.

### 15.6. Audit conclusion, open items and limits

- PRD-010's responsibility for controlling production-process parameters and quality during production has been user-confirmed.
- The scope includes continuous parameters and discrete checkpoints, with real-time, periodic and predefined-checkpoint control modes.
- Automatic equipment/sensor data and manually entered results are both supported, with provenance preserved.
- Deviations are detected, classified and reported; PRD-010 does not independently authorize production stoppage, continuation or technological changes.
- Corrective actions are tracked from the quality-control perspective, without transferring ownership of their execution or root-cause elimination to PRD-010.
- Trend analysis, recurring-deviation analysis and process-stability assessment are within the confirmed scope.
- Control records, source data, applicable requirement versions, evidence, independent findings and subsequent checks are subject to traceability.
- The distinction between production-process quality control and independent finished-product inspection by PRD-009 is explicit.
- No new CAPABILITY or merger is justified by the evidence reviewed.
- Final ATOMIC/COMPOSITE qualification remains open.
- Detailed control procedures, parameter catalogues, thresholds, sampling rules, corrective-action workflows, data/event contracts, forms and special cases remain for the future functional specification and implementation design.
- Additional specific requirements are to be considered when they arise; this audit will not be expanded indefinitely with hypothetical cases.
- This review does not approve a standalone functional specification, change active catalogue membership, or assert implementation/operational readiness.

**Audit change v2.7.0 — 2026-12-11:** Added the user-confirmed architectural PRD-010 PRODUCTION_QUALITY_CONTROL responsibility review, process-assessment scope, decision-authority limits and cross-catalogue boundaries. Documentation-only; no application code, Supabase schema/data or active catalogue membership changed.

**Audit change v2.8.0 — 2026-12-11:** Corrected the PRD-011 cross-catalogue reference to PRD-009 inspection outcomes in §10.7 to use the authoritative outcomes defined in §14.3: `CONFORMING`, `NON_CONFORMING` and `ADDITIONAL_INSPECTION_REQUIRED`. Documentation-only; no application code, Supabase schema/data or active catalogue membership changed.

## 16. Consolidated production capability responsibility confirmation — PRD-001 to PRD-012 — 2026-12-11

### 16.1. Review status and evidence boundary

The user completed a bounded, consolidated confirmation of the inputs, principal operation, result and responsibility boundaries for all twelve production capabilities, PRD-001 through PRD-012. The confirmation follows the earlier row-level and cross-capability reviews and the detailed production reviews already recorded in §§9–15.

This section records the agreed architectural responsibility summary. It does not replace the more detailed findings in the preceding sections, constitute a functional specification, finalize ATOMIC/COMPOSITE qualification, authorize implementation, or assert operational readiness.

### 16.2. Confirmed responsibility summary

| Capability | Input and principal responsibility | Result | Confirmed boundary |
|---|---|---|---|
| PRD-001 PRINT_FILE_PREPARATION | An existing print file; prepare it for a specified production process. | A file prepared for that process. | PRD-002 checks technical suitability; SFW-008 processes image data; SFW-002 converts formats; SFW-034 manages persistent equipment/software/environment configuration. PRD-001 does not change permanent equipment configuration. |
| PRD-002 PRINT_TECHNICAL_VALIDATION | A prepared print file and target-process requirements; determine technical suitability. | A technical suitability result and identified issues. | Validation does not replace PRD-001 file preparation. |
| PRD-003 DTF_PRINTING | A file that has undergone the required preparation and technical checks; perform DTF printing. | Printed DTF material. | PRD-003 ends with production of the printed material; PRD-007 performs transfer to the product and subsequent physical operations. |
| PRD-004 EMBROIDERY_PRODUCTION | A prepared embroidery file, required materials and a production task; perform embroidery. | An embroidered component or product. | Material preparation belongs to PRD-005; job-specific production setup belongs to PRD-006; PRD-004 does not own the entire production cycle. |
| PRD-005 MATERIAL_PREPARATION | A production task, material specification and required resources; select, check completeness and suitability, and prepare materials/components for that task. | Prepared materials, confirmed readiness or identified deficiencies. | Does not perform procurement, inventory accounting or production-process setup. |
| PRD-006 PRODUCTION_SETUP | A production task, product requirements, equipment, materials and technological parameters; establish job-specific equipment settings, working parameters and production conditions. | A production process prepared for execution. | Does not perform production, replace material preparation, or change persistent equipment configuration. |
| PRD-007 PHYSICAL_PRODUCTION | An authorized production task, prepared materials, equipment and a prepared process; perform physical manufacturing, including DTF transfer and required subsequent physical operations. | A physically manufactured product or component for the next production stage. | Does not replace specialized embroidery (PRD-004), assembly (PRD-008), inspection (PRD-009) or execution coordination (PRD-011). |
| PRD-008 PRODUCT_ASSEMBLY | Manufactured components, materials and assembly requirements; join and assemble components. | An assembled intermediate or finished product with the assembly result recorded. | Does not replace component production, material preparation or finished-product inspection. |
| PRD-009 PRODUCT_INSPECTION | A finished or intermediate product, approved requirements and acceptance criteria; independently inspect and record findings. | `CONFORMING`, `NON_CONFORMING` or `ADDITIONAL_INSPECTION_REQUIRED`. | Does not manufacture or assemble, control the production process, or decide product disposition. |
| PRD-010 PRODUCTION_QUALITY_CONTROL | A production process, technological requirements, control parameters and equipment data; control process parameters and quality and record deviations. | Process assessment and deviation information; preliminary statuses discussed: `WITHIN_LIMITS`, `DEVIATION_DETECTED`, `CRITICAL_DEVIATION`, `CONTROL_INCOMPLETE`. | Does not inspect the finished product instead of PRD-009, perform production, or independently authorize stopping or continuing production. |
| PRD-011 PRODUCTION_ORDER_EXECUTION | An authorized production task, execution route, plan, available resources and required production data; coordinate and track task execution, including pauses, blocks, errors and cancellation. | Execution status and task outcome, as detailed in §10. | Does not perform specialized production operations, inspect products, replace process quality control or assume reserved human decision authority. |
| PRD-012 PRODUCTION_CAPACITY_ASSESSMENT | Production tasks and information about equipment, personnel, materials, resource availability and actual productivity; assess available capacity, throughput, utilization and constraints. | Capacity assessment, identified constraints and planning input. | Does not schedule work or allocate resources (OPS-023), coordinate task execution (PRD-011), or perform production. |

### 16.3. Consolidated responsibility chain

The confirmed boundaries preserve distinct responsibilities across the production lifecycle:

- file preparation (PRD-001) is separate from technical validation (PRD-002);
- DTF printing (PRD-003) is separate from transfer and other physical manufacturing operations (PRD-007);
- embroidery production (PRD-004), material preparation (PRD-005) and job-specific production setup (PRD-006) remain distinct;
- physical production (PRD-007) is separate from product assembly (PRD-008);
- finished-product inspection (PRD-009) is separate from production-process quality control (PRD-010);
- production-order execution coordination (PRD-011) is separate from the domain operations it coordinates;
- capacity assessment (PRD-012) is separate from scheduling/resource allocation (OPS-023).

A single production task may invoke several of these capabilities in sequence or in coordination. That does not merge their ownership or responsibility boundaries.

### 16.4. Audit conclusion and limits

- The user confirmed the consolidated input, principal operation, result and responsibility boundary summary for PRD-001 through PRD-012.
- The confirmation is consistent with the previously recorded detailed reviews and cross-capability boundaries; it does not supersede their more specific findings.
- No new CAPABILITY, merger or expansion of the production capability set is introduced by this confirmation.
- Detailed procedures, data/event contracts, validation rules, exception handling and implementation decisions remain for the later functional-specification and technical-design stages.
- Specific additional cases are to be considered when they arise; this bounded review is not to be extended with hypothetical scenarios.
- This confirmation does not finalize qualification, approve standalone functional specifications, change active catalogue membership, or assert implementation/operational readiness.

**Audit change v2.9.0 — 2026-12-11:** Added the user-confirmed consolidated responsibility summary for PRD-001–PRD-012, including inputs, principal operations, results and boundaries. Documentation-only; no application code, Supabase schema/data or active catalogue membership changed.
