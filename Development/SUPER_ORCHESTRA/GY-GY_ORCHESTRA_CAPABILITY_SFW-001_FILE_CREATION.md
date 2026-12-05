# GY-GY ORCHESTRA — CAPABILITY SPECIFICATION

**ID:** `SFW-001`  
**Name:** `FILE_CREATION`  
**Category:** `SOFTWARE`  
**Domain:** `SOFTWARE / FILE`  
**Qualification:** `ATOMIC`  
**Version:** `0.3.0`  
**Date:** `2026-12-05`  
**Status:** `DRAFT — QUALIFICATION, BOUNDARIES AND ARTIFACT REFERENCE PRINCIPLE CONFIRMED`

> The user has explicitly confirmed the ATOMIC qualification and the functional boundaries recorded in this version. This confirms the qualification and boundary decision for SFW-001; it does not by itself approve every specification detail or authorize implementation. The document remains DRAFT pending closure of the remaining output-contract and error-taxonomy questions.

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

- Define the detailed output metadata schema and success-result contract. The user has confirmed the `artifact_ref` abstraction, but has not yet approved every proposed metadata field.
- Define the error taxonomy and distinguish creation failure from downstream storage, conversion or validation failures.
- Specify how the reference is resolved/consumed and how its validity or availability is reported, without making SFW-001 responsible for downstream retention.
- Recheck the specification against any later changes to the authoritative catalogue or neighboring capability contracts.

## 9. Approval and change control

**Current status:** DRAFT — qualification and boundaries confirmed; remaining contract details open.  
**User decision:** ATOMIC qualification and the boundaries in §6 confirmed on 2026-12-05.  
**Architectural approval:** not asserted for the complete specification.  
**Implementation status:** not specified; this document does not authorize or claim implementation.


## 10. Confirmed user decisions

- **2026-12-05:** The user confirmed `ATOMIC` qualification for `SFW-001 FILE_CREATION` and accepted the stated boundary separation from `SFW-002 FILE_CONVERSION`, `SFW-003 FILE_VALIDATION`, `SFW-004 FILE_STORAGE` and `SFW-009 DOCUMENT_GENERATION`.
- **2026-12-05:** The user confirmed that the execution result must expose a unified `artifact_ref` for the created file object, independent of the underlying transfer/representation mechanism (local file, temporary object, cloud storage or stream). SFW-001 does not thereby assume responsibility for downstream retention or continued availability.
- The confirmed decisions do not imply approval of the remaining metadata schema, error taxonomy or implementation.

## 11. Artifact reference contract — confirmed principle

The executor returns a unified `artifact_ref` identifying or referencing the created file object. ORCHESTRA consumes this abstraction without depending on whether the underlying representation is a local file, temporary object, cloud-stored object or stream. The concrete reference scheme and resolution contract remain to be specified.

`SFW-001` is responsible for file creation and returning the reference. It is not responsible for downstream storage policy, retention period or continued availability after responsibility passes to the relevant storage/lifecycle mechanism. The precise result metadata fields and error taxonomy remain open and must not be treated as approved merely because the `artifact_ref` principle is confirmed.
