# GY-GY ORCHESTRA — CAPABILITY SPECIFICATION

**ID:** `SFW-009`  
**Name:** `DOCUMENT_GENERATION`  
**Qualification:** `COMPOSITE`  
**Domain:** `SOFTWARE / DOCUMENT_GENERATION`  
**Version:** `1.0.0`  
**Date:** `2026-12-05`  
**Status:** ARCHITECTURALLY APPROVED

---

## 1. Purpose

`SFW-009 DOCUMENT_GENERATION` is a composite software capability that forms a document as a coherent, content-structured object from supplied text, data, templates, predefined structures, images, tables, charts and results produced by other capabilities.

Its responsibility is to compose, structure, format and prepare a document, including its internal organization and layout. The capability does not itself own intellectual content generation, translation, cultural adaptation, persistent file storage, file-format conversion or document workflow/circulation.

The resulting document object is independent of the file format in which it may later be materialized.

## 2. Source materials and composition

The capability may use:

- ready-made text and content supplied by a user or another capability;
- structured data obtained from internal or external sources;
- templates and predefined document structures;
- results produced by other CAPABILITY records;
- supplied images, tables, charts and illustrations;
- supplied localized text or translated content blocks.

`SFW-009` organizes and composes these materials into a coherent document. It does not assume responsibility for generating missing intellectual content, verifying factual truth or translating source materials.

## 3. Functional scope

### 3.1 Document structure

The capability can form and manage:

- documents, sections and subsections;
- headings and subheadings;
- paragraphs and text blocks;
- numbered and bulleted lists;
- tables, rows, columns and cells;
- images, illustrations and captions;
- headers and footers;
- page and section numbering;
- tables of contents;
- footnotes, endnotes and cross-references;
- document styles, hierarchy and navigation structure.

### 3.2 Document formatting

The capability can apply:

- styles, fonts and text sizes;
- paragraph spacing, line spacing and indentation;
- alignment and text hierarchy;
- table formatting and cell layout;
- page margins, orientation and page dimensions;
- consistent visual formatting across sections and repeated elements;
- formatting rules supplied by a template or document specification.

### 3.3 Document types

The capability may compose, among others:

- text documents and letters;
- reports and analytical documents;
- technical and architectural documentation;
- commercial proposals and specifications;
- forms, questionnaires and blanks;
- documents containing tables, charts and illustrations;
- mixed-content and structured documents.

A specialized document type may warrant a separate CAPABILITY only where it has a distinct functional result and the catalogue review confirms that distinction. This specification does not create such additional records.

Presentation generation is not included in this specification; it requires separate capability treatment and verification against the full catalogue before assigning an ID or name.

### 3.4 Template application

The capability can:

- apply an existing template;
- populate template fields and placeholders with supplied content;
- replace variables and predefined markers;
- reuse predefined document blocks;
- apply corporate or project branding supplied through the template or configuration;
- generate multiple documents using one template and different input data;
- rebuild a document when supplied source data or template parameters change.

Creating, editing, governing or persistently storing a template library is not an obligatory part of this capability.

### 3.5 Dynamic content binding

The capability can place supplied dynamic values into document structures, including:

- dates, numbers and other fields;
- computed metrics and values received from a computational capability;
- references to source data;
- tables and charts formed from supplied data;
- automatically generated tables of contents;
- conditional blocks selected according to supplied conditions and values.

The computation of metrics remains with `SFW-007 COMPUTATION`. Data preparation and transformation remain with their corresponding capabilities. `SFW-009` binds and places the resulting values into the document.

### 3.6 Interactive document elements

The capability can compose document-level interactive elements, where supported by the target document representation:

- fillable fields;
- checkboxes and switches;
- dropdowns and selection elements;
- hyperlinks and navigation elements;
- signature fields as document elements;
- other structured input or selection elements.

This scope concerns formation of the interactive document object. It does not include routing a document for approval, collecting legally significant signatures, managing workflow, controlling access or maintaining a legally significant archive.

### 3.7 Multilingual document composition

The capability can:

- compose a document from supplied content in one or more languages;
- place supplied translations or localized content blocks;
- apply supplied locale-specific date, number, currency and unit formatting;
- support the relevant writing system and text direction;
- maintain the placement and structure of multilingual sections.

Translation, rewriting, cultural adaptation and generation of localized intellectual content remain responsibilities of separate capabilities.

### 3.8 Structural completeness checks

The capability can check document-level structural completeness, including:

- presence of required sections and blocks;
- placement of required elements;
- completion of required document fields;
- compliance with required template structure;
- unresolved placeholders;
- presence and consistency of the table of contents and internal navigation;
- presence of required formatting elements.

These checks concern the document's structure and completeness, not factual truth or the validity of source data.

### 3.9 Internal consistency

The capability can maintain document-level consistency, including:

- consistent styles and formatting;
- sequential numbering of sections, tables and figures;
- consistency of cross-references;
- correspondence between document structure and placement of supplied content;
- consistency of repeated elements;
- correct placement of materials received from multiple sources.

This is not semantic fact checking and does not guarantee that statements in the document are true.

### 3.10 Layout and pagination

The capability can prepare document layout, including:

- page breaks and section breaks;
- text and table flow across pages;
- prevention of unwanted splits where possible;
- placement of images and captions;
- margins, headers, footers and page orientation;
- print-ready or export-ready layout.

The capability forms the layout of the document object. Creating a PDF/DOCX or other output file is a separate file-creation responsibility; converting an existing file between formats is a separate file-conversion responsibility.

### 3.11 Accessibility structure

Where supported by the target document representation, the capability can provide:

- semantic heading hierarchy;
- structured tables and table headers;
- logical reading order;
- language tagging;
- placement of supplied alternative text descriptions;
- document structure that supports assistive technologies and screen readers.

It does not itself have to generate alternative descriptions, analyze images or translate content. Those inputs may be supplied by other capabilities or by the user.

### 3.12 Document metadata

The capability can populate document-level metadata supplied or derived from the task context, including:

- title and subject;
- author or organization;
- creation or revision date;
- language;
- keywords;
- document classification fields;
- template or source information;
- an identifier, when one is supplied.

Persistent identifier allocation, a central document register, access control, storage and version history are separate responsibilities.

### 3.13 Regeneration and updates

The capability can:

- regenerate a document when supplied source data changes;
- update selected sections or blocks;
- rebuild the document using a changed template;
- create a new document revision as a generated output;
- batch-generate or update multiple documents.

Persistent version management, revision history and storage are not included merely because the capability can generate a revised document.

## 4. Inputs

Depending on the task, inputs may include:

- text and other content blocks;
- structured data and computed values;
- templates and document schemas;
- images, charts, tables and captions;
- formatting and layout requirements;
- document type and structural requirements;
- supplied translations and locale settings;
- accessibility metadata and alternative text;
- metadata fields and output requirements.

## 5. Outputs

Outputs may include:

- a coherent structured document object;
- a document with applied formatting and layout;
- a document containing tables, charts, images and interactive elements;
- a multilingual document composed from supplied language materials;
- a document prepared for print or export;
- structural completeness and consistency findings;
- document-level metadata.

Materializing the document as a file, converting it to another file format and persistently storing it are separate capabilities.

## 6. Qualification rationale — COMPOSITE

`DOCUMENT_GENERATION` is classified as `COMPOSITE` because it unites multiple distinct but interdependent document-formation functions: structure, composition, template application, formatting, dynamic content binding, interactive elements, multilingual composition, completeness and consistency checks, layout, accessibility structure and metadata.

The functions may be applied in different combinations depending on the document. A given execution does not have to invoke every functional group.

## 7. Functional groups

The following names are internal functional groupings of this composite capability. They are not, by this specification alone, separately approved CAPABILITY registry records:

- `DOCUMENT_STRUCTURE`
- `DOCUMENT_COMPOSITION`
- `TEMPLATE_APPLICATION`
- `DOCUMENT_FORMATTING`
- `DYNAMIC_CONTENT_BINDING`
- `INTERACTIVE_ELEMENTS`
- `MULTILINGUAL_DOCUMENT_COMPOSITION`
- `DOCUMENT_COMPLETENESS_CHECK`
- `DOCUMENT_CONSISTENCY_CHECK`
- `DOCUMENT_LAYOUT`
- `ACCESSIBILITY_STRUCTURE`
- `DOCUMENT_METADATA`

## 8. Boundaries with neighboring capabilities

### 8.1 File capabilities

- `SFW-001 FILE_CREATION` materializes the completed document object as a file, such as a DOCX, PDF or HTML file.
- `SFW-002 FILE_CONVERSION` converts an existing file from one format or representation to another.
- `SFW-003 FILE_VALIDATION` checks technical correctness of the resulting file.
- `SFW-004 FILE_STORAGE` manages persistent file-object storage.
- `SFW-009` forms the document's content structure, composition and layout; it does not absorb these file lifecycle responsibilities.

### 8.2 Data and computation capabilities

- `SFW-005 DATA_TRANSFORMATION` prepares or transforms data structures. `SFW-009` places supplied data into document structures.
- `SFW-006 DATA_VALIDATION` validates source data against data rules. `SFW-009` checks document-level structural completeness and consistency.
- `SFW-007 COMPUTATION` calculates values and metrics. `SFW-009` binds supplied results into document fields, tables or charts.

### 8.3 Intelligent content capabilities

- `INT-001` and related generation capabilities generate intellectual content. `SFW-009` composes supplied content into a document.
- `INT-002` rewriting changes supplied text; it is not document composition.
- `INT-006` summarization produces a summary; `SFW-009` may place a supplied summary into a document.
- Translation and cultural adaptation remain separate from multilingual document composition.
- `INT-009` image analysis and `INT-010` image recognition may supply image-derived information or descriptions. `SFW-009` can place supplied images, captions and alternative text in the document.

### 8.4 Information structuring

`INF-008` information structuring remains a separate capability concerned with structuring information itself. `SFW-009` structures a document as a composed document object. Information organization and document composition can cooperate but are not interchangeable.

### 8.5 Workflow, approval and signatures

Document routing, approval workflows, circulation, access governance, collection of legally significant electronic signatures and archival retention are not document generation. Interactive fields or signature placeholders in the document do not imply those workflow responsibilities.

### 8.6 Presentations

Presentation generation is not included here. Its functional scope and exact CAPABILITY identity must be verified against the complete catalogue before any separate record is proposed. This specification does not assign an unverified identifier.

## 9. Relationship with GY-GY ORCHESTRA

ORCHESTRA identifies the required capability, selects an eligible executor/resource and manages the ORCHESTRA task and attempt lifecycle under the applicable transition contract.

`SFW-009 DOCUMENT_GENERATION` performs the assigned document-formation work and returns the structured document result and technical outcome information. It does not own the capability registry, resource registry, provider selection, global queues, task decomposition, execution planning or ORCHESTRA `TASK/ATTEMPT` lifecycle.

A document-generation engine is an execution mechanism, not the capability itself. A `CAPABILITY_BINDING` associates an eligible mechanism with a capability, while a `BINDING_INSTANCE` represents a concrete binding instance.

## 10. Exclusions and limitations

The capability does not, by itself:

- generate intellectual content, research conclusions or missing facts;
- translate, rewrite or culturally adapt content;
- guarantee factual correctness or perform semantic fact checking;
- validate source data or perform independent calculations;
- create, convert or persist output files as a file-management responsibility;
- manage document repositories, identifiers, access rights or version history;
- route documents through approval or circulation workflows;
- collect legally significant electronic signatures;
- maintain a legally significant archive;
- generate presentations under this specification.

## 11. Internal consistency review

The capability consistently owns document formation as a structured object, not the creation or lifecycle management of the file that may contain it. Source content generation, rewriting, summarization, translation, image interpretation, data transformation, validation and computation remain separate responsibilities.

The distinction between document structural completeness and technical file validation is preserved. The distinction between document-level composition and information structuring is preserved. Interactive document elements do not imply workflow, approval or signature collection. Presentation generation is explicitly left unresolved rather than assigned an unverified ID.

This specification records the approved boundaries among the neighboring capabilities identified above. It does not claim a fresh exhaustive audit of every active entry in the 111-record common capability catalogue.

## 12. Approval and change control

This specification records the architecturally approved definition of `SFW-009 DOCUMENT_GENERATION`. Changes to its purpose, qualification, domain or responsibility boundaries require a separately reviewed architectural change. Publication of this document does not authorize implementation changes in application code or Supabase.
