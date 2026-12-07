# GY-GY SERVICE MANAGEMENT & SERVICE ECOSYSTEM GOVERNANCE — GROUP MAP

**Document ID:** SO-SMG-001  
**Version:** 0.1.0  
**Status:** APPROVED WORKING MAP  
**Approval:** User-approved  
**Scope:** Thematic classification of service-management and service-ecosystem governance areas

## 1. Purpose

This document establishes a common thematic map for organizing service-management and service-ecosystem governance subjects within GY-GY SUPER ORCHESTRA.

The map provides a consistent framework for catalogue review, completeness analysis, boundary clarification and allocation of governance responsibilities. It is a working classification, not a final procedure catalogue.

## 2. Classification principles

The ten groups classify subject matter by its primary governance focus. They do not imply that every subject belongs exclusively to one group or that every listed theme requires a separate standalone procedure.

A subject may have justified relationships with multiple groups. Such relationships should be made explicit without creating duplicate ownership or parallel procedures.

The map distinguishes three governance levels:

- **Level 1 — Individual Service:** governance and management of one service.
- **Level 2 — Cross-Service Interaction:** coordination, dependencies and interaction among services.
- **Level 3 — Service Ecosystem:** governance and development of the ecosystem as a whole.

The same broad topic may appear at more than one level when the governed object and responsibility are genuinely different.

Architectural completeness is determined by coverage of material governance subjects and clear allocation of responsibility, not by the number of procedures or candidate directions. A separate area is justified only where it has a distinct governed subject, distinguishable responsibility and material architectural significance. Subordinate aspects should be incorporated into an existing area when doing so creates neither a coverage gap nor confused accountability.

## 3. The ten thematic groups

### Group 1 — Service strategy and governance

Covers the direction, governance and accountability of an individual service, including:

- service objectives, strategy and policies;
- service governance, authority and accountability;
- service portfolio and catalogue direction;
- priorities and strategic alignment;
- stakeholder governance;
- ownership of expected benefits and strategic commitments.

**Primary focus:** setting direction and governing an individual service.

### Group 2 — Service design and lifecycle

Covers the design and lifecycle of an individual service, including:

- service requirements and feasibility;
- service design and design validation;
- service onboarding and establishment;
- service validation and acceptance;
- lifecycle change and transition;
- versioning, migration, deprecation and retirement.

**Primary focus:** defining, establishing, changing and ending an individual service.

### Group 3 — Service delivery and operation

Covers the delivery and day-to-day operation of an individual service, including:

- service delivery and fulfilment;
- requests, support and assistance;
- operational management and monitoring;
- incidents, problems, escalation and exceptions;
- availability, continuity, recovery and restoration;
- operational performance and service access/channel availability.

**Primary focus:** delivering the service and keeping it operational.

**Review status:** Group 3 completeness and responsibility-boundary review CLOSED at the current architectural level. The review confirmed coverage of seven principal subject areas, completed 25 internal boundary comparisons and found no material uncovered subject or unresolved duplicate ownership within the declared scope. The review covered candidate directions through 178; this number is a review checkpoint, not a target or a fixed catalogue size.

### Group 4 — Service quality and outcomes

Covers the quality, effectiveness and outcomes of an individual service, including:

- quality management and assurance;
- measures, metrics and indicators;
- performance and outcome assessment;
- reporting and feedback;
- improvement and continual development;
- benefits realization, value assessment and maturity.

**Primary focus:** determining whether the service performs well and achieves intended outcomes.

### Group 5 — Users and interaction

Covers relationships and interaction between an individual service and its users or stakeholders, including:

- customer and user relationships;
- user experience and communication;
- communities, participation and engagement;
- adoption and accessibility;
- localization and inclusion;
- complaints, disputes and redress;
- trust and membership.

**Primary focus:** the human and relational dimension of service use and participation.

### Group 6 — Resources and economics

Covers the resources and economic foundations of an individual service, including:

- financial management, costs and pricing;
- resource and asset management;
- people, competencies and capacity planning;
- suppliers, partners and procurement;
- demand and resource forecasting;
- resource allocation and economic sustainability.

**Primary focus:** ensuring that the service has the resources and economic basis required to operate.

### Group 7 — Risk, security and compliance

Covers the protection, assurance and resilience of an individual service and its obligations, including:

- risk management;
- security and privacy;
- legal and regulatory compliance;
- safety and fraud prevention;
- audit and assurance obligations;
- crisis management;
- business continuity and operational resilience.

**Primary focus:** identifying and governing threats, obligations and protective controls.

### Group 8 — Knowledge, data and technology

Covers the information and technical foundations of an individual service, including:

- knowledge and documentation management;
- data and information governance;
- technology architecture and lifecycle;
- integration, APIs and interoperability at the technical level;
- automation and AI;
- technical debt and technology obsolescence.

**Primary focus:** governing the knowledge, data and technology foundations that enable the service.

**Review status — CLOSED at the current architectural level**

The Group 8 review confirmed the following internal subject structure:

- **Knowledge, Data and Information:** three distinct management subjects.
- **Architecture, Configuration and Integration:** three distinct management subjects.
- **Technology Management:** an overarching area comprising four specialized subjects:
  - Infrastructure Management;
  - Platform Management;
  - Application & Software Management;
  - Technology Lifecycle Management.

The review confirmed the distinction between these subjects and their responsibility boundaries with Groups 1–7, 9 and 10.

No material uncovered subject or unresolved duplicate ownership was identified within the reviewed scope.

This closure does not establish a requirement for a separate procedure or document for every subject. Final catalogue consolidation and allocation remain subject to the overall review across all ten groups.

### Group 9 — Cross-service interaction

Covers relationships and coordinated activity among services, including:

- cross-service dependencies and impact;
- service integration and interoperability;
- shared resources and coordination;
- cross-service workflows and handoffs;
- communication and data exchange between services;
- cross-service incidents, problems, changes and conflicts.

**Primary focus:** enabling services to work together while preserving their individual responsibilities.

### Group 10 — Service ecosystem governance

Covers governance and evolution of the service ecosystem as a whole, including:

- ecosystem-wide strategy and governance;
- ecosystem portfolio and architecture;
- integration and compatibility of the ecosystem;
- ecosystem performance, value and maturity;
- ecosystem-wide resilience and resources;
- ecosystem evolution, development and transformation.

**Primary focus:** governing the coherence, performance and evolution of the whole ecosystem.

## 4. Key distinctions between governance levels

| Topic | Individual service (Level 1) | Cross-service interaction (Level 2) | Ecosystem (Level 3) |
|---|---|---|---|
| Strategy | Direction of one service | Alignment and dependencies between service directions | Overall ecosystem direction |
| Governance | Authority and accountability for one service | Coordination of responsibilities across services | Ecosystem-wide authority and governance |
| Portfolio | Portfolio of an individual service | Dependencies and coordination between service portfolios | Ecosystem portfolio and composition |
| Integration | Internal integration within a service | Integration and interoperability among services | Coherence and integration of the ecosystem |
| Performance | Performance of one service | Cross-service effects and coordination | Ecosystem-wide performance |
| Resilience | Continuity of one service | Coordinated response to cross-service disruption | Resilience of the ecosystem as a whole |

These distinctions describe different governed objects and levels. They are not a mandate to create a separate procedure for every cell.

## 5. Key cross-group boundaries

The following boundaries require explicit attention during catalogue design:

1. **Groups 1 and 10 — Service strategy/governance vs ecosystem strategy/governance:** direction and accountability for one service must remain distinguishable from ecosystem-wide direction and governance.
2. **Groups 3 and 4 — Delivery/operation vs quality/outcomes:** operational execution and monitoring must remain distinguishable from evaluation of quality, effectiveness and results.
3. **Groups 7 and 8 — Risk/security/compliance vs knowledge/data/technology:** protective obligations and risk governance must remain distinguishable from the information and technical mechanisms that support them.
4. **Groups 3 and 7 — Operation vs risk/resilience:** operational incidents, continuity and recovery must be coordinated with, but not confused with, risk, crisis and resilience governance.
5. **Groups 2 and 3 — Design/lifecycle vs delivery/operation:** establishing and changing a service must remain distinguishable from delivering and operating it.
6. **Groups 5 and 6 — User relationships vs resources/economics:** user needs and interaction must remain distinguishable from the resource and economic arrangements used to meet them.
7. **Groups 8 and 9 — Technical foundations vs cross-service interaction:** technical integration and data mechanisms must remain distinguishable from organizational and service-level coordination.
8. **Groups 4 and 5 — Quality/outcomes vs user experience:** quality and outcome assessment must remain distinguishable from user relationships, experience and satisfaction.

These are boundary review anchors, not a complete list of all cross-group relationships.

## 6. Status and limitations

- The ten-group thematic map has completed its initial internal review.
- The map is approved as a working classification.
- It does not constitute a final, exhaustive catalogue of procedures or capabilities.
- Cross-group boundary decisions and catalogue consolidation are maintained in their corresponding registers and audit records.
- Candidate overlaps must not be treated as confirmed duplicates without review of the governed object, responsibility and governance level.
- No area is deleted, merged, renamed or reclassified solely by virtue of this map.
- Completeness and deduplication of the consolidated catalogue remain subject to the final review across all ten groups.
- Group 3 is closed at the current review level; it should be reopened only if a substantive new governance gap, material scope change or conflicting responsibility is identified.

## 7. Governing principle

**Classify service-management subjects by their primary governance focus and level, preserve genuine differences in object and responsibility, and make cross-group relationships explicit without creating duplicate ownership.**
