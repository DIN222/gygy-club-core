# GY-GY CLUB — COMMON DATA ARCHITECTURE

**Document:** `GY-GY_CLUB_COMMON_DATA_ARCHITECTURE.md`  
**Version:** Draft 0.1  
**Status:** Architectural principles — for review  
**Scope:** GY-GY Club — all current and future functional systems

---

# 1. PURPOSE & ARCHITECTURAL SCOPE

> **Editorial status:** Newly prepared section, previously approved by the user in principle and by its 1.1–1.9 structure. The exact previously approved wording was not present in the retrievable source files; this text is a reconstructed working copy and must not be mistaken for a verbatim recovery.

## 1.1. Document Purpose

This document defines the common data architecture of GY-GY Club. It establishes shared logical entities, identifiers, relationships, ownership boundaries, lifecycle principles, and cross-system data rules required for the club's current and future locations, functional systems, and Launch Complexes.

It provides a common architectural foundation so that independently developed parts of the club can exchange and reference data consistently without creating incompatible parallel structures.

## 1.2. Architectural Mission

The mission of the Common Data Architecture is to ensure that GY-GY Club operates as one coherent digital ecosystem while allowing its individual functional systems to retain their own responsibilities and workflows.

The architecture must support continuity, traceability, controlled collaboration, protection of participant data, preservation of creative work, and gradual expansion of the club.

## 1.3. Scope of Application

The architecture applies across all current and future GY-GY Club locations, interfaces, functional systems, shared services, and Launch Complexes.

It governs common data concepts and relationships wherever they are relevant. It does not require every system to use identical internal workflows or physical storage structures.

## 1.4. Systems Covered by the Architecture

The architecture must accommodate, among other systems:
- the common GY-GY Club interface and identity mechanisms;
- PRINT CORE and creative production workflows;
- CHAT CORE and participant communication;
- ATELIER and product-related workflows;
- De-Stress Studio and its attractions;
- galleries, collections, and publication areas;
- Personal Space, including MY ARCHIVE and BOOKMARKS;
- OFFICE and its operational, administrative, financial, and production domains;
- future locations, services, and Launch Complexes.

The list is extensible and does not replace the dedicated architecture of each functional system.

## 1.5. Common Infrastructure and Functional Domains

The architecture distinguishes common club-wide data mechanisms from functional-domain data.

Common mechanisms include shared identity references, project and content identities, digital asset management, version history, provenance, rights and permissions, collections and publications, personal data references, and activity/event relationships.

Functional systems remain responsible for their own domain entities and authoritative workflows while reusing common mechanisms wherever applicable.

## 1.6. Logical Architecture and Physical Implementation

This document defines a logical architecture. A logical entity or relationship does not automatically correspond to a separate database table, storage bucket, API, or software module.

Physical implementation must be designed only after the logical model, ownership, access, lifecycle, compatibility, and migration requirements have been reviewed and approved.

No database schema changes, SQL migrations, Storage changes, repository modifications, or production changes are authorized by this document at the architectural review stage.

## 1.7. Relationship with Existing Systems

The Common Data Architecture must account for the existing GY-GY Club implementation, including current identifiers, tables, files, storage objects, application modules, triggers, workflows, and user-facing functionality.

Existing functionality must not be discarded merely because a new logical model has been defined. Current structures must be inspected, mapped, and reconciled through a controlled and reversible process before any migration is approved.

## 1.8. Architectural Boundaries

The Common Data Architecture defines shared data responsibilities and the rules governing relationships between systems. It does not replace the dedicated functional specifications, interface designs, business policies, rights framework, security audit, or OFFICE architecture.

It must not turn every functional record into a universal club-wide object, duplicate domain-specific systems, or grant autonomous authority to AI components. Critical operational and administrative decisions remain subject to defined human authority and approval.

## 1.9. Document Status and Evolution

This document is a Draft 0.1 architectural baseline for review. Its logical requirements and unresolved questions must be examined before physical implementation.

The architecture may evolve as new Launch Complexes and functional systems are introduced. Changes must be documented, versioned, and reviewed for their effect on existing systems, data relationships, permissions, and historical records.

---



# 2. CORE DESIGN PRINCIPLES

## 2.1. Unified Club Data Architecture

GY-GY Club must operate on a common data architecture shared by all functional systems, locations and Launch Complexes.

The architecture provides common rules for:
- identification of club participants;
- ownership and authorship;
- projects and content objects;
- digital assets and files;
- versions and revision history;
- provenance and content relationships;
- rights, permissions and consent;
- collections and publications;
- personal archives and bookmarks;
- activity records and history;
- access control and data protection.

Individual systems may introduce their own domain-specific entities and data structures, but must use common club mechanisms wherever those mechanisms already exist.

No functional system should independently create a parallel implementation of a common architectural service without an explicit architectural decision.

## 2.2. Logical Entities vs. Physical Database Structures

The architecture first defines logical entities, their responsibilities, relationships and lifecycle rules.

A logical entity does not necessarily correspond to one physical database table.

The eventual database implementation may use:
- separate tables;
- linking tables;
- structured metadata;
- database views;
- server-side functions;
- storage objects;
- other appropriate technical structures.

Physical implementation must follow the approved logical model, not determine it accidentally.

Table creation and SQL migrations must not begin until the relevant logical entities, relationships, ownership rules and access requirements have been reviewed.

## 2.3. Unified Club Identity

All systems must rely on a common club identity model.

The architecture must distinguish:
- authentication identity;
- internal club participant identity;
- public profile;
- Passport or other existing club identification references;
- roles and permissions.

Authentication proves that a user has signed in. It does not automatically establish their role, authority or permission to perform a particular operation.

Existing Supabase Auth, Passport references and current application authentication must be reconciled into a consistent identity model.

A public profile is not a substitute for an internal identity record.

## 2.4. Ownership, Authorship and Uploading Are Different

The following concepts must remain separate:

- **Owner** — the person or entity that owns or controls a particular object within the club's data model.
- **Author / Creator** — the person or persons who created the original work or a particular contribution.
- **Uploader** — the person who submitted a file or material to the club.
- **Publisher** — the person or system that made an object publicly available.
- **Rights Holder** — the person or entity holding relevant rights.
- **Custodian** — the system or organization responsible for storing and maintaining the data.

These roles may belong to the same person, but this must never be assumed automatically.

Uploading a file does not establish authorship or ownership.

Publication does not transfer ownership to the club.

Storage by GY-GY Club does not, by itself, grant the club permission to use the material.

## 2.5. Projects, Content Objects, Assets and Versions Are Separate Entities

The architecture must distinguish four fundamental concepts:

**Project**  
A working environment or organized creative activity. A project may contain multiple content objects and associated resources.

**Content Object**  
A meaningful item of content: a print design, text, image composition, discussion contribution or another independently identifiable piece of work.

**Digital Asset**  
A physical digital resource: an image file, document, audio file, video, font or other stored resource.

**Content Version**  
A distinct recorded state of a content object at a particular point in its development.

One project may contain many content objects.

One content object may reference several digital assets.

One content object may have multiple versions.

One digital asset may be referenced by more than one content object when permitted by the relevant rights and access rules.

These concepts must not be collapsed into one universal record or table.

## 2.6. Preservation of Originals and Version History

Original works and recorded versions must be protected from accidental or uncontrolled overwriting.

The architecture must support:
- preservation of original uploaded material;
- creation of new versions;
- identification of the current working version;
- comparison between versions;
- restoration of earlier versions;
- preservation of relationships between original and derivative works;
- recording of relevant changes and their authors.

A working draft may change during editing.

A recorded version must remain identifiable as a historical state and must not silently become a different work.

Deleting or replacing a working file must not automatically destroy the original or its historical record.

## 2.7. Provenance and Content Lineage

The architecture must preserve the origin and development history of content.

It must be possible to establish, where applicable:
- who created the original;
- who uploaded it;
- where it came from;
- whether it was created independently or derived from another work;
- which original work it relates to;
- who made subsequent modifications;
- which versions and assets belong to the development chain.

Provenance is not the same as a legal permission.

A recorded source or attribution does not automatically establish the right to reproduce, modify, publish or manufacture a work.

The detailed policy belongs to the separate **GY-GY RIGHTS & CONTENT USAGE FRAMEWORK** in the Common Architecture document. This Data Architecture must implement and reference that framework rather than duplicate or redefine it.

## 2.8. Rights and Permissions Are Independent of Storage

The architecture must distinguish the existence of a digital object from the permissions associated with its use.

Different operations may require different permissions:
- viewing;
- downloading;
- editing;
- creating derivative works;
- publishing;
- transferring to a club collection;
- commercial use;
- production and manufacture.

Permission for one operation must not be interpreted as permission for all others.

The system must be able to record the relevant rights, permissions, restrictions, consent and changes to those permissions.

The detailed legal and operational rules are governed by the existing Rights & Content Usage Framework.

## 2.9. Separation of Personal, Club and System Data

The architecture must distinguish three broad data domains.

**Personal data**
- personal projects and drafts;
- personal works;
- My Archive;
- Bookmarks;
- individual preferences and settings;
- private user activity where applicable.

**Club data**
- published club materials;
- shared collections;
- club projects;
- materials explicitly transferred to club collections;
- shared discussions and other community content.

**System and operational data**
- technical records;
- access and security events;
- system configuration;
- processing records;
- operational and administrative information.

These domains may be technically connected, but their ownership, visibility, access and retention rules must remain explicit.

A personal work must not become club property or public content merely because it was created or stored using club infrastructure.

## 2.10. Collections and Publications Are Different

A collection is an organized grouping of content objects.

A publication is an act or state of making an object available to a defined audience.

Membership in a collection does not automatically mean public availability.

Publication does not necessarily mean transfer to a club collection.

The architecture must support different visibility and access states, including private, restricted, shared and public, subject to the applicable rights and permissions.

## 2.11. Common Infrastructure and Functional Domains

The common data architecture provides reusable mechanisms.

Functional systems remain responsible for their own subject areas.

Examples:

- PRINT CORE — creative projects, print designs and their workflows;
- CHAT CORE — conversations, messages and discussion structures;
- ATELIER — products, configurations, orders and production-related workflows;
- DE-STRESS STUDIO — its local activities and interactions;
- OFFICE — administrative, financial, procurement and operational processes.

These systems must connect to common entities through explicit references and relationships.

Common infrastructure must not absorb every functional process into a single universal data model.

Functional systems must not duplicate common infrastructure.

## 2.12. Orders, Financial Records and Production Processes

An order, a financial entry and a production task are different business entities.

They may be connected, but they must not be treated as interchangeable.

The future architecture must distinguish:
- order lifecycle;
- payment and financial records;
- product and configuration data;
- inventory and material movements;
- production tasks and batches;
- delivery and fulfilment records.

The current `income_entries` implementation and existing production triggers must be preserved until a verified replacement and migration path exist.

The detailed business model will be developed in coordination with OFFICE architecture.

## 2.13. Security and Access Control by Design

Access control must be part of the data architecture from the beginning.

The system must not rely solely on interface visibility or client-side checks.

Access decisions must be enforced at the appropriate database and server-side levels.

The architecture must provide for:
- authenticated identity;
- role-based and permission-based access;
- ownership checks;
- restricted personal data;
- controlled administrative operations;
- protection of private projects and files;
- appropriate Storage access policies;
- auditable privileged operations.

The current database and code require a separate, detailed security and RLS audit before private user projects and expanded participant functionality are introduced.

## 2.14. Preservation and Controlled Migration

Existing functionality must not be removed merely because a new architectural model has been designed.

Migration must be incremental and verifiable.

Each transition must include:
1. identification of existing dependencies;
2. definition of the replacement model;
3. compatibility planning;
4. data migration or mapping;
5. functional testing;
6. verification of access and security rules;
7. confirmation that dependent systems continue to work;
8. controlled retirement of obsolete structures.

Existing triggers, functions, Storage objects and application dependencies must be understood before modification.

## 2.15. Extensibility

The common data architecture must support the addition of:
- new locations;
- new Launch Complexes;
- new functional systems;
- new content types;
- new forms of digital assets;
- new commercial and community activities.

Adding a new system should not require rebuilding the club's identity, ownership, rights, versioning or asset-management foundations.

The architecture must allow growth without uncontrolled duplication of common data and services.

## 2.16. AI and Automated Processing

AI may assist with:
- classification;
- search and discovery;
- translation;
- recommendations;
- similarity detection;
- content analysis;
- forecasting;
- identification of possible rights or provenance issues.

AI-generated assessments must not automatically become final legal decisions, ownership decisions or unrestricted operational permissions.

Critical decisions affecting rights, financial operations, access and club management must remain subject to defined human authority and approval.

AI processing must not silently overwrite original user content or historical records.

---

**End of Section 2 — Core Design Principles**

**Review status:** Proposed for approval.  
**Implementation status:** No database changes authorized by this document.

# 3. COMMON DATA ARCHITECTURE LAYERS

## 3.1. Architectural Overview

The GY-GY Club Common Data Architecture is organized into interconnected logical layers.

Each layer has a defined responsibility and provides data structures and relationships used by other layers.

The layers are not independent databases and do not necessarily correspond to separate schemas or physical database modules.

They form one coordinated club-wide data model.

The architecture consists of the following layers:

1. CLUB IDENTITY LAYER
2. OWNERSHIP & PARTICIPATION LAYER
3. PROJECT & CONTENT LAYER
4. DIGITAL ASSET LAYER
5. VERSION & HISTORY LAYER
6. PROVENANCE & RELATIONSHIP LAYER
7. RIGHTS & PERMISSIONS LAYER
8. COLLECTION & PUBLICATION LAYER
9. PERSONAL SPACE LAYER
10. ACTIVITY & EVENT LAYER
11. FUNCTIONAL DOMAIN LAYER
12. OPERATIONAL & ADMINISTRATIVE DATA LAYER

## 3.2. CLUB IDENTITY LAYER

**Purpose:** Establish a consistent identity reference for every participant and authorized system actor.

Logical entities:
- CLUB USER
- USER PROFILE
- AUTHENTICATION REFERENCE
- CLUB IDENTITY REFERENCE
- PASSPORT REFERENCE

Responsibilities:
- connect authenticated accounts with internal club identities;
- maintain stable participant references;
- distinguish internal identity from public profile information;
- provide identity references to all functional systems;
- support future identity changes and account lifecycle management.

This layer must reconcile existing Supabase Auth and Passport implementations.

It must not duplicate authentication credentials or create competing identity systems.

## 3.3. OWNERSHIP & PARTICIPATION LAYER

**Purpose:** Record who owns, controls, creates, contributes to or participates in a particular object or activity.

Logical entities and relationships:
- OWNERSHIP RECORD
- PARTICIPATION RECORD
- CONTRIBUTOR RELATION
- RESPONSIBILITY ASSIGNMENT

Responsibilities:
- identify the owner of a project or personal object;
- associate authors and contributors with content;
- record participation in collaborative projects;
- distinguish ownership from authorship and uploading;
- support shared projects and multiple contributors;
- provide explicit references for access decisions.

Ownership must not be inferred merely from the person who uploaded a file or created a database record.

## 3.4. PROJECT & CONTENT LAYER

**Purpose:** Represent the meaningful work and organized creative activities taking place throughout GY-GY Club.

Logical entities:
- CLUB PROJECT
- CONTENT OBJECT
- CONTENT TYPE
- CONTENT METADATA
- PROJECT MEMBERSHIP
- CONTENT RELATION

Examples of content objects:
- print design;
- illustration;
- graphic composition;
- text;
- chat message;
- article;
- creative contribution;
- other independently identifiable club content.

Responsibilities:
- organize creative work into projects;
- identify individual content objects;
- maintain relationships between projects and their contents;
- provide a common reference model for different functional systems;
- allow new content types without redesigning the entire architecture.

A content object may exist independently of a project.

A project may contain multiple objects, including objects of different types.

## 3.5. DIGITAL ASSET LAYER

**Purpose:** Manage actual digital resources independently of the content objects that use them.

Logical entities:
- DIGITAL ASSET
- ASSET METADATA
- ASSET STORAGE LOCATION
- ASSET FORMAT
- ASSET RELATION
- ASSET DERIVATIVE
- ASSET PROCESSING RECORD

Examples:
- original uploaded image;
- optimized image;
- thumbnail;
- print-ready file;
- audio file;
- video;
- document;
- font;
- generated preview.

Responsibilities:
- manage storage references;
- record file format, size and technical properties;
- support multiple representations of one asset;
- manage optimized and preview versions;
- support replacement and lifecycle management;
- provide shared asset access to all club systems.

The physical storage of a file must not determine its ownership, authorship or usage rights.

The common IMAGE MANAGEMENT and SOUND SYSTEM mechanisms must use this layer rather than maintaining isolated resource catalogs.

## 3.6. VERSION & HISTORY LAYER

**Purpose:** Preserve the development history of content and its associated resources.

Logical entities:
- CONTENT VERSION
- VERSION ASSET REFERENCE
- VERSION AUTHORSHIP
- VERSION CHANGE RECORD
- RESTORATION RECORD

Responsibilities:
- record distinct states of content;
- associate files and metadata with a particular version;
- identify the current working version;
- preserve earlier versions;
- support comparison and restoration;
- maintain links between original and derivative versions.

Version history must be independent of temporary browser state, session storage or local-only application data.

## 3.7. PROVENANCE & RELATIONSHIP LAYER

**Purpose:** Record the origin, development and relationships of content throughout the club.

Logical entities:
- PROVENANCE RECORD
- SOURCE REFERENCE
- DERIVATION RELATION
- ATTRIBUTION RECORD
- CONTENT LINEAGE
- EXTERNAL REFERENCE

Responsibilities:
- record original sources;
- link derivative works to their source materials;
- identify creators and contributors;
- preserve the development chain;
- record relevant external references;
- support investigation of content origins.

This layer describes the history and relationships of content.

It does not independently decide whether a particular use is legally permitted.

## 3.8. RIGHTS & PERMISSIONS LAYER

**Purpose:** Provide a common data foundation for recording and enforcing permissions relating to content and resources.

Logical entities:
- RIGHTS GRANT
- RIGHTS HOLDER REFERENCE
- PERMISSION RECORD
- CONSENT RECORD
- RESTRICTION RECORD
- RIGHTS EVENT

Responsibilities:
- associate rights and permissions with relevant objects;
- distinguish different permitted operations;
- record applicable restrictions;
- preserve permission history;
- support withdrawal and changes of permission;
- provide access and usage decisions to functional systems.

The governing policy is defined by the existing GY-GY RIGHTS & CONTENT USAGE FRAMEWORK.

This layer implements the data requirements of that framework.

## 3.9. COLLECTION & PUBLICATION LAYER

**Purpose:** Organize content into collections and manage its availability to different audiences.

Logical entities:
- COLLECTION
- COLLECTION MEMBERSHIP
- PUBLICATION
- PUBLICATION VERSION REFERENCE
- VISIBILITY STATE
- PUBLICATION EVENT

Responsibilities:
- organize personal and club collections;
- support curated and thematic collections;
- distinguish collection membership from publication;
- manage public and restricted availability;
- preserve references to the version being published;
- support withdrawal and replacement of publications without destroying the underlying work.

Examples:
- THE PRINT GALLERY;
- club collections;
- personal collections;
- thematic exhibitions;
- published articles and creative works.

## 3.10. PERSONAL SPACE LAYER

**Purpose:** Provide common personal data functions across the club.

Logical entities:
- USER ARCHIVE ITEM
- USER BOOKMARK
- PERSONAL COLLECTION
- PERSONAL ITEM REFERENCE
- PERSONAL PREFERENCE

Responsibilities:
- preserve a participant's own works and materials;
- allow saving references to their own or other participants' content;
- support return to previously saved materials;
- provide consistent personal space functionality across locations;
- preserve personal organization independently of individual functional systems.

MY ARCHIVE and BOOKMARKS are separate user-facing tools.

They may share technical infrastructure, but their purposes and records must remain distinct.

## 3.11. ACTIVITY & EVENT LAYER

**Purpose:** Record relevant events in the lifecycle and operation of club data.

Logical entities:
- ACTIVITY EVENT
- CONTENT EVENT
- ACCESS EVENT
- RIGHTS EVENT REFERENCE
- SYSTEM EVENT
- AUDIT RECORD

Responsibilities:
- record relevant creation, modification and publication events;
- maintain operational history;
- support audit and troubleshooting;
- provide event references to connected systems;
- support future activity feeds and reporting.

Not every technical event must become a permanent business record.

Retention, privacy and access rules must be defined according to event type.

## 3.12. FUNCTIONAL DOMAIN LAYER

**Purpose:** Represent the subject-specific data required by individual club systems.

Each functional system owns its domain model and workflows while using the common layers above.

Examples:

**PRINT CORE**
- print-specific creative settings;
- editing workspace state;
- print composition parameters;
- print-specific production preparation data.

**CHAT CORE**
- conversations;
- messages;
- replies;
- discussion membership;
- moderation records.

**ATELIER**
- products;
- product configurations;
- sizes and colors;
- manufacturing specifications;
- order-related data.

**DE-STRESS STUDIO**
- local activity state;
- attraction-specific interactions;
- local creative tools and their parameters.

**OFFICE**
- procurement;
- supplier management;
- inventory;
- financial records;
- production management;
- operational administration.

Functional entities must reference common entities where appropriate.

They must not create duplicate identity, asset, version, rights or personal-space mechanisms.

## 3.13. OPERATIONAL & ADMINISTRATIVE DATA LAYER

**Purpose:** Support the management and operation of the club itself.

This layer includes:
- administrative configuration;
- operational settings;
- system integration references;
- processing status;
- workflow state;
- administrative records;
- internal service configuration.

It must remain distinct from user-created content and from financial records.

OFFICE is a major consumer and manager of operational data, but not every operational record should be stored in a single universal OFFICE table.

## 3.14. Cross-Layer Relationships

The layers are connected through explicit references.

A typical creative-work lifecycle may involve:

1. A CLUB USER creates or participates in a CLUB PROJECT.
2. The project contains a CONTENT OBJECT.
3. The content object references one or more DIGITAL ASSETS.
4. The content object develops through CONTENT VERSIONS.
5. PROVENANCE records identify sources and derivation relationships.
6. RIGHTS & PERMISSIONS determine permitted operations.
7. The content may become part of a COLLECTION.
8. A particular version may be made available through a PUBLICATION.
9. The participant may save the work or a reference to it in MY ARCHIVE or BOOKMARKS.
10. Relevant lifecycle events are recorded by the ACTIVITY & EVENT layer.

This lifecycle is illustrative, not mandatory for every type of content.

For example, a chat message may not require a creative project, a collection or a print-production workflow.

## 3.15. Common Architecture and Functional Ownership

The following responsibility boundary must be maintained:

| Responsibility | Architectural ownership |
|---|---|
| Club identity references | Common |
| Ownership and participation references | Common |
| Projects and generic content objects | Common |
| Digital assets and storage references | Common |
| Versioning and history | Common |
| Provenance and lineage | Common |
| Rights and permissions | Common |
| Collections and publications | Common |
| My Archive and Bookmarks | Common |
| Generic activity and audit mechanisms | Common |
| Print-specific editing data | PRINT CORE |
| Conversation and message structures | CHAT CORE |
| Product and manufacturing configuration | ATELIER |
| Attraction-specific interactions | DE-STRESS STUDIO |
| Financial, procurement and production workflows | OFFICE |

The table defines logical responsibility, not mandatory physical database ownership or deployment boundaries.

## 3.16. Architectural Implementation Rule

Before creating a new data structure, every functional system must determine:

1. Does the required entity already exist in the common architecture?
2. Can the existing common entity be referenced?
3. Is the requirement genuinely specific to the functional system?
4. Does the proposed structure duplicate an existing responsibility?
5. Does the proposed structure introduce new ownership, access or retention requirements?

Only after these questions have been answered should a new logical entity or physical database structure be introduced.

---

**End of Section 3 — Common Data Architecture Layers**

**Review status:** Proposed for approval.  
**Implementation status:** Logical architecture only. No database changes authorized.

# 4. CLUB IDENTITY & USER REFERENCES

## 4.1. Purpose

The purpose of the CLUB IDENTITY architecture is to establish one consistent participant identity model for the entire GY-GY Club ecosystem.

Every functional system must be able to identify the same participant using a stable club-wide identity reference.

The architecture must support:
- authentication;
- internal participant identification;
- public profiles;
- Passport integration;
- ownership and authorship references;
- participation in club activities;
- role and permission assignment;
- account lifecycle management;
- future identity-related services.

The identity model must work across all current and future club systems.

## 4.2. Fundamental Identity Components

The architecture distinguishes the following components.

### A. AUTHENTICATION IDENTITY

**Purpose:** Establish that a person has successfully authenticated.

The existing Supabase Auth system provides authentication functionality.

It is responsible for:
- account authentication;
- session management;
- authentication credentials;
- authentication-related security mechanisms.

The authentication identity is a technical account reference.

It is not, by itself, the complete GY-GY Club participant identity.

The architecture must not duplicate passwords or authentication credentials in public application tables.

### B. CLUB USER

**Purpose:** Represent a participant as an internal entity within GY-GY Club.

CLUB USER is the central participant reference used by the common data architecture.

It provides a stable internal identity for:
- ownership;
- authorship;
- content creation;
- project participation;
- personal archives;
- bookmarks;
- conversations;
- publications;
- club activities;
- administrative and operational relationships.

A CLUB USER must remain identifiable independently of changes to public profile information.

A CLUB USER is logically distinct from the authentication account, even if the initial implementation establishes a one-to-one relationship between them.

The architecture must allow future account recovery, authentication changes and controlled identity lifecycle operations without rewriting every content reference.

### C. USER PROFILE

**Purpose:** Represent the participant's profile information.

The profile may contain:
- display name;
- avatar;
- biography;
- public presentation settings;
- selected language;
- other profile information approved for use.

Profile information may change without changing the underlying CLUB USER identity.

Public profile visibility must be controlled separately from authentication and internal identity.

Private account and security information must not be exposed through public profile records.

### D. PASSPORT REFERENCE

**Purpose:** Preserve compatibility with the existing GY-GY Passport implementation and its participant references.

The current system contains Passport-related identifiers used by existing functionality, including the print likes mechanism.

The architecture must establish an explicit mapping between existing Passport references and the new CLUB USER identity.

Passport must not remain an independent competing participant identity system.

Until the mapping is verified, existing Passport references must be preserved.

### E. SYSTEM ACTOR

**Purpose:** Identify a system or automated process acting within the club.

Not every action is performed directly by a human participant.

The architecture must distinguish:
- human participant;
- authorized administrator;
- employee or operational actor;
- automated system process;
- AI-assisted process.

System actors must not be represented as ordinary participants merely to satisfy a database reference.

Where an action is performed automatically, the event must identify the responsible system actor and, where applicable, the human who authorized it.

## 4.3. Identity Relationship Model

The intended logical relationship is:

**AUTHENTICATION ACCOUNT → CLUB USER → USER PROFILE**

Additional references connect:
- PASSPORT → CLUB USER;
- CLUB USER → OWNERSHIP RECORDS;
- CLUB USER → AUTHORSHIP RECORDS;
- CLUB USER → PARTICIPATION RECORDS;
- CLUB USER → PERSONAL SPACE;
- CLUB USER → ROLE AND PERMISSION ASSIGNMENTS.

SYSTEM ACTORS are maintained as a separate identity category and may be associated with relevant automated operations.

This model defines logical relationships, not a final physical schema.

## 4.4. Stable Club User Identifier

Each CLUB USER must have a unique, stable internal identifier.

Requirements:
- it must not depend on display name;
- it must not depend on email address;
- it must not change when a profile is edited;
- it must not be reused for another participant;
- it must be suitable for references across all club systems.

All new common data structures must use the agreed CLUB USER reference rather than creating local participant identifiers.

Existing identifiers may be retained as compatibility references during migration.

## 4.5. Identity and Public Visibility

The internal existence of a CLUB USER does not automatically imply public visibility.

The architecture must support:
- private participant identity;
- public profile;
- restricted profile;
- pseudonymous participation where permitted;
- hidden or limited public presence.

A participant must not be forced to publish personal profile information merely to use a club service.

Public display names and avatars are presentation data, not primary identity keys.

## 4.6. Roles and Permissions

Identity and authorization are separate concerns.

A CLUB USER identifies the participant.

A role or permission determines what that participant may do.

The architecture must support:
- club-wide roles;
- system-specific roles;
- administrative roles;
- operational responsibilities;
- resource-specific permissions;
- temporary or limited authorization where necessary.

A participant may have different responsibilities in different systems.

For example, an Atelier operator does not automatically receive unrestricted access to personal projects, private conversations or financial administration.

Authentication alone must never be treated as proof of administrative authority.

The detailed authorization model belongs to the common access-control architecture and must be implemented through appropriate database and server-side enforcement.

## 4.7. Ownership and Identity References

All common ownership and authorship relationships must refer to CLUB USER or an explicitly defined SYSTEM ACTOR.

The following must remain distinguishable:
- owner;
- original author;
- contributor;
- uploader;
- publisher;
- rights holder;
- approving person;
- acting system.

One participant may hold several of these roles simultaneously.

The architecture must preserve the actual role associated with each relationship.

## 4.8. Account Lifecycle

The identity model must support the complete participant lifecycle.

Possible states include:
- pending;
- active;
- restricted;
- suspended;
- deactivated;
- deletion requested;
- archived or retained under an applicable policy.

These are proposed logical states, not a final status list.

Account deactivation or authentication removal must not automatically destroy:
- historical authorship;
- valid financial records;
- completed orders;
- production history;
- legal evidence;
- content relationships that must be retained.

The treatment of personal information and deletion requests must follow applicable legal obligations and the club's retention policies.

The architecture must distinguish account closure, removal of authentication access, anonymization and deletion of eligible personal data.

## 4.9. Compatibility with Existing Systems

The current implementation must be treated as a migration starting point.

Known existing components include:
- Supabase Auth;
- Passport-related participant references;
- `club_prints.from_user_id`;
- `club_prints.from_user_name`;
- `print_likes.passport_id`;
- `core/auth.js`;
- existing client-side authentication checks.

These structures must not be assumed to represent the final identity model.

A compatibility mapping must be established before existing references are replaced.

In particular:

1. Existing `from_user_id` values must be examined and classified.
2. Passport identifiers must be mapped to verified CLUB USER records where possible.
3. Historical records with missing or unknown identity must remain valid.
4. Display names must not be used as a substitute for stable identifiers.
5. Existing authentication behavior must be preserved until a verified replacement is operational.
6. Access-control changes must be coordinated with the separate security and RLS audit.

## 4.10. Migration Principles

The migration to CLUB USER must be incremental.

Recommended sequence:

1. Inventory existing authentication and Passport identifiers.
2. Establish the identity mapping rules.
3. Define the CLUB USER logical model.
4. Create the approved compatibility mapping.
5. Verify existing participant references.
6. Connect new common data structures to CLUB USER.
7. Migrate individual functional systems in controlled stages.
8. Verify ownership, authorship and access behavior.
9. Retire obsolete local identity references only when no active dependency remains.

No existing identifier should be deleted merely because a new identifier has been introduced.

## 4.11. Open Architectural Questions

The following issues require further investigation before physical implementation:

- Does the existing Passport provide a permanent participant identifier or only an application-level identifier?
- Can one participant have more than one authentication account?
- How should account merging and recovery be handled?
- Which profile attributes are public, private or restricted?
- Which existing records contain missing, duplicated or unknown participant references?
- What is the required relationship between CLUB USER and existing administrative staff records?
- Which operations require a human actor, a system actor or both?
- What retention and anonymization rules apply to deactivated accounts?

These questions must be resolved before finalizing the database schema.

---

**End of Section 4 — Club Identity & User References**

**Review status:** Proposed for approval.  
**Implementation status:** Logical architecture only. No database changes authorized.

# 5. PROJECTS & CONTENT OBJECTS

## 5.1. Purpose and Scope

This section defines the common logical model for projects and content objects created, managed, transferred, displayed, discussed, or used throughout GY-GY Club.

The model must support creative work, communication, publications, products, production preparation, and future functional systems without forcing all of them into one universal content structure.

It defines common identities and relationships. It does not prescribe the internal editor, interface, workflow, or physical database schema of PRINT CORE, CHAT CORE, ATELIER, De-Stress Studio, OFFICE, or other functional systems.

## 5.2. CLUB PROJECT and CONTENT OBJECT Are Different Entities

A **CLUB PROJECT** is an organized working context in which one or more participants create, collect, develop, discuss, or prepare related materials.

A **CONTENT OBJECT** is an independently identifiable item of work or content that may exist inside or outside a project.

Examples of CONTENT OBJECTs include:
- a print design;
- an illustration or graphic composition;
- a text or article;
- a chat message or discussion contribution;
- a De-Stress Studio creative result;
- a product design or design specification;
- a published creative work;
- another independently identifiable contribution.

A project may contain multiple content objects of different types. A content object may exist without belonging to a project. A content object may be associated with more than one project where the relationship is explicit and permitted.

A project is not itself a file, a single image, a publication, an order, or a production record.

## 5.3. Stable Identity and Reference Requirements

Each CLUB PROJECT and CONTENT OBJECT must have a stable logical identity independent of its title, displayed text, current location, storage path, URL, or user-interface position.

The identity must remain usable when:
- the title or description changes;
- the object moves between club locations;
- its publication state changes;
- its files are replaced or optimized;
- a new version is created;
- the object is transferred to another functional system;
- its author, owner, or participants change according to an authorized process.

References between systems must use stable identifiers or an approved mapping mechanism. A display name, file path, temporary URL, or browser-session value must not be treated as a durable identity.

## 5.4. Project and Content Relationships

The architecture must represent relationships explicitly rather than infer them from folder structure, page location, upload order, or naming conventions.

Relevant logical relationships may include:
- project contains content object;
- project references another project;
- content object derives from another content object;
- content object is a component of another object;
- content object is a response to or continuation of another object;
- content object is associated with a collection or publication;
- content object uses one or more digital assets;
- content object has one or more versions;
- content object is transferred to or consumed by a functional system.

The relationship type, direction, participating object identities, and relevant history must be clear. A relationship must not silently imply ownership, permission, or transfer of rights.

## 5.5. Content Categories and Extensibility

The common model must support multiple content categories without requiring a redesign whenever a new club activity is introduced.

The initial categories include creative, textual, conversational, informational, product-related, and operationally referenced content. Individual systems may define more precise domain-specific subtypes.

A category identifies the nature of an object; it does not determine its owner, author, publication status, access rights, or storage location.

New content types must be introduced through explicit classification and compatibility rules. They must reuse common identity, asset, version, provenance, rights, and publication mechanisms where applicable.

## 5.6. Lifecycle of Projects and Content Objects

Projects and content objects must have explicit lifecycle states appropriate to their function.

A general lifecycle may include:
- created;
- in progress;
- saved or retained as a working item;
- submitted for review;
- approved;
- published or made available;
- archived;
- withdrawn or discontinued.

Not every object must pass through every state. Functional systems may define additional states, but their meaning and transitions must remain documented.

Lifecycle state is not the same as access permission, publication visibility, ownership, or legal status. A withdrawn publication does not automatically mean that the underlying content object or its history should be deleted.

## 5.7. Ownership, Authorship, Participation, and Responsibility

The model must keep separate references for:
- the owner or controlling party;
- the original author or creator;
- contributors and collaborators;
- the uploader or submitter;
- the publisher;
- the current custodian;
- the actual rights holder where known;
- a person or system responsible for a workflow step.

These roles may refer to the same participant, but must not be conflated or inferred from one another.

Collaborative projects must support multiple contributors and distinguish the project owner from the authorship of individual content objects or contributions. Changes in membership must not erase historical attribution.

## 5.8. Collaboration and Membership

A project may have participants with different responsibilities and permissions. Membership must be represented explicitly and must be capable of changing over time.

The logical model should support roles such as owner, collaborator, contributor, reviewer, moderator, or invited participant where relevant. These are conceptual role categories; the final authorization policy and role catalogue belong to the access-control architecture.

Removing a participant from a project must not automatically delete their contributions or rewrite historical authorship. The effect on access, editing, and continued use must be governed by the applicable permissions and rights rules.

## 5.9. Derivatives, Components, and Related Works

A content object may be derived from, adapted from, translated from, assembled from, or otherwise related to another content object.

The architecture must preserve explicit links between source and derivative objects. It must distinguish a new independent work from a new version of an existing work and from a technical derivative such as a resized preview.

Examples include:
- a new print composition based on an earlier design;
- a translated text;
- a collage assembled from several source objects;
- a product adaptation of a creative design;
- a published presentation derived from a working project.

Derivation does not automatically transfer ownership or grant permission to reuse source material. Relevant provenance and rights records must be consulted.

## 5.10. Structured State and Domain-Specific Data

A project or content object may have structured state beyond its descriptive metadata. Examples include editing parameters, layout settings, selected options, workflow status, technical specifications, or other data required to reopen or continue work.

The common architecture defines how such state is identified, associated with its object, versioned where necessary, and referenced across systems. It does not require every functional system to store its internal working state in one universal format.

Domain-specific state must remain owned by the functional system responsible for it. Shared references must be stable and documented. Temporary interface state must not be mistaken for a durable project record.

## 5.11. Functional System Integration

The common project/content model must support controlled integration with the club's functional systems:

**PRINT CORE** — creates and edits print projects and content objects, preserves their identity, authorship, versions, assets, and provenance, and prepares approved works for collection or production workflows.

**CHAT CORE** — manages conversations, messages, replies, and discussion structures. Messages remain identifiable content records and may reference projects or other content without becoming the project itself.

**ATELIER** — receives an explicitly selected design or project reference and the required approved version, assets, technical parameters, provenance, and permissions for product or production work. Transfer must not make ATELIER the owner of the source work or allow it to overwrite the original.

**De-Stress Studio** — creates and manages attraction-specific interactions and creative results. A result that is retained, shared, transferred, or published must receive an appropriate content identity and preserve its source context where applicable.

**OFFICE** — references project and content identities when needed for orders, production, inventory, procurement, financial, or administrative workflows. OFFICE records remain separate domain records and must not be substituted for the creative content object.

Integration must use explicit references and documented transfer rules. A system must not create a parallel identity for a common object without an approved mapping.

## 5.12. Orders, Financial Records, and Production Records Are Separate

A project or content object may be referenced by an order, payment-related record, production task, inventory movement, or other operational transaction. These records have different purposes, ownership, lifecycle, and audit requirements.

The architecture must distinguish at least:
- the creative source or CONTENT OBJECT;
- the specific CONTENT VERSION selected for use;
- the commercial ORDER;
- the FINANCIAL RECORD or transaction;
- the PRODUCTION TASK or manufacturing record;
- the INVENTORY or stock movement.

An order is not a content object. A payment is not a publication event. A production record is not a version of the design. Each domain must retain its own authoritative records and connect them through explicit references.

## 5.13. Existing Implementation Compatibility and Preservation

The logical model must account for existing GY-GY implementation and preserve working functionality during any future transition.

Known compatibility references include:
- the existing `club_prints` content/print records;
- `print_likes.print_id` references;
- `embroidery_products.design_id` references;
- `gallery_events` and related historical activity references;
- existing application code and workflows that read or display these records.

These structures must be inspected and mapped before any migration is proposed. Existing identifiers and relationships must not be discarded merely because a new logical model uses different terminology.

Historical references must continue to resolve or be migrated through a verified compatibility mechanism. No database changes, SQL migrations, repository edits, trigger changes, or deletion of existing records are authorized by this architectural section.

---

# 6. DIGITAL ASSET MANAGEMENT

## 6.1. Purpose and Scope

This section defines the common logical architecture for digital resources used throughout GY-GY Club. It covers images, audio, video, documents, fonts, print-ready files, previews, generated files, and other digital resources.

The objective is to provide shared asset identity, metadata, storage references, lifecycle, access, and relationship rules across club locations and functional systems. It does not prescribe a final storage provider, bucket layout, database schema, or image/audio processing implementation.

## 6.2. DIGITAL ASSET, CONTENT OBJECT, and STORAGE OBJECT

These three concepts must remain distinct.

**CONTENT OBJECT** represents the meaningful work or item of content.

**DIGITAL ASSET** represents a managed digital resource associated with a content object or system function. It has its own identity, metadata, technical characteristics, and lifecycle.

**STORAGE OBJECT** represents the physical stored instance or provider-specific object through which the bytes are retained and retrieved.

A content object may use several digital assets. A digital asset may have one or more stored representations. A storage object is not, by itself, proof of authorship, ownership, provenance, or permission.

Changing a storage provider or storage path must not change the logical identity of the content object or digital asset.

## 6.3. Stable Asset Identity

Each managed digital asset must have a stable logical identifier independent of its filename, URL, bucket, storage path, or temporary browser reference.

The identifier must support replacement of a physical file, creation of derivatives, migration between storage locations, and use by more than one authorized club system without creating ambiguity about which asset is referenced.

Provider-specific identifiers and paths may be retained as storage metadata, but must not become the only durable identity used by the club.

## 6.4. Asset Metadata

The common model should support metadata needed to identify, retrieve, process, secure, and manage an asset.

Depending on asset type, metadata may include:
- stable asset identity;
- original filename and display name;
- media type and format;
- file size and technical dimensions or duration;
- creation and upload timestamps;
- uploader and source reference;
- associated content object and version;
- storage provider and storage-object reference;
- checksum or integrity reference where implemented;
- processing status;
- derivative/source relationships;
- access classification and retention state.

Metadata must distinguish facts supplied by the user, facts detected by processing, and values generated by the system. Unknown metadata must remain unknown rather than being fabricated.

## 6.5. Originals, Derivatives, and Variants

The architecture must distinguish original assets from derived resources and presentation variants.

Examples include:
- original uploaded image;
- optimized image;
- thumbnail;
- preview;
- cropped or resized variant;
- print-ready export;
- converted audio format;
- video preview;
- document preview;
- generated composite.

A derivative must retain a relationship to its source asset and, where relevant, the content version from which it was produced. Processing a derivative must not silently replace or destroy the original.

A variant created for display or performance optimization must not be mistaken for the authoritative production file unless it has been explicitly approved for that purpose.

## 6.6. Asset-to-Content Relationships

Digital assets must be linked to the content objects and versions that use them through explicit relationships.

The relationship should make clear whether an asset is an original source, working resource, embedded component, preview, export, production file, attachment, or other defined role.

One content object may reference multiple assets. One asset may be reused by multiple content objects only where the relevant rights, permissions, and access rules allow it.

Removing a relationship must not automatically delete the underlying asset if it remains referenced elsewhere or must be retained for history, audit, or legal reasons.

## 6.7. Common IMAGE MANAGEMENT

Image resources must be managed through a common club-wide mechanism rather than independent, incompatible image catalogues inside each location.

The shared mechanism should support:
- image identity and metadata;
- original and derivative relationships;
- previews and responsive variants;
- format and dimension information;
- access and visibility rules;
- controlled replacement;
- references from content objects and versions;
- integration with galleries, profiles, interfaces, Atelier, De-Stress Studio, and other authorized locations.

Individual systems may define image presentation and editing behavior, but should use the common asset identity and lifecycle mechanisms.

## 6.8. Common SOUND SYSTEM

Audio resources must use the same common asset-management principles while retaining audio-specific metadata and processing requirements.

The model should support sound effects, interface sounds, ambient soundscapes, music or other authorized audio resources, including language or location variants where applicable.

Audio resources must have identifiable sources, formats, durations, versions, and usage references where available. Systems may control playback and user preferences, but should not create isolated, untraceable copies of shared audio resources.

## 6.9. Storage References and Provider Independence

The architecture must separate the logical asset catalogue from the physical storage provider and its object paths.

A storage reference may identify a provider, bucket or container, object key, region or other provider-specific information as appropriate. These details belong to the storage layer and must not be treated as the asset's permanent public identity.

The model must allow future relocation or replacement of storage infrastructure without breaking content references, provided that mappings and access policies are migrated and verified.

## 6.10. Storage Security and Access

Storage access must be governed by the common identity, ownership, rights, and permission models.

The system must distinguish public resources, private user resources, restricted project assets, internal operational resources, and other access classes as required.

A hidden URL or an interface-level visibility check is not sufficient protection for private assets. Access to protected storage objects must be enforced through appropriate backend and storage policies.

The architecture requires a separate detailed SECURITY & RLS AUDIT before expanded private-user storage and cross-user collaboration are treated as production-ready.

## 6.11. Upload and Processing Lifecycle

The asset lifecycle should account for the stages relevant to a particular workflow, such as:
- selection or creation;
- upload or ingestion;
- validation;
- security and format checks;
- metadata extraction;
- processing or conversion;
- derivative generation;
- association with a content object/version;
- availability for authorized use;
- replacement, archival, or deletion review.

A partially uploaded or failed resource must not be represented as a successfully available asset. Processing status and failure state should be distinguishable from the asset's content identity.

## 6.12. Validation, Integrity, and Reliability

The architecture should provide for validation appropriate to asset type, including file type, size, expected structure, integrity, and processing outcome.

Where checksums or equivalent integrity controls are implemented, they should help detect accidental corruption or unexpected replacement. Validation must not be confused with rights verification: a technically valid file may still lack permission for publication or commercial use.

## 6.13. Replacement, Retention, and Deletion

Replacing an asset must preserve the identity and history needed to determine which resource was used by a particular content version, publication, order, or production task.

Deletion must be dependency-aware. Before a stored resource is removed, the system must check whether it is referenced by:
- another content object;
- a previous content version;
- a published item or collection;
- a product or production task;
- an order or other operational record;
- a provenance or audit record;
- another authorized system.

Where history, legal, operational, or rights requirements demand retention, the asset may need to be archived, restricted, or detached from active use rather than physically deleted.

No automatic deletion of user work or historical assets may occur merely because a display feed, gallery, or list has reached a configured item limit.

## 6.14. Asset Catalogue and Discovery

The common architecture should support a searchable and maintainable catalogue of managed assets, with filtering and retrieval appropriate to authorized roles and use cases.

The catalogue may support classification, tags, source, type, status, usage context, and relationships. It must not expose private asset metadata or content to unauthorized participants.

A catalogue entry is a management reference, not a substitute for the underlying content object or rights record.

## 6.15. Functional System Integration

PRINT CORE, CHAT CORE, ATELIER, De-Stress Studio, OFFICE, galleries, and shared interface components should reference common digital assets through stable identifiers and documented access rules.

A functional system may create, process, or display assets within its domain, but must not create an untracked duplicate catalogue for resources that belong to the common asset layer.

Production workflows must identify the exact approved asset and content version used. A preview or temporary working file must not silently become the production source.

## 6.16. Existing Storage and Application Compatibility

The design must account for existing Supabase Storage and current application references, including the known buckets:
- `club-prints`;
- `store-items`.

It must also account for existing `club_prints` records and current code paths, including:
- `core/clubBase.js`;
- `modules/toAtelier.js`;
- image references used by De-Stress Studio and Atelier;
- existing upload, preview, and display flows.

These references are compatibility inputs to be inspected and mapped. They are not instructions to rename buckets, move files, change policies, or migrate records immediately.

## 6.17. Temporary Handoffs and Persistent Asset References

Current `sessionStorage` and Data URL-based handoffs may be useful for temporary transfer between pages or modules, but they are not a durable asset-management architecture.

A temporary handoff does not reliably provide stable identity, long-term continuity, provenance, version history, permission enforcement, or cross-device access.

Where a resource must persist, be reopened, shared, published, or used by Atelier or OFFICE, the future architecture must provide a persistent asset/content reference and the required metadata and permissions. The temporary mechanism may remain during transition until a verified replacement is approved.

No database changes, Storage migrations, bucket changes, repository edits, or deletion of existing resources are authorized by this section.

---

# 7. VERSION CONTROL & HISTORY

## 7.1. Purpose

This section defines how the club preserves and references the development history of projects, content objects, and their associated digital assets. Version history must make it possible to identify what existed, who contributed, what changed, and which state was used in a particular publication or operational process.

## 7.2. Content Version as a Separate Entity

A CONTENT VERSION is a distinct, identifiable state of a CONTENT OBJECT at a particular point in its lifecycle.

A version is not merely the current file path, a modified timestamp, a browser state, or an overwrite of the previous content. Each retained version must be addressable independently of the current version.

## 7.3. Version Identity and Sequence

Each version must have a stable reference associated with its parent content object. The model should support ordered version history and distinguish version identity from a human-readable label such as “draft”, “final”, or “revision 2”.

Version numbering and labels may differ between functional systems, but references used across the club must unambiguously identify the exact version.

## 7.4. Version Contents and Asset References

A version may include or reference:
- content data or structured state;
- one or more digital assets;
- technical parameters;
- relevant metadata;
- source and derivative relationships;
- author/contributor references;
- a creation or revision event;
- a status or review result.

The architecture must preserve the association between a version and the exact assets or parameters that formed that version. A later replacement of an asset must not retroactively alter the historical meaning of an earlier version.

## 7.5. Version Creation and Change Records

The model should distinguish meaningful version creation from routine interface activity. A version may be created after a substantive edit, an explicit save or checkpoint, approval, publication preparation, or another documented workflow event.

A change record may identify the actor, time, change category, source version, resulting version, and explanatory note where available. The architecture does not require every keystroke or transient UI event to become a permanent version.

## 7.6. Original and Immutable Records

Original source material and retained historical versions must not be silently overwritten by later edits or derivative processing.

Where immutability is required, it must be enforced by the implementation and appropriate access controls, not merely by interface convention. Corrections should create a new state or an auditable correction record rather than erase the historical fact that an earlier state existed.

## 7.7. Current Version and Working Version

The model may identify a current working version, an approved version, and a version used for a particular publication or production operation. These references must not be conflated.

The latest edited version is not automatically approved. The currently displayed version is not necessarily the version used in an order or production task.

## 7.8. Version Comparison and Restoration

The architecture should allow authorized systems to compare versions and, where technically supported, restore or branch from a previous state.

Restoration must not erase intervening history. It should produce a new working state or a clearly recorded restoration event linked to the source version.

## 7.9. Branches, Adaptations, and Independent Works

A substantial adaptation may be represented as a new CONTENT OBJECT linked to its source, rather than as another version of the same object. The distinction must be explicit so that version history does not obscure authorship, provenance, or rights.

## 7.10. Publication and Production Version References

A publication, order, production task, or other consequential operation must reference the exact CONTENT VERSION and relevant DIGITAL ASSET used at the time.

It must not rely solely on a pointer to “the latest design” or the current content object. This protects the ability to reconstruct what was actually published, ordered, or produced.

## 7.11. Cross-System Version Continuity

When content moves between PRINT CORE, De-Stress Studio, ATELIER, galleries, or OFFICE workflows, the receiving system must receive or reference the exact version intended for the operation.

Transfer must not silently replace the source version, reset its identity, or discard its history. The receiving system may create its own domain-specific derivative or processing record linked to the source version.

## 7.12. Version Access and Permissions

Access to historical versions must follow the relevant ownership, rights, and access rules. A participant's ability to view the current item does not automatically grant access to every historical or private version.

Editing, restoring, exporting, publishing, or using a version for production may require different permissions.

## 7.13. Retention and Archival

Version retention rules must consider user expectations, operational needs, rights, audit requirements, storage costs, and applicable legal obligations.

The architecture must not assume that old versions can be deleted simply because a newer version exists. Where physical retention is not required, an explicit archival or retention policy must govern the decision.

## 7.14. Version History and Audit Boundaries

Version history records the evolution of content. Audit records capture relevant actions and security/administrative events. These systems may reference one another but are not interchangeable.

A version record should not become a universal event log, and an event log should not be treated as a complete substitute for retained content versions.

## 7.15. Legacy Compatibility

Existing application behavior, file references, timestamps, identifiers, and storage patterns must be inspected before version history is introduced or migrated.

Temporary browser state or an overwritten file may not contain enough information to reconstruct earlier versions. Missing history must be recorded as unavailable; it must not be fabricated.

## 7.16. Concurrent Work and Version Conflicts

Where more than one participant or process can modify a project, the architecture should preserve the identity of the source state from which each change was made. Conflicting edits must not silently overwrite one another. The functional system should define whether it uses locking, branching, conflict review, or another controlled resolution method.

## 7.17. Version Approval and Release Milestones

Where a workflow distinguishes working, reviewed, approved, and released states, those states must be recorded separately from simple chronological version order. Approval must identify the authorized actor or process and the exact version approved. A later edit must not inherit approval automatically unless the relevant workflow explicitly permits it.

## 7.18. Version References in Saved and Shared Records

Saved references, bookmarks, collections, publications, and cross-system transfers should identify whether they refer to a content object generally or to a particular version. Where the intended meaning depends on a specific state, the version reference must be explicit and stable.

## 7.19. Implementation Status

This section defines logical requirements only. Version tables, immutable storage, branching mechanisms, restoration functions, triggers, and migrations require separate technical design and approval. No implementation change is authorized here.

---

# 8. PROVENANCE & CONTENT LINEAGE

## 8.1. Purpose

Provenance records the origin and development path of content and assets. Content lineage explains how an object relates to source materials, earlier works, contributions, adaptations, and outputs across GY-GY Club.

## 8.2. Provenance Is Not Permission

Provenance describes origin, attribution, and relationships. It does not independently establish that a work may be copied, modified, published, sold, or otherwise used.

Rights and permissions must be evaluated separately under Section 9 and the applicable rights framework.

## 8.3. Source References

Where known, the model should identify the source of a content object or asset, including an original upload, participant contribution, earlier club object, external reference, or authorized source material.

A source reference should identify the source sufficiently for later verification. A URL alone may be insufficient if it is unstable or does not identify the exact referenced material.

## 8.4. Authorship and Attribution

Provenance must preserve creator and contributor references relevant to the development of an object. It must distinguish original authorship, later contributions, editing, uploading, publication, and custody.

Attribution must not be inferred solely from account ownership or the identity of the person who uploaded a file.

## 8.5. Derivation and Adaptation

When one object is derived from another, the relationship should identify the source and the nature of the derivation where known. This may include adaptation, translation, remix, composition, extraction, redesign, or another transformation.

The lineage should support multiple source objects where a work combines several inputs.

## 8.6. Inspiration and Influence

The model may record declared inspiration or influence where relevant, but must distinguish this from a direct source or technical derivation. Inspiration is not proof of copying, ownership, or permission.

Such relationships should be described accurately and should not overstate what can be verified.

## 8.7. AI Involvement

Where AI tools materially participate in creating or transforming content, the system should be able to record the nature of that involvement where known and relevant.

Records may distinguish human-created input, AI-generated output, AI-assisted editing, human revision, and final human approval. The architecture must not imply that AI participation automatically determines authorship, ownership, or legal status.

## 8.8. Verification State

Provenance information may have different verification states, such as declared by a participant, imported from an existing record, system-generated, reviewed, or independently verified.

The source and verification status of a provenance claim should remain distinguishable. An unverified statement must not be presented as a verified fact.

## 8.9. Incomplete or Unknown History

The system must preserve uncertainty. If an original source, creator, date, or transformation history is unknown, the corresponding value must remain unknown or be marked incomplete.

The system must not fabricate missing historical information or infer a complete lineage from incomplete metadata.

## 8.10. Provenance Across Versions

Provenance must be associated with the relevant content object and, where the source or transformation applies to a particular state, with the exact version.

A later version may add contributors or new sources without rewriting the provenance of an earlier version.

## 8.11. Asset and Content Lineage

The model should support lineage between content objects and between digital assets, including original files, derivatives, conversions, previews, and production exports.

Technical derivation of an asset must be distinguishable from creative derivation of a content object.

## 8.12. Cross-System Traceability

When a work moves between PRINT CORE, De-Stress Studio, ATELIER, publication areas, and OFFICE workflows, its relevant source, version, attribution, and derivative relationships should remain traceable.

A production or publication output should be traceable to the exact approved source version and assets used.

## 8.13. Historical Production Traceability

Where operational records are available, the architecture should allow a product or manufactured item to be traced to its source design, selected version, production assets, and relevant approvals.

This relationship does not make production records part of the creative object; it links distinct records for audit and reconstruction.

## 8.14. External References and Evidence

External sources may be referenced where relevant, subject to security and privacy rules. The architecture should distinguish a reference to an external source from a copy of that source stored by the club.

Evidence supporting a provenance claim may be linked where available, but the absence of evidence must not be concealed.

## 8.15. Provenance Integrity and Change History

Provenance records should be auditable. Corrections or new evidence should be added through traceable changes rather than silently rewriting material historical claims.

This section defines logical requirements only; it does not authorize implementation changes.

---

# 9. RIGHTS, PERMISSIONS & ACCESS CONTROL

## 9.1. Purpose

This section defines the common data concepts required to record and enforce rights, permissions, consent, restrictions, and access decisions throughout GY-GY Club.

## 9.2. Fundamental Distinctions

The following concepts must remain separate:
- ownership;
- authorship and attribution;
- rights holding;
- consent;
- permission for a defined use;
- access to view or interact with data;
- publication or visibility state;
- custody and storage.

The governing principle is:

> Access is not ownership. Ownership is not authorship. Publication is not permission for unrestricted use. Uploading is not a transfer of rights. Authentication is not authorization.

## 9.3. Rights Holder and Ownership References

The model must identify the relevant rights holder or controlling party where known and must distinguish this from the club participant who owns an account, uploads a file, or manages a project.

Where rights ownership is unclear or disputed, the system must not invent a definitive rights holder.

## 9.4. Permission as a Defined Grant

A permission must be associated with a defined object or scope, an authorized actor or recipient, a permitted purpose or operation, and any relevant conditions or limits.

A general statement that a work is “shared” or “published” must not be treated as unlimited permission for every possible use.

## 9.5. Granular Operations

Different operations may require different permissions, including:
- viewing;
- downloading;
- editing;
- creating derivative works;
- sharing with another participant;
- adding to a collection;
- publishing;
- transferring to a club or public collection;
- commercial use;
- product adaptation;
- production and manufacture;
- administrative handling.

The applicable operation must be checked at the point where it is performed.

## 9.6. Consent and Restrictions

Consent must be represented separately from technical access. Restrictions may relate to audience, purpose, duration, territory, commercial use, modification, attribution, or another defined condition.

The system must be able to represent limited, conditional, withdrawn, or expired permissions where applicable.

## 9.7. Permission Scope and Inheritance

Permissions may apply to a project, content object, version, asset, collection, or a specific use. The architecture must define the scope explicitly.

A permission on a project must not automatically be assumed to cover every asset or contribution within it. A permission on one version must not automatically extend to materially different future versions or derivatives unless the governing policy expressly provides for that result.

## 9.8. Permission History and Withdrawal

Permission grants, changes, expiry, and withdrawal must be traceable. Where a permission is withdrawn, the system must determine the effect on future access and use without erasing the historical record that the permission previously existed.

The consequences for already completed publications, sales, or production require policy and legal review; they must not be guessed by an application module.

## 9.9. Access Control and Authorization

Access decisions must be enforced at appropriate backend, database, server, and storage levels. Interface visibility and client-side checks are not sufficient security controls.

The architecture must support authenticated identity, role- and permission-based decisions, ownership checks, private project access, restricted personal data, controlled administrative operations, and auditable privileged actions.

## 9.10. Authentication Is Not Authorization

Successful authentication proves that an account has been authenticated. It does not prove that the account may view, modify, publish, transfer, or administer a particular object.

Authorization must evaluate the relevant identity, role, ownership, permission, object state, and operation.

## 9.11. Public, Private, and Restricted Content

The model must distinguish public content, participant-private content, project-restricted content, internal operational data, and other defined visibility classes.

Publication changes visibility according to an authorized action; it does not silently change ownership or grant unrestricted downstream use.

## 9.12. Cross-System Enforcement

All functional systems must respect common rights and access decisions when referencing or processing shared objects.

A receiving system such as ATELIER must not assume that receipt of a file or project reference constitutes permission to use it for every product, production, or commercial purpose.

## 9.13. Administrative and Human Control

Privileged or consequential actions must be governed by explicit authority and audit requirements. AI components may identify risks, summarize permissions, or recommend actions, but must not independently grant rights, approve restricted use, or make critical live changes without authorized human control.

## 9.14. Security and RLS Audit

The current database and code require a separate detailed SECURITY & RLS AUDIT before private user projects and expanded participant functionality are introduced.

The audit must examine database policies, storage policies, server-side authorization, identity mapping, privileged operations, and cross-system access. This architectural section is not a substitute for that audit.

## 9.15. Disputes and Uncertain Rights

Where ownership, authorship, permission, or consent is disputed or uncertain, the system should be able to restrict the relevant operation pending review. It must preserve the available evidence and avoid presenting an unresolved claim as settled.

## 9.16. Implementation Boundary

The existing GY-GY RIGHTS & CONTENT USAGE FRAMEWORK remains the governing policy source. This section defines data-architecture requirements for representing and enforcing that policy. It does not replace the framework or authorize changes to database policies, RLS, storage permissions, or application code.

---

# 10. COLLECTION & PUBLICATION LAYER

## 10.1. Purpose

This section defines the common logical model for organizing content into collections and making selected content available to defined audiences.

Collections and publications are related but independent concepts. A collection organizes references to content. A publication makes a selected object or version available under defined visibility and rights conditions.

## 10.2. Collection as an Organizational Entity

A COLLECTION is an identifiable grouping of content objects or selected versions based on a purpose, theme, owner, curator, location, or other organizing principle.

A collection may be personal, collaborative, editorial, thematic, location-specific, or club-wide. It may be private, restricted, or public according to its access rules.

## 10.3. Collection Membership

Collection membership must be represented explicitly. The relationship should identify the content object and, where necessary, the exact version included.

Adding an item to a collection does not transfer ownership, authorship, or rights. Removing an item from a collection does not delete the underlying content object or its history.

## 10.4. Collection Ownership and Curation

The model should distinguish the collection owner, curator or editor, contributors, and participants who can view or use the collection.

A collection may include content owned by different participants. The collection owner does not thereby become the owner of every included work.

## 10.5. Publication as a Separate Entity

A PUBLICATION represents an authorized act or state of making a particular content object or version available to a defined audience through a club location or channel.

Publication must identify the exact content version being published. It must not rely only on a pointer to the latest state of a changing object.

## 10.6. Publication Metadata and State

A publication may carry its own identity, channel or location, audience, visibility state, publication date, publisher, referenced content version, and relevant rights/permission references.

Publication states may include draft, scheduled, published, restricted, withdrawn, or replaced, as appropriate to the workflow. State transitions must be authorized and traceable.

## 10.7. Visibility and Audience

The architecture must distinguish public availability from availability to authenticated participants, project members, invited users, administrators, or another defined audience.

A public listing, private collection, and restricted publication are not interchangeable. Visibility must be enforced through backend and storage access controls where required.

## 10.8. Publication and Rights Checks

Before publication, the system must evaluate the relevant ownership, authorship, rights, permission, consent, and restrictions. Technical possession of a file or membership in a collection is not sufficient authorization.

Publication does not grant the club or the audience unlimited permission to download, modify, reproduce, or commercially exploit the content.

## 10.9. Publication Version and Asset References

Each publication must preserve references to the exact content version and assets used. Later edits to the underlying content object must not silently alter the historical publication record.

A publication update or replacement should create a traceable relationship to the new version or publication state.

## 10.10. Withdrawal, Replacement, and Removal

Withdrawing a publication changes its availability according to the applicable policy. It does not automatically delete the content object, original asset, version history, provenance, or audit record.

Replacement should preserve a link to the earlier publication state where required for history or accountability.

## 10.11. Cross-Location Collections

Collections may organize content originating in different club locations or functional systems. Cross-location use must rely on common content identities and respect the access and rights rules of each referenced object.

The collection layer should not require each location to copy and independently own the underlying content.

## 10.12. Club and Thematic Collections

The architecture may support curated club collections, exhibitions, thematic galleries, and other shared presentations. Their editorial rules and interface behavior belong to the relevant functional system, while the common layer supplies identity, membership, version references, and permissions.

## 10.13. Personal Collections and Personal Space

A participant may organize personal collections without making those collections public. Personal collections are distinct from MY ARCHIVE and BOOKMARKS, although they may reference items stored or saved through those tools.

## 10.14. Legacy Content and Existing Galleries

Existing gallery and print-display records must be inspected and mapped before collection or publication structures are introduced. Known references such as `club_prints` and `gallery_events` must be preserved or migrated through a verified compatibility plan.

Existing display feeds or list limits must not trigger deletion of the underlying user content or historical records.

## 10.15. Publication Events and History

Creation, approval, publication, update, restriction, withdrawal, and replacement may generate relevant events. These events should reference the publication and exact content version but must not replace the authoritative publication record.

## 10.16. Integration with Functional Systems

PRINT CORE may submit selected content to a gallery or collection. CHAT CORE may reference published items. De-Stress Studio may present creative results. ATELIER may use an approved design version for a product workflow. OFFICE may reference publication or collection records where operationally necessary.

Each integration must preserve the distinction between the source content, collection membership, publication, order, and production record.

## 10.17. Implementation Boundary

This section defines logical entities and relationships only. Collection tables, publication workflows, feed changes, migration scripts, and access policies require separate technical design and approval.

---

# 11. PERSONAL SPACE & USER DATA LAYER

## 11.1. Purpose

This section defines the common data architecture for participant-facing personal tools and personal data maintained across GY-GY Club.

Personal Space must provide continuity across locations and Launch Complexes while respecting privacy, ownership, access, and lifecycle rules.

## 11.2. Personal Space as a Common Club Capability

Personal Space is a shared architectural capability, not a collection of unrelated local features. Functional systems may provide entry points and context-specific actions, but personal records must remain accessible through the common identity and personal-data model.

## 11.3. MY ARCHIVE

MY ARCHIVE is a user-facing tool for retaining and organizing a participant's own works and materials.

It may reference or contain items created in different club locations, including drafts, completed works, creative results, and other retained materials. The archive must preserve references to the relevant content object and version rather than relying only on a copied display file.

The archive is not the same as a public gallery, a project workspace, or a bookmark list.

## 11.4. BOOKMARKS

BOOKMARKS is a separate user-facing tool that allows a participant to save references to their own or other participants' content for later return.

A bookmark is a personal reference, not a copy of the referenced content and not a transfer of ownership or permission. The referenced object may later become unavailable or change visibility; the bookmark should handle that state without bypassing access controls.

## 11.5. MY ARCHIVE and BOOKMARKS Must Remain Distinct

MY ARCHIVE and BOOKMARKS have different purposes and must remain separate user-facing tools and logical record types.

They may share technical infrastructure, identity references, storage services, or interface components. Shared implementation must not collapse their semantics or make a bookmark indistinguishable from an archived work.

## 11.6. Personal Collections and Organization

Personal collections, folders, tags, or other organizational structures may be provided as part of Personal Space. They must be distinct from the underlying content objects and must not change their ownership or rights.

## 11.7. Personal Preferences and Settings

The personal data layer may retain participant preferences relevant to the club experience, such as language, sound settings, interface preferences, and other approved user-controlled settings.

Preferences must be distinguished from identity credentials, authorization roles, and operational configuration. A user's preference must not override security or system-wide policy.

## 11.8. Personal State and Continuity

Where a participant's workflow requires continuity between locations, the architecture should support durable references to relevant personal state, saved work, and progress.

Temporary browser or session state may be used for immediate interaction, but must not be the only storage for information that the participant expects to persist across visits or devices.

## 11.9. Privacy and Ownership

Personal Space records must be associated with the correct internal club identity and protected according to their sensitivity and access rules.

A personal archive must not automatically become visible to the public or to other participants. Administrative access must be limited, justified, and auditable.

## 11.10. References to Other Participants' Content

A participant may bookmark or otherwise reference another participant's content where permitted. The saved reference must not duplicate private content into the participant's personal space in a way that bypasses the original owner's access restrictions.

If the original content is withdrawn, deleted, restricted, or moved, the personal reference must reflect the resulting availability.

## 11.11. Deletion, Retention, and Account Lifecycle

The architecture must define how personal records are retained, exported, archived, or deleted when a participant changes preferences, closes an account, or exercises applicable rights.

Deletion of an account must not automatically erase records that must be retained for legitimate operational, legal, financial, or audit reasons. Conversely, retention must not be used as a pretext to keep personal data without a defined basis.

The detailed policy and legal requirements belong to the relevant privacy and data-governance frameworks.

## 11.12. Personal Space Across Locations

MY ARCHIVE and BOOKMARKS should be reachable from the relevant club interfaces and remain consistent across locations. A local module may provide a contextual action such as “save to archive” or “bookmark”, but the underlying record must use common personal-space mechanisms.

## 11.13. Integration with Functional Systems

PRINT CORE may save a participant's own works to MY ARCHIVE and allow bookmarking of other works. CHAT CORE may allow bookmarking of messages or discussions where permitted. De-Stress Studio may allow retained creative results to be archived. Other systems may expose equivalent actions through common interfaces.

These integrations must not create separate incompatible archive or bookmark stores without an explicit architectural decision.

## 11.14. Personal Data Boundaries

Personal Space must remain distinct from public content, shared project data, club-wide operational records, and OFFICE financial or administrative data.

A personal tool may reference a shared or operational record where necessary, but it must not become the authoritative source for that other domain.

## 11.15. Implementation Boundary

This section defines the logical requirements for personal tools and records. It does not authorize new tables, changes to localStorage/sessionStorage, data migrations, or changes to existing archive or bookmark behavior before the relevant implementation is inspected and approved.

---
# 12. ACTIVITY, EVENTS & NOTIFICATIONS LAYER

## 12.1. Purpose

This section defines the common logical model for recording relevant activity and events and for supporting notifications across GY-GY Club.

The event layer provides a consistent way to communicate that something happened. It does not replace the authoritative data records of the functional systems where the underlying activity occurred.

## 12.2. Event and Authoritative Record Are Different

An event may report that an order was created, a publication was approved, a file was uploaded, or a production step changed. The event is not the order, publication, asset, or production record itself.

The authoritative record remains in the domain responsible for that transaction. Events reference it through stable identifiers.

## 12.3. Event Categories

The architecture may distinguish event categories such as:
- content creation and modification;
- version creation and restoration;
- asset upload and processing;
- project membership and collaboration;
- collection and publication changes;
- rights and permission changes;
- comments, replies, and discussion activity;
- order and production status notifications;
- personal-space actions;
- administrative and system events.

The categories are logical groupings; each functional system remains responsible for defining its authoritative domain events.

## 12.4. Event Identity and Core Information

A relevant event should have a stable identity and, where appropriate, identify:
- event type;
- originating system;
- actor or initiating system;
- affected object and exact version where relevant;
- authoritative record reference;
- occurrence time;
- processing or delivery state;
- visibility and access classification;
- relevant correlation or workflow reference.

The event record should contain only the information needed for its purpose and must not unnecessarily duplicate sensitive content.

## 12.5. Event Producers and Consumers

Functional systems produce events for actions within their domains. Authorized services and interfaces may consume those events to update activity views, notify participants, support audit, or coordinate workflows.

An event consumer must not silently become the authoritative owner of the underlying business record.

## 12.6. Activity Feed

An activity feed may present selected events to a participant or an authorized audience. Feed visibility must be filtered according to identity, project membership, rights, privacy, and notification preferences.

A feed is a presentation of relevant activity, not the complete or authoritative history of every system.

## 12.7. Notifications

A notification is a delivery or presentation of information about an event to a participant or authorized role.

The architecture should distinguish the underlying event from notification delivery, read/unread state, dismissal, and user preference. A notification may be delivered through more than one channel without creating multiple underlying events.

## 12.8. Notification Preferences and Controls

Participants should be able to control non-essential notification preferences where appropriate. Such preferences must not suppress mandatory security, legal, or critical operational notices where delivery is required by policy.

Preferences must be stored and evaluated through the common personal-data and identity mechanisms.

## 12.9. Event Ordering and Duplicate Handling

Distributed systems may deliver events late, more than once, or out of order. The architecture should provide stable event identifiers and correlation references so consumers can recognize duplicates and avoid performing the same consequential action repeatedly.

Event timestamps must distinguish the time an action occurred from the time an event was received or processed where that distinction matters.

## 12.10. Event Reliability and Processing State

Where events coordinate workflows, the architecture should distinguish created, queued, processed, failed, retried, or otherwise relevant processing states.

A failed notification delivery must not be interpreted as failure of the underlying order or transaction. Conversely, a delivered notification must not be treated as proof that the underlying business action completed successfully.

## 12.11. Audit Events

Security-sensitive and privileged actions may require audit records with stricter retention, access, and integrity requirements than ordinary activity-feed events.

Audit records must be protected against unauthorized alteration and must not be exposed as ordinary social activity.

## 12.12. Privacy and Visibility

Events may reveal personal, project, commercial, or operational information. The event layer must apply access and minimization rules before events are exposed to feeds, notifications, or other systems.

A participant's ability to see that an event occurred does not automatically grant access to the underlying object or record.

## 12.13. Retention and Lifecycle

Event retention must be defined by event category, purpose, privacy requirements, and operational or legal obligations. Not every technical event needs permanent retention.

Deleting or expiring a feed item or notification must not delete the authoritative object or transaction it references.

## 12.14. Cross-System Workflow References

Events may connect steps across PRINT CORE, CHAT CORE, ATELIER, De-Stress Studio, and OFFICE. Correlation references should allow authorized users and systems to understand the relationship between steps without merging the distinct domain records.

## 12.15. OFFICE and Operational Events

OFFICE may produce or consume events related to procurement, suppliers, inventory, orders, production, financial processing, and administration. The event layer may signal status changes, but authoritative financial and operational records must remain in their respective OFFICE domains.

## 12.16. AI and Automated Event Processing

AI may summarize activity, detect patterns, identify anomalies, or recommend follow-up actions. It must not autonomously authorize payments, alter authoritative operational records, grant access, or make other critical live changes without the required human approval and system authorization.

## 12.17. Legacy Compatibility

Existing event records, triggers, application listeners, and workflows must be inspected before replacement. Existing triggers or integrations must not be removed until their responsibilities are understood and an approved replacement has been tested.

Known legacy references such as `gallery_events` must be included in the compatibility review where relevant.

## 12.18. Implementation Boundary

This section defines logical event and notification requirements only. It does not authorize creation of event infrastructure, triggers, queues, notification channels, retention jobs, or code changes.

---

# 13. FUNCTIONAL DOMAIN DATA & CROSS-SYSTEM INTEGRATION

## 13.1. Purpose

This section defines how functional systems maintain their own authoritative domain data while participating in one common GY-GY Club data architecture.

The objective is shared identity and consistent relationships without forcing unrelated business processes into one universal schema or duplicating common services in every module.

## 13.2. Common Architecture and Functional Domain Boundaries

The common data architecture defines shared identities, references, relationships, ownership distinctions, asset and version references, provenance, rights, and cross-system interaction rules.

Each functional system remains responsible for its domain-specific entities, workflows, validation, and authoritative records.

A functional system must use common mechanisms where they exist, but must not surrender its domain ownership to an unrelated common table or service.

## 13.3. Domain Ownership and Authoritative Records

Every functional domain must have a clear authoritative source for its records. Other systems may reference or consume those records but must not create conflicting copies that can independently change the same business fact.

Examples:
- PRINT CORE owns its print-editing and creative workflow state;
- CHAT CORE owns conversations, messages, replies, and discussion moderation records;
- ATELIER owns product configuration and product-workflow records within its scope;
- De-Stress Studio owns its attraction-specific interaction state and tools;
- OFFICE owns its operational and administrative records, including procurement, suppliers, inventory, production, and financial domains.

The exact domain models remain subject to their own architecture documents.

## 13.4. Shared Identity and Actor References

All functional systems must use the common club identity model or a verified mapping to it. The model must distinguish the internal CLUB USER identity from authentication credentials, public profile information, and external/provider identifiers.

The legacy `club_user_id` and related identity references must be inspected and reconciled through a documented mapping. No system should independently invent a competing participant identity.

## 13.5. Ownership and Role Separation Across Systems

Cross-system references must preserve the distinctions between owner, author, contributor, uploader, publisher, rights holder, custodian, and responsible operator.

The identity of the person who initiated a transfer or workflow does not automatically determine ownership of the source content or authority over the receiving system.

## 13.6. Exact Object and Version References

Cross-system integrations must identify the exact content object and, wherever a particular state is used, the exact content version and digital assets.

References to “current”, “latest”, or “selected” without a stable version identity are insufficient for consequential operations such as publication, ordering, production, or financial processing.

## 13.7. Controlled Data Transfer

A transfer between functional systems must define:
- the source system and source object;
- the receiving system and intended purpose;
- the exact content version and required assets;
- the metadata and technical parameters required;
- provenance and attribution references;
- applicable rights and permissions;
- the actor or process authorizing the transfer;
- whether the transfer is a reference, a copy, a derivative, or a change of domain custody.

Transfer must not silently change ownership, authorship, rights, or the authoritative source record.

## 13.8. PRINT CORE Integration

PRINT CORE is responsible for the print-creation domain and its internal editing workflow. It should use common project/content identities, asset management, version history, provenance, rights, and collection/publication mechanisms.

When a design is prepared for external use or production, the receiving workflow must reference the selected approved version and its associated assets. PRINT CORE's internal editing state must not be replaced by an unrelated receiving system's data model.

## 13.9. CHAT CORE Integration

CHAT CORE owns conversation and discussion records. Messages and other discussion contributions may reference projects, content objects, publications, or users through common identities.

A message reference does not transfer ownership of the referenced work. Private discussion content must retain its own access rules and must not be exposed merely because it refers to a public object.

## 13.10. ATELIER Integration

ATELIER may receive an approved design or project for product configuration and production preparation. The handoff should include or reference the exact content version, production-ready asset, technical parameters, provenance, attribution, and permissions required for the intended use.

ATELIER must not overwrite or alter the original creative source. Any adaptation or production derivative must be represented as a distinct related object or asset with traceable lineage.

A transfer to ATELIER is not itself an order, a payment, or proof that manufacturing has occurred.

## 13.11. De-Stress Studio Integration

De-Stress Studio owns its attraction-specific interactions and local workflow state. When a participant chooses to retain, share, publish, or transfer a creative result, the system should create or reference an appropriate common content object and associated assets.

Temporary interaction state must not be treated as a permanent content record until the relevant save or retention action has occurred.

## 13.12. OFFICE Integration

OFFICE is a major functional domain and an architectural part of GY-GY Club. It must support the current and future Launch Complexes and must not be treated as a helper page or a single-purpose administrative screen.

OFFICE may reference common projects, content objects, versions, assets, provenance, and permissions where operationally required. Its authoritative records for orders, procurement, suppliers, inventory, production, financial transactions, and administration remain distinct from the creative content domain.

An OFFICE workflow must preserve the exact design/version and relevant production references associated with an order or manufacturing operation. Event notifications do not replace these authoritative records.

## 13.13. Orders, Finance, Inventory, and Production Separation

The architecture must preserve distinct domain records for:
- ORDER;
- FINANCIAL RECORD / payment or accounting transaction;
- PRODUCTION TASK / manufacturing record;
- INVENTORY ITEM and STOCK MOVEMENT;
- supplier and procurement records.

These records may be linked to one another and to a content version, but must not be collapsed into one generic transaction or activity event. The system must be able to reconstruct the relationship between the source design, order, payment/accounting record, production action, and inventory movement without confusing their meanings.

## 13.14. Integration Contracts, Reliability, Security, and Traceability

Each cross-system integration should define its data contract: required identifiers, version references, fields, permission checks, transfer semantics, expected response, and failure handling.

A failed transfer must not leave the source object in an ambiguous or partially changed state. Retries must not create duplicate consequential records. The receiving system must report whether it accepted a reference, created a derivative, or completed a domain action.

Every receiving system must enforce its own authorization checks and respect common identity, rights, and access rules. Possession of an identifier or storage URL is not proof of permission. Cross-system transfer must not broaden access beyond the intended scope.

Cross-system operations should be traceable through stable references and relevant event or audit records. An authorized reviewer should be able to determine which system initiated an operation, which objects and versions were involved, and whether the receiving system accepted or completed the intended action.

## 13.15. Legacy Compatibility, Human Authority, and Extensibility

Existing code, tables, triggers, functions, and identifiers must be mapped to the logical architecture before changes are proposed. Known compatibility concerns include `club_user_id`, `club_prints`, `print_likes.print_id`, `embroidery_products.design_id`, `gallery_events`, `income_entries`, existing triggers and functions, and the current `modules/toAtelier.js` handoff.

Existing links and triggers must remain operational until their responsibilities are understood and a replacement has been verified. A migration must preserve historical references and must not assume that the current implementation can simply be discarded.

AI components may observe, analyze, forecast, detect inconsistencies, and recommend actions across functional systems. They must not become autonomous owners of operational data or independently authorize critical changes to live club operations. Payments, rights grants, privileged access, irreversible deletion, production release, and other consequential actions must remain subject to explicit authorization and human control.

The architecture must allow new functional systems, locations, and Launch Complexes to join without creating parallel identity, asset, version, rights, personal-space, or event mechanisms. New domains must declare their authoritative records, common references, integration contracts, access requirements, and lifecycle responsibilities before implementation.

This section defines logical domain boundaries and integration requirements only. It does not authorize schema changes, code changes, API deployment, trigger replacement, or migration. Those actions require a separate verified implementation plan and explicit approval.

---

# 14. DATA GOVERNANCE, QUALITY & LIFECYCLE MANAGEMENT

### 14.1. PURPOSE

The Data Governance, Quality & Lifecycle Management Layer defines how GY-GY Club maintains the integrity, consistency, reliability and controlled evolution of its data.

Its purpose is to establish common principles for:

- responsibility for data quality;
- validation and consistency checks;
- identification of duplicate and conflicting records;
- management of incomplete or outdated information;
- controlled changes to shared data structures;
- lifecycle management;
- data retention and archival;
- controlled migration;
- monitoring and correction of data-quality problems.

This layer applies across common Club infrastructure and all functional domains.

It does not replace the domain-specific validation rules owned by individual functional systems.

### 14.2. DATA GOVERNANCE PRINCIPLES

GY-GY Club must follow the following principles:

**CLEAR DATA OWNERSHIP**

Every authoritative data object must have an identifiable owning domain or responsible authority.

**SINGLE AUTHORITATIVE SOURCE**

The same operational fact must not be independently maintained as authoritative in several unrelated systems.

Other systems may maintain references, projections or cached representations, but the authoritative source must remain identifiable.

**CONTROLLED CHANGE**

Changes to shared data definitions and integration contracts must be reviewed for their impact on dependent systems.

**TRACEABILITY**

Important changes must be attributable to a human or system actor and recorded where appropriate.

**DATA MINIMIZATION**

Only information required for a defined purpose should be collected and retained.

**QUALITY AT SOURCE**

The system that creates or changes a data object must validate it according to the rules of its domain.

**SAFE EVOLUTION**

New functionality must not silently invalidate existing records or dependencies.

### 14.3. DATA OWNERSHIP AND RESPONSIBILITY

Data responsibility must be defined at the domain level.

The owning domain is responsible for:

- the correctness of its authoritative records;
- validation rules;
- required fields and constraints;
- lifecycle transitions;
- duplicate prevention where applicable;
- correction procedures;
- relevant historical records;
- data-quality monitoring.

Common infrastructure is responsible for shared data capabilities and common identifiers.

For example:

- CLUB IDENTITY owns the common participant identity model.
- DIGITAL ASSET MANAGEMENT owns common asset metadata and asset lifecycle rules.
- VERSION CONTROL & HISTORY owns common versioning mechanisms.
- RIGHTS & PERMISSIONS owns common permission records and authorization mechanisms.
- COLLECTION & PUBLICATION owns common collection and publication mechanisms.
- PRINT CORE owns print-specific creative data.
- CHAT CORE owns conversation and message data.
- ATELIER owns product configuration and Atelier-specific workflows.
- ORDER MANAGEMENT owns order records.
- PRODUCTION MANAGEMENT owns production records.
- INVENTORY MANAGEMENT owns stock and material movement records.
- FINANCIAL MANAGEMENT owns financial and accounting records.

OFFICE may supervise and review data quality across authorized operational areas but must not become the default owner of every data category.

### 14.4. DATA QUALITY DIMENSIONS

The architecture should evaluate data quality using several dimensions.

**ACCURACY**

Does the information correctly represent the relevant object or event?

**COMPLETENESS**

Are the required fields and references present?

**CONSISTENCY**

Do related records agree with each other?

**UNIQUENESS**

Are duplicate identities or objects being created where uniqueness is required?

**VALIDITY**

Does the data satisfy the applicable format, type and domain rules?

**TIMELINESS**

Is the information sufficiently current for its intended purpose?

**TRACEABILITY**

Can the origin and important changes be reconstructed?

**REFERENTIAL INTEGRITY**

Do references point to valid and correctly related objects?

These dimensions may require different validation methods depending on the domain.

Not every incomplete record is necessarily invalid. The system must distinguish legitimate partial or draft states from defective data.

### 14.5. VALIDATION AT CREATION AND CHANGE

Data must be validated at the point where it is created or modified.

Validation may include:

- required-field checks;
- type and format checks;
- reference validation;
- uniqueness checks;
- business-rule validation;
- rights and permission checks;
- lifecycle-state validation;
- file and asset validation;
- consistency with related domain records.

Validation must be enforced at the appropriate backend or database level for consequential operations.

Frontend validation may improve usability but must not be the only protection against invalid data.

A system must not accept a consequential operation merely because the user interface displays a successful result.

### 14.6. DUPLICATE AND CONFLICT MANAGEMENT

The architecture must distinguish different types of duplication.

**IDENTITY DUPLICATION**

Multiple records may incorrectly represent the same participant.

**CONTENT DUPLICATION**

The same or similar work may exist as multiple Content Objects.

**ASSET DUPLICATION**

Several stored files may contain identical or similar binary content.

**REFERENCE DUPLICATION**

Multiple references may point to the same underlying resource.

**OPERATIONAL DUPLICATION**

A repeated request may accidentally create multiple orders, payments or other consequential operations.

Each type requires an appropriate detection and resolution strategy.

Similar-looking content must not automatically be merged.

Two participants with similar profile details must not automatically be treated as the same identity.

Conflicting records must be reviewed according to their ownership, provenance and operational importance.

Where merging is approved, original identifiers and relevant history must remain traceable.

### 14.7. DATA CORRECTION AND CHANGE HISTORY

The architecture must support controlled correction of inaccurate or incomplete data.

A correction must distinguish:

- correcting an error;
- updating current information;
- recording a new version;
- changing a lifecycle status;
- merging duplicate records;
- replacing a reference;
- archiving obsolete information.

Where historical integrity matters, corrections must not silently rewrite records that represent completed operations or previously recorded facts.

The system should preserve:

- the affected object;
- the previous and corrected values where appropriate;
- the responsible actor;
- the timestamp;
- the reason or correction reference;
- relevant approval information.

The exact level of historical detail must be appropriate to the sensitivity and operational significance of the data.

### 14.8. DATA LIFECYCLE MANAGEMENT

Each major data category must have an explicitly defined lifecycle.

Possible lifecycle stages include:

- CREATED;
- DRAFT;
- ACTIVE;
- UNDER REVIEW;
- RESTRICTED;
- COMPLETED;
- INACTIVE;
- ARCHIVED;
- DELETION REQUESTED;
- DELETED, where deletion is permitted.

These are proposed logical states, not a universal mandatory sequence.

Different domains may use specialized lifecycle models.

For example:

- a creative project has a different lifecycle from a Digital Asset;
- an order has a different lifecycle from a financial record;
- a collection membership has a different lifecycle from its underlying content;
- a notification has a different lifecycle from the event that generated it.

Lifecycle transitions must be defined by the owning domain and must respect relevant permissions and dependencies.

### 14.9. RETENTION AND ARCHIVAL

The architecture must distinguish active operational data from archived historical data.

Archival may be appropriate when a resource is no longer actively used but must remain available for reference, history or legal and operational reasons.

Retention rules must consider:

- the purpose of the data;
- the type of resource;
- legal and contractual requirements;
- privacy obligations;
- financial and accounting requirements;
- rights and provenance evidence;
- dependencies on other records;
- operational recovery requirements.

Archiving must not automatically mean deletion or public visibility.

The system must not retain personal information indefinitely without an appropriate basis.

Detailed retention periods and deletion procedures require separate policy definitions.

### 14.10. DEPENDENCY-AWARE DELETION

Deletion must be treated as a controlled operation.

Before deleting a resource, the system must identify relevant dependencies, including:

- references from other objects;
- recorded versions;
- collection membership;
- publications;
- bookmarks;
- active projects;
- orders;
- production records;
- financial records;
- audit and rights evidence.

The system must distinguish between:

- removing a reference;
- removing collection membership;
- unpublishing content;
- archiving a resource;
- deleting a working copy;
- deleting a Digital Asset;
- deleting an underlying Content Object;
- deleting or anonymizing personal data.

Where deletion would break an important dependency, the operation must be blocked, redirected or handled through an explicitly defined retention or archival process.

A technical cleanup operation must not destroy a participant's personal work or historical business evidence merely because a particular interface no longer displays it.

### 14.11. DATA QUALITY MONITORING

The architecture should support ongoing monitoring of data quality.

Relevant checks may include:

- missing required references;
- orphaned records;
- duplicate identifiers;
- inconsistent user references;
- invalid lifecycle transitions;
- missing asset metadata;
- inaccessible or missing stored files;
- broken collection references;
- inconsistent publication states;
- conflicting order and production statuses;
- unexpected changes in important record counts.

Monitoring results must distinguish:

- confirmed errors;
- possible anomalies;
- incomplete but legitimate records;
- technical failures;
- items requiring human review.

A detected anomaly must not automatically trigger destructive correction.

Critical changes require controlled validation and, where appropriate, human approval.

### 14.12. AI-ASSISTED DATA QUALITY

AI may assist with:

- identifying possible duplicate content;
- finding inconsistent descriptions;
- classifying incomplete records;
- detecting unusual relationships;
- suggesting metadata improvements;
- preparing migration mappings;
- summarizing data-quality problems;
- recommending corrections.

AI-generated suggestions must remain distinguishable from verified data.

AI must not independently:

- merge participant identities;
- delete original content;
- rewrite historical records;
- change legal rights;
- alter accounting or production records;
- perform irreversible data corrections.

Consequential changes must follow explicit authorization and human review procedures.

### 14.13. DATA MIGRATION GOVERNANCE

Migration must be treated as a controlled architectural process rather than a simple database restructuring exercise.

Each migration must include:

1. Identification of the existing data and its owner.
2. Mapping to the target logical entities.
3. Identification of existing dependencies.
4. Preservation of legacy identifiers where required.
5. Definition of transformation rules.
6. Validation of source and target data.
7. Verification of referential integrity.
8. Testing of dependent workflows.
9. Defined rollback or recovery approach.
10. Controlled activation of the new implementation.

Where necessary, the old and new representations may coexist temporarily.

The architecture must avoid unverified assumptions about missing or duplicated legacy information.

Missing provenance, ownership or permission data must not be fabricated during migration.

### 14.14. ARCHITECTURAL CHANGE GOVERNANCE

Changes to common data architecture must be controlled.

A proposed change should identify:

- the reason for the change;
- the affected common or functional components;
- the data objects and relationships involved;
- dependent systems and integrations;
- compatibility implications;
- migration requirements;
- security and rights implications;
- expected operational impact.

Changes to shared identifiers, common entities or integration contracts require particular attention because they may affect multiple functional areas.

The GY-GY CLUB COMMON ARCHITECTURE register must remain the central place for collecting cross-system architectural decisions and unresolved questions.

Once a common mechanism is sufficiently defined, its detailed specification belongs in the appropriate dedicated architectural document.

Local functional documents should describe their use of the common mechanism rather than independently redefining it.

### 14.15. LEGACY SYSTEM CONSIDERATIONS

The current implementation contains structures and processes that require data-quality and dependency review before migration.

Important examples include:

- mixed responsibilities in `club_prints`;
- the use of `income_entries` across order and operational processes;
- Passport references alongside user-related text fields;
- localStorage-based personal-space data;
- public Storage buckets and existing file references;
- legacy database triggers and functions;
- existing order, supplier, inventory and production relationships.

The audit findings described in the preceding architectural work provide an initial map, not a complete inventory of all data dependencies.

Before restructuring, the relevant code, database policies, triggers, functions and operational workflows must be examined together.

Existing processes must remain operational until their replacements have been implemented, tested and verified.

### 14.16. OPEN DESIGN QUESTIONS

The approved functional structure of DATA QUALITY MANAGEMENT and its boundary with DATA GOVERNANCE are established at the architectural level. The following matters remain open for further architectural or functional specification:

1. Assignment of accountable data-quality owners and monitoring responsibilities to individual data domains.
2. Domain-specific validation rules, required fields, constraints and acceptance criteria for common and functional entities.
3. Detailed procedures for resolving duplicate identities, content and conflicting records.
4. Data-correction procedures and the required level of historical change evidence for different data categories.
5. Domain-specific lifecycle definitions and permitted transitions.
6. Retention periods, archival conditions and disposal policies.
7. Dependency-aware deletion rules and their domain-specific application.
8. Monitoring coverage, measurement frequency, thresholds, alert conditions and reporting requirements.
9. AI-assisted anomaly detection, the evidential status of AI assessments, and human review and authorization requirements.
10. Migration verification, reconciliation, rollback and recovery procedures.
11. Approval and change-control procedures for shared data structures and quality rules.
12. The detailed relationship between architectural governance and OFFICE operational oversight.

The functional allocation of these matters is described in §14.18. Their detailed rules, ownership assignments, measurable parameters and implementation mechanisms remain subject to the appropriate subsequent design and approval stages. These open questions must be resolved before finalizing the relevant physical schema and governance implementation.

### 14.17. DESIGN PRINCIPLE

**Every important data object must have an owner, a defined lifecycle, appropriate validation and a traceable history.**

Data quality must be maintained continuously, not repaired only when a problem becomes visible.

Changes must be controlled, historical integrity must be respected, and the growth of GY-GY Club must not create uncontrolled duplication or loss of information.
### 14.18. DATA QUALITY MANAGEMENT — FUNCTIONAL STRUCTURE

#### 14.18.1. Purpose and architectural position

DATA QUALITY MANAGEMENT is the functional area responsible for defining and applying data-quality requirements, assessing the actual state and suitability of data, controlling and observing quality, managing identified quality problems, assuring and accepting data, improving quality performance, and organizing the resources and responsibilities required for this activity.

Its internal functional structure consists of seven functional blocks. These blocks are parts of one DATA QUALITY MANAGEMENT area; they are not, by themselves, seven separate CAPABILITIES or separate architectural systems.

The structure consolidates and organizes the data-quality responsibilities already established in this section. It does not replace the common principles, domain ownership, validation, lifecycle, correction, monitoring, AI-assistance, migration or change-governance requirements in §§14.1–14.17. Those provisions remain applicable and should be interpreted consistently with the functional allocation below.

#### 14.18.2. Block 1 — REQUIREMENTS & QUALITY CRITERIA

**Purpose:** establish the requirements, characteristics, measurable criteria and acceptable limits by which data quality is defined and assessed.

Functional composition:

- **DATA QUALITY RULES** — requirements governing the quality of data.
- **DATA QUALITY DIMENSIONS** — dimensions and characteristics by which quality is described and assessed.
- **Quality characteristics** — including ACCURACY, COMPLETENESS, VALIDITY, UNIQUENESS, CONSISTENCY and other applicable characteristics.
- **DATA QUALITY THRESHOLDS** — threshold values or limits used to assess whether quality requirements are met.
- **DATA QUALITY BASELINE** — the established reference level against which quality may be assessed.
- **DATA QUALITY TARGET** — the intended quality level or result.
- **DATA QUALITY SLA / SLO / SLI** — data-quality-specific obligations, objectives and indicators. General service-level governance remains within SERVICE LEVEL MANAGEMENT.
- **DATA QUALITY EXCEPTION** — criteria and conditions defining an acceptable deviation from established data-quality requirements.

**Boundary with DATA GOVERNANCE:** DATA QUALITY MANAGEMENT defines and applies subject-specific quality requirements and criteria. DATA GOVERNANCE retains authority for approval and ownership of data rules and policies, assignment of decision rights and accountability, and the applicable process for agreeing or authorizing exceptions. Inclusion of a requirement or criterion in this block does not transfer governance authority to DATA QUALITY MANAGEMENT.

#### 14.18.3. Block 2 — DATA ASSESSMENT & PROFILING

**Purpose:** establish the actual state of data, identify its quality characteristics, compare assessment results with established criteria, and determine fitness for intended use.

Functional composition:

- **DATA PROFILING** — examination of data structure, content and characteristics.
- **DATA QUALITY MEASUREMENT** — measurement of actual data quality.
- **DATA QUALITY COMPARABILITY** — comparability of quality assessments and results.
- **DATA QUALITY BENCHMARKING** — comparison against reference values and established benchmarks.
- **DATA QUALITY SOURCE ASSESSMENT** — assessment of data quality by source and origin.
- **DATA QUALITY DATASET ASSESSMENT** — assessment of the quality of datasets.
- **DATA QUALITY FITNESS FOR USE** — assessment of suitability for intended use.
- **DATA QUALITY INTERPRETABILITY** — assessment of whether data can be interpreted correctly.
- **DATA QUALITY SEMANTIC QUALITY** — assessment of semantic correctness and unambiguity.
- **DATA QUALITY GEOSPATIAL & MULTIMODAL ASSESSMENT** — assessment of geospatial and multimodal data quality.

**Boundary:** defining requirements and thresholds belongs to Block 1; management and remediation of identified issues belongs to Block 4. This block assesses the actual state and suitability of data. The quality dimensions already described in §14.4 provide characteristics for this assessment.

#### 14.18.4. Block 3 — CONTROL & OBSERVABILITY

**Purpose:** detect deviations, changes and deterioration in data quality in a timely manner, maintain observability, and provide information for decisions.

Functional composition:

- **DATA QUALITY MONITORING** — ongoing observation of data quality.
- **DATA QUALITY CONTROL** — control of compliance with established requirements.
- **CONTINUOUS DATA QUALITY VALIDATION** — ongoing validation of correctness.
- **DATA QUALITY ANOMALY DETECTION** — detection of anomalies.
- **DATA QUALITY ALERTING & NOTIFICATION** — alerts and notifications about deviations.
- **DATA QUALITY TREND MONITORING** — monitoring quality trends and changes over time.
- **DATA QUALITY DRIFT DETECTION** — detection of changes in data and process characteristics.
- **DATA QUALITY OBSERVABILITY** — observability of data-quality state.
- **DATA QUALITY TRACEABILITY** — traceability of control results and events.
- **DATA QUALITY CONTROL REPORTING** — reporting of control results.

**Boundary:** this block covers control, observation and detection. Root-cause analysis and remediation are handled in Block 4. The general monitoring principles in §14.11 remain applicable.

#### 14.18.5. Block 4 — ISSUE & REMEDIATION MANAGEMENT

**Purpose:** organize identification, registration, analysis, prioritization and remediation of data-quality problems, including restoration of the required state.

Functional composition:

- **DATA QUALITY ISSUE MANAGEMENT** — management of data-quality issues.
- **DATA QUALITY DEFECT MANAGEMENT** — management of data defects.
- **DATA QUALITY ERROR MANAGEMENT** — management of data errors.
- **DATA CLEANSING** — data cleansing.
- **DATA CORRECTION** — correction of data.
- **DATA REMEDIATION** — remediation of the causes and effects of quality problems.
- **ROOT CAUSE ANALYSIS** — analysis of root causes.
- **IMPACT ANALYSIS** — assessment of the impact of quality problems.
- **DATA QUALITY ESCALATION** — escalation of significant quality problems.
- **DATA QUALITY RECOVERY** — restoration of data quality after failures or degradation.

**Boundary:** monitoring and detection of deviations belong to Block 3; this block governs the handling and remediation of identified problems. Correction and historical-integrity requirements in §14.7 remain applicable.

#### 14.18.6. Block 5 — QUALITY ASSURANCE & DATA ACCEPTANCE

**Purpose:** provide justified confirmation that data meet established requirements and organize their acceptance, rejection or release for use.

Functional composition:

- **DATA QUALITY ASSURANCE** — assurance of data quality.
- **DATA QUALITY VERIFICATION** — verification of compliance with established requirements.
- **DATA QUALITY VALIDATION** — confirmation of correctness and suitability.
- **DATASET ACCEPTANCE** — acceptance of datasets.
- **DATA QUALITY ACCEPTANCE CRITERIA** — acceptance criteria.
- **DATA QUALITY REJECTION** — rejection of data that do not meet requirements.
- **DATA QUALITY CERTIFICATION** — confirmation of compliance with established requirements.
- **DATA QUALITY ATTESTATION** — formal attestation of data-quality status.
- **DATA QUALITY EVIDENCE MANAGEMENT** — management of quality evidence.
- **DATA QUALITY RELEASE APPROVAL** — approval to use or release data following assessment.

**Boundary:** measurement and assessment of actual quality belong to Block 2; ongoing control belongs to Block 3; formal assurance, acceptance and release decisions belong to this block. Acceptance and release must also respect the owning domain's authority and applicable governance requirements.

#### 14.18.7. Block 6 — DEVELOPMENT & PERFORMANCE

**Purpose:** develop the data-quality management system, assess its effectiveness, identify opportunities for improvement and increase process efficiency.

Functional composition:

- **DATA QUALITY IMPROVEMENT** — improvement of data quality.
- **CONTINUOUS DATA QUALITY IMPROVEMENT** — continuous improvement of data quality.
- **DATA QUALITY OPTIMIZATION** — optimization of quality-assurance processes.
- **DATA QUALITY MATURITY ASSESSMENT** — assessment of data-quality management maturity.
- **DATA QUALITY PERFORMANCE MANAGEMENT** — management of performance and effectiveness.
- **DATA QUALITY KPI MANAGEMENT** — management of key quality indicators.
- **DATA QUALITY COST MANAGEMENT** — management of costs associated with data quality.
- **DATA QUALITY VALUE ASSESSMENT** — assessment of the value and benefits of quality improvement.
- **DATA QUALITY PREDICTION** — prediction of data-quality state.
- **DATA QUALITY EXPERIMENTATION** — experimentation and evaluation of improvement approaches.

**Boundary:** remediation of specific identified issues belongs to Block 4; this block addresses systematic and forward-looking improvement.

#### 14.18.8. Block 7 — ORGANIZATION & ENABLEMENT

**Purpose:** provide the organizational, human, technological and resource conditions required for sustainable DATA QUALITY MANAGEMENT activity.

Functional composition:

- **DATA QUALITY OWNERSHIP** — subject-specific responsibility for data quality.
- **DATA QUALITY STEWARDSHIP** — stewardship and practical support of data quality.
- **DATA QUALITY ORGANIZATIONAL MODEL** — organizational model for data-quality activity.
- **DATA QUALITY ROLES & RESPONSIBILITIES** — participant roles and responsibilities.
- **DATA QUALITY COMPETENCY MANAGEMENT** — management of competencies.
- **DATA QUALITY TRAINING & AWARENESS** — training and awareness.
- **DATA QUALITY TOOLING** — provision and management of tools.
- **DATA QUALITY AUTOMATION** — automation of data-quality activity.
- **DATA QUALITY WORKFLOW MANAGEMENT** — organization of workflows.
- **DATA QUALITY RESOURCE MANAGEMENT** — provision and management of required resources.

**Boundary with DATA GOVERNANCE:** this block concerns the organization of practical DATA QUALITY MANAGEMENT activity. DATA GOVERNANCE retains authority over governance policies, rules, decision rights and the assignment of governance accountability. Inclusion of organizational activity here does not transfer those governance powers. Domain ownership remains with the owning domain as established in §14.3.

#### 14.18.9. Inter-system and Cross-functional Relationships

Inter-system and cross-functional relationships form a separate architectural aspect of DATA QUALITY MANAGEMENT. They are not an eighth functional block and are not counted as internal DATA QUALITY MANAGEMENT functions.

These relationships include, as applicable:

- **DATA GOVERNANCE** — governance policies, rules, decision rights, accountability and authorization of exceptions.
- **Other DATA MANAGEMENT areas** — domain data ownership, metadata, master and reference data, models and schemas, databases, storage, processing, integration, retention, backup, analytics and other relevant data responsibilities.
- **DATA SECURITY, PRIVACY & COMPLIANCE** — protection, permitted processing, privacy obligations, compliance evidence and related controls.
- **SERVICE MANAGEMENT** — shared service-level, incident, problem, change, configuration, monitoring and improvement mechanisms where applicable.
- **Functional system owners** — authoritative domain records, domain-specific quality rules, validation and correction within their areas.
- **OFFICE and authorized operational oversight** — review and oversight within expressly assigned authority, without becoming the default owner of every data category.

The existence of a relationship or dependency does not merge responsibilities, create a duplicate capability or transfer decision authority. Each area retains responsibility for its own governed subject. Shared mechanisms should be reused rather than independently duplicated.

#### 14.18.10. Structural classification and architectural limits

The seven blocks form the internal functional structure of one DATA QUALITY MANAGEMENT area. Their constituent elements do not automatically become independent CAPABILITIES.

The architecture distinguishes:

1. **Functional components** — activities performed to assess, control, maintain or improve data quality.
2. **Quality characteristics and dimensions** — properties by which data quality is described and evaluated.
3. **Methods and mechanisms** — ways of measuring, checking, detecting, analysing or reporting quality.
4. **Organizational and operational arrangements** — allocation and coordination of work, resources and responsibilities.
5. **Application contexts** — data types, architectures, domains, technologies or operating modes in which quality requirements apply.
6. **Inter-system and cross-functional relationships** — dependencies and responsibility boundaries with other architectural areas.

A characteristic, method, organizational arrangement, application context or relationship does not become a separate CAPABILITY merely because it has a distinct name or can be discussed independently.

An independent CAPABILITY requires its own governed subject, distinguishable responsibility and material architectural significance.

This functional structure establishes architectural allocation only. It does not, by itself, define detailed procedures, technical controls, data schemas, automated workflows, measurable thresholds, implementation choices or operational acceptance criteria. Those matters belong to subsequent approved design stages.



# 15. DATA SECURITY, PRIVACY & COMPLIANCE ARCHITECTURE

### 15.1. Purpose and Scope

The purpose of this layer is to establish a unified security, privacy and compliance architecture for GY-GY Club.

Security must be treated as a cross-system property of the entire Club, not as an isolated database configuration or a collection of frontend restrictions.

These requirements apply to:

- GY-GY Club identity and user accounts;
- personal profiles and participant data;
- projects, content objects and digital assets;
- private archives and bookmarks;
- communications and community activity;
- orders, payments and financial records;
- inventory, suppliers and production operations;
- OFFICE and administrative functions;
- integrations, automated processes and AI-assisted services.

This section complements:

- §9 RIGHTS, PERMISSIONS & ACCESS CONTROL;
- §11 PERSONAL SPACE & USER DATA LAYER;
- §14 DATA GOVERNANCE, QUALITY & LIFECYCLE MANAGEMENT.

It defines the security and privacy requirements under which those architectural layers must operate. It does not redefine their responsibilities.

This is a logical architecture document. It does not prescribe final SQL, RLS policies, database functions or deployment configurations.

### 15.2. Security Architecture Principles

GY-GY Club must follow these principles:

1. **Security by Design** — security requirements must be considered when designing every new module, service and data flow.
2. **Least Privilege** — every user, role, service and automated process receives only the permissions required for its defined responsibilities.
3. **Explicit Authorization** — access must be granted through an explicit authorization decision, not inferred from the mere existence of a login session.
4. **Server-Side Enforcement** — critical security rules must be enforced on trusted backend infrastructure.
5. **Data Classification** — protection requirements depend on the sensitivity and purpose of the data.
6. **Separation of Responsibilities** — identity, authentication, authorization and access enforcement are distinct mechanisms.
7. **Secure Defaults** — private or restricted access is the default where public access has not been explicitly justified.
8. **Traceability** — important security-sensitive operations must be attributable and auditable.
9. **Controlled Failure** — errors and unavailable services must not silently grant additional access.
10. **Continuous Review** — security configurations and dependencies must be periodically reviewed as the Club evolves.

### 15.3. Authentication, Identity, Authorization & Access Enforcement

These four concepts must remain separate.

**Authentication**

Confirms that a person or system has successfully established an identity.

Supabase Auth may provide the authentication mechanism, but authentication alone does not grant access to all Club resources.

**Identity**

Determines which Club participant, employee, administrator or system actor is represented by the authenticated identity.

The unified identity model defined in §4 remains authoritative.

**Authorization**

Determines whether a particular identity or system actor may perform a particular action on a particular resource, within a defined scope and under applicable conditions.

Authorization must consider:

- assigned roles and responsibilities;
- resource ownership and participation;
- explicit permissions;
- resource visibility and classification;
- relevant restrictions and consent;
- the current state of the resource or operation.

**Access Enforcement**

Ensures that the authorization decision is actually applied by the relevant system.

Enforcement must take place at the appropriate trusted boundary, including database access, Storage, server-side functions, APIs and operational services.

A frontend interface may hide unavailable actions, but hiding a button is not an access-control mechanism.

### 15.4. Role and Permission Security

The Club must use a controlled role and permission model.

Requirements:

- Roles must be explicitly defined and maintained.
- Permissions must be associated with specific operations and resource scopes.
- Administrative privileges must not be granted automatically to every authenticated user.
- Employee and OFFICE permissions must reflect actual responsibilities.
- System actors must have their own explicit permissions.
- Temporary or exceptional access must have a defined purpose and, where appropriate, an expiration.
- Privileged operations must be distinguishable from ordinary participant actions.
- Permission changes must be traceable.

The same person may have different permissions in different functional domains.

For example, access to a participant's public print gallery does not automatically grant access to their private archive, financial information or production records.

### 15.5. Backend, Database & Storage Security

Security must be enforced consistently across all data access paths.

**Database**

The architecture must account for:

- Supabase Row Level Security (RLS);
- table and schema privileges;
- database grants;
- RPC functions and stored procedures;
- triggers and automated database operations;
- privileged service roles;
- server-side authorization checks.

RLS must not be treated as the only security mechanism. Database grants, function execution privileges, application-level authorization and service-role access must also be reviewed.

Policies must be evaluated together. In particular, permissive PostgreSQL policies can combine through OR semantics, meaning a broad permissive policy may neutralize the practical effect of narrower permissive policies.

**Storage**

Storage access must follow the classification and permissions of the associated digital assets.

The architecture must support:

- explicitly public assets;
- private participant assets;
- restricted Club resources;
- internal operational materials;
- production-only files;
- temporary upload and processing resources.

Private access may use authenticated requests or time-limited signed URLs where appropriate. Signed URL validity, revocation limitations and exposure risks must be considered.

Public Storage must be an intentional publication decision, not an accidental consequence of bucket configuration.

**Server-side functions**

Operations that affect sensitive or authoritative data must verify authorization on the trusted side.

This includes order processing, inventory changes, supplier operations, production actions, financial records, rights changes and administrative functions.

### 15.6. Protection of Sensitive Data

The architecture must distinguish data according to sensitivity and potential consequences of unauthorized access.

At minimum, the following categories require explicit protection:

- personal identification and contact information;
- authentication-related information;
- private participant content and archives;
- private communications;
- rights declarations, permissions and legal evidence;
- customer and order information;
- financial and payment-related records;
- supplier and contractual information;
- inventory and production operations;
- internal OFFICE records and administrative information.

Access to one category must not automatically provide access to another.

Sensitive information must not be unnecessarily exposed through:

- public database queries;
- frontend source code;
- URLs and query parameters;
- browser storage;
- logs and debugging output;
- public Storage buckets;
- notifications and external integrations.

Where appropriate, encryption in transit and at rest must be provided by the relevant infrastructure. Additional encryption for particularly sensitive data may be considered where justified by the threat model and operational requirements.

### 15.7. Upload, File & Content Security

Every upload and import mechanism must follow common security requirements.

These include:

- file-size limits;
- permitted file-type rules;
- MIME-type validation;
- file signature or content inspection where appropriate;
- safe file naming and storage paths;
- protection against executable or malicious content;
- upload quotas and abuse prevention;
- access checks before and after processing;
- controlled temporary storage;
- safe handling of previews and generated derivatives.

The declared file extension alone must not be considered proof of the actual file type.

Malware scanning should be incorporated where the file types, exposure and operational risk justify it.

AI-based content analysis may support moderation or risk detection, but must not replace technical validation or established security controls.

### 15.8. Secrets & Environment Management

Credentials and privileged secrets must never be embedded in public frontend code or committed to the repository.

The architecture must distinguish:

- public client configuration;
- restricted backend credentials;
- service-role secrets;
- third-party API credentials;
- integration tokens;
- deployment and administrative secrets.

Requirements:

- Keep secrets outside the public repository.
- Use appropriate environment variables or managed secret storage.
- Separate development, testing and production environments.
- Avoid reusing production credentials in development.
- Limit access to secrets according to operational responsibilities.
- Rotate credentials when exposure is suspected or confirmed.
- Ensure that logs and error messages do not reveal secrets.

A value being available to the browser must never be treated as secret merely because it is stored in a configuration file.

### 15.9. Abuse Prevention & Operational Protection

The Club must consider not only unauthorized access but also excessive, automated or abusive use of legitimate interfaces.

The architecture should support:

- rate limiting;
- upload and request quotas;
- protection against repeated automated submissions;
- abuse detection;
- account and session controls;
- controlled handling of suspicious activity;
- safe error responses;
- operational monitoring.

Protection requirements must be adapted to the relevant service. A public gallery, a private archive, a chat service and an administrative financial operation do not have identical risk profiles.

### 15.10. Security Events & Auditability

Security-sensitive operations must be traceable.

Examples include:

- authentication and account security events;
- changes to roles and permissions;
- access to restricted resources where audit logging is required;
- publication and withdrawal of sensitive content;
- rights and consent changes;
- administrative operations;
- order, payment and financial actions;
- inventory and production changes;
- privileged system operations;
- security configuration changes.

Audit records should identify, where applicable:

- event type;
- actor or system identity;
- affected resource;
- timestamp;
- operation outcome;
- relevant context;
- correlation reference.

Audit records must be protected against unauthorized modification and access.

The audit layer must not become a mechanism for collecting unnecessary personal information. Its retention and access rules must be defined according to purpose and applicable requirements.

### 15.11. Security Monitoring & Incident Response

GY-GY Club must have a defined approach to identifying, assessing and responding to security incidents.

The architecture should support:

1. Detection of suspicious or abnormal activity.
2. Recording of relevant evidence.
3. Assessment of affected accounts, systems and data.
4. Containment of the incident.
5. Controlled recovery of affected services.
6. Review of the cause and required corrective actions.
7. Documentation of the incident and its resolution.

The response process must distinguish between a suspected incident, a confirmed security incident and a privacy-related personal data breach.

Where legally required, the relevant notification and reporting procedures must be followed.

AI may assist with identifying patterns, summarizing evidence and proposing responses. Decisions concerning account restrictions, incident classification, external notifications and other critical actions remain subject to human oversight.

### 15.12. Privacy by Design & Data Minimization

Privacy must be incorporated into the architecture from the beginning.

The Club should collect and process only the information necessary for a defined purpose.

For every category of personal data, the architecture must establish:

- why the data is needed;
- which system is responsible for it;
- who may access it;
- how it is used;
- whether it is shared with another service;
- how long it is retained;
- what happens when the purpose ends.

Data collected for one purpose must not automatically become available for unrelated purposes.

Public visibility, participation in a Club activity and permission to process personal data are separate concepts.

A participant's choice to publish a creative work does not imply permission to expose their private profile information or unrelated personal data.

### 15.13. Privacy Rights & Personal Data Lifecycle

The architecture must support the handling of applicable participant requests concerning personal data.

This includes the ability to manage, where legally applicable:

- access requests;
- correction requests;
- deletion requests;
- restriction of processing;
- objection to processing;
- data portability and export;
- withdrawal of consent where consent is the applicable legal basis.

These operations must be coordinated with the data lifecycle and dependency rules defined in §11 and §14.

A deletion request must not trigger uncontrolled deletion of records that must be retained under an applicable legal obligation or that are required to preserve the integrity of a completed transaction.

The architecture must distinguish personal data deletion, account deactivation, content removal, archival retention and legal retention requirements.

The applicable legal basis and handling procedure must be determined for each relevant processing purpose.

### 15.14. Consent, Transparency & External Services

Where consent is the appropriate legal basis, it must be recorded in a way that allows the Club to establish:

- what the participant agreed to;
- when the agreement was given;
- which version of the relevant notice or terms applied;
- the scope and purpose of the consent;
- whether and when it was withdrawn.

Consent must not be assumed from general account registration or from the use of a Club feature.

The architecture must also account for third-party service providers, including hosting, analytics, AI services, communications, payment providers and other integrations.

Before connecting a provider, the Club must consider:

- the data shared with the provider;
- the purpose of the transfer;
- the provider's role in processing;
- the applicable contractual arrangements;
- data location and international transfer implications;
- retention and deletion capabilities;
- security and access controls.

Only the minimum data required for the integration should be transferred.

### 15.15. GDPR & European Privacy Requirements

Because GY-GY Club is being developed in France and within the European Union, the architecture must take account of the General Data Protection Regulation (GDPR) and applicable French data-protection requirements.

This section establishes technical and organizational design requirements. It is not a legal opinion or a substitute for legal review.

The architecture must be capable of supporting:

- identification of the relevant data controller and processors;
- documentation of processing purposes and legal bases;
- data minimization and purpose limitation;
- transparency and privacy notices;
- applicable participant rights;
- retention and deletion rules;
- appropriate technical and organizational security measures;
- management of processors and external providers;
- assessment of international data transfers;
- personal data breach management.

The actual controller/processor roles must be determined according to the real operating model and contractual relationships, not assumed solely from the technical architecture.

A legal and privacy review must be completed before the Club begins processing personal data at operational scale or introduces higher-risk processing activities.

Where appropriate, the need for a Data Protection Impact Assessment (DPIA) must also be evaluated.

### 15.16. Security Requirements for AI & Automated Services

AI services and automated processes must operate within the same security and privacy framework as other Club components.

Requirements:

- AI services receive only the data necessary for their assigned task.
- Private participant data must not be exposed to an AI provider without an appropriate purpose and legal basis.
- AI-generated recommendations do not grant permissions.
- AI cannot independently change access rights or legal declarations.
- AI cannot autonomously delete personal, financial, legal or production records.
- Automated operations must use explicit system identities and limited permissions.
- Important automated actions must be attributable and traceable.
- Human approval remains necessary for critical decisions.

The Club's general AI governance principle remains in force: AI observes, analyzes, predicts and recommends; operational authority and responsibility remain with designated humans.

### 15.17. Backup & Disaster Recovery Integration

Security architecture must account for the protection and recoverability of important data and operational systems.

However, backup policies, recovery objectives, backup schedules, restoration procedures, disaster scenarios and continuity planning are outside the scope of this section.

They belong to the separate architectural topic:

**GY-GY CLUB — BACKUP & DISASTER RECOVERY ARCHITECTURE**

This section must remain compatible with that future architecture.

Backup and recovery mechanisms must also respect applicable access, privacy, retention and deletion requirements.

### 15.18. Existing Implementation Findings & Security Review Requirements

The limited read-only inspection of the current Supabase public schema and selected application files identified several security-related indicators requiring further verification.

These observations are not a complete security audit and do not establish that an incident or successful exploit has occurred.

Findings include:

- The `club-prints` and `store-items` Storage buckets were found configured as public.
- A broad permissive `ALL` policy with a `true` condition was found on `club_prints`. Because permissive PostgreSQL policies combine through OR semantics, this may override the practical restrictions of narrower permissive policies.
- Public read and insert policies were found on `income_entries`.
- Public insert and delete policies were found on `store_items`.
- `core/auth.js` `requireAuth()` checks for the existence of an authenticated session but does not itself verify administrative or employee roles.
- The inspected body of `receive_supplier_order()` did not reveal a separate authorization check. Its effective security must still be verified through grants, execution privileges and calling paths.

These findings must be treated as indicators for a dedicated security review, not as a complete description of the current security posture.

**Mandatory review before launch**

Before GY-GY Club enters operational use involving participant personal data, financial information or production operations, a dedicated security and RLS audit must be completed.

The audit must cover at least:

1. All relevant schemas, tables and database privileges.
2. Every RLS policy, including interactions between permissive and restrictive policies.
3. Storage bucket visibility and object-level policies.
4. RPC functions, stored procedures, triggers and execution privileges.
5. Authentication, role assignment and authorization checks.
6. Frontend exposure of credentials and sensitive data.
7. Backend and third-party integrations.
8. Upload validation and file access.
9. Security logging and incident response.
10. Access to personal, financial, supplier and production information.

Existing triggers, functions and operational dependencies must be understood before any security changes are made.

No policies, triggers, functions, production data or existing operational processes are to be modified as part of this architecture document.

Any remediation must be planned, tested and approved separately.

### 15.19. Implementation Strategy

Security implementation must follow the same controlled migration principles as the rest of the Data Architecture.

The recommended sequence is:

1. Complete the inventory of current access paths and security dependencies.
2. Perform the dedicated security and RLS audit.
3. Classify existing data and resources by sensitivity and access requirements.
4. Define the target role and permission model.
5. Define backend authorization and Storage access contracts.
6. Prepare and test policy changes in a controlled environment.
7. Verify that existing workflows continue to function correctly.
8. Migrate gradually, with explicit approval before production changes.
9. Establish ongoing monitoring and periodic review.

Security remediation must not break existing Atelier, OFFICE, inventory, production or other operational workflows.

### 15.20. Architectural Outcome

The GY-GY Club Data Architecture must provide a consistent foundation in which:

- authentication does not automatically imply authorization;
- every resource has an explicit access model;
- sensitive data is protected according to its purpose and classification;
- private and public content remain clearly separated;
- backend and database controls enforce security independently of frontend presentation;
- uploads and integrations follow controlled validation and access rules;
- personal data is processed transparently and according to applicable requirements;
- security-sensitive actions are traceable;
- AI and automated processes operate with limited, explicit permissions;
- security changes are tested and introduced without uncontrolled disruption.

Security, privacy and compliance are shared architectural responsibilities. Every functional domain must implement them through the common identity, permission, asset, event and data-governance mechanisms while remaining responsible for the protection of its own authoritative data.
# 16. DATA ARCHITECTURE IMPLEMENTATION & MIGRATION STRATEGY

### 16.1. Purpose

This section defines how the GY-GY Club Data Architecture will move from an approved logical model to a working technical implementation.

Its purpose is to establish a controlled implementation and migration strategy that:

- preserves existing operational functionality;
- avoids unnecessary rewrites;
- identifies dependencies before changing them;
- introduces common data services in a consistent order;
- separates architectural decisions from technical implementation details;
- supports gradual migration of existing data;
- allows new Launch Complexes and functional domains to be added without rebuilding the common foundation.

This section defines the implementation approach, not the final database schema.

SQL definitions, migrations, RLS policies, Storage configurations, application code and deployment procedures must be prepared separately, after the relevant architectural decisions have been approved.

### 16.2. Implementation Principles

Implementation must follow these principles:

**1. Architecture Before Database Changes**

The logical data model and relationships must be sufficiently defined before creating or modifying physical database structures.

**2. Understand Before Replacing**

Existing tables, functions, triggers, application modules and workflows must be examined before any replacement or removal is considered.

**3. Gradual Migration**

The Club must not depend on a single large-scale migration that attempts to replace all existing structures at once.

**4. Preserve Operational Continuity**

Existing visitor-facing and OFFICE workflows must continue to function during migration, unless a separately approved change explicitly modifies them.

**5. One Authoritative Source**

Every important data domain must have a clearly defined authoritative source. Temporary duplication during migration must not create competing sources of truth.

**6. Common Services First**

Shared infrastructure should be implemented as common services and reused by functional domains instead of being independently recreated in each location.

**7. Explicit Dependencies**

Data relationships, integration contracts and operational dependencies must be documented before implementation.

**8. Reversible Changes Where Possible**

Each migration stage should have a defined rollback or recovery approach.

**9. Controlled Approval**

No production database, Storage, security policy or operational workflow changes may be made without explicit approval of the proposed changes.

**10. Evidence-Based Completion**

A component is not considered implemented merely because its database structure or interface exists. Its required behavior and integration must be tested.

### 16.3. Implementation Readiness

Before implementing a particular architectural component, its readiness must be evaluated.

At minimum, the following questions must have clear answers:

- What responsibility does the component own?
- Which logical entities does it use?
- Which existing structures does it replace, extend or reference?
- Which systems depend on it?
- What are its inputs and outputs?
- Which permissions and security requirements apply?
- What data must be migrated?
- What must remain compatible with existing functionality?
- How will correctness be tested?
- What is the rollback or recovery approach?

A component with unresolved critical dependencies must not be treated as ready for production implementation.

### 16.4. Implementation Phases

The Data Architecture should be implemented through the following phases.

#### Phase 1 — Architecture Consolidation

Complete and review the logical architecture.

Activities:

- review the approved sections of this document;
- verify consistency between the common architecture and functional-domain documents;
- identify missing architectural decisions;
- identify duplicated responsibilities;
- confirm common-service ownership;
- establish a register of open questions and dependencies.

Deliverable:

An approved logical architecture baseline.

#### Phase 2 — Existing System Inventory

Build a reliable picture of the current implementation.

Activities:

- inventory Supabase schemas, tables and relationships;
- inspect Storage buckets and object references;
- review RLS policies and database grants;
- inventory functions, triggers and RPC operations;
- inspect application modules and their data access paths;
- identify localStorage, sessionStorage and other temporary storage dependencies;
- identify existing identifiers and relationships;
- map OFFICE and functional workflows to their underlying data structures.

Deliverable:

An Existing System Inventory and Dependency Map.

The inventory must distinguish verified findings from assumptions and items requiring further inspection.

#### Phase 3 — Target Logical Data Model

Translate the approved architecture into a detailed logical model.

Activities:

- define logical entities and their responsibilities;
- define stable identifiers;
- define relationships and cardinality;
- identify authoritative ownership of each entity;
- define lifecycle states where necessary;
- define references between common and functional domains;
- define important integrity constraints;
- identify historical and legacy compatibility requirements.

Deliverable:

An approved logical data model.

This phase does not yet require creating all physical tables.

#### Phase 4 — Physical Database & Storage Design

Translate the logical model into a technical design for the selected infrastructure.

Activities:

- determine which logical entities require independent physical structures;
- define database tables and relationships;
- define constraints and indexes;
- determine which operations require database functions;
- define Storage organization and access patterns;
- define RLS and database privilege requirements;
- define server-side integration contracts;
- determine which existing structures can be retained or extended.

The design must avoid both extremes:

- one universal table attempting to represent unrelated domains;
- unnecessary fragmentation into many structures without clear responsibility.

Deliverable:

A reviewed physical implementation design.

#### Phase 5 — Common Infrastructure Implementation

Implement the shared mechanisms required by multiple functional domains.

The recommended implementation order is:

1. CLUB IDENTITY and stable user references.
2. Ownership and participation references.
3. Common authorization and permission enforcement.
4. PROJECT and CONTENT OBJECT references.
5. DIGITAL ASSET management.
6. VERSION and HISTORY mechanisms.
7. PROVENANCE and CONTENT LINEAGE.
8. RIGHTS and PERMISSIONS integration.
9. COLLECTION and PUBLICATION mechanisms.
10. PERSONAL SPACE services.
11. ACTIVITY, EVENT and NOTIFICATION mechanisms.
12. Common data governance and security controls.

This order is a dependency-oriented recommendation, not a requirement to complete every service before any functional work can proceed.

Some components may be implemented in parallel if their contracts and dependencies are already stable.

Deliverable:

A tested common data foundation available for integration by functional domains.

#### Phase 6 — Functional Domain Migration

Migrate functional systems onto the common foundation.

The migration must be performed by domain, not by indiscriminately replacing all existing data structures.

Relevant domains include:

- PRINT CORE;
- CHAT CORE;
- ATELIER;
- ORDER MANAGEMENT;
- PRODUCTION MANAGEMENT;
- INVENTORY MANAGEMENT;
- FINANCIAL MANAGEMENT;
- De-Stress Studio;
- OFFICE.

Each domain must retain ownership of its authoritative functional data while using common identity, assets, permissions, history and integration services.

Deliverable:

Functional domains operating through approved common data contracts.

#### Phase 7 — Legacy Integration & Controlled Retirement

Legacy structures must be retired only after their responsibilities and dependencies have been successfully transferred.

Activities:

- identify all consumers of the legacy structure;
- map legacy identifiers to the new model;
- migrate or preserve required records;
- introduce compatibility references where needed;
- verify application and database dependencies;
- test all affected workflows;
- confirm that no active process still depends on the legacy behavior;
- obtain explicit approval before removing the old structure.

A legacy table must not be deleted merely because a replacement table has been created.

Deliverable:

A verified migration record and an approved legacy retirement decision.

#### Phase 8 — Validation & Operational Acceptance

Validate the complete implementation against the approved architecture.

Activities:

- verify data integrity;
- verify identity and reference consistency;
- test authorization and RLS;
- test Storage access;
- test version and history preservation;
- test cross-system workflows;
- test error handling and recovery;
- verify auditability;
- test performance under expected usage;
- verify OFFICE operational visibility.

Deliverable:

An implementation acceptance record for each migrated domain.

### 16.5. Unified Migration Classification

Every existing structure, data set, interface or operational capability considered for architectural transition must be assigned one primary migration classification. The classification describes the intended architectural treatment; it is not an implementation status and does not authorize a live change.

The unified classification is:

1. **RETAIN** — preserve the existing structure or capability without changing its essential responsibility.
2. **EXTEND** — preserve it while adding fields, relationships, constraints or controlled capabilities.
3. **INTEGRATE** — retain it as an independently owned component while establishing explicit relationships or interfaces with common services or other domains.
4. **SPLIT** — separate combined responsibilities into distinct logical or physical components where their ownership, lifecycle or constraints differ.
5. **MERGE** — consolidate structures or responsibilities that represent the same logical responsibility, after dependencies and historical references have been verified.
6. **REPLACE** — transfer responsibility to a new implementation through a documented, validated and authorized transition.
7. **ARCHIVE** — preserve a structure or data set for historical, legal, evidentiary or reference purposes without treating it as an active operational source.
8. **DEPRECATE** — formally mark a structure or capability as scheduled for retirement, while it may remain temporarily available during a controlled transition.
9. **REMOVE** — remove a structure or data only after dependency, integrity, security, retention and authorization checks, with explicit approval.
10. **INVESTIGATE** — defer classification because available evidence is insufficient or contradictory.

A classification record must identify its scope, rationale, evidence, responsible owner, dependencies, risks, proposed target treatment and current decision status. Where different parts of a structure require different treatment, the scope must be divided into separately traceable records rather than forcing one classification onto unlike responsibilities.

Classification is a planning decision only. It does not authorize implementation, modification, replacement, migration, retirement or deletion. The classification and its evidence are tracked through the single Architecture & Migration Register defined in §16.13. Detailed legacy compatibility records under §17 support that register and must not establish a competing register.

### 16.6. Legacy Data Mapping & Identifier Preservation

Migration must preserve the meaning and traceability of existing records.

Requirements:

- Preserve original identifiers where possible.
- Introduce explicit mapping where new identifiers are required.
- Preserve links between content, assets, users, orders and production records.
- Record unresolved or ambiguous references.
- Distinguish missing information from verified information.
- Do not invent authorship, ownership or rights declarations.
- Do not automatically merge potentially duplicated users or content.
- Preserve relevant timestamps and historical information.
- Keep references to original records where needed for auditability.

For legacy records whose provenance or rights are incomplete, the migration must preserve that uncertainty rather than silently assigning new values.

### 16.7. Data Migration Controls

Every migration involving existing data must have a defined process.

A migration plan should identify:

1. Source structures.
2. Target structures.
3. Data mapping rules.
4. Transformation rules.
5. Validation rules.
6. Expected record counts or reconciliation criteria.
7. Error handling.
8. Duplicate handling.
9. Dependency handling.
10. Rollback or recovery procedure.

Migration execution should be tested against a representative dataset before production execution.

Where appropriate, the process may use staged migration:

- prepare the target structures;
- copy or transform the required records;
- validate the migrated data;
- synchronize changes during the transition;
- switch the relevant application workflow;
- verify the new authoritative path;
- retire the old path only after acceptance.

The exact synchronization strategy must be selected according to the domain and the possibility of concurrent changes.

### 16.8. Integration & Compatibility Strategy

During migration, old and new components may temporarily coexist.

This must be controlled through explicit integration contracts.

Requirements:

- Identify which system owns each record.
- Define which system may create or modify it.
- Use stable references between systems.
- Avoid uncontrolled bidirectional synchronization.
- Prevent duplicate processing of repeated events.
- Use idempotent operations where appropriate.
- Define error and retry behavior.
- Provide reconciliation mechanisms for important workflows.

Temporary compatibility mechanisms must have an owner, a purpose and a planned retirement condition.

They must not become permanent undocumented architecture.

### 16.9. Testing Strategy

Testing must cover both individual components and complete user or operational workflows.

**Unit and Component Testing**

Verify individual services, data operations, validation rules and state transitions.

**Integration Testing**

Verify interactions between identity, content, assets, permissions, collections and functional domains.

**Security Testing**

Verify authentication, authorization, RLS, database privileges, Storage policies, RPC functions and privileged operations.

**Migration Testing**

Verify record mapping, integrity, history preservation, compatibility and rollback procedures.

**Workflow Testing**

Test complete scenarios from the participant interface through backend processing and, where relevant, OFFICE.

Examples include:

- participant creates and saves a print;
- participant publishes a print with the required permissions;
- participant sends a design to Atelier;
- Atelier creates an order referencing the correct design version;
- the order enters the operational workflow;
- production and inventory records are updated;
- OFFICE can inspect the relevant operational information;
- the participant can return to their personal archive and find the original work.

**Regression Testing**

Verify that existing functions not included in the migration continue to work.

### 16.10. Deployment & Change Management

Database and application changes must be introduced through controlled deployment procedures.

Requirements:

- Maintain versioned implementation changes.
- Separate development, testing and production environments.
- Review database migrations before execution.
- Test changes against the expected existing state.
- Document dependencies and expected effects.
- Define the deployment order.
- Define rollback or recovery conditions.
- Verify the result after deployment.
- Record the approved change and its implementation status.

Changes to production policies, triggers, functions and data must not be bundled into unrelated updates without explicit review.

Where a change affects several domains, each affected domain must be included in the validation plan.

### 16.11. Implementation Prioritization

Implementation priority should be based on architectural dependency, operational risk and actual project needs.

The recommended priority groups are:

**Priority A — Foundation & Risk Reduction**

- identity mapping;
- authorization and access-control model;
- security and RLS audit;
- data ownership;
- common asset references;
- protection of existing content and records.

**Priority B — Core Data Capabilities**

- projects and content objects;
- version history;
- provenance;
- rights and permissions integration;
- collections and publication;
- personal archive and bookmarks.

**Priority C — Cross-System Operations**

- common events and notifications;
- order management;
- production and inventory references;
- financial data separation;
- OFFICE integration.

**Priority D — Expansion & Optimization**

- advanced search and cataloguing;
- analytics and reporting;
- additional automation;
- AI-assisted classification and recommendations;
- performance and scale improvements.

This prioritization must be reviewed against the actual Launch Complex implementation plan. It must not delay essential functionality merely to complete unrelated architectural capabilities.

### 16.12. Implementation Status & Completion Criteria

Each architectural component must have an explicit implementation status.

Recommended statuses:

- **PLANNED** — identified but not yet designed in sufficient detail.
- **DESIGN IN PROGRESS** — logical or technical design is being prepared.
- **DESIGN APPROVED** — design reviewed and approved.
- **IMPLEMENTATION IN PROGRESS** — development or migration has started.
- **IMPLEMENTED** — technical implementation exists.
- **TESTING** — validation is in progress.
- **ACCEPTED** — implementation has passed the required acceptance criteria.
- **DEPRECATED** — replacement or retirement has been approved.
- **RETIRED** — no longer used operationally, with required historical records preserved.

A component must not be marked ACCEPTED solely because its code has been deployed.

Acceptance requires:

- approved design;
- functioning implementation;
- verified data integrity;
- verified security controls;
- successful integration tests;
- documented dependencies;
- operational acceptance where relevant.

### 16.13. Architecture & Migration Register

A central implementation register should track:

- component or domain;
- architectural section;
- current implementation;
- target implementation;
- migration classification;
- dependencies;
- open questions;
- risk level;
- responsible party;
- current status;
- test and acceptance evidence;
- approved changes;
- outstanding actions.

The register must provide a clear distinction between:

- confirmed existing functionality;
- partially implemented functionality;
- planned architecture;
- temporary compatibility mechanisms;
- unresolved issues;
- accepted production components.

This register should be connected to the wider GY-GY Club architecture documentation and updated when implementation decisions change.

It is a project governance and tracking mechanism, not a replacement for the detailed technical specifications of individual services.

### 16.14. AI-Assisted Implementation Governance

AI tools may support the implementation process through:

- code and schema analysis;
- dependency discovery;
- documentation;
- migration planning;
- test generation;
- comparison of existing and target models;
- detection of inconsistencies;
- risk analysis;
- technical recommendations.

AI-generated code, SQL, migrations and security policies must be reviewed and tested before execution.

AI must not independently:

- modify production data;
- deploy database changes;
- remove existing structures;
- change security permissions;
- replace operational workflows;
- approve its own migration results.

Critical implementation and production decisions remain under human control.

### 16.15. Relationship with Other Architectural Documents

This section defines the common implementation strategy and the unified migration classification. Detailed domain responsibilities and specialized controls remain with their authoritative documents.

The relationship is as follows:

- **GY-GY CLUB — COMMON ARCHITECTURE** — club-wide architectural principles and shared services.
- **Common Data Architecture §14** — data governance, quality and lifecycle requirements that continue to apply during migration.
- **Common Data Architecture §15** — security, privacy, compliance, secrets and disaster-recovery integration requirements.
- **Common Data Architecture §17** — evidence-based inventory and compatibility assessment of existing database structures and dependencies.
- **Common Data Architecture §18** — controlled migration execution, independent validation, acceptance, ownership transfer, resumption, monitoring and closure.
- **Functional Domain Architectures** — authoritative domain entities, business rules, execution permissions and operational acceptance criteria.
- **ORCHESTRA architecture and Transition Contract** — technical coordination and lifecycle control for ORCHESTRA-managed TASKs; they do not grant ORCHESTRA authority over another domain's execution.
- **GENERATOR architecture and Authorization Control Specification** — ownership of creative JOB/GENERATION OPERATION/ATTEMPT execution, creative authorization, RESULT and the decision to continue a generation operation.
- **TD-009 and TD-010** — security/access/secrets and routing/coordination/recovery/monitoring details respectively; unresolved items remain open until their dedicated specifications and decisions are completed.
- **GY-GY CLUB — BACKUP & DISASTER RECOVERY ARCHITECTURE** — backup and recovery knowledge; it does not by itself establish runtime service recovery or execution authority.
- **Service Validation and Acceptance Management**, **Service Monitoring and Observability Management**, and **SFW-010 API Integration** — reusable service-level validation, acceptance, integration and monitoring mechanisms.

These documents must be applied together without duplicating their authoritative responsibilities. Where a specialized document is incomplete, the relevant migration activity remains limited or blocked to the extent required by the unresolved dependency.

### 16.16. Architectural Outcome

The implementation and migration strategy must allow GY-GY Club to evolve from its existing technical foundation into a coherent, extensible and maintainable data architecture.

The result must provide:

- a clear, evidence-based path from existing structures to approved target responsibilities;
- preservation of valuable legacy data, operational knowledge, identifiers and history;
- one traceable Architecture & Migration Register with detailed compatibility evidence supporting it;
- explicit ownership of authoritative data and execution responsibilities;
- independent validation of component versions, schemas, references and migrated-data integrity;
- controlled security, access and secrets transfer;
- explicit acceptance, resumption, monitoring, closure and source-retirement decisions;
- gradual implementation without unnecessary disruption;
- measurable progress, documented exceptions and verifiable acceptance evidence;
- the ability to add future Launch Complexes without redesigning the entire data foundation.

The Data Architecture is an evolving system governed through controlled stages. A migration classification, technical completion or successful data transfer does not by itself establish acceptance, authorize operational resumption or authorize deletion of the source.

# 17. EXISTING DATABASE COMPATIBILITY

### 17.1. Purpose and Scope

This section defines how the target GY-GY Club Data Architecture relates to the existing technical implementation.

Its purpose is to:

- document the current database and application structures relevant to the target architecture;
- identify existing functionality that must be preserved;
- identify structures that combine several responsibilities;
- identify dependencies between tables, functions, triggers, Storage and application modules;
- establish compatibility requirements for future migration;
- prevent accidental loss of operational data or functionality.

This section is based on the limited read-only inspection of the existing Supabase project and selected application files.

It is not a complete database inventory, a complete code audit or a final security assessment.

All findings must be verified against the actual implementation before technical changes are planned.

### 17.2. Compatibility Principles

The transition to the target architecture must follow these principles:

1. Existing operational data must be preserved unless removal is separately justified and approved.
2. Existing identifiers and relationships must be retained or explicitly mapped.
3. A new logical entity does not automatically require an immediate new physical table.
4. Existing tables may temporarily support several logical responsibilities during migration.
5. New functionality must not silently change the meaning of legacy records.
6. Triggers, functions and database-side automation must be treated as operational dependencies.
7. Application modules must be inspected before database structures are replaced.
8. Temporary compatibility mechanisms must be documented and have a planned retirement condition.
9. Security weaknesses must be addressed through a separately reviewed remediation plan.
10. Production changes must be tested and explicitly approved.

### 17.3. Existing Identity & User References

The inspected implementation uses Supabase Auth and several existing user-reference mechanisms.

Relevant findings:

- Supabase `auth.users` exists as the authentication identity source.
- The selected public-schema inventory did not reveal a universal Club User profile structure.
- `club_prints` contains `from_user_id` and `from_user_name`.
- `print_likes` references `passport_id`.
- `core/clubBase.js` can assign `unknown` as a default user ID or name.
- `core/auth.js` provides a thin authentication wrapper.

These structures do not yet establish the complete unified identity model described in §4.

**Compatibility requirements:**

- Do not assume that `auth.users.id`, Passport ID and `from_user_id` are interchangeable.
- Introduce explicit identity mapping where necessary.
- Preserve legacy identifiers during transition.
- Do not infer authorship or ownership from a display name.
- Identify records with missing, unknown or ambiguous user references.
- Preserve existing relationships until their replacements are verified.

### 17.4. Existing Content & Print Structures

The inspected implementation includes `club_prints`, which currently serves as a public print catalogue or gallery-related structure.

It contains fields and functionality associated with:

- image references;
- Storage paths;
- categories;
- user references;
- publication state;
- dates;
- likes;
- public-like settings.

It is connected to other structures and workflows.

Known relationships include:

- `print_likes.print_id` references `club_prints.id`;
- `embroidery_products.design_id` references `club_prints.id`;
- `gallery_events` records print and product selection or ordering events;
- `destress-studio.html` reads published `club_prints` records for gallery display.

The current structure combines aspects of content identification, publication, gallery presentation and user interaction.

It is not yet a complete implementation of CLUB PROJECT, CONTENT OBJECT, CONTENT VERSION, DIGITAL ASSET, COLLECTION and PUBLICATION as separate logical entities.

**Compatibility requirements:**

- Preserve existing print identifiers.
- Preserve `print_likes` relationships.
- Preserve `embroidery_products.design_id` relationships.
- Preserve relevant `gallery_events` references.
- Preserve the ability to display existing published prints during migration.
- Do not assume that every `club_prints` record represents a complete creative project.
- Do not treat the `published` field as a complete publication history.
- Introduce new content and asset references without prematurely removing legacy fields.

### 17.5. Existing Storage Configuration

The inspected Supabase project includes two Storage buckets:

- `club-prints`;
- `store-items`.

Both were found configured as public during the limited inspection.

The current application uses `club-prints` for print-related assets. The `store-items` bucket is associated with store-related assets.

These buckets do not yet provide the complete logical asset classification, ownership, provenance, versioning and access model defined in §6.

**Compatibility requirements:**

- Preserve existing file paths and references during transition.
- Inventory which database records reference each bucket.
- Identify which files are public by design and which should become private or restricted.
- Define target access rules before changing bucket visibility.
- Review signed URL and authenticated access requirements.
- Do not delete or move existing objects without dependency checks.
- Introduce common asset metadata and references gradually.

Bucket visibility changes may affect existing pages and integrations. They must therefore be separately tested and approved.

### 17.6. Existing Personal Space Implementation

The inspected `modules/destress-personal-space.js` stores text-based personal archive and bookmark information in `localStorage`.

This is a partial local implementation rather than a universal persistent Club service.

The target architecture requires MY ARCHIVE and BOOKMARKS to be independent common user tools, as defined in §11.

**Compatibility requirements:**

- Identify the actual stored data format and keys.
- Preserve existing participant data where migration is required.
- Distinguish archive entries from bookmarks.
- Preserve references to original content where available.
- Avoid turning a bookmark into an independent copy of the original material.
- Provide a migration path from local browser storage to the future common service.
- Avoid assuming that data stored in one browser exists on other devices.

The migration must not silently erase a participant's locally stored information.

### 17.7. Existing Cross-System Handoff

The inspected `modules/toAtelier.js` implements a temporary transfer mechanism.

Its current behavior includes:

- the `gygy_inbox_print` session-storage key;
- conversion of a Blob into a Data URL;
- storage of `{dataUrl, from, at}`;
- navigation to `atelier.html?inbox=1&from=...`.

This mechanism transfers an image to Atelier but does not represent a complete persistent handoff of a creative project.

It does not independently provide:

- a stable project reference;
- a content object reference;
- an exact content version;
- full asset metadata;
- provenance;
- rights and permissions;
- a durable transfer history.

**Compatibility requirements:**

- Preserve the current working handoff until a replacement is tested.
- Define the target handoff contract using stable references.
- Ensure the target mechanism can transfer the exact intended design version.
- Preserve relevant origin and rights information.
- Avoid making a temporary Data URL the permanent identity of the design.
- Verify the entire participant-to-Atelier workflow before retiring the legacy mechanism.

### 17.8. Existing Order, Inventory & Production Structures

The limited inspection identified the following structures:

- `income_entries`;
- `supplier_orders`;
- `supplier_order_items`;
- `production_batches`;
- `production_log`;
- `embroidery_products`;
- `pricing_params`.

The current implementation uses these structures in existing operational processes.

`income_entries` currently contains information associated with customer orders and financial-operational activity.

It must not automatically be treated as the permanent authoritative model for all orders, accounting entries and production operations.

The target architecture separates:

- ORDER MANAGEMENT;
- FINANCIAL MANAGEMENT;
- INVENTORY MANAGEMENT;
- PRODUCTION MANAGEMENT;
- SUPPLIER MANAGEMENT.

**Compatibility requirements:**

- Preserve current order and financial records.
- Identify which fields represent order information and which represent financial information.
- Identify all links between orders, products, materials and production records.
- Preserve historical cost and production information.
- Define explicit identifiers before separating responsibilities.
- Avoid double-counting financial or inventory operations during migration.
- Preserve the current operational workflow until its replacement has been validated.

### 17.9. Existing Triggers & Database Functions

The inspected database contains operational triggers and functions.

Known examples include:

- `on_atelier_order_insert()` — initiates material deduction following an Atelier order insertion;
- `on_supplier_order_received()` — initiates processing after a supplier order is received;
- `receive_supplier_order()` — participates in supplier receipt processing;
- other inventory and production-related functions.

These are not merely technical details. They participate in actual operational workflows.

**Compatibility requirements:**

- Inventory all triggers and their attached tables.
- Identify all functions invoked directly or indirectly.
- Determine execution order and side effects.
- Verify grants and execution privileges.
- Identify which application operations depend on them.
- Determine whether operations are idempotent.
- Define how errors and partial failures are handled.
- Preserve required behavior when introducing replacement services.

No trigger or function should be disabled or rewritten solely because a new domain model has been proposed.

### 17.10. Existing OFFICE Dependencies

The current OFFICE environment includes accounting, supplier, inventory and production-related components.

The inspected accounting documentation describes a process involving:

Suppliers → Contractors → Inventory → Production → Finished Goods returned to Inventory → Club Prints → Reviews.

The existing implementation and documentation must be mapped against the target domain model.

The target architecture must preserve relevant business processes while clarifying the separate responsibilities of:

- financial records;
- supplier operations;
- inventory movements;
- production records;
- publication and review activity.

The exact relationships must be verified before implementation.

OFFICE must continue supporting multiple Launch Complexes as defined in §14.

### 17.11. Existing Security & Access Dependencies

The limited read-only inspection identified security-related implementation characteristics requiring separate review.

These include:

- public Storage buckets `club-prints` and `store-items`;
- a broad permissive policy on `club_prints`;
- public read and insert policies on `income_entries`;
- public insert and delete policies on `store_items`;
- `core/auth.js` checking session existence without independently checking administrative or employee roles;
- no separate authorization check identified in the inspected body of `receive_supplier_order()`, with effective grants and execution privileges still requiring verification.

These observations are recorded as risk indicators, not as a complete assessment of the security posture.

The required security audit and remediation process are defined in §15.

### 17.12. Legacy Compatibility Register

Detailed compatibility records must be maintained for relevant legacy structures. These records support the central Architecture & Migration Register defined in §16.13 and must not establish an independent or competing Migration Register.

Recommended compatibility-record fields include:

- legacy structure name and technical location;
- current responsibility and authoritative owner;
- known fields, identifiers and relationships;
- dependent application modules, triggers and functions;
- relevant Storage objects and external interfaces;
- target logical entities and target owner;
- migration classification according to §16.5;
- unresolved dependencies and risks;
- evidence and verification status;
- proposed or approved migration decision.

Each legacy structure must be classified according to the unified migration classification defined in §16.5.

Detailed compatibility records support the central Architecture & Migration Register defined in §16.13. They must not establish an independent or competing Migration Register.

Classification is a planning decision and does not authorize implementation, modification, replacement or deletion.

### 17.13. Limits of the Current Inspection

The findings in this section are based on a limited inspection of selected Supabase structures and application files.

The following areas require further verification:

- complete public and non-public schema inventory;
- all foreign keys and indirect relationships;
- all database triggers and functions;
- all grants and execution privileges;
- all RLS policies and their combined effects;
- all Storage objects and references;
- all application modules that read or write the identified structures;
- all operational workflows and error-handling paths;
- all deployment and migration history;
- any additional repositories or external services involved in the current implementation.

The absence of a structure from the inspected material must not be interpreted as proof that it does not exist elsewhere.

### 17.14. Architectural Outcome

The compatibility strategy must ensure that:

- existing data and operational knowledge are preserved;
- legacy identifiers remain traceable;
- dependencies between tables, triggers, functions and application modules are understood;
- the target logical model can coexist with legacy implementation during migration;
- no existing workflow is removed without a verified replacement;
- security-related findings are addressed through a separate controlled review;
- migration decisions are documented and approved;
- the transition to the target architecture remains gradual and auditable.

The existing implementation is the starting point for architectural evolution, not disposable material to be replaced wholesale.

# 18. CONTROLLED DATA MIGRATION & VALIDATION

### 18.1. Purpose and Scope

This section defines the controls governing migration of data, configuration, services and operational responsibilities between source and target environments within GY-GY Club.

It applies to migration planning, execution, continuity, validation, security and access transfer, service and domain integration, acceptance, execution-ownership transfer, post-migration resumption, monitoring, closure and source retirement.

It establishes common requirements. It does not replace the specialized architecture, authorization model or operational rules of GENERATOR, ORCHESTRA, OFFICE, PRINT CORE, ATELIER or any other functional domain. A logical migration requirement does not by itself establish a physical database design, API, state machine or implemented capability.

### 18.2. Migration Principles and Invariants

All migration activity must preserve the following invariants:

1. **Historical immutability.** Existing events, attempts, results, financial records, authorization decisions and other historical facts must not be rewritten to make the target environment appear consistent. Corrections are recorded as new, traceable events or records.
2. **Preserved identity and provenance.** Existing identifiers and relationships are retained where possible. Any controlled remapping records both the old and new references and the evidence supporting the change.
3. **One authoritative source and owner.** Each migrated data or execution scope must have one clearly identified authoritative owner. Uncoordinated dual writing or dual execution is prohibited.
4. **Unknown is not failure.** An UNKNOWN outcome is not automatically a failed operation. The system must reconcile available evidence and external effects before deciding whether retry or continuation is safe.
5. **Recovery is not authorization.** Restoring data, configuration, a service or an environment does not automatically restore expired, revoked or blocked permissions, nor does it authorize operational resumption.
6. **Integrity before continuity.** Continuity must not be claimed unless the relevant data, references, provenance and execution state have been sufficiently validated.
7. **Independent validation.** Passing one validation dimension cannot compensate for failure or inconclusive evidence in another required dimension.
8. **Domain authority remains with the domain.** ORCHESTRA may coordinate technical checks and its own TASK lifecycle; it does not acquire authority to approve another system's business or execution decisions.
9. **Separate lifecycle decisions.** Technical migration completion, migration acceptance, migration closure and source retirement/deletion are distinct decisions and events.
10. **Human-controlled critical changes.** Changes affecting live data, permissions, financial records, production or user rights require the relevant authorized approval.

### 18.3. Migration Planning and Authorization

Each migration must have a defined scope and an approved plan before execution.

The plan must identify:

- migration purpose, scope and excluded items;
- source and target environments, systems and responsible owners;
- source and target identifiers, configuration revisions and relevant component versions;
- data sets, entities, dependencies, interfaces and execution operations in scope;
- migration classification under §16.5;
- mapping, transformation and schema-conversion rules;
- required validation dimensions and acceptance criteria;
- security, privacy, secrets and access requirements;
- continuity, recovery, rollback and reconciliation approach;
- execution ownership and any required ownership-transfer procedure;
- responsible decision-makers, approvals, evidence and exception handling;
- source retention and any separately proposed retirement or deletion.

The plan must distinguish verified facts from assumptions, unknowns and unresolved dependencies. Critical unresolved dependencies block the affected migration scope or require an explicitly bounded, authorized limitation; they must not be silently treated as satisfied.

Authorization to plan or test a migration is not authorization to modify production data, switch authoritative systems, resume execution or delete source data. Each of those actions requires the approval applicable to its domain and scope.

### 18.4. Source and Target Environment Assessment

Before migration, assess both environments and their compatibility.

The assessment must cover:

- environment identity and configuration revision;
- application, service, database and interface versions;
- required dependencies and supported version combinations;
- schema versions and available schema-migration paths;
- identity, ownership, access and secret dependencies;
- data location, volume, state portability and retention requirements;
- active operations, external actions and outstanding or UNKNOWN outcomes;
- backup and recovery evidence;
- target capacity and operational constraints.

The source and target must be unambiguously identified. Configuration and dependency differences must be recorded and evaluated for their effect on the migration scope.

Environment preparation must prevent simultaneous uncontrolled execution by source and target. The source must not be released or retired until the target's authority and the transition conditions have been verified.

### 18.5. Migration Execution and Continuity

Migration execution must follow the approved plan and preserve traceability from source records to target records.

The execution process must:

- record the migration operation, scope, source and target;
- apply only approved mapping and transformation rules;
- preserve original identifiers or record explicit old-to-new mappings;
- preserve history, provenance, ownership and relevant timestamps;
- capture counts, exclusions, exceptions and transformation outcomes;
- handle partial completion without misrepresenting it as full completion;
- prevent duplicate processing and uncontrolled concurrent writes;
- support reconciliation of delayed, duplicated, missing or contradictory events;
- retain the ability to stop or recover safely where technically possible.

For GENERATOR execution, a retry after a technical failure or interruption with unchanged requirements is a new GENERATOR ATTEMPT within the same GENERATION OPERATION. A materially changed PROMPT, STYLE or output requirement requires a new SPECIFICATION and JOB. An equivalent engine replacement within the existing authorization is a new ATTEMPT in the same JOB. Continuing from an existing RESULT requires a new ATTEMPT with an explicit RESULT reference. Previous JOBs, ATTEMPTs and RESULTs remain unchanged.

An UNKNOWN outcome, possible actual start, partial result or external side effect must be reconciled before retry. Migration or recovery must not manufacture a failure outcome or silently repeat an external action. A partial result remains distinct from a complete result.

### 18.6. Independent Migration Validation

Migration validation consists of four independent dimensions. Each dimension must produce one of the following outcomes: **PASSED**, **FAILED**** or **INCONCLUSIVE**. Required dimensions must all be PASSED before unconditional migration acceptance. FAILED or INCONCLUSIVE results must be recorded and handled explicitly; they cannot be compensated for by another dimension.

**A. Component Version Compatibility**

Verify component and interface versions, supported version ranges, dependencies and compatibility for the specific operations in scope. A mismatch must identify the affected components and operations. It may block only the affected scope where safe isolation is demonstrated; otherwise it blocks the migration.

**B. Data Schema Compatibility**

Verify schema identity and version, structure, data types, required fields, constraints and semantic meaning for every migrated entity. Record SCHEMA_ID, SCHEMA_VERSION and the verified SCHEMA_MIGRATION_PATH where applicable. Silent field loss, type coercion that changes meaning, or unapproved semantic changes are prohibited. Unsupported structures must be preserved and disclosed rather than silently discarded. Reverse-conversion limitations must be recorded.

**C. Entity Reference Validation**

Validate references among all entities in scope, including JOB, GENERATION OPERATION, ATTEMPT, RESULT, STATE, EVENT, PRINT MASTER and relevant production records. Confirm that each target exists and has the expected entity type, state and version. Do not silently replace identifiers. A controlled reassignment must record the old and new values, reason, authority and evidence. Historical links must remain traceable.

**D. Migrated Data Integrity**

Verify migrated object and record counts, data volume, batch metrics, checksums where content is expected to remain unchanged, and the treatment of excluded records. Identify missing, extra, corrupted or duplicated records and report all transformations and non-transferred items. A matching checksum proves byte-level equality only where applicable; it does not prove semantic correctness, valid ownership or correct references.

Existing validation and integrity mechanisms should be reused where appropriate. This section does not require four new systems or registers.

### 18.7. Domain and Operational Migration

Each functional domain must confirm that its own data and operational responsibilities have been preserved and that its acceptance criteria are met.

For production-related migration, the assessment must include, where applicable:

- PRINT MASTER identity and version;
- linkage between production tasks, RESULT and approved requirements;
- sizes, placement, profile, resolution and process parameters;
- materials, equipment and workstation requirements;
- the ATELIER–PRINT CORE–OFFICE route and handoff;
- relevant production, administrative and financial conditions;
- confirmation by the responsible domain owners.

Responsibility remains separated:

- GENERATOR owns its creative JOB, GENERATION OPERATION, ATTEMPT and RESULT relationships and its execution authorization.
- PRINT CORE confirms print/production data and technical production conditions within its scope.
- ATELIER confirms product, placement and handoff conditions.
- OFFICE confirms applicable administrative and financial conditions.
- ORCHESTRA coordinates technical migration checks and its own TASKs; it does not approve domain decisions.

Validation or test activity must not create an actual customer order, financial obligation, material consumption or production commitment unless separately and explicitly authorized.

A critical mismatch blocks the affected production operation. It need not block unrelated safe, non-production functionality where isolation is demonstrated.

### 18.8. Security and Access Transfer

Security and access migration must comply with §15, particularly §15.8 Secrets & Environment Management, §15.10 Security Events & Auditability, §15.11 Security Monitoring & Incident Response and §15.17 Backup & Disaster Recovery Integration.

The migration must:

- apply least privilege and identify the responsible owner for each access path;
- transfer credentials, keys and tokens only through protected and approved mechanisms;
- avoid blindly copying secrets from source to target;
- verify target identity, access and authorization after configuration;
- use time-bounded migration privileges where possible;
- revoke privileges that are no longer required;
- remove obsolete source credentials after safe transition;
- record suspected or confirmed secret exposure and the response taken;
- keep secrets out of ordinary audit records, retaining only safe identifiers or secure-store references.

A security failure blocks the affected migration scope. Security acceptance must not be inferred from successful data transfer.

TD-009 remains REQUIRES DETAILING and DEC-13 (authorization model and enforcement points) remains OPEN. This section establishes migration requirements but does not claim that the missing security specification or enforcement mechanisms have been completed.

### 18.9. Migration Evidence and Auditability

Migration activity must be reconstructable from authoritative event and audit evidence.

Use the common EVENT/AUDIT mechanisms defined in §3.11 and the applicable audit requirements. Record, as appropriate:

- initiator and responsible owner;
- purpose, basis and authority;
- source and target environment identifiers;
- scope, entities and operation references;
- relevant versions and configuration revisions;
- execution and validation evidence;
- result, exceptions, limitations and unresolved items;
- approvals, decisions and corrective actions.

Corrections must be appended as new events or records; historical evidence must not be silently overwritten.

ORCHESTRA TASK_EVENT is authoritative only for ORCHESTRA-managed entities within its defined scope. It is not the universal event or audit history for all GY-GY Club systems. ORCHESTRA control-contour activity must use its applicable control/audit mechanism. Migration audit across domains remains governed by the Common Data Architecture's common EVENT/AUDIT model.

Audit records must not contain secrets or expose restricted personal content. They may contain safe identifiers and references to protected evidence stores.

### 18.10. Migration Acceptance

Migration acceptance is a decision distinct from technical migration completion.

Acceptance requires, for the defined scope:

- required validation dimensions PASSED;
- verified integrity and reference consistency;
- confirmed identity, ownership and provenance;
- documented transfer completeness, exclusions and exceptions;
- verified dependencies and interfaces;
- security and access confirmation;
- required functional-domain owner confirmations;
- sufficient evidence for the authorized acceptance decision.

Possible outcomes include ACCEPTED, CONDITIONAL ACCEPTANCE, REJECTED or DEFERRED, consistent with the Service Validation and Acceptance Management framework.

Conditional acceptance must specify the accepted scope, limitations, residual risks, responsible owners, deadlines and conditions for reassessment. It must not be used to conceal a critical integrity or security failure.

Acceptance does not itself authorize operational resumption or source deletion.

### 18.11. Execution Ownership Transfer

EXECUTION_OWNERSHIP_TRANSFER is a controlled procedure for transferring authority to execute a defined operation or scope from one environment or execution owner to another. It is not, at this stage, a new universal entity or state machine.

The procedure must establish:

1. the operation and exact transfer scope;
2. the current authoritative EXECUTION_OWNER and active environment;
3. the transfer request, reason, initiator, target and approving authority;
4. that the old owner has stopped or been isolated from issuing effective commands;
5. reconciliation of current state, outstanding events and UNKNOWN external actions;
6. evidence that stale commands from the previous owner will be rejected;
7. activation of the new owner only after the preceding conditions are verified;
8. the resulting owner, environment, evidence, limitations and time of transfer in the audit history.

A future technical implementation is expected to use fencing, lease or generation-token mechanisms, or an equivalently proven control, to reject stale commands from a former owner. These are requirements for a verified mechanism, not claims that such a mechanism is already implemented.

If the target cannot validate fencing or an equivalent protection, transfer must be blocked or limited until an alternative protection is demonstrated. Uncoordinated dual control or simultaneous execution is not permitted.

ORCHESTRA may coordinate and verify technical controls within its authority. GENERATOR retains the decision to authorize continuation of its own execution. Each domain owner retains its domain authority. Execution ownership transfer does not transfer creative authorization, business rights or administrative authority.

Detailed implementation dependencies remain subject to TD-007, TD-008, TD-009 and TD-010.

### 18.12. Post-Migration Resumption Decision

Recovery, technical readiness, acceptance and resumption are separate stages. No migration or recovery process may resume operations automatically.

A POST_MIGRATION_RESUMPTION_DECISION must be made for the specific operation or bounded scope and record its evidence, authority, conditions, restrictions, validity period and reassessment triggers.

For GENERATOR operations:

- the GENERATOR AUTHORIZATION GATE remains mandatory;
- expired, revoked or blocked authorization is not restored or renewed by migration or recovery;
- UNKNOWN outcomes and possible external effects must be reconciled before retry;
- a closed JOB must not be silently reopened or resumed;
- GENERATOR decides whether the specific JOB/GENERATION OPERATION may continue and whether a new ATTEMPT is permitted.

ORCHESTRA may establish technical readiness and limitations for its own TASK. It cannot authorize GENERATOR execution or override GENERATOR authorization. Relevant component, integration, production, OFFICE or other domain owners must confirm their own conditions where applicable.

There is no universal RESUME permission, blanket approval or automatic inheritance of prior permissions.

### 18.13. Post-Migration Monitoring

After authorized resumption, apply an enhanced monitoring period to the migrated components, operations and dependencies within the approved scope.

Monitoring must use the existing GY-GY Service Monitoring and Observability Management framework and the common monitoring requirements in §14, including §14.11 and §14.18. No parallel migration-monitoring system or register is required.

The monitoring plan must define:

- scope, duration or exit criteria;
- signals, baselines, thresholds and success criteria;
- coverage of errors, latency, STATE integrity, integrations, event processing and resource consumption;
- responsible owners and escalation paths;
- deviation classification and evidence requirements;
- conditions for pausing affected operations and initiating reconciliation or authorized rollback.

Absence of an alert does not prove health where observation coverage is incomplete. Critical deviations may require a pause and reconciliation under authorized rules. ORCHESTRA coordinates technical observation within its scope; domain owners assess domain impact; GENERATOR assesses effects on its JOB, ATTEMPT and RESULT.

TD-010 and DEC-15 (operational monitoring and recovery) remain OPEN / REQUIRES DETAILING until their dedicated requirements and decisions are completed.

### 18.14. Migration Closure

Migration closure is a formal decision that the migration scope has met its closure criteria. It is separate from technical completion and acceptance.

Closure requires:

- completion or explicit disposition of required migration activities;
- validation and acceptance evidence for the defined scope;
- documented exceptions, limitations and residual risks;
- required domain-owner confirmations;
- monitoring coverage and results meeting the agreed exit criteria;
- assigned owners and deadlines for any permitted outstanding non-critical items;
- preserved audit and migration evidence.

Unresolved critical deviations block successful closure. Conditional closure must specify its boundaries, conditions, owners, deadlines and reassessment triggers.

If new evidence invalidates the closure basis, the migration monitoring/closure assessment must be reopened through a traceable POST_MIGRATION_MONITORING_REOPENED event or equivalent authoritative audit record. Normal operational monitoring continues after enhanced post-migration monitoring ends.

### 18.15. Source Retirement, Archival and Deletion

Source retirement, archival and deletion are separate from technical migration completion, migration acceptance and migration closure.

Before a source structure, environment, credential or data set is retired or deleted, verify:

- all required dependencies and consumers have been transferred or explicitly retained;
- the target is authoritative and accepted for the relevant scope;
- required history, provenance and audit evidence are preserved;
- retention, legal, privacy and security obligations are satisfied;
- backup and recovery requirements are met;
- the source is no longer required for reconciliation, rollback or evidence;
- the responsible owner has made and recorded a separate explicit decision.

Deletion must not be inferred from replacement, successful transfer or closure. It requires its own authorization and must follow applicable retention and privacy requirements, including §15.

### 18.16. Relationship with Other Architectural Documents

This section establishes common migration controls and must be applied with:

- §14 — DATA GOVERNANCE, QUALITY & LIFECYCLE MANAGEMENT, including the applicable data quality and lifecycle mechanisms;
- §15 — DATA SECURITY, PRIVACY & COMPLIANCE ARCHITECTURE;
- §16 — implementation strategy, unified migration classification and the central Architecture & Migration Register;
- §17 — existing database compatibility and evidence-based legacy assessment;
- §3.11 — common EVENT/AUDIT architecture;
- ORCHESTRA architecture, TD-002, TASK EVENT and Control Integrity Architecture, and Transition Contract for ORCHESTRA-managed entities and technical coordination;
- GENERATOR Architecture Concentrate and Authorization Control Specification for creative JOB, execution, authorization, ATTEMPT and RESULT decisions;
- TD-007 through TD-010 for their respective technical details and unresolved dependencies;
- SFW-010 API Integration, Service Validation and Acceptance Management, and Service Monitoring and Observability Management;
- the applicable OFFICE, PRINT CORE, ATELIER, production, backup and disaster-recovery architectures.

Specialized documents retain authority over their own domains. This section does not silently complete an open technical specification, change an ownership boundary or claim implementation of a control that remains a requirement.

# 19. OPEN QUESTIONS & FUTURE EXTENSIONS

### 19.1. Purpose

This section records architectural questions, unresolved decisions and potential future extensions that require further investigation or approval.

Its purpose is to preserve important topics without prematurely fixing technical solutions or introducing assumptions into the approved architecture.

An item listed here is not automatically an implementation requirement. It remains open until it has been investigated, discussed and explicitly resolved.

New questions discovered during implementation, integration or operation must be added to the appropriate architectural record and, where relevant, to this section.

### 19.2. Identity and User Data

The following questions require further definition:

- What is the final logical model for GY-GY Club user identity and user references?
- How should existing identifiers from Supabase Auth and legacy application records be mapped to a stable club-wide identity?
- Which profile attributes are common to the entire club, and which belong to individual functional systems?
- What is the appropriate separation between public identity, private profile information and operational account data?
- How should users manage visibility, privacy and the disclosure of their presence across different club locations?
- What procedures should apply to account deactivation, deletion requests and long-term preservation of records that must remain for legitimate operational or legal reasons?

These questions must be considered together with GY-GY IDENTITY INTERFACE, GY-GY PRESENCE SERVICE and the Personal Space architecture.

### 19.3. Projects, Content and Version Model

Further investigation is required to establish the detailed relationships between projects, content objects, individual works and their versions.

Open questions:

- What constitutes a PROJECT, a CONTENT OBJECT and an individual WORK in the different GY-GY functional systems?
- When should a new version be created, and when should an existing object simply receive updated metadata?
- How should drafts, working copies, approved versions and published versions be distinguished?
- Which version must be associated with an order, production operation or published collection?
- How should projects and content objects be archived, restored or transferred between functional areas?
- Which version-history information must remain permanently traceable?

The model must support both creative workflows and operational traceability without imposing unnecessary complexity on ordinary users.

### 19.4. Rights Evidence and Content Permissions

The GY-GY RIGHTS & CONTENT USAGE FRAMEWORK establishes the general principles for content use. The detailed implementation of rights evidence remains an open topic.

Questions requiring further work:

- What constitutes sufficient evidence of permission for different types of content use?
- How should consent, licences and other permissions be recorded and referenced?
- How should the system record the person who granted permission and their authority to grant it?
- How should permission expiry, withdrawal or modification be represented?
- What happens to existing publications, collections and production orders after a permission is withdrawn?
- Which records must be retained as evidence of permissions that were valid when an action took place?
- How should disputes, complaints and requests for review be registered and processed?
- What legal review is required for different content categories and intended uses?

The distinction between authorship, ownership, permission and storage location must remain explicit.

AI-assisted similarity detection or rights-risk assessment may support review, but must not replace human and, where necessary, legal assessment.

### 19.5. Digital Asset Storage and Lifecycle

The general Digital Asset Management model is defined in this document, but some implementation details remain open.

Questions include:

- What storage organisation and naming conventions should be adopted?
- Which asset formats and technical variants should be supported?
- How should previews, thumbnails, optimized versions and original files be related?
- Which assets should be public, private, restricted or temporarily accessible?
- How should access to files be granted and revoked?
- What retention and deletion rules apply to different asset categories?
- How should duplicate assets be detected and handled?
- What limits should apply to file size, format, upload frequency and storage consumption?
- How should assets be migrated between storage services without breaking existing references?

These decisions must be coordinated with IMAGE MANAGEMENT, SOUND SYSTEM, PRINT CORE and the relevant storage-security requirements.

### 19.6. Collections, Publication and Discovery

The collection and publication architecture establishes shared mechanisms, but detailed publication workflows may differ between functional systems.

Open questions:

- Which publication states should be common across the club?
- Which states must remain specific to a functional system?
- How should publication approval and moderation be represented?
- How should content be withdrawn, hidden, restored or archived?
- What happens to bookmarks and personal archive references when an original item is unpublished or deleted?
- How should collection membership and publication history be preserved?
- Which search and discovery mechanisms should operate across the club?
- How should public, member-only and restricted collections be distinguished?

The architecture should support discovery across the club without forcing all content into a single gallery or publication model.

### 19.7. Activity, Events and Notifications

The activity and event layer requires further definition of its event vocabulary and delivery rules.

Questions include:

- Which events are important enough to become common club events?
- Which events should remain local to a functional system?
- What is the standard structure of an event record?
- How should event identifiers and references be maintained?
- How should duplicate event delivery be prevented?
- Which events should generate notifications, and for whom?
- How should users configure notification preferences?
- What event information should be retained, and for how long?
- How should event history support audit and operational investigation without unnecessarily exposing private activity?

The event model must avoid becoming an indiscriminate log of every application action.

### 19.8. Functional Domain and OFFICE Boundaries

The separation between functional data domains and OFFICE operational records requires continued validation as additional Launch Complexes are introduced.

Questions include:

- What is the final boundary between ORDER MANAGEMENT, FINANCIAL MANAGEMENT, INVENTORY MANAGEMENT, PRODUCTION MANAGEMENT and SUPPLIER MANAGEMENT?
- Which domain owns each authoritative operational record?
- How should customer orders reference designs, approved versions and production instructions?
- How should cancellations, returns, corrections and partial fulfilment be represented?
- How should historical financial and production records be preserved?
- Which operational events must be shared between OFFICE and functional systems?
- How should reporting combine data from several domains without creating duplicate authoritative records?
- Which resources are shared between Launch Complexes, and which remain independently managed?

These questions must be resolved in coordination with the OFFICE architecture and existing operational workflows.

### 19.9. Multiple Launch Complexes and Shared Resources

The Common Data Architecture must support the progressive expansion of GY-GY Club.

Further questions:

- How should Launch Complexes, functional systems and individual operational units be represented in the data model?
- How should shared users, assets, collections and services be referenced across Launch Complexes?
- Which data can be shared, and which must remain isolated?
- How should access permissions differ between common club resources and local resources?
- How should reporting distinguish local activity from club-wide activity?
- How should a new Launch Complex be integrated without modifying unrelated existing systems?
- What mechanisms will support future GY-GY City expansion if the project develops in that direction?

The architecture should permit expansion while avoiding unnecessary assumptions about future scale.

### 19.10. Security, Privacy and Legal Compliance

Security and privacy requirements must be reviewed against the actual operating environment and applicable law.

Open questions include:

- What is the final role and permission model for members, administrators, moderators, operators and other staff?
- Which authorization checks must be enforced at database, storage and application levels?
- How should personal data access, correction, export and deletion requests be handled?
- What retention periods apply to different categories of personal, financial, operational and content-related data?
- Which audit records must be retained?
- How should security incidents and unauthorized access attempts be handled?
- What legal obligations apply to the specific data and services operated by GY-GY Club?
- Which additional controls are necessary before the system handles real customer, financial or sensitive personal information?

A dedicated legal and security review must determine the applicable requirements. This architecture does not itself constitute a legal compliance certification.

### 19.11. Migration and Legacy System Questions

The compatibility assessment in Section 17 provides an initial inventory of existing structures and known dependencies. Further work is required before final migration decisions can be made.

Questions include:

- Which existing structures should be retained, adapted, integrated or replaced?
- Which records require manual review before migration?
- How should legacy identifiers be mapped to new stable references?
- Which historical records must be preserved in their original form?
- How should existing application components transition to new data interfaces?
- Which triggers and database functions can be retained, and which require replacement?
- How should incomplete or inconsistent legacy data be represented?
- What migration sequence minimizes operational risk?
- Which changes require a temporary compatibility layer?

These decisions must be recorded in the migration plans defined in Section 18.

### 19.12. Data Quality and Governance Extensions

The governance model may require additional mechanisms as the volume and complexity of club data increase.

Potential future work includes:

- Formal data-quality indicators.
- Automated detection of incomplete or inconsistent records.
- Data ownership and stewardship assignments.
- Domain-specific validation rules.
- Controlled vocabularies and shared classification standards.
- Data-quality reporting for OFFICE and administrators.
- Procedures for correcting records while preserving their history.
- Periodic review of data retention and lifecycle policies.

Automation may identify problems and recommend corrections, but critical changes must remain subject to appropriate authorization.

### 19.13. Future Architectural Extensions

The following areas may become relevant as GY-GY Club develops. They are possibilities for future evaluation, not commitments to immediate implementation.

**Advanced search and discovery**

More sophisticated search across projects, works, collections, conversations and other club resources.

**Analytics and operational intelligence**

Cross-domain analysis of activity, content, orders and production, with clear separation between operational records and analytical representations.

**AI-assisted data services**

Assistance with classification, metadata suggestions, duplicate detection, translation, content analysis and anomaly detection, subject to the human-control principles of GY-GY Club.

**Provider-independent intelligence infrastructure**

A common Club-wide capability for receiving tasks and other defined information flows from functional systems and routing them to replaceable AI or other intelligent service providers. The Club should retain control over task definitions, prompts and instructions, provider capability profiles, selection and fallback rules, result validation, traceability, data protection requirements, and the return of results to the originating workflow. The architecture must not bind a functional system to one provider or embed provider-specific behavior throughout client workflows. AI-assisted print creation in ATELIER is the first practical case that exposes this need; future flows are intentionally not enumerated at this stage. This is a future architectural direction, not a commitment to immediate multi-provider integration.

**External integrations**

Controlled data exchange with external services, suppliers, production partners and other platforms.

**Extended interoperability**

Stable interfaces and export mechanisms that make it possible to exchange or migrate data without binding the entire architecture to a single provider.

**Future GY-GY City expansion**

Potential support for additional territories, locations, communities and operational structures if the project moves beyond its initial club model.

### 19.14. Open Questions Register

Open questions must be maintained as a structured register rather than remaining only in discussion history.

Each item should include:

- A unique reference.
- The question or unresolved issue.
- The affected architectural domain.
- Why the decision matters.
- Dependencies on other decisions.
- Current status.
- Responsible person or decision-making role.
- The document or discussion where the resolution is recorded.

Recommended statuses:

- OPEN
- UNDER INVESTIGATION
- AWAITING DECISION
- DECIDED
- DEFERRED
- CLOSED

A question should be marked DECIDED only after an explicit decision has been made and documented in the appropriate architectural location.

When an issue is resolved, its authoritative decision should be incorporated into the relevant section or specialist document. This section should retain only the reference and status necessary to track it, avoiding duplicated specifications.

#### CDA-OQ-001 — Provider-Independent Intelligence Infrastructure

- **Question:** What common architecture should GY-GY Club establish to receive tasks and other defined information flows from functional systems and route them to replaceable AI or other intelligent service providers, while centrally managing task definitions, prompts and instructions, provider capabilities, selection and fallback, result validation, traceability, data protection, and return of results to the originating workflow?
- **Affected architectural domain:** Common Architecture; GY-GY Intelligence Core; cross-system integration; AI governance; data security and privacy; functional-domain workflows.
- **Why the decision matters:** The Club must avoid dependence on one provider, duplicated provider integrations, and provider-specific logic embedded in individual client workflows. The mechanism must be capable of supporting future flows that are not yet known, without requiring those flows to be enumerated or implemented now.
- **Dependencies:** GY-GY INTELLIGENCE CORE & BIDIRECTIONAL FEEDBACK ARCHITECTURE; common integration contracts; data security, privacy and rights requirements; human-authority principles; functional-domain data contracts. The first practical validation case is the AI-assisted print workflow in ATELIER.
- **Status:** UNDER INVESTIGATION — the common-club need and provider-independent principle are recognized; detailed architecture, boundaries, configuration model and implementation requirements remain to be developed.
- **Responsible person or decision-making role:** GY-GY Club architecture owner and the designated human decision-making authority.
- **Resolution document:** Proposed future specialist architecture, working title: GY-GY INTELLIGENCE INFRASTRUCTURE, coordinated with GY-GY INTELLIGENCE CORE & BIDIRECTIONAL FEEDBACK ARCHITECTURE.


#### Current Investigation — Three-Block Functional Model

The current investigation has identified a preliminary three-block functional model for the provider-independent GY-GY intelligence infrastructure.

The model is conceptual and remains subject to further investigation and approval.

**1. AI Block — External Intelligence Environment**

The AI Block provides interaction with one or more external AI environments and intelligent resources.

Potential functions:

- Discovery of new available AI environments and intelligent services, not limited to previously registered providers.
- Scanning specified search areas or capability domains according to defined requirements.
- Obtaining information about discovered services, their capabilities, supported operations, access methods and limitations.
- Establishing and maintaining communication with selected external AI resources.
- Assessing incoming signals for completeness, clarity and relevance to the assigned task.
- Requesting additional information, context or clarification when necessary.
- Performing or coordinating intellectual operations, including analysis, image and object recognition, generation of ideas and alternatives, and preparation of recommendations.
- Returning results, intermediate information, explanations, limitations and error signals to the Logical Block.

**2. Logical Block — Coordination, Processing and Control**

The Logical Block coordinates the interaction between external intelligence resources and GY-GY Club systems.

Potential functions:

- Receiving and classifying signals from both the AI Block and the Club Block.
- Determining task requirements, necessary context and expected results.
- Defining search parameters and required capabilities for external AI resources.
- Comparing available channels by functionality, quality, speed, reliability, availability, restrictions and cost.
- Evaluating the actual or estimated cost of completing a task, including subscriptions, individual operations and additional infrastructure expenses.
- Applying cost-effectiveness analysis, including Pareto-based comparison, to identify rational combinations of quality, capability and expenditure.
- Selecting appropriate AI resources and coordinating their use.
- Orchestrating sequential or parallel operations involving multiple intelligent resources.
- Checking intermediate and final results against task requirements.
- Managing retries, alternative channels, errors and incomplete results.
- Coordinating data formats, context, permissions and communication protocols.
- Maintaining task history, performance statistics and feedback for subsequent evaluation.
- Enforcing access restrictions and identifying operations that require human approval.

**3. Club Block — GY-GY Internal Environment**

The Club Block provides controlled interaction with GY-GY Club systems and functional domains.

Potential functions:

- Discovering and connecting to available Club systems through defined interfaces or adapters.
- Receiving tasks, signals, project data, materials and operational information from Club systems.
- Preparing and transmitting relevant information to the Logical Block.
- Delivering approved commands and data to the appropriate Club systems.
- Receiving execution results, status information and error signals.
- Returning feedback to the Logical Block.
- Maintaining system boundaries, permissions and the authority of each connected Club system.
- Supporting the connection of additional Club systems without requiring reconstruction of the entire intelligence infrastructure.

**Potential OFFICE Integration**

The Club Block is expected to interact with OFFICE as one possible major point of integration with Club-wide administrative and management processes.

The exact integration point, scope of connected processes, interfaces and authority boundaries remain open. OFFICE is not designated as the exclusive connection point for all Club systems.

**Bidirectional Signal Exchange**

All three blocks participate in bidirectional information exchange. The model is not limited to a single sequential chain: signals, intermediate results, clarifications, status information and feedback may move in either direction as required by the task.

**Infrastructure and Deployment**

VPS or other cloud infrastructure may provide an initial hosting environment for the software implementation. Deployment infrastructure is not a separate functional block and must remain replaceable.

Orchestration tools, storage services, monitoring systems and external connectors may be used as technical means supporting the blocks. They do not replace the Logical Block or define the overall architecture.

**Open Issues for Further Investigation**

- Discovery methods and technical limits for identifying new external AI environments.
- Capability description and comparison standards.
- Reliable measurement of channel quality and task-specific costs.
- Budget limits and authorization for paid operations.
- Criteria for selecting and combining multiple AI resources.
- Logical Block algorithms and orchestration mechanisms.
- Club Block integration contracts and the relationship with OFFICE.
- Data protection, access control, traceability and human approval.
- Hosting, scalability and portability of the software implementation.

This investigation begins with AI-assisted print workflows but is not limited to PRINT CORE, ATELIER or any single Club location. The intended scope is universal and includes future task types and functional domains not yet identified.


#### Текущее исследование — автоматическое выполнение задач и взаимодействие с пользователем

В рамках исследования provider-independent intelligence infrastructure рассматривается целевая модель ИИ ORCHESTRA — общей интеллектуальной инфраструктуры GY-GY Club, организующей взаимодействие между внешними интеллектуальными средами и внутренними системами клуба.

ИИ ORCHESTRA включает три функциональных блока, описанных выше:

1. **Блок ИИ** — взаимодействие с внешними ИИ-средами и интеллектуальными ресурсами.
2. **Логический блок** — анализ задачи, координация операций, выбор исполнителей, контроль результатов и управление восстановлением.
3. **Блок Клуба** — контролируемое взаимодействие с внутренними системами и функциональными областями GY-GY Club.

**1. Инициирование задачи пользователем**

- Участник излагает задачу в интерфейсе клуба.
- ИИ анализирует запрос и подготавливает текстовый промпт.
- Промпт появляется в текстовой рамке и остаётся доступен участнику, в том числе для копирования.
- Когда задача и промпт подготовлены, активируется кнопка «Загрузить в ИИ ORCHESTRA».
- Эта кнопка является основной точкой передачи задачи всей инфраструктуре ИИ ORCHESTRA, а не только отдельному внешнему ИИ или одному из её блоков.

**2. Автоматическое выполнение задачи**

После нажатия кнопки дальнейший технический процесс должен выполняться автоматически, без промежуточных технических операций со стороны участника. В частности, инфраструктура должна обеспечивать:

- приём и регистрацию задачи и подготовленного промпта;
- анализ требований, необходимого контекста и ожидаемого результата;
- определение требуемых возможностей и выбор подходящего внешнего ИИ или сочетания интеллектуальных ресурсов;
- установление и поддержание связи с выбранным ресурсом;
- передачу промпта и необходимого контекста;
- получение сгенерированного изображения или иного результата;
- проверку получения результата и пригодности файла для дальнейшей обработки;
- техническую подготовку или преобразование формата при необходимости;
- передачу результата непосредственно в соответствующую внутреннюю систему клуба — в первом практическом сценарии в графический редактор;
- проверку успешного получения результата и его фактической доступности в графическом редакторе.

В целевом пользовательском сценарии участник не должен вручную переносить промпты между сервисами, выбирать внешние ИИ, скачивать промежуточные файлы или самостоятельно загружать результат в клубный редактор.

**3. Успешное завершение задачи и состояние интерфейса**

Задача считается успешно завершённой не в момент ответа внешнего ИИ, а только после того, как результат возвращён в клубную систему и действительно доступен участнику в графическом редакторе.

После подтверждения этого состояния интерфейс должен перейти к следующему этапу:

- кнопка «Загрузить в ИИ ORCHESTRA» становится неактивной;
- рядом появляется приглашение «Зайти в»;
- активируется кнопка «Графический редактор»;
- графический редактор открывается с уже загруженным результатом.

Таким образом, успешное завершение определяется проверенным результатом внутри клуба, а не только сообщением внешнего сервиса об окончании генерации.

**4. Обработка ошибок и восстановление**

ИИ ORCHESTRA должна самостоятельно управлять восстановлением процесса в пределах заранее определённых алгоритмов и полномочий. В зависимости от характера ошибки могут применяться:

- повтор операции, если повтор безопасен и допустим;
- восстановление соединения;
- повторная проверка состояния и наличия частичного результата;
- переключение на другой подходящий внешний ИИ;
- использование альтернативного маршрута выполнения задачи.

Исходная задача и промпт не должны бесследно исчезать из-за неудачной попытки. Они должны сохраняться в объёме, необходимом для возможного продолжения или повторного запуска позднее.

Если предусмотренные способы восстановления исчерпаны, ИИ ORCHESTRA должна безопасно прекратить текущую попытку и сообщить участнику короткой, понятной и доброжелательной фразой без технических подробностей. При этом участник не должен оказаться в тупике: интерфейс должен предложить продолжить работу, выбрав принт из Ленты клуба или собственную работу из «Моего архива».

**5. Автоматизация, контроль и полномочия человека**

Целевая модель предполагает автоматическое выполнение заранее предусмотренного алгоритма после инициирования задачи участником. Инфраструктуру и алгоритмы ORCHESTRA необходимо спроектировать и определить до реализации так, чтобы автоматическое выполнение было предсказуемым, проверяемым и управляемым.

Автоматизация не означает неограниченных полномочий. Доступы, лимиты расходов, платные операции, права на используемые материалы, защита данных, критичные действия и случаи, требующие человеческого подтверждения, должны регулироваться явно установленными правилами.

Логический блок координирует выполнение, отслеживает состояния, проверяет результаты и управляет восстановлением. Внешние ИИ не должны получать неконтролируемый доступ к внутренним системам клуба. Автоматические действия должны оставаться в границах предоставленных полномочий и утверждённых правил GY-GY Club.

**6. Архитектурный статус и область применения**

Эта запись фиксирует целевую модель взаимодействия с пользователем и автоматического выполнения задач для дальнейшего архитектурного исследования. Она не означает, что инфраструктура, внешние интеграции, алгоритмы или автоматизация уже реализованы.

Создание принтов — первый практический сценарий проверки модели. При этом ИИ ORCHESTRA не ограничивается PRINT CORE, ATELIER или генерацией изображений: в перспективе та же общая инфраструктура может обслуживать другие разрешённые задачи и функциональные системы GY-GY Club. Конкретные будущие сценарии должны определяться по мере возникновения подтверждённой потребности, без преждевременного перечисления или проектирования ещё не исследованных потоков.


### 19.15. Architectural Maintenance

This document is intended to evolve with GY-GY Club.

New common data requirements discovered during the development of individual locations or functional systems must be evaluated for their impact on the Common Data Architecture.

Where a requirement belongs to a shared data mechanism, it should be incorporated into the appropriate common section rather than implemented independently in multiple systems.

Where a requirement is specific to one functional domain, it should remain in that domain's architecture and reference the shared mechanisms it uses.

Architectural changes must be reviewed for their effects on existing data, system dependencies, permissions and operational workflows.

### 19.16. Expected Outcome

This section provides a controlled place for unresolved architectural questions and future possibilities.

Its purpose is to ensure that:

- Important decisions are not lost during development.
- Unresolved issues are not mistaken for approved requirements.
- Future extensions do not prematurely complicate the initial implementation.
- Architectural decisions are made in the appropriate domain.
- New requirements are integrated without duplicating existing common mechanisms.
- GY-GY Club can evolve while preserving architectural consistency.
---

# SEPARATE EDITORIAL REGISTER — NOT ARCHITECTURAL REQUIREMENTS

1. Section 1 is a reconstructed working copy based on the previously approved purpose and subsection structure; its exact approved wording was not recoverable from the currently available source set.
2. Sections 2–4 are copied from the available source files without editorial rewriting.
3. Sections 5–13 are reconstructed working editions based on the prior agreed architecture and are not represented as verbatim copies of the user's original pasted text.
4. Sections 14 and 15 have now been inserted from the original user-supplied texts in the current conversation, without editorial rewriting. Sections 16–19 were inserted from the user-supplied texts in the preceding conversation, without editorial rewriting.
5. The supplied heading for Section 18 began with “## 8.” although all subsection numbers and the document structure identify it as Section 18; the assembled heading uses “# 18.” to preserve the approved 19-section numbering.
6. Section 18.7 and Section 18.11 contain references to an earlier numbering/title sequence. Under the currently approved outline, Section 14 is DATA GOVERNANCE, QUALITY & LIFECYCLE MANAGEMENT, Section 15 is DATA SECURITY, PRIVACY & COMPLIANCE ARCHITECTURE, and Section 16 is DATA ARCHITECTURE IMPLEMENTATION & MIGRATION STRATEGY. The supplied references have been preserved unchanged and must be reconciled separately, not silently corrected.
7. No GitHub upload, commit, push, database change, SQL migration, Storage migration, application-code change, trigger/function change, or production modification is authorized by this working document.
