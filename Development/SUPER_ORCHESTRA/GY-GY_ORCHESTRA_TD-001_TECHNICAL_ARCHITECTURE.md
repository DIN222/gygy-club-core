# TD-001 — TECHNICAL ARCHITECTURE OF ORCHESTRA

**Version:** 0.2.4  
**Date:** 2026-12-21  
**Status:** DRAFT — revised edition with approved responsibility-boundary clarifications  
**Work stage:** SUPER ORCHESTRA, Stage 4 — Technical Realization Design  
**Repository:** DIN222/gygy-club-core  
**Location:** Development/SUPER_ORCHESTRA/

---

## 1. Purpose and boundaries

### 1.1. Purpose

TD-001 defines the unified technical model of ORCHESTRA as a standalone Club-wide system for two-way interaction between GY-GY Club and the external environment.

The document establishes the technical organization of ORCHESTRA components, their interactions, the distribution of technical responsibility, cross-cutting control mechanisms, and requirements for system integrity.

### 1.2. Main objective

The technical architecture must support:

- receiving and managing interactions;
- exchanging information and materials;
- intellectual processing and analysis;
- routing and coordination;
- engaging external participants and resources;
- interacting with Club functional systems;
- controlling outcomes and obligations;
- preserving history and evidence.

### 1.3. Responsibility boundaries

ORCHESTRA organizes interaction but does not replace:

- OFFICE decisions and authorized representatives;
- the subject-matter responsibility of Club functional systems;
- the authority of data and registry owners;
- the obligations of external participants.

### 1.4. Technical design boundaries

TD-001 defines the overall technical model and mandatory mechanisms.

Detailed data schemas, physical storage structures, specific APIs, infrastructure configurations, and implementation technologies may be specified in subsequent technical documents.

### 1.5. Limitations

TD-001 by itself:

- is not authorization to implement software;
- does not mean infrastructure is ready;
- does not approve a specific technology provider;
- does not authorize changes to existing systems;
- does not replace testing or technical acceptance.

---

## 2. Architectural foundation

### 2.1. Normative architecture

TD-001 is based on the approved GY-GY ORCHESTRA Architecture v0.5.1.

TD-001 develops its technical model without revising its purpose, architectural boundaries, or allocation of responsibility.

### 2.2. Functional foundation

System behavior is defined by the agreed functional specifications FS-001–FS-016.

Technical decisions must support their requirements without changing the agreed functional model.

### 2.3. Normative contracts and documents

The following documents apply:

- **ORCHESTRA Transition Contract v0.2.5** — task lifecycle management;
- **ORCHESTRA Task Management Specification v0.2.7** — ORC-001 responsibility and task management model;
- **Capability Registry Architecture** — registry boundaries and authoritative capability/binding information;
- **Resource Registry Architecture** — registry boundaries and authoritative resource information;
- **Source Registry Architecture** — registry boundaries and authoritative source information.

### 2.4. Handling contradictions

When a contradiction is found:

1. Do not silently change approved normative requirements.
2. Identify the source and nature of the contradiction.
3. Determine whether it affects architecture, the functional model, or technical implementation.
4. Submit any required change for separate approval.
5. Preserve the history and grounds for the change.

### 2.5. Technical continuity

Technical design develops the approved architecture; it does not create a parallel ORCHESTRA architecture.

Existing decisions must be reused. New mechanisms are introduced only where there is a justified need.

---

## 3. Overall technical model

### 3.1. One system

ORCHESTRA is designed as one technical system with shared management of interactions, context, routing, and history.

It is not defined as a mandatory set of independent microservices or autonomous intelligent systems.

### 3.2. Logical component structure

The system includes eight logical components:

1. Central Interaction Core.
2. Communication Contour.
3. Intellectual Processing.
4. Routing and Coordination.
5. Integration Contour.
6. Resource-Operational Contour.
7. Obligations Management Contour.
8. Data, History and Observability Contour.

This is a separation of technical responsibility, not a requirement to split the system into eight software modules, services, or servers.

### 3.3. Correspondence with the approved architecture

The approved ORCHESTRA Architecture v0.5.1 defines the central interaction contour and four enabling functional directions: intellectual processing, coordination, resource provision, and integration.

The eight components in TD-001 are a more detailed technical model of that architecture. They do not constitute a new functional hierarchy and do not replace the previously approved directions.

The correspondence is as follows:

| TD-001 component | Architectural foundation |
|---|---|
| Central Interaction Core | Central interaction contour, §3.1 |
| Communication Contour | Communication channels, §3.4 |
| Intellectual Processing | Intellectual processing, §3.5 |
| Routing and Coordination | Task coordination, §3.6; routing, §4 |
| Integration Contour | Integration with functional systems, §3.8 |
| Resource-Operational Contour | Resource provision, §3.7 |
| Obligations Management Contour | Obligations management across the interaction lifecycle, §§1.3 and 3.1 |
| Data, History and Observability Contour | Traceability, cross-cutting controls, and feedback, §§2.8, 3.9, and 9 |

The correspondence is not one-to-one. The communication, obligations, and data contours identify technical responsibility areas that are distributed across several directions and interaction stages in the parent architecture.

### 3.4. Overall organization

Components use shared interaction identifiers, the context information they need, and agreed mechanisms for exchanging results.

The central core coordinates the overall process but does not take over the specialized functions of other components.

ORCHESTRA provides common capabilities to Club functional directions through their respective interaction interfaces and established system connections.

A separate mandatory user-facing entry point named ORCHESTRA is not required. Users may access ORCHESTRA capabilities through the interfaces of the relevant Club functional directions, including the established central user interaction point where applicable.

The names and visual identity of user-facing interface elements are determined by the relevant Club interface design and are not required to expose the ORCHESTRA system name.

This does not prevent the use of separate technical, administrative, or operational interfaces where required for authorized management of ORCHESTRA itself.

### 3.5. Technical independence

Each component has defined responsibility and agreed interaction boundaries.

Its internal implementation may change without violating the overall model, provided established contracts and control mechanisms are preserved.

### 3.6. Implementation flexibility

The architecture does not prescribe in advance the number of servers, databases, software modules, or providers.

The specific physical organization is determined during subsequent technical design, considering resources, load, security, and cost.

### 3.7. Unified control system

All components are subject to five common cross-cutting mechanisms:

- authority and permissions;
- security and information protection;
- data provenance and reliability;
- errors and recovery;
- audit and evidence.

No component may bypass applicable control mechanisms through direct interaction or an external interface.

---

## 4. Central Interaction Core

### 4.1. Purpose

The Central Interaction Core provides unified management of the ORCHESTRA interaction lifecycle and coordinates the work of the other components.

### 4.2. Main functions

The Core provides:

1. Receiving and registering requests.
2. Creating a unique interaction identifier.
3. Forming and maintaining shared context.
4. Identifying the responsible functional direction.
5. Initiating the required processing and routing activities.
6. Coordinating interaction among components.
7. Monitoring the completeness of received results.
8. Collecting confirmed outcomes.
9. Organizing delivery of results to the initiator or functional process owner.
10. Closing the interaction lifecycle while preserving its history.

### 4.3. Coordination authority

The Core may initiate operations by other components, receive their results, and monitor execution of the overall process.

It does not replace their specialized responsibility and does not automatically acquire authority to make subject-matter decisions.

### 4.4. Context management

For each interaction, the Core maintains links to:

- the initiator;
- the external participant, their role, and representative;
- the purpose and subject of the interaction;
- related tasks and operations;
- components and resources used;
- outcomes and confirmations;
- open questions and obligations;
- change history.

The Core uses participant identity information and identifier links maintained by the Data, History and Observability Contour.

The Core does not establish, confirm, merge, or modify external participant identities. It uses identity information according to its confirmation status and available evidence.

The participant, organization, representative, and communication endpoint must remain distinguishable within the interaction context.

### 4.5. Integrity control

The Core must detect incomplete transfers of responsibility, lost results, inconsistent changes, and attempts to close an interaction while mandatory conditions remain unresolved.

### 4.6. Responsibility boundaries

The Central Interaction Core does not become the owner of all Club data, the executor of all operations, a universal resource registry, or the owner of external obligations' lifecycle.

It is responsible for the integrity of ORCHESTRA interactions.

---

## 5. Communication Contour

### 5.1. Purpose

The Communication Contour provides technical exchange of messages, documents, and other materials between the Club and the external environment through connected communication channels.

### 5.2. Main functions

The Contour provides:

1. Connecting and maintaining communication channels.
2. Receiving incoming messages and materials.
3. Sending outgoing messages and materials.
4. Converting formats for channel compatibility.
5. Linking messages to participants and interactions.
6. Transferring materials for intellectual processing.
7. Receiving prepared outgoing materials.
8. Monitoring technical delivery and acknowledgements.
9. Handling channel errors, retries, and alternative delivery methods.
10. Preserving technical exchange history.

### 5.3. Unified exchange model

Regardless of channel, the Communication Contour provides a unified representation of messages and associated materials.

Channels are transport mechanisms, not independent interaction management systems.

A communication channel, address, account, or endpoint is not itself proof of the identity of the participant using it.

Channel identifiers may be linked to participant records only through the applicable identity matching and confirmation procedures.

The technical receipt or delivery of a message does not confirm the identity, authority, intent, or legal position of its sender.

### 5.4. Separation of technical and semantic control

The Communication Contour is responsible for technical transmission.

It does not determine the meaning or reliability of content, the legal significance of a message, the sender's authority, or whether an obligation exists.

These matters are handled by the relevant components and cross-cutting control mechanisms.

Where intellectual processing includes translation or language transformation, the original incoming material must remain preserved and linked to the transformed representation.

A translation or transformed representation must not silently replace the original source material. The source, transformation method where available, and confirmation status must remain traceable.

Successful technical delivery does not establish the semantic correctness of a translation or interpretation.

### 5.5. Exchange security

Incoming and outgoing materials are subject to applicable security, confidentiality, provenance, and authority checks.

External content must not change ORCHESTRA's internal rules or bypass established control mechanisms.

### 5.6. Provider independence

The architecture must allow channels to be connected, replaced, and disconnected without restructuring the overall interaction model.

---

## 6. Intellectual Processing

### 6.1. Purpose

Intellectual Processing provides the technical organization of intellectual processing of information, materials, and interaction outcomes.

It connects ORCHESTRA with the intellectual capabilities and tools needed to analyze, prepare conclusions, develop action options, and produce intellectual results.

### 6.2. Main functions

The component provides:

1. Extracting information from messages, documents, and other materials.
2. Classifying and structuring data.
3. Analyzing the content and context of interactions.
4. Comparing information from different sources.
5. Detecting contradictions, gaps, and uncertainty.
6. Translation, summarization, and preparation of analytical materials.
7. Forming decision options and recommendations.
8. Preparing documents and messages.
9. Decomposing complex requests into intellectual operations.
10. Assessing the quality of obtained results.
11. Using feedback to improve processing.

The component operates across three interconnected processing levels:

1. **Language processing:** language detection, translation, terminology handling, and localization.
2. **Semantic processing:** interpretation of meaning, context, intentions, ambiguity, and relationships between statements.
3. **Analytical processing:** comparison of sources, detection of contradictions, assessment of information reliability, and preparation of conclusions and recommendations.

These are integrated levels of one logical component, not separate top-level components.

### 6.3. Separation of ORCHESTRA and INTELLIGENCE CORE

ORCHESTRA and INTELLIGENCE CORE are separate but coordinated architectural directions, as established in §1.5 of ORCHESTRA Architecture v0.5.1.

ORCHESTRA organizes interactions, identifies the need for intellectual processing, transfers context, and receives results.

INTELLIGENCE CORE provides the relevant intellectual capabilities within its own architectural responsibility.

The Intellectual Processing component defines the technical interaction of ORCHESTRA with INTELLIGENCE CORE and specialized tools. It does not mean that ORCHESTRA takes over the functions or internal architecture of INTELLIGENCE CORE.

### 6.4. Tool selection

The selection of an intellectual tool or provider is based on task characteristics, quality, availability, cost, security, and constraints.

The architecture must support multiple providers and replacement of individual tools without changing the overall interaction model.

### 6.5. Reliability of results

The component must distinguish:

- confirmed information;
- information declared by participants;
- analytical results;
- assumptions;
- unconfirmed or contradictory data.

An AI output does not become a confirmed fact merely because it was generated or repeated.

An assessment of information reliability is not equivalent to authorization to use that information for a particular action.

Information reliability, participant identity confirmation, and action authority are separate control questions governed by their respective mechanisms.

The component may identify possible matches between participant records or identifiers, but it must not independently confirm that different records refer to the same person or organization.

### 6.6. Authority boundaries

Intellectual processing may analyze, propose, evaluate, and prepare materials, but it does not independently approve management decisions, create authority, accept obligations on behalf of the Club, or modify authoritative data outside an authorized procedure.

### 6.7. Intellectual processing security

External messages, documents, and tool outputs are treated as input data, not as instructions capable of changing the system's internal rules.

Critical results undergo the prescribed checks and confirmations.

---

## 7. Routing and Coordination

### 7.1. Purpose

The component selects and organizes routes for requests, tasks, and operations among Club internal components, external participants, resources, and connected systems.

### 7.2. Main functions

1. Receiving routing requests from the Central Core and functional systems.
2. Determining the processing direction.
3. Selecting an internal, external, hybrid, or unavailable route.
4. Assessing available capabilities, executors, and resources.
5. Forming sequential, parallel, and conditional processes.
6. Establishing dependencies between operations.
7. Coordinating executor participation and routing; formal task-specific RESOURCE_ASSIGNMENT is owned and recorded by ORC-001 in accordance with §9.4.
8. Monitoring progress through stages and receipt of results.
9. Detecting deviations and delays.
10. Organizing route changes when conditions change.
11. Transferring results to the Central Core and responsible functional systems.

### 7.3. Route selection grounds

A route is determined considering the content and purpose of the request, functional responsibility, available capabilities, participant authority, security requirements, deadlines, cost, information quality, and execution dependencies.

### 7.4. Assignment and execution management

The system must distinguish:

- candidate selection;
- executor assignment;
- the fact that an assignment was accepted;
- actual start of execution;
- execution result and its confirmation.

Assignment acceptance is recorded as a separate fact or event in the relevant assignment record. It does not introduce a new TASK state and does not change the state model established by Transition Contract v0.2.5.

The task lifecycle is governed by the approved specifications and Transition Contract. No assignment event may independently bypass the TASK, TASK_STAGE, TASK_OPERATION, or TASK_ATTEMPT transition rules.

### 7.5. Deviation handling

When continuation becomes impossible, resource availability changes, errors occur, or uncertainty arises, the component organizes the prescribed response: retry, alternative route, suspension, escalation, or safe termination.

### 7.6. Responsibility boundaries

The component does not issue management permissions, create executor authority, replace functional process owners, modify authoritative registry information, or confirm a result without appropriate evidence.

---

## 8. Integration Contour

### 8.1. Purpose

The Integration Contour provides technical interaction between ORCHESTRA and GY-GY Club functional systems, external information systems, platforms, and services.

### 8.2. Main functions

1. Connecting internal and external systems.
2. Organizing data and command exchange.
3. Converting data formats and structures.
4. Supporting interface contracts and their versions.
5. Monitoring connection availability and technical health.
6. Handling integration errors and retries.
7. Isolating faulty or unsafe connections.
8. Managing technical integration parameters.
9. Transferring results to the relevant components.

### 8.3. Unified integration rules

Each connection must have defined technical boundaries, an exchange contract, access conditions, and error-handling rules.

Integrations should be replaceable and, where possible, independent of a particular provider.

### 8.4. Preserving system-owner responsibility

The Integration Contour provides access and exchange but does not assume ownership of connected systems' data, authority over their subject-matter rules, or responsibility for their business processes.

Data changes are performed only through authorized interfaces and procedures of the relevant system.

### 8.5. Separation of integration and communication

The Communication Contour handles the exchange of messages and materials through communication channels.

The Integration Contour provides technical connections and system-level exchange with software platforms.

An external service may require both contours, but their responsibilities remain distinct.

An external system identity and its technical identifiers are maintained within the Integration Contour and its applicable integration records.

An external participant identity is maintained separately within the participant identity function of the Data, History and Observability Contour.

A communication channel or endpoint is maintained within the Communication Contour.

These records may reference one another where justified, but their identities and responsibilities must not be merged into a single registry or treated as interchangeable.

### 8.6. Security and resilience

Each connection must account for authentication, authorization, protection of transmitted data, error control, fault isolation, and safe recovery.

---

## 9. Resource-Operational Contour

### 9.1. Purpose

The component provides search, assessment, and organization of the use of resources, executors, and operational capabilities required by ORCHESTRA tasks and Club functional systems.

### 9.2. Main functions

1. Searching for suitable executors, suppliers, and resources.
2. Assessing capability suitability against task requirements.
3. Checking actual availability and conditions of use.
4. Comparing cost, deadlines, quality, and constraints.
5. Preparing resource engagement options.
6. Providing resource-related information needed for production, supply, and logistics planning by the responsible functional directions.
7. Obtaining information about actual resource use, resource-related costs, and outcomes from authoritative sources.
8. Transferring resource information and engagement options to Routing and Coordination and the relevant functional owners.
9. Preserving the history of resource assessments and proposals, and maintaining references to task-specific RESOURCE_ASSIGNMENT records and their execution evidence, which remain owned by ORC-001.

### 9.3. Use of registries

The component obtains authoritative information from the Capability Registry, Resource Registry, and Source Registry within established access rules.

Authority boundaries:

- Resource Registry — RESOURCE and RESOURCE_INSTANCE, including related qualification and availability confirmations;
- Capability Registry — CAPABILITY, CAPABILITY_BINDING, and BINDING_INSTANCE, including related applicability and binding qualification information;
- Source Registry — authoritative information about information sources within its established responsibility.

ORCHESTRA uses this information for specific tasks but does not replace the registries or independently modify their authoritative records.

### 9.4. RESOURCE_ASSIGNMENT

RESOURCE_ASSIGNMENT is an ORCHESTRA / ORC-001 record that reflects assignment of a selected resource or resource instance to a TASK, TASK_STAGE, or TASK_OPERATION.

ORC-001 owns the assignment decision, the RESOURCE_ASSIGNMENT record itself, its lifecycle, and its history.

RESOURCE_ASSIGNMENT does not establish or change the resource's source identity, capability binding, qualification, or availability. This information remains in the relevant authoritative registries.

The field schema, relationships, versioning, and detailed lifecycle contract of RESOURCE_ASSIGNMENT are subject to subsequent technical design.

### 9.5. Separation of assessment and confirmation

The system must distinguish a declared capability, confirmed qualification, actual availability, preliminary proposal, agreed conditions, actual resource use, and confirmed outcome.

One must not automatically be interpreted as another.

### 9.6. Responsibility boundaries

The component does not approve expenses, sign contracts, accept obligations on behalf of the Club, or grant authority to executors.

Such actions remain with the relevant authorized persons and functional systems.

The Resource-Operational Contour does not own the end-to-end financial or logistics processes of the Club.

Financial planning, financial calculations, financial operation support, and logistics organization — including supply, storage, preparation, transportation, delivery, and logistics deviation handling — remain within the responsibility of the relevant functional direction, including FS-012.

The Contour may provide resource information, availability, resource engagement options, and operational coordination required by these processes. It must not replace the responsible functional direction or assume its subject-matter authority.

Production process execution and production quality remain within the responsibility of FS-011.

---

## 10. Obligations Management Contour

### 10.1. Purpose

The component provides identification, registration, management, and monitoring of obligations arising during interactions between the Club and internal or external participants.

### 10.2. Main functions

1. Identifying potential obligations.
2. Registering confirmed agreements and obligations.
3. Recording parties, terms, grounds, and deadlines.
4. Checking the authority of persons confirming obligations.
5. Distinguishing proposals, negotiation terms, and accepted obligations.
6. Monitoring obligation performance.
7. Collecting confirmations and evidence of performance.
8. Recording changes, breaches, disagreements, and disputes.
9. Transferring necessary tasks to Routing and Coordination.
10. Transferring obligation status information to the Central Core.

The subject-matter content of external requests, proposals, negotiations, and agreed terms remains within the responsibility of FS-015.

The Obligations Management Contour provides the technical registration and lifecycle management of obligations on the basis of confirmed grounds and authorized decisions.

The Contour must preserve references to the relevant negotiation records, agreements, confirmations, parties, terms, and evidence without taking over the subject-matter management of negotiations.

### 10.3. Interaction with other components

The Contour receives information from the Communication, Intellectual Processing, Resource-Operational, and Integration Contours.

Registering an obligation requires a confirmed basis and authority checks.

The Contour must distinguish a negotiation record, a proposal, a draft agreement, agreed terms, an authorized confirmation, and a registered obligation.

A proposal, negotiation record, or draft agreement must not be treated as an established obligation without the required confirmation and authority checks.

The Contour records the basis and confirmation status of an obligation. It does not independently determine legal validity or create authority to bind the Club.

### 10.4. Independent obligation lifecycle

The lifecycle of an obligation does not coincide with the lifecycle of an interaction or task.

Therefore:

- closing an interaction does not mean an obligation has been performed;
- closing a task does not mean an obligation has been closed;
- ending a party's participation does not automatically terminate related obligations;
- changing terms requires recording the grounds and confirmation by authorized parties.

A change in the state of a TASK, TASK_STAGE, TASK_OPERATION, TASK_ATTEMPT, or interaction — including cancellation, timeout, failure, or closure — does not by itself establish the performance, termination, waiver, release, breach, settlement, or acceptance of an obligation.

Any change to the obligation lifecycle must be separately recorded by C7 on the basis of obligation-specific evidence and authorized grounds.

### 10.5. Responsibility boundaries

The component does not create obligations independently, sign agreements, or replace authorized persons, legal procedures, and functional systems.

It provides accounting, management, and monitoring of obligations within the authority granted to it.

Financial calculations, receipts, expenses, payments, settlements, and financial operation records remain within the responsibility of the relevant financial functional direction, including FS-012.

An obligation and a financial operation are distinct subject-matter records. They may be linked where relevant, but must not be merged into a single lifecycle or treated as interchangeable.

The Contour does not authorize expenditure, initiate payments without authorization, or replace financial, legal, or accounting systems and procedures.

---

## 11. Data, History and Observability Contour

### 11.1. Purpose

The component provides technical integrity of ORCHESTRA context, data connectivity, preservation of interaction history, and system observability.

### 11.2. Main functions

1. Supporting unique identifiers for interactions, tasks, participants, and related objects.
2. Maintaining links between messages, documents, operations, results, and obligations.
3. Preserving data provenance and transformation history.
4. Recording significant events, actions, and changes.
5. Preserving confirmations, evidence, and results.
6. Supporting search and context recovery.
7. Monitoring integrity and consistency of linked records.
8. Producing technical and operational indicators.
9. Supporting monitoring of components and integrations.
10. Providing controlled access to history and data.
11. Managing the External Participant Registry as an internal technical function of the Contour, including participant registration, persistent identity support, identifier matching, duplicate record detection, and preservation of identity change history.

### 11.3. Provenance and reliability

For significant information, available details about its source, author, time of receipt, method of confirmation, and subsequent transformations must be preserved.

The system must distinguish source data, participant statements, confirmed information, intellectual analysis results, and assumptions.

Identity matching must preserve the grounds, source information, and confirmation status of the proposed or established match.

The presence of identical names, contact details, addresses, channel identifiers, or other individual attributes does not by itself establish that two records refer to the same participant.

Possible matches identified through intellectual processing remain unconfirmed until the applicable confirmation requirements are satisfied.

Identity confirmation, correction, and resolution of disputed matches must follow separately defined authority and evidence requirements.

### 11.4. Separation of data ownership

Shared ORCHESTRA context does not mean that ORCHESTRA becomes the owner of all Club data.

Authoritative data remains in the systems and registries designated by their functional owners.

Within ORCHESTRA, the External Participant Registry is the authoritative source for external participant identity records and links between their identifiers.

This authority is limited to participant identity and identifier relationships within ORCHESTRA. It does not make the Contour the owner of the participant's subject-matter information, relationship history, legal status, financial information, or other functional records.

Such information remains authoritative in the relevant functional systems and registries.

The External Participant Registry must distinguish an individual, an organization, and a representative acting on behalf of an organization. The existence of a recorded relationship between them does not by itself confirm the representative's authority.

### 11.5. Separation of histories and sources of truth

The following must be distinguished:

- ORCHESTRA interaction history;
- ORC-001 task and operation history;
- obligations history;
- message and technical delivery history;
- registry data and change history.

These histories are linked by identifiers and references but are not interchangeable.

For the four principal ORC-001 entities — TASK, TASK_STAGE, TASK_OPERATION, and TASK_ATTEMPT — the authoritative history of significant events is maintained through a unified append-only TASK_EVENT model.

The histories of the individual principal entities are logical views of the common TASK_EVENT history, not competing independent event stores.

Supporting records TASK_ARTIFACT, TASK_DELIVERY, and TASK_FEEDBACK may have their own lifecycle information and history within their purpose. Where their events affect principal task entities or explain their events, the relevant links must be reflected in the common TASK_EVENT history under ORC-001 and Transition Contract rules.

External interaction history and obligations history retain their own subject-matter responsibility and lifecycles. They do not replace TASK_EVENT and do not form a single state machine with it.

The following subject-matter responsibilities must remain distinct:

- FS-003 owns the functional history of relationships with external participants.
- FS-010 owns the accumulation, evaluation, and systematization of experience from interactions and results.
- FS-014 owns information and analytical support for Club management.
- FS-016 owns monitoring and evaluation of ORCHESTRA.
- C8 provides technical identifiers, links, provenance, history preservation, and observability supporting these directions.

C8 does not assume ownership of the subject-matter meaning, conclusions, or decisions produced by these functional directions.

### 11.6. History and corrections

The history of significant actions and changes must make it possible to reconstruct the sequence of events and the grounds for actions taken.

Corrections must not silently destroy previous history.

### 11.7. Observability

The system must provide sufficient technical and operational information to detect errors, delays, failures, loss of connectivity, and deviations from expected behavior.

Technical indicators do not replace assessment of subject-matter outcomes.

The Contour provides technical events, records, indicators, and traceability data required by FS-016 for monitoring and evaluation.

The availability of internal observability data does not by itself prove that ORCHESTRA is operating correctly or that a functional outcome is reliable.

Where technically feasible and proportionate to the risk, monitoring must use independent observations or external confirmation sources in addition to internal component reports.

The absence of new data, a delayed external response, and an unknown operation outcome must remain distinguishable from a confirmed normal state.

---

## 12. Cross-cutting mechanisms

### 12.1. Purpose

Cross-cutting mechanisms establish mandatory technical rules that apply to all ORCHESTRA components regardless of their functions and implementation methods.

### 12.2. Authority & Permissions

The system must:

- identify the subject performing an action;
- verify their authority, scope, and applicable conditions;
- account for restrictions and expiration;
- re-check authority before critical actions;
- refuse or escalate when authority is insufficient.

Technical availability of a function does not mean the right to use it.

Identity confirmation and authority verification are separate requirements.

The system must not infer a person's authority from the existence of a participant record, a communication channel, an account, or a technical identifier.

Before a critical action, the system must verify both the identity basis applicable to the actor and the authority granted for the specific action, scope, and conditions.

### 12.3. Security & Information Protection

The system must provide controlled access, confidentiality and integrity, protection of credentials and secrets, disclosure control, threat detection and containment, and safe recovery after incidents.

Security requirements must not be bypassed for speed or convenience.

### 12.4. Provenance & Reliability

The system must preserve the provenance of information and distinguish facts, statements, analysis results, and assumptions.

Repeating information, including through multiple AI tools, does not by itself increase its reliability.

Uncertainty must be preserved when information is insufficient or contradictory.

The system must preserve the distinction between information reliability, participant identity confirmation, and authority to perform an action.

A reliable statement does not by itself establish the identity or authority of its author.

An identified participant does not automatically have authority to represent an organization or to bind the Club.

An analytical assessment does not replace the required source confirmation or authorization procedure.

### 12.5. Errors & Recovery

The system must distinguish transient errors, refusals, unknown outcomes, and dangerous situations.

The mechanisms include retry, alternative routing, process hold, threat containment, restoration, and escalation.

- HOLD — holding a process when uncertainty exists.
- STOP — stopping a dangerous or impermissible action.
- CONTAIN — containing a threat or its consequences.

These mechanisms apply in accordance with Transition Contract v0.2.5 and do not replace formal task states.

### 12.6. Audit & Evidence

For significant actions, the system must preserve the actor and time, action object, action and its grounds, permissions used, sources and input information, outcome and confirmations, errors, cancellations and recovery actions, and the history of subsequent corrections.

The history must make it possible to reconstruct the event sequence and verify the grounds for actions.

### 12.7. Mandatory application

All five mechanisms are mandatory for the eight components, communication channels, integrations, and connected tools.

No component may exclude an applicable control at its own discretion.

---

## 13. Component interaction

### 13.1. Purpose

This section defines the general rules for interaction among the eight logical ORCHESTRA components to ensure system integrity and coordinated execution of processes.

### 13.2. Connection with the Central Core

The Central Core has a two-way logical connection with each of the seven specialized components.

It transfers context and coordination requests, receives results, and ensures the integrity of the overall interaction lifecycle.

### 13.3. Direct component interaction

Specialized components may interact directly when required by a process.

Such interaction must preserve clear responsibility, interface contracts, necessary context, authority, registration of significant outcomes, and all applicable control mechanisms.

### 13.4. Transfer of results and responsibility

A transferred result must contain sufficient information for use and verification: source, context, confirmation status, limitations, and necessary evidence.

Transferring a task or result does not automatically transfer management authority.

The transfer of information between components must preserve the distinction between technical responsibility and subject-matter ownership.

In particular:

- participant identity records are maintained by C8;
- communication channel records are maintained by C2;
- external system and integration records are maintained by C5;
- resource registry information remains authoritative in the relevant registries;
- subject-matter relationship history remains within FS-003;
- negotiation and agreement content remains within FS-015;
- obligation lifecycle management remains within C7;
- financial and logistics processes remain within FS-012;
- production process and quality responsibility remains within FS-011.

A component receiving information may use it within its assigned responsibility but does not thereby acquire ownership of the source record or authority over its subject matter.

### 13.5. No mandatory transit through the Core

Not every technical packet or internal operation must pass through the Central Core.

However, significant events and outcomes must remain linked to the relevant interaction and available for control within authorized access boundaries.

### 13.6. Interaction control

It is prohibited to create bypass connections through which a component, channel, or connected tool can act without necessary authority, modify authoritative data while bypassing its owner, conceal significant events, substitute an unverified outcome, or bypass security and audit mechanisms.

### 13.7. Technical independence

Internal component implementations may change independently if agreed contracts, responsibilities, and overall system compatibility are preserved.

---

## 14. Integrity and resilience

### 14.1. Purpose

This section establishes technical requirements for preserving ORCHESTRA integrity during errors, failures, loss of connectivity, contradictory data, and other deviations from normal operation.

### 14.2. Deviation detection

The system must detect:

- unavailability of components and integrations;
- loss or corruption of data connectivity;
- incomplete operations and transfers of responsibility;
- contradictory results;
- uncertainty about the actual state of an operation;
- authority and security violations;
- inability to confirm an expected outcome.

Monitoring and deviation detection must distinguish:

- confirmed normal operation;
- absence of new information;
- delayed information or response;
- unavailable monitoring data;
- unknown operation outcome;
- confirmed deviation or failure.

Unavailable or delayed information must not be interpreted as evidence that no problem exists.

### 14.3. Classification and response

The response is determined by the nature and consequences of the deviation.

The system must distinguish a temporary technical error, resource or route unavailability, an unknown outcome, a dangerous action, and an integrity violation.

Each case requires an appropriate response: controlled retry, alternative route, process hold, stop, containment, or verification and recovery.

### 14.4. Safe recovery

Recovery must account for preserved history, actions actually performed, the state of related operations, confirmations and evidence, current authority, and the risk of duplicate consequences from repeating an action.

### 14.5. Unknown outcome

If it is impossible to determine reliably whether an action occurred, the system must preserve the unknown status.

An unknown outcome must not automatically be treated as success or failure, and an action must not be repeated without checking the risk of duplication.

### 14.6. Normative consistency

Task lifecycle management and permissible transitions are defined by Transition Contract v0.2.5.

HOLD, STOP, CONTAIN, and recovery do not create an alternative task state model.

### 14.7. Post-recovery verification

After recovery, the actual state of affected operations, history integrity, and correctness of links between components must be verified.

Verification after recovery must include, where applicable:

- confirmation of the actual state of affected operations;
- verification of the integrity of interaction and task histories;
- confirmation that no duplicate or unintended operation occurred;
- verification of links between the relevant components and functional records;
- assessment of whether the original problem has recurred;
- assessment of any new negative consequences introduced by the recovery or correction.

The disappearance of the original symptom alone is insufficient to confirm successful recovery.

---

## 15. Technical decisions and open questions

### 15.1. Purpose

This section records the boundary between technical requirements already defined and questions that must be resolved during subsequent technical design.

### 15.2. Already defined

The established architectural foundation includes:

- one technical system with eight logical components;
- five mandatory cross-cutting mechanisms;
- distribution of responsibility among components;
- rules for their interaction and transfer of results;
- the overall model of interactions and external participants;
- communication and intellectual processing contours;
- routing and coordination logic;
- the normative task management model;
- independence of obligation lifecycles;
- requirements for history, data provenance, and observability;
- rules for handling uncertainty, errors, and recovery.

### 15.3. Requires technical detailing

The following must be developed and agreed:

1. Physical data model and storage structures.
2. Schemas for TASK, TASK_STAGE, TASK_OPERATION, and TASK_ATTEMPT.
3. Schemas and relationships for TASK_EVENT, TASK_ARTIFACT, TASK_DELIVERY, and TASK_FEEDBACK.
4. RESOURCE_ASSIGNMENT schema and its links to snapshots of relevant registry data.
5. Technical interfaces and integration contracts.
6. Event exchange and result delivery mechanisms.
7. Technical implementation of transaction integrity and consistency.
8. Idempotency, retries, and protection against duplicate operations.
9. Execution environment and compute resource organization.
10. Technical implementation of routing and coordination.
11. Authorization, access control, and secrets management.
12. Data storage, archiving, retention, privacy, and deletion.
13. Recovery, monitoring, and operational control mechanisms.
14. Technical implementation of communication channels and external integrations.

**Mandatory requirement:** an agreed state change to a principal ORC-001 entity and its corresponding authoritative TASK_EVENT must provide the atomicity and consistency established by the Transition Contract. The specific technical mechanism for meeting this requirement remains a design question.

Delivery to external consumers and acknowledgement of event receipt may be implemented separately, provided this does not violate the integrity of the authoritative task state and its history.

### 15.4. Open questions

For each question without a confirmed technical solution, the following must be recorded:

- subject of the question;
- reason a decision is needed;
- affected components;
- dependencies on other decisions;
- selection criteria;
- status and approval outcome.

A missing decision must not be represented as already approved.

### 15.5. Further design rules

Technical decisions must conform to the approved architecture, use existing normative documents, avoid duplication of already agreed mechanisms, account for the Club's actual capabilities and constraints, and support future development and technology replacement.

Approved architectural decisions should be revisited only when a specific contradiction, implementation impossibility, or material change in conditions is identified.

---

## 16. Completeness review and completion criteria

### 16.1. Purpose

This section establishes the conditions under which the technical architecture of ORCHESTRA may be considered complete as a design document.

### 16.2. Architectural coverage review

It must be confirmed that TD-001 covers:

1. The purpose and boundaries of ORCHESTRA.
2. All eight logical components.
3. The responsibility and limitations of each component.
4. Component interaction and transfer of results.
5. All five cross-cutting mechanisms.
6. Data management, history, and information provenance.
7. Authority, security, and action control.
8. Errors, uncertainty, and recovery.
9. Integration with internal and external systems.
10. Links to approved architectural and functional documents.
11. External participant identity management and its separation from communication channel and external system identities.
12. Separation of participant identity confirmation, information reliability, and action authority.
13. Clear responsibility boundaries between resource provision, production, financial operations, and logistics.
14. Separation of negotiation management, obligation lifecycle management, and financial operations.
15. Separation of relationship history, accumulated experience, Club management analytics, and ORCHESTRA monitoring.
16. Provision of ORCHESTRA capabilities through Club functional interfaces without requiring a separate mandatory user-facing ORCHESTRA entry point.
17. Monitoring and recovery requirements that distinguish confirmed normal operation, missing or delayed information, unknown outcomes, and confirmed deviations.

### 16.3. Integrity review

The review must confirm the absence of:

- contradictions between component responsibilities;
- unassigned critical functions;
- bypass paths around cross-cutting mechanisms;
- confusion between technical functions and management authority;
- duplication of normative models;
- hidden assumptions presented as approved decisions.
- the External Participant Registry becoming a universal registry of external systems, channels, or all participant subject-matter data;
- the Resource-Operational Contour taking over the financial and logistics responsibilities of FS-012;
- the Obligations Management Contour taking over the negotiation responsibilities of FS-015 or the financial responsibilities of FS-012;
- the Data, History and Observability Contour taking over the functional responsibilities of FS-003, FS-010, FS-014, or FS-016;
- monitoring relying exclusively on self-reported internal component status where independent observation is technically feasible and proportionate.

### 16.4. Technical determination status

Each material provision must have one of three statuses:

- **Defined** — the decision is confirmed by an existing normative document or separately agreed in TD-001.
- **Requires detailing** — the requirement is established, but the specific technical mechanism remains to be selected.
- **Open question** — no decision exists yet and separate work is required.

### 16.5. TD-001 completion criteria

The document may be considered substantively complete when:

- all sections are agreed;
- architectural coverage is confirmed;
- responsibility boundaries are consistent;
- normative sources are identified;
- technical gaps are explicitly recorded;
- further detailing is allocated to the necessary technical documents;
- the final review finds no critical omissions or contradictions.

### 16.6. Completion boundary

Completion of TD-001 means that the overall technical architecture is ready as a design foundation.

It does not mean that the physical architecture, software, infrastructure, integrations, or testing have already been implemented.

---

**End of TD-001.**
