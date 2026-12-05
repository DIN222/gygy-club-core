# GY-GY ORCHESTRA — CAPABILITY SPECIFICATION

**ID:** `SFW-006`  
**Name:** `DATA_VALIDATION`  
**Category:** `SOFTWARE`  
**Domain:** `SOFTWARE / DATA`  
**Qualification:** `ATOMIC`  
**Version:** `0.1.0`  
**Date:** `2026-12-05`  
**Status:** `DRAFT — RECONSTRUCTED FROM PRIOR DISCUSSION`

> This document records the recoverable scope and boundaries from prior ORCHESTRA capability review. It is not marked ARCHITECTURALLY APPROVED because the complete final record-level approval evidence and, where applicable, the qualification decision have not been independently verified. No software implementation is implied.

---

## 1. Purpose

Проверка данных и наборов данных на соответствие заданным схемам, типам, обязательным полям, ограничениям, логическим зависимостям и правилам допустимости значений. Capability проверяет формальную корректность данных, но не устанавливает истинность фактов и не заменяет экспертную оценку качества.

## 2. Functional scope

1. Проверка соответствия структуры данных заданной схеме.
2. Проверка типов, форматов значений и обязательных полей.
3. Проверка диапазонов, ограничений и допустимых значений.
4. Проверка логических зависимостей и согласованности полей по заданным правилам.
5. Проверка записей и наборов данных на пропуски, дубли и формальные нарушения, если это предусмотрено правилами.
6. Формирование результата с перечнем ошибок, предупреждений и нарушений.

## 3. Inputs

- Одна запись или набор данных.
- Схема, типы, ограничения и правила проверки.
- Контекст и версия набора правил.

## 4. Outputs

- Результат проверки и статус соответствия.
- Перечень нарушений, предупреждений и проблемных полей/записей.

## 5. Qualification review

The qualification recorded above is the classification recovered from the later review summary. For `ATOMIC` records it is treated as the proposed working classification. For `COMPOSITE (provisional)` records it explicitly remains provisional pending a direct confirmation against the complete catalogue and the user's final approval.

Qualification concerns the capability's functional composition. It is independent of resource availability, executor type, execution route and ORCHESTRA task lifecycle.

## 6. Boundaries and exclusions

- Техническая целостность/читаемость файла — SFW-003 FILE_VALIDATION.
- Проверка фактической истинности данных по внешним источникам — отдельная information/research capability.
- Интеллектуальная оценка качества, полезности или полноты содержания — INT-015 QUALITY_ASSESSMENT либо иная профильная capability.
- Преобразование или исправление данных — SFW-005 DATA_TRANSFORMATION.
- Вычисление производных показателей — SFW-007 COMPUTATION.

### 6.1 Boundary statement

SFW-006 проверяет значения и логические правила внутри данных. SFW-003 проверяет технический файл и его структуру. SFW-006 может использоваться до или после SFW-005, но не выполняет преобразование.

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

