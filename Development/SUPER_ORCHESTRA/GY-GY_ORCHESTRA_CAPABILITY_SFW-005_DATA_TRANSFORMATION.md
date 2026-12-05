# GY-GY ORCHESTRA — CAPABILITY SPECIFICATION

**ID:** `SFW-005`  
**Name:** `DATA_TRANSFORMATION`  
**Category:** `SOFTWARE`  
**Domain:** `SOFTWARE / DATA`  
**Qualification:** `COMPOSITE (provisional)`  
**Version:** `0.1.0`  
**Date:** `2026-12-05`  
**Status:** `DRAFT — RECONSTRUCTED FROM PRIOR DISCUSSION`

> This document records the recoverable scope and boundaries from prior ORCHESTRA capability review. It is not marked ARCHITECTURALLY APPROVED because the complete final record-level approval evidence and, where applicable, the qualification decision have not been independently verified. No software implementation is implied.

---

## 1. Purpose

Техническое преобразование структуры, организации и представления данных по заданным правилам без обязательного изменения их смыслового содержания. Квалификация COMPOSITE предварительная: область включает несколько самостоятельных операций преобразования, требующих проверки на предмет сохранения единой ответственности.

## 2. Functional scope

1. DATA_MAPPING — сопоставление полей, атрибутов и структур между моделями данных.
2. DATA_NORMALIZATION — приведение данных к заданному единообразному представлению.
3. DATA_AGGREGATION — группировка и объединение записей/значений в агрегированные наборы; вычисление числовых показателей выполняет SFW-007.
4. DATA_FILTERING — отбор записей по заданным техническим условиям.
5. DATA_ENRICHMENT — дополнение набора данных предоставленными значениями или ссылками на разрешённые источники по заданным правилам.
6. DATA_RESTRUCTURING — изменение структуры, вложенности, схемы представления или организации данных.
7. Пакетное применение заданных преобразований.

## 3. Inputs

- Исходные записи, наборы или структуры данных.
- Целевая схема/структура и правила преобразования.
- Справочники и дополнительные значения, если они предоставлены разрешённым источником.
- Условия отбора, сопоставления и группировки.

## 4. Outputs

- Преобразованный набор/структура данных.
- Результат сопоставления и сведения о непреобразованных/ошибочных элементах.
- Технический статус и журнал значимых преобразований.

## 5. Qualification review

The qualification recorded above is the classification recovered from the later review summary. For `ATOMIC` records it is treated as the proposed working classification. For `COMPOSITE (provisional)` records it explicitly remains provisional pending a direct confirmation against the complete catalogue and the user's final approval.

Qualification concerns the capability's functional composition. It is independent of resource availability, executor type, execution route and ORCHESTRA task lifecycle.

## 6. Boundaries and exclusions

- Семантическое переписывание, суммаризация, интерпретация или самостоятельная организация информации — INT/INF capabilities.
- Проверка данных на соответствие схемам и правилам — SFW-006 DATA_VALIDATION.
- Вычисление сумм, средних и иных числовых результатов — SFW-007 COMPUTATION; SFW-005 может подготовить группы и входные данные для расчёта.
- Конвертация файлов — SFW-002 FILE_CONVERSION.
- Создание документов — SFW-009 DOCUMENT_GENERATION.
- Запись/чтение базы данных как самостоятельная операция — SFW-031/032/033.

### 6.1 Boundary statement

SFW-005 меняет структуру и организацию данных по заданным правилам. Она не должна превращаться в семантическую интеллектуальную обработку. При агрегации SFW-005 выбирает/группирует записи, а SFW-007 вычисляет числовой показатель по сформированной группе.

## 7. Relationship with GY-GY ORCHESTRA

ORCHESTRA identifies the required capability, checks constraints and permissions, selects an eligible resource/binding, creates and manages TASK/ATTEMPT lifecycle under the applicable Transition Contract, and returns the result to the requesting workflow.

This capability performs only the operation described in this specification. It does not own provider selection, resource registry, capability registry, task decomposition, execution planning, global queues or TASK/ATTEMPT lifecycle.

## 8. Open points

- Confirm the complete record-level scope and qualification.
- Verify all neighboring CAPABILITY IDs and names against the authoritative current 111-record catalogue.
- Add final acceptance evidence and promote the document status only after explicit architectural approval.
- Confirm any required output contract and error taxonomy during detailed implementation design.

## 9. Approval and change control

**Current status:** DRAFT — reconstructed.  
**Architectural approval:** not asserted.  
**Implementation status:** not specified; this document does not authorize or claim implementation.

