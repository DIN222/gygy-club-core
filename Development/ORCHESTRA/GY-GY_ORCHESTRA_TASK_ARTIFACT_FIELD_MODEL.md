# GY-GY ORCHESTRA — TASK_ARTIFACT FIELD MODEL

**Document ID:** TD-003-WM-ART-001  
**Version:** 0.1.1  
**Date:** 2026-12-21  
**Status:** CONSOLIDATED LOGICAL TECHNICAL MODEL  
**Parent:** TD-003 — Task and Execution Data Architecture  
**Normative sources:** ORC-001 TASK MANAGEMENT SPECIFICATION v0.2.7; ORC-001 v0.2.4 ARCHITECTURAL AMENDMENT; TASK_EVENT FIELD MODEL v0.3.1; TASK_DELIVERY FIELD MODEL v0.2.1

## 1. Purpose and boundaries

TASK_ARTIFACT represents one logically independent material associated with task management, execution, evidence or delivery.

The model separates logical artifact identity, immutable content versions, physical storage instances, rights/usage-condition versions, acquisition/provenance records, process links, integrity checks and specialized artifact history.

TASK_ARTIFACT is deliberately outside the 27-type TASK_EVENT registry. Its specialized history does not create a competing lifecycle history for TASK_EVENT-managed entities.

## 2. Architectural principles

- One TASK_ARTIFACT represents one logical material, not one physical copy or one use.
- A content change creates a new ARTIFACT_VERSION.
- Copying content to another location creates a new storage instance, not a new content version.
- A backup is not an alternative source of truth.
- A divergent copy requires integrity assessment.
- Content, rights, storage and provenance histories are distinct.
- TASK_ARTIFACT is not EVIDENCE. An artifact is material; evidence is a governed record asserting that material/source supports a fact.
- A material is not automatically valid evidence merely because its content hash is verified.
- Historical links and lawful metadata are retained to the extent permitted by law.

## 3. TASK_ARTIFACT — logical record

| Field | Logical type | Requirement |
|---|---|---|
| task_artifact_id | UUID | Required, PK |
| artifact_type | Controlled value | Required |
| artifact_category | Controlled value | Conditional |
| artifact_title | Text | Required |
| artifact_description | Text | Conditional |
| origin_type | Controlled value | Required |
| origin_reference | Controlled reference | Conditional |
| created_by | Actor reference | Required |
| registered_at | TIMESTAMPTZ UTC | Required, immutable |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |
| updated_at | TIMESTAMPTZ UTC | Required |
| archived_at | TIMESTAMPTZ UTC | Conditional |

task_artifact_id is unique and never reused. registered_at is immutable ORCHESTRA registration time. record_version increments once per successful logical-record change. No state_version is introduced because TASK_ARTIFACT has no task lifecycle state machine. Archiving does not delete content versions, storage history or permitted references.

## 4. ARTIFACT_VERSION — immutable content version

| Field | Logical type | Requirement |
|---|---|---|
| artifact_version_id | UUID | Required, PK |
| task_artifact_id | UUID/FK | Required |
| artifact_version | BIGINT | Required |
| previous_artifact_version_id | UUID/FK | Conditional |
| content_hash | Hash value | Required |
| content_hash_algorithm | Controlled value | Required |
| content_format | Controlled value | Required |
| content_size | BIGINT | Required |
| media_type | Controlled value | Required |
| version_created_at | TIMESTAMPTZ UTC | Required |
| version_created_by | Actor reference | Required |
| version_change_reason | Text/reference | Conditional |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |

Unique: artifact_version_id and (task_artifact_id, artifact_version). Versions are sequential within one artifact and never reused. The first version has no predecessor; each later version references the preceding version. Cycles are prohibited. Content and original provenance are immutable after registration.

The current content version is the highest registered artifact_version for that logical artifact. Historical versions remain addressable. Reverting to earlier content creates a new version containing that content; an old version is never reopened or renumbered.

## 5. ARTIFACT_STORAGE_INSTANCE — physical storage

| Field | Logical type | Requirement |
|---|---|---|
| artifact_storage_instance_id | UUID | Required, PK |
| artifact_version_id | UUID/FK | Required |
| storage_provider | Controlled provider reference | Required |
| storage_location_ref | Controlled location reference | Required |
| storage_object_ref | Provider object reference | Conditional |
| storage_instance_type | Controlled value | Required |
| availability_status | Controlled value | Required |
| integrity_status | Controlled value | Required |
| registered_at | TIMESTAMPTZ UTC | Required |
| last_verified_at | TIMESTAMPTZ UTC | Conditional |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |

storage_instance_type: PRIMARY, REPLICA, BACKUP, TEMPORARY.  
availability_status: AVAILABLE, TEMPORARILY_UNAVAILABLE, LOST, DELETED.  
integrity_status: UNVERIFIED, VERIFIED, FAILED, INDETERMINATE.

Each storage instance belongs to one exact artifact version. Multiple instances may hold the same version. A backup does not become an alternative authoritative source merely because it exists. Temporary unavailability does not imply permanent loss. Storage changes are recorded in specialized history.

## 6. ARTIFACT_RIGHTS_VERSION — rights and usage conditions

| Field | Logical type | Requirement |
|---|---|---|
| artifact_rights_version_id | UUID | Required, PK |
| task_artifact_id | UUID/FK | Required |
| rights_version | BIGINT | Required |
| previous_rights_version_id | UUID/FK | Conditional |
| ownership_type | Controlled value | Required |
| usage_rights_ref | Controlled reference | Required |
| consent_reference | Controlled reference | Conditional |
| confidentiality_level | Controlled value | Required |
| retention_policy_ref | Controlled reference | Required |
| effective_at | TIMESTAMPTZ UTC | Required |
| created_at | TIMESTAMPTZ UTC | Required |
| created_by | Actor reference | Required |
| change_reason | Text/reference | Required |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |

Unique: artifact_rights_version_id and (task_artifact_id, rights_version). Rights versions are sequential and never reused. The first has no predecessor; each later version references the preceding version. Previous versions are immutable.

The effective rights version at a given time is the latest registered version whose effective_at is not later than that time, subject to any explicit suspension/restriction recorded in artifact history. A future-dated version is not effective early. Consent withdrawal creates a new rights version and/or restriction history record; it does not erase historical usage.

## 7. ARTIFACT_ACQUISITION — provenance and acquisition

One artifact may have multiple acquisition/provenance records. Each describes one acquisition or provenance assertion and is not merged into a single source field on the logical artifact.

| Field | Logical type | Requirement |
|---|---|---|
| artifact_acquisition_id | UUID | Required, PK |
| task_artifact_id | UUID/FK | Required |
| artifact_version_id | UUID/FK | Conditional |
| acquisition_sequence | BIGINT | Required |
| acquisition_type | Controlled value | Required |
| source_system | Controlled source reference | Conditional |
| source_reference | Controlled external reference | Conditional |
| source_actor_ref | Actor/source reference | Conditional |
| acquired_at | TIMESTAMPTZ UTC | Conditional |
| registered_at | TIMESTAMPTZ UTC | Required |
| registered_by | Actor reference | Required |
| provenance_reference_set | Structured reference set | Conditional |
| acquisition_basis_ref | Controlled reference | Conditional |
| acquisition_notes | Text | Conditional |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |

Unique: acquisition ID and (task_artifact_id, acquisition_sequence). If artifact_version_id is populated, it must belong to the same TASK_ARTIFACT. Multiple acquisition records are permitted. An acquisition record does not by itself establish source authority, ownership or permission to use.

## 8. TASK_ARTIFACT_LINK — process relationships

| Field | Logical type | Requirement |
|---|---|---|
| artifact_link_id | UUID | Required, PK |
| task_artifact_id | UUID/FK | Required |
| artifact_version_id | UUID/FK | Conditional |
| target_entity_type | Controlled value | Required |
| target_entity_id | UUID/reference | Required |
| link_type | Controlled value | Required |
| linked_at | TIMESTAMPTZ UTC | Required |
| linked_by | Actor reference | Required |
| link_basis_ref | Controlled reference | Conditional |
| link_status | ACTIVE / CLOSED / REVOKED | Required |
| closed_at | TIMESTAMPTZ UTC | Conditional |
| closed_by | Actor reference | Conditional |
| closure_reason | Text/reference | Conditional |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |

Permitted target entity types: TASK, TASK_STAGE, TASK_OPERATION, TASK_ATTEMPT, TASK_ATTEMPT_EXECUTION_ITEM, EVIDENCE, TASK_DELIVERY.

The exact target must exist and be valid for the relationship. A version-specific link must reference an ARTIFACT_VERSION belonging to the specified TASK_ARTIFACT. A logical-artifact link without a version does not automatically authorize future versions.

Closing or revoking a link does not delete it or rewrite historical use. Link status changes are recorded in specialized artifact history. Historical processes retain exact artifact/version references used at the time.

## 9. ARTIFACT_INTEGRITY_CHECK — integrity verification

One record represents one integrity check of one exact artifact version or one exact storage instance. It does not itself change content.

| Field | Logical type | Requirement |
|---|---|---|
| artifact_integrity_check_id | UUID | Required, PK |
| task_artifact_id | UUID/FK | Required |
| artifact_version_id | UUID/FK | Conditional |
| artifact_storage_instance_id | UUID/FK | Conditional |
| check_sequence | BIGINT | Required |
| check_type | Controlled value | Required |
| expected_hash | Hash value | Conditional |
| observed_hash | Hash value | Conditional |
| hash_algorithm | Controlled value | Conditional |
| check_result | VERIFIED / FAILED / INDETERMINATE | Required |
| check_basis_ref | Controlled reference | Conditional |
| checked_at | TIMESTAMPTZ UTC | Required |
| checked_by | Actor/mechanism reference | Required |
| check_details | Structured object | Conditional |
| previous_check_id | UUID/FK | Conditional |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |

At least one of artifact_version_id or artifact_storage_instance_id is required. If both are present, the storage instance must belong to that exact version. Checks are immutable; repeat checks create new IDs and sequences. A failed or indeterminate check does not silently substitute another copy. It triggers assessment of affected uses and links.

## 10. ARTIFACT_HISTORY_RECORD — specialized history

This is the append-only specialized history for TASK_ARTIFACT and its supporting structures. It is not a TASK_EVENT entity type and does not create a second history for TASK_EVENT-managed entities.

| Field | Logical type | Requirement |
|---|---|---|
| artifact_history_record_id | UUID | Required, PK |
| task_artifact_id | UUID/FK | Required |
| history_sequence | BIGINT | Required |
| affected_record_type | Controlled value | Required |
| affected_record_id | UUID/reference | Required |
| history_event_type | Controlled value | Required |
| change_set | Structured object | Required |
| actor_type | Controlled actor type | Required |
| actor_id | Actor reference | Conditional |
| basis_reference | Controlled reference | Conditional |
| correlation_id | UUID/reference | Conditional |
| occurred_at | TIMESTAMPTZ UTC | Conditional |
| recorded_at | TIMESTAMPTZ UTC | Required |
| previous_history_hash | Hash/reference | Conditional |
| history_hash | Hash value | Conditional |
| record_version | BIGINT | Required |
| schema_version | Controlled version | Required |

affected_record_type may identify TASK_ARTIFACT, ARTIFACT_VERSION, ARTIFACT_STORAGE_INSTANCE, ARTIFACT_RIGHTS_VERSION, ARTIFACT_ACQUISITION, TASK_ARTIFACT_LINK or ARTIFACT_INTEGRITY_CHECK. The affected record must belong to the same logical artifact.

The history records creation, content-version registration, storage-instance changes, integrity checks, rights/consent changes, link creation/closure/revocation, restrictions, retention and deletion. It is append-only; corrections create new records. Hash algorithm, genesis convention and independent checkpoint mechanism remain open technical-design matters.

## 11. Provenance and rights integrity

The provenance chain is represented through distinct records and references:
SOURCE → ACQUISITION → TASK_ARTIFACT → ARTIFACT_VERSION → STORAGE_INSTANCE.

Where the material supports an evidence claim, the chain continues through EVIDENCE, EVIDENCE_ASSESSMENT and EVIDENCE_USAGE.

Source authority, content integrity, permission to use and evidential relevance are separate questions. One material may have multiple acquisition records and multiple process links. A common source does not become independent corroboration merely because it is referenced by multiple records.

## 12. Availability, withdrawal, loss and deletion

- Temporary unavailability: retain logical artifact/version records; mark the affected storage instance TEMPORARILY_UNAVAILABLE, record cause and history; do not infer permanent loss.
- Consent/permission withdrawal: create a new rights version and restriction record; identify affected links, evidence uses, deliveries and procedures; preserve historical usage.
- Irreversible loss: mark the affected storage instance LOST, record basis and identify affected links/evidence uses; do not reconstruct missing content from assumptions.
- Lawful deletion: apply the legal requirement to content and storage instances; preserve only metadata/history that may lawfully be retained; record scope, basis, actor and time.
- Integrity failure: record the failed check, identify affected version/storage instances and restrict affected uses as required. Do not silently substitute another copy. Replacement content is a new artifact version and is separately assessed.

## 13. Version and lifecycle rules

- The highest registered artifact_version is the current content version; old versions remain immutable.
- The effective rights version is selected by effective_at as defined in §6; explicit restrictions in history govern the period/scope they specify.
- Storage availability and integrity are independent dimensions. AVAILABLE does not imply VERIFIED; VERIFIED does not imply authorized use.
- Link status is independent of artifact, content and storage status.
- Archiving the logical artifact does not delete content, links or history.
- Any content change creates a new ARTIFACT_VERSION.
- Any rights change creates a new ARTIFACT_RIGHTS_VERSION.
- Any repeat integrity check creates a new ARTIFACT_INTEGRITY_CHECK.

## 14. Physical technical-design boundary

SQL types, indexes, FK constraints, physical content/metadata storage, provider abstraction, content-hash algorithms, encryption/access control, atomic version allocation, specialized history storage, retention, lawful deletion, backup and restoration remain for physical design.

This document does not claim database implementation, SQL migration, Supabase changes, application code, testing or deployment.

## 15. Completion criteria

The logical model is complete when logical identity is separate from immutable content versions; physical storage instances are distinct; multiple acquisition records are supported; rights/consent changes are versioned; links are independently identifiable and closable; integrity checks have independent records; unavailability, withdrawal, loss and lawful deletion are distinct; specialized history is described outside the 27-type TASK_EVENT registry; and the model is compatible with TASK_DELIVERY manifest references and EVIDENCE provenance rules.

## 16. Revision history

| Version | Date | Status | Changes |
|---|---|---|---|
| 0.1.0 | 2026-12-19 | Consolidated logical technical model | Establishes logical artifact, immutable content versions, physical storage, rights versions, multiple acquisition records, process links, integrity checks and specialized append-only history |
| 0.1.1 | 2026-12-21 | Updated current ORC-001, TASK_EVENT and TASK_DELIVERY references; retained the ORC-001 v0.2.4 Architectural Amendment as historical basis; no field or structure changes. |
