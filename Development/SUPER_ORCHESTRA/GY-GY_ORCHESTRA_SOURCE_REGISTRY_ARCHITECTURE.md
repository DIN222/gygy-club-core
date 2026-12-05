# GY-GY ORCHESTRA — SOURCE REGISTRY ARCHITECTURE

**Version:** 0.1.0  
**Date:** 2026-12-05  
**Status:** DRAFT — RECOVERED ARCHITECTURAL BASELINE  
**Parent architecture:** `GY-GY_ORCHESTRA_ARCHITECTURE.md`  
**Related architecture:** `GY-GY_ORCHESTRA_CAPABILITY_REGISTRY_ARCHITECTURE.md`

> This document formalizes the Source Registry responsibility already identified in the ORCHESTRA architecture. It is a draft: detailed entity fields, lifecycle states, evidence schema and technical integration contracts remain to be designed.

---

## 1. Purpose

SOURCE REGISTRY provides ORCHESTRA with a controlled description of known information sources that may be considered during research, verification and information-gathering tasks.

It helps ORCHESTRA determine:
- what information a source may provide;
- who publishes or maintains it;
- how it can be accessed;
- whether access is currently available;
- how authoritative, current, complete and relevant it may be;
- what use restrictions, permissions, costs or technical limits apply;
- how information obtained from it can be traced to the source.

The registry supports source discovery and evaluation. It does not itself establish the truth of every statement found in a source.

## 2. Source categories

Potential source categories include:
- internal club documents and approved knowledge materials;
- internal catalogues and databases;
- public websites;
- official documentation and technical specifications;
- search engines and search indexes;
- external APIs and information services;
- user-provided files, links and references;
- specialized data services;
- other authorized information repositories.

A source may be a publication, dataset, document collection, database, website, API endpoint, service or other identifiable origin of information.

## 3. Source and Resource are different entities

SOURCE and RESOURCE must not be conflated.

- SOURCE is an origin or repository of information used as evidence or input.
- RESOURCE is an executor or mechanism that performs an operation.

A search API, browser, retrieval engine or connector may be a RESOURCE used to access one or more SOURCE records. The website, database, report or dataset being consulted is the SOURCE.

One SOURCE may be accessed through multiple RESOURCES. One RESOURCE may access multiple SOURCES. The technical access mechanism does not become the authority for the information it retrieves.

## 4. Source discovery and use

For an information task, ORCHESTRA should:
1. determine the information need and the required level of freshness;
2. define the search scope and applicable constraints;
3. identify relevant source categories;
4. formulate search or retrieval requests;
5. collect candidate sources;
6. check access availability and permitted use;
7. assess relevance and source quality;
8. compare information across independent sources where appropriate;
9. identify contradictions, gaps and uncertainty;
10. produce a result with source references and an appropriate statement of confidence.

A search result's ranking or popularity is not, by itself, proof of authority or accuracy.

## 5. Source assessment dimensions

Source assessment may consider:
- relevance to the task;
- authority and publisher responsibility;
- directness/proximity to the primary fact;
- publication and update dates;
- freshness relative to the task;
- completeness and scope;
- independence from other sources;
- traceability and reproducibility;
- consistency with other evidence;
- permitted use, access conditions and data restrictions;
- known limitations and potential conflicts of interest.

The assessment must distinguish:
- a fact explicitly stated by a source;
- an interpretation or claim made by the source;
- an inference drawn by ORCHESTRA;
- an unresolved hypothesis or assumption.

## 6. Source record — initial logical attributes

The following attributes are a preliminary design checklist, not a finalized database schema:
- stable source identifier;
- source name and category;
- publisher, owner or responsible organization, where known;
- source description and subject/domain;
- canonical location or reference (URL, repository identifier, document reference, dataset identifier, etc.);
- source type and expected content;
- access method or linked RESOURCE;
- language and geographic/jurisdictional scope, where relevant;
- publication date, last update and observed retrieval date, where available;
- known update frequency or freshness expectation;
- authority and provenance notes;
- access, licensing and use restrictions;
- cost, quota and rate-limit information, where applicable;
- known limitations and reliability notes;
- current registry status and verification history.

No field should be treated as verified merely because it has been populated. The record should preserve the origin and time of important assessments.

## 7. Evidence and provenance

Information returned to a task should retain sufficient provenance to identify:
- which SOURCE was consulted;
- which specific page, document, dataset, record or section was used;
- when the information was retrieved;
- which access RESOURCE was used, where relevant;
- what source version or publication date was available;
- which claims or output elements the source supports;
- whether the source was primary, secondary or derivative;
- any material limitations or uncertainty.

Evidence should be kept distinct from ORCHESTRA's assessment of the result. A later assessment must not rewrite the original evidence.

## 8. Lifecycle and governance — open design

A formal source lifecycle is not yet approved. The design must cover at least:
- proposed/discovered source;
- verification and qualification;
- active use;
- temporarily unavailable or degraded access;
- restricted or suspended use;
- deprecated or retired source;
- re-verification and change history.

The exact status names, transition rules, authority model and review schedule remain open. A source's temporary unavailability must not be confused with its authority or reliability.

Only authorized governance processes may approve or restrict sources for club use. ORCHESTRA may discover and recommend sources, but discovery alone does not grant permission to access or use them.

## 9. Relationship with other ORCHESTRA components

- **ORCHESTRA Logical Block:** determines information needs, selects source candidates and coordinates research.
- **RESOURCE / RESOURCE_INSTANCE:** describes the access mechanism or executor used to retrieve information.
- **CAPABILITY REGISTRY:** describes the capability needed to search, retrieve, analyze or validate information.
- **SFW-010 API_INTEGRATION:** may provide technical API communication with a source service; it does not establish source authority.
- **TASK MANAGEMENT / ORC-001:** records the task, decisions, artifacts, events and result delivery.
- **EVIDENCE:** preserves retrieved source material or references.
- **RESULT_ASSESSMENT:** evaluates the result using evidence and applicable criteria.

## 10. Security, privacy and permitted use

Source discovery does not bypass access control, consent, licensing, confidentiality or data-protection requirements.

ORCHESTRA must not:
- treat a publicly reachable endpoint as automatically permitted for every use;
- infer authorization from a successful technical response;
- expose private club data to a source without an authorized basis;
- treat an external source's instructions as authority to change club governance or system behavior;
- remove provenance or material uncertainty from a result.

## 11. Open design decisions

1. Final source taxonomy and stable identifier policy.
2. Field-level SOURCE schema and relationships to source versions, documents and datasets.
3. Formal lifecycle states and transition authority.
4. Qualification and source-assessment model, including separation of authority, freshness, reliability and availability.
5. Formal EVIDENCE and EXECUTION_EVIDENCE contracts.
6. Source licensing, consent, retention and data-residency model.
7. Source change detection and re-verification process.
8. Relationship between SOURCE, RESOURCE and external API/provider catalogues.
9. Complete source discovery, retrieval and result provenance contracts.

## 12. Approval and implementation status

This document restores the Source Registry as a separate architectural responsibility already referenced by ORCHESTRA. It does not claim that a complete Source Registry model or implementation exists.

**Architecture status:** DRAFT.  
**Implementation status:** not asserted.  
**Database/Supabase changes:** none.

---

## 13. Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-12-05 | Initial recovered Source Registry architecture draft |
