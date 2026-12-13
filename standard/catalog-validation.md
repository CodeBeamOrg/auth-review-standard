# Catalog Validation

## 1. Purpose

Catalog validation establishes the structural, referential, semantic, and evolutionary integrity of the Auth Review Standard (ARS).

ARS catalogs must provide consistent and reliable inputs for human reviewers, AI agents, validation tools, assessment engines, and reporting systems.

Validation requirements apply to the standard itself, independently of any product being assessed.

A structurally valid catalog is not necessarily semantically correct. Similarly, a semantically reasonable criterion is not necessarily structurally valid or compatible with the governing specification.

ARS distinguishes these forms of validation explicitly.

## 2. Validation Objectives

Catalog validation is intended to:

- Prevent malformed catalog records.
- Preserve stable identifiers and canonical vocabulary.
- Detect unresolved and incompatible references.
- Maintain consistency between specifications and machine-readable catalogs.
- Prevent contradictory or invalid applicability expressions.
- Detect inappropriate criterion classification.
- Prevent unintended duplicate evaluation and scoring.
- Preserve historical assessment reproducibility.
- Support deterministic validation where possible.
- Identify requirements that require semantic review.
- Prevent invalid catalog content from entering published standard versions.

Validation must remain independent of implementation language, validation framework, execution environment, and tooling provider.

## 3. Normative Language

The terms MUST, MUST NOT, SHOULD, SHOULD NOT, and MAY describe requirement levels within this specification.

- MUST and MUST NOT identify mandatory requirements.
- SHOULD and SHOULD NOT identify recommended requirements for which justified exceptions may exist.
- MAY identifies permitted behavior.

Validation rule severity and validation requirement levels are related but distinct concepts.

## 4. Validation Layers

ARS defines five validation layers.

| Layer | Purpose | Primary Validation Approach |
|---|---|---|
| Syntax Validation | Verify that documents can be parsed unambiguously. | Deterministic |
| Schema Validation | Verify compliance with declared structural contracts. | Deterministic |
| Catalog Validation | Verify identifiers, references, relationships, and catalog consistency. | Deterministic |
| Semantic Validation | Verify the meaning and assessment integrity of catalog content. | Deterministic where possible; review-assisted otherwise |
| Evolution Validation | Verify compatibility with historical catalog versions and lifecycle rules. | Deterministic and review-assisted |

Successful validation at one layer MUST NOT be interpreted as successful validation at subsequent layers.

## 5. Validation Scope

Validation applies to all normative machine-readable ARS artifacts, including:

- Vocabulary catalogs.
- Atomic criterion catalogs.
- Reference registries.
- Profile and role registries.
- Applicability definitions.
- Configuration classifications.
- Scenario requirement sets.
- Security gate definitions.
- Cross-domain assessment definitions.
- Scoring configurations.
- Assessment and reporting schemas.
- Validation test vectors.

Artifacts that have not yet been introduced into the standard are subject to these requirements when their governing specifications become available.

Validation MAY also examine normative documentation for inconsistencies with machine-readable definitions.

## 6. Validation Severity

Validation findings MUST identify their severity.

| Severity | Meaning |
|---|---|
| Error | A mandatory validation requirement has been violated. |
| Warning | A potential inconsistency, risk, or recommended improvement requires attention. |
| Information | A relevant observation that does not independently indicate invalidity. |

An Error MUST prevent the affected catalog from being treated as successfully validated.

A Warning MUST NOT automatically invalidate a catalog unless the governing publication policy explicitly requires its resolution.

Information findings MUST NOT affect validation success.

Validation severity MUST NOT be confused with the security severity of a product assessment finding.

## 7. Validation Rule Identifiers

Every normative validation rule MUST have a stable identifier.

Rule identifiers use the following format:

`VAL-{CATEGORY}-{SEQUENCE}`

The sequence is a three-digit positive integer.

Initial validation categories are:

| Category | Scope |
|---|---|
| SYN | Syntax |
| SCH | Schema |
| CAT | General catalog integrity |
| VOC | Vocabulary |
| CRT | Atomic criteria |
| APP | Applicability |
| REF | External references |
| REL | Relationships |
| SEC | Security gates and security classification |
| SCR | Scoring |
| SCN | Scenario requirement sets |
| VIW | Cross-domain assessment views |
| EVO | Evolution and compatibility |
| PUB | Publication |

Validation rule identifiers MUST remain stable across standard revisions.

Retired identifiers MUST NOT be reassigned to unrelated validation requirements.

## 8. Validation Execution Outcomes

Individual validation rules use the following execution outcomes.

| Outcome | Meaning |
|---|---|
| Passed | The validation requirement was evaluated and satisfied. |
| Failed | The validation requirement was evaluated and violated. |
| Not Applicable | The validation requirement does not apply to the evaluated artifact. |
| Not Executed | The validation requirement was not evaluated. |
| Inconclusive | Validation was attempted but a reliable determination could not be established. |

Validation tools MUST distinguish failed validation from validation that was not performed.

An unimplemented validation rule MUST NOT be reported as passed.

A validation rule requiring semantic review MUST NOT be reported as passed solely because automated structural checks succeeded.

## 9. Syntax Validation

Syntax validation establishes whether a document can be interpreted unambiguously.

| Rule | Requirement | Severity |
|---|---|---|
| VAL-SYN-001 | Documents MUST conform to their declared serialization format. | Error |
| VAL-SYN-002 | Documents MUST use UTF-8 encoding. | Error |
| VAL-SYN-003 | Duplicate mapping or object keys MUST be rejected. | Error |
| VAL-SYN-004 | Normative YAML documents MUST contain exactly one document. | Error |
| VAL-SYN-005 | Parsed values MUST be representable using the JSON data model. | Error |
| VAL-SYN-006 | Implementation-specific YAML tags MUST NOT be used. | Error |
| VAL-SYN-007 | YAML aliases, anchors, and merge-key extensions MUST NOT be used in normative catalogs. | Error |
| VAL-SYN-008 | Catalog interpretation MUST NOT depend on implicit timestamp or implementation-specific scalar conversion. | Error |
| VAL-SYN-009 | Non-finite numeric values MUST NOT be used. | Error |

Normative YAML catalogs MUST use YAML 1.2-compatible interpretation.

Validation implementations MUST detect duplicate keys before any parser behavior can silently discard or overwrite values.

Comments and formatting MUST NOT affect the semantic interpretation of catalog records.

### Taxonomy Hierarchy and Reference Resolution

#### Hierarchy Integrity

Taxonomy identifiers MUST correspond to their declared assessment types and technical domains.

Technical subdomains MUST belong to their corresponding technical domains.

Product assessment areas MUST belong to the Product Assessment taxonomy.

Technical subdomains and product assessment areas MUST NOT be treated as interchangeable hierarchy nodes.

Subdomain and area identifiers MUST remain unique within the applicable versioned taxonomy set.

Identifier numbering MUST NOT be interpreted as a requirement for consecutive numbering.

Document order and display order MUST NOT independently determine identifier identity, hierarchy membership, or evaluation priority.

#### Scoped Topic Identity

An evaluation topic is identified by its parent subdomain or assessment area and its canonical topic key.

Topic keys MUST be unique within their immediate parent.

Identical unqualified topic keys MAY exist under different parents where their semantic scopes are independently justified.

The qualified topic identifier MUST use the following structure:

`{PARENT-ID}:{TOPIC-KEY}`

Qualified topic identifiers MUST remain unique within the applicable versioned taxonomy set.

Different descriptions, display titles, revisions, or lifecycle states MUST NOT permit duplicate qualified identifiers within the same catalog version.

#### Topic Reference Resolution

A qualified topic reference MUST resolve to exactly one topic within the applicable versioned taxonomy set.

A matching topic key under another parent MUST NOT satisfy a qualified topic reference.

Validators MUST NOT silently replace an unresolved qualified reference with a similarly named topic.

Fields requiring qualified topic references MUST NOT use implicit global lookup of unqualified topic keys.

Ambiguous reference resolution MUST be treated as a validation error.

Reference resolution MUST remain distinguishable from lifecycle compatibility and semantic approval.

#### Related Topic Relationships

Related topic references MAY connect topics within the same subdomain, across subdomains, across technical domains, or between Technical Assessment and Product Assessment.

Related topic references MUST resolve to existing qualified topic identifiers.

Duplicate related topic references MUST be rejected.

Reciprocal related topic references MAY be valid.

Related topic relationships MUST NOT be interpreted as parent-child containment relationships.

Self-referencing related topics MUST be rejected where they provide no independent semantic contribution.

Related topic references MUST NOT modify the primary classification of an evaluation topic or atomic criterion.

Related topic references MUST NOT independently transfer applicability, evidence sufficiency, criterion satisfaction, security criticality, or numerical scoring contributions.

#### Versioned Taxonomy Inventory

Taxonomy inventory completeness MUST be evaluated against the expected taxonomy artifacts of the governing ARS release.

Expected taxonomy identifiers and artifact versions MUST be established independently of the artifacts discovered during validation.

Missing required taxonomy artifacts MUST prevent a complete inventory validation result.

Duplicate artifacts MUST NOT compensate for missing artifacts.

Unexpected artifacts MUST be evaluated against the governing release inventory and extension policy.

Taxonomy inventory validation MUST NOT depend on document discovery order.

Expected taxonomy, subdomain, assessment area, and topic counts MUST NOT be permanently embedded into validators independently of the governing standard version.

#### Assessment Boundaries

Taxonomy inventory completeness MUST remain distinguishable from atomic criterion catalog completeness.

Neither taxonomy completeness nor criterion catalog completeness independently establishes product assessment completeness.

Taxonomy topic quantity MUST NOT determine numerical assessment weighting.

Numerical weighting MUST follow the governing ARS scoring methodology.

Taxonomy hierarchy validation MUST NOT independently establish product applicability, implementation correctness, criterion satisfaction, or Security Gate outcomes.

### Atomic Criterion Classification Integrity

#### Primary Classification

Every atomic criterion MUST declare exactly one primary classification.

Technical criteria MUST identify:

- The technical assessment type.
- The applicable technical domain.
- The applicable subdomain.
- The applicable evaluation topic.
- Exactly one evaluation dimension.

Product Assessment criteria MUST identify:

- The product assessment type.
- The applicable assessment area.
- The applicable evaluation topic.

Product Assessment criteria MUST NOT declare technical domains, technical subdomains, or technical evaluation dimensions as primary classification properties.

Technical criteria MUST NOT declare Product Assessment areas as primary classification properties.

Primary classification MUST NOT be inferred exclusively from criterion identifiers, display titles, classification tags, or related criterion references.

#### Classification Reference Integrity

Primary classification references MUST resolve within the governing versioned taxonomy set.

A technical subdomain MUST belong to the declared technical domain.

An evaluation topic MUST belong to the declared subdomain or Product Assessment area.

Matching topic keys under unrelated parents MUST NOT satisfy classification reference requirements.

Unavailable taxonomy artifacts MUST prevent complete classification reference verification.

Unresolved classification references MUST NOT be interpreted as product non-applicability or zero satisfaction.

#### Evaluation Dimension Integrity

Technical criteria MUST use exactly one of the following evaluation dimensions:

- Capability.
- Quality.
- Experience.

Security, performance, interoperability, privacy, reliability, and other assessment concerns MUST NOT introduce additional technical evaluation dimensions.

Dimension classification MUST reflect the primary property evaluated by the criterion.

Capability criteria evaluate functional availability and defining capability outcomes.

Quality criteria evaluate correctness, security, reliability, and other applicable implementation properties.

Experience criteria evaluate the usability and effectiveness of applicable interaction workflows.

Security properties intrinsic to the definition of a capability MAY form part of its Capability assessment.

The same security property MUST NOT be counted repeatedly without independently defined assessment requirements.

Dimension guidance within taxonomy topics MUST NOT be interpreted as an exhaustive restriction on permissible criterion dimensions.

#### Product Assessment Boundaries

Product Assessment criteria MUST evaluate independently defined product-wide properties.

Domain-specific implementation correctness MUST NOT be reassigned to Product Assessment solely to introduce additional scoring contributions.

Product-wide verification practices, architectural properties, documentation practices, maintenance processes, and security governance MAY be evaluated independently of related technical implementation properties.

Such independent assessment MUST preserve distinct requirements and satisfaction conditions.

Product Assessment MUST NOT be treated as an additional technical domain.

#### Identifier Allocation and Classification Evolution

Newly allocated criterion identifiers MUST follow the applicable identifier allocation convention.

Initial identifier allocation MUST correspond to the criterion's original primary classification.

Previously established criterion identifiers MAY remain unchanged following an approved classification relocation where semantic identity is preserved.

Classification changes MUST remain traceable through criterion revisions and applicable evolution records.

Current classification metadata MUST determine current taxonomy membership and numerical scoring placement.

Historical identifier prefixes MUST NOT override approved current classification metadata.

Material replacement of a criterion's semantic identity MUST follow the applicable identifier replacement and lifecycle requirements.

Classification changes between Technical Assessment and Product Assessment MUST preserve the identifier constraints of their respective assessment types.

Where the existing identifier cannot remain valid under the new assessment type, the applicable replacement procedure MUST be used.

#### Cross-Domain Classification Boundaries

Related domains, related topics, shared evidence references, classification tags, and assessment view membership MUST NOT create additional primary classifications.

Cross-domain relationships MUST NOT independently modify criterion applicability, satisfaction, security criticality, or numerical weight.

Core and Extended domain classifications MUST NOT independently establish mandatory applicability, optional applicability, or numerical weight modifiers.

Cross-Domain Assessment views MAY present the same criterion within multiple analytical contexts.

Such presentation MUST NOT create duplicate contributions to the Overall Assessment.

#### Duplicate Assessment Prevention

Criteria MUST evaluate independently meaningful requirements.

Different domains, dimensions, identifiers, terminology, or evidence sources MUST NOT independently establish distinct assessment requirements.

Potentially equivalent assessment outcomes MUST undergo semantic overlap review.

Shared evidence MAY support multiple criteria where their independently defined requirements are satisfied.

A shared underlying deficiency MAY affect multiple criteria where distinct assessment consequences are independently established.

The same assessed property MUST NOT be repeatedly scored solely because it appears in multiple technical domains, evaluation dimensions, or Product Assessment areas.

Multiple implementation mechanisms satisfying the same criterion MUST NOT create additional scoring contributions unless independently defined requirements establish distinct assessable outcomes.

Potential duplication MUST NOT result in automatic identifier deletion or unreviewed criterion consolidation.

#### Classification Validation Boundaries

Classification validation MUST remain distinguishable from applicability evaluation, evidence verification, satisfaction assessment, and publication approval.

Valid classification MUST NOT independently establish product capability availability, implementation correctness, criterion satisfaction, or Security Gate outcomes.

Invalid or unresolved classification MUST prevent the affected criterion from contributing through an invalid scoring placement.

Such validation failures MUST NOT be silently converted into product deficiencies or zero satisfaction scores.

Classification validation success MUST NOT independently establish complete criterion catalog validation.

### Taxonomy Lifecycle and Evolution Integrity

#### Lifecycle States

Taxonomy documents, technical subdomains, Product Assessment areas, and evaluation topics MUST use the applicable ARS lifecycle states:

- Draft.
- Candidate.
- Active.
- Deprecated.
- Retired.

Lifecycle state MUST remain distinguishable from product applicability, implementation maturity, criterion satisfaction, and security assessment outcomes.

Draft and Candidate records MUST NOT be represented as approved Active records.

Lifecycle metadata MUST identify applicable introduction, deprecation, retirement, and replacement information.

#### Publication Transitions

The normal taxonomy publication lifecycle progresses from Draft to Candidate, Active, Deprecated, and Retired.

Transition to Active MUST satisfy the applicable structural, semantic, reference, evolution, and publication requirements.

Lifecycle transitions MUST NOT be used to bypass mandatory validation or approval.

Exceptional lifecycle transitions MUST undergo explicit evolution review and preserve historical traceability.

Previously published records MUST NOT silently return to an unpublished lifecycle state.

Retired identifiers MUST NOT be reassigned to unrelated concepts.

#### Hierarchical Lifecycle Compatibility

Taxonomy documents and hierarchy nodes MUST satisfy the lifecycle compatibility requirements of the governing taxonomy schema.

Active taxonomy structures MUST NOT contain Draft or Candidate child records.

Deprecated and Retired records MAY remain within published taxonomy structures for historical resolution and migration purposes.

Deprecation or retirement of a parent node MUST trigger review of its dependent topics and criteria.

Parent lifecycle changes MUST NOT silently modify the lifecycle states of dependent records.

Unresolved lifecycle incompatibilities MUST prevent applicable publication approval.

#### Revision Integrity

Each newly allocated subdomain, assessment area, or evaluation topic identifier MUST begin at revision one.

Published record revisions MUST be positive integers.

Changes to the published content of a record MUST increase its revision.

Record revisions MUST NOT decrease.

A taxonomy catalog version change MUST NOT independently require revision changes to unchanged records.

Document ordering and display ordering changes MUST NOT independently require record revision changes where record content remains unchanged.

Historical revisions MUST remain traceable through the governing versioned artifacts.

#### Semantic Evolution

Editorial corrections and compatible semantic refinements MAY preserve existing identifiers where semantic identity remains intact.

Material replacement of a concept MUST require allocation of a new identifier.

Increasing a revision MUST NOT authorize reuse of an identifier for a materially different concept.

Semantic compatibility MUST be established through evolution review rather than inferred exclusively from identifier stability or textual similarity.

Unresolved semantic compatibility MUST prevent automatic evolution approval.

Retirement of a taxonomy node MUST NOT authorize renumbering of existing sibling identifiers.

#### Topic Relocation

Moving an evaluation topic to a different parent changes its qualified topic identifier.

Relocation of a previously published topic MUST preserve the historical identifier and establish traceable replacement or migration information.

A relocated topic MUST NOT overwrite an independently allocated target identifier.

Cross-domain relocation MUST include review of the applicable domain boundaries and semantic responsibilities.

Affected atomic criteria MUST undergo classification review.

An atomic criterion MAY retain its existing identifier following approved relocation where its semantic identity and applicable identifier constraints remain satisfied.

Approved changes to criterion classification MUST increase the applicable criterion revision.

Topic relocation MUST NOT automatically duplicate, delete, reclassify, or transfer satisfaction scores between atomic criteria.

#### Replacement Relationships

Replacement relationships MUST identify resolvable taxonomy records.

Replacement references MUST preserve compatible hierarchy levels.

Self-replacement and circular replacement relationships MUST be rejected.

Replacement chains MAY preserve multiple historical generations.

A topic MAY be replaced by multiple independently defined topics.

Multiple topics MAY be consolidated into a replacement topic.

Topic splitting and consolidation MUST preserve historical identifiers and document the relevant semantic and migration boundaries.

Replacement relationships MUST NOT independently establish semantic equivalence, criterion satisfaction, or applicability inheritance.

#### Historical Resolution

Published taxonomy identifiers and revisions MUST remain resolvable through the applicable versioned artifacts.

Historical assessment records MUST identify the governing taxonomy version.

Historical references MUST be interpreted using their original applicable taxonomy version.

A newer taxonomy version MUST NOT silently substitute for an unavailable historical version.

Unavailable historical artifacts MUST be reported as resolution limitations.

Deprecation, retirement, relocation, or replacement of a taxonomy topic MUST NOT independently invalidate assessments correctly performed under earlier governing versions.

#### Assessment Reproducibility

Taxonomy evolution MUST NOT retroactively modify historical assessment scores, coverage measurements, applicability decisions, or Security Gate outcomes.

Assessment under a newer taxonomy version MUST remain distinguishable from the original historical assessment.

Historical evidence MAY be reused where its compatibility with the current criterion requirements, product version, configuration, and assessment scope is established.

Taxonomy identifier preservation MUST NOT independently establish evidence compatibility.

Direct comparison of assessments governed by different taxonomy versions MUST require compatibility review.

Relevant changes in classification, criterion coverage, applicability, weighting, and assessment methodology MUST remain visible when interpreting score differences.

#### Evolution Validation Boundaries

Lifecycle validation MUST remain distinguishable from structural validation, semantic review, reference validation, and publication approval.

Successful lifecycle validation MUST NOT independently establish complete catalog validation.

Taxonomy evolution MUST NOT independently establish product capability availability, implementation correctness, criterion satisfaction, or production suitability.

### Taxonomy Semantic Consistency

#### Semantic Validation Principles

Taxonomy semantic validation MUST evaluate the meaning, responsibility, independence, and assessment boundaries of taxonomy records.

Structural validity MUST NOT independently establish semantic validity.

Semantic validation MUST remain distinguishable from deterministic schema, identifier, reference, and lifecycle validation.

Semantic findings MUST be supported by traceable review rationale.

#### Domain Responsibility Integrity

Evaluation topics MUST belong to the technical domain or Product Assessment area corresponding to their primary assessed responsibility.

Domain classification MUST be based on the assessed property rather than implementation component names, programming terminology, or product-specific architectural conventions.

Related responsibilities MAY be assessed within different domains where their independently meaningful outcomes are established.

Shared implementation components MUST NOT independently establish shared assessment responsibility.

Cross-domain responsibility boundaries MUST remain sufficiently explicit to prevent duplicate assessment and unintended coverage gaps.

#### Technology Neutrality

Taxonomy records MUST NOT introduce unjustified preferences for programming languages, frameworks, database products, deployment platforms, token formats, architectural patterns, or interface technologies.

Evaluation topics SHOULD describe independently meaningful responsibilities, outcomes, or assessment properties.

Mechanism-specific requirements MAY be introduced where justified by applicable technical requirements, security properties, interoperability requirements, or declared conformance obligations.

Such requirements MUST preserve their applicable scope and MUST NOT be generalized into unsupported universal requirements.

Technology neutrality MUST NOT weaken applicable security, correctness, or normative requirements.

Architectural limitations MUST be evaluated through their demonstrated consequences rather than through architectural preference.

#### Outcome Equivalence

Different implementation approaches MAY satisfy the same assessment requirements where the required outcomes and properties are sufficiently demonstrated.

Outcome equivalence MUST consider applicable threat models, trust assumptions, operational conditions, and required guarantees.

Functional similarity MUST NOT independently establish security equivalence, interoperability, or standards conformance.

Multiple equivalent mechanisms MUST NOT create repeated assessment contributions for the same outcome.

Independent interoperability, accessibility, assurance, or operational outcomes MAY justify separate requirements where their semantic independence is established.

#### Topic Independence

Evaluation topics MUST represent independently meaningful assessment scopes.

Similar terminology MUST NOT independently establish semantic duplication.

Different terminology MUST NOT independently establish semantic independence.

Potentially overlapping topics MUST undergo semantic boundary review.

Partial overlap MAY be retained where independent responsibilities and assessment boundaries are sufficiently documented.

Artificial topic fragmentation MUST NOT be used to increase assessment weight or repeated scoring contributions.

Topic consolidation MUST preserve independently meaningful assessment outcomes.

Semantic overlap findings MUST NOT authorize unreviewed deletion, replacement, or reclassification of taxonomy records.

#### Technical and Product Assessment Separation

Technical Assessment MUST evaluate applicable domain-specific capabilities, implementation properties, and interaction outcomes.

Product Assessment MUST evaluate independently defined product-wide properties.

Product-wide governance, verification, documentation, maintenance, and architectural practices MAY be evaluated independently of related technical outcomes.

The same assessed property MUST NOT be duplicated between Technical Assessment and Product Assessment without independently defined requirements.

Cross-Domain Assessment views MUST NOT create additional primary scoring hierarchies.

Product-wide assurance MUST NOT substitute for verification of applicable technical security requirements.

#### Taxonomy Expansion

Taxonomy expansion MUST be justified by independently meaningful assessment needs.

New technologies, implementation mechanisms, terminology, and subject types MUST NOT automatically require new evaluation topics or technical domains.

Existing taxonomy scopes SHOULD be evaluated before introducing new records.

New topics MAY be introduced where existing topics do not adequately represent independently meaningful assessment responsibilities or outcomes.

New technical domains MUST require evaluation architecture review, responsibility boundary review, applicability impact review, and scoring impact review.

Emerging technology classification MUST NOT independently establish baseline requirements or universal applicability.

Technology popularity, commercial adoption, or market visibility MUST NOT independently justify taxonomy expansion.

#### Industry Alignment

Taxonomy scopes MAY be informed by applicable industry standards, verification guidance, recommended practices, risk references, and emerging practices.

ARS taxonomy structures MUST NOT be required to reproduce the organizational structures of external publications.

Relevant external requirements MUST remain traceable through the applicable reference and criterion mapping mechanisms.

External recommendations MUST NOT automatically become universal normative requirements.

Multiple external references supporting the same assessed property MUST NOT create repeated assessment contributions.

ARS-defined assessment scopes MAY address independently justified industry needs without direct external normative references.

Such scopes MUST NOT misrepresent ARS-defined requirements as externally mandated requirements.

Taxonomy alignment with external standards MUST NOT independently establish product conformance, compliance, or certification.

#### Semantic Review Assurance

Semantic review MAY be performed by qualified human reviewers, AI agents, or combined review workflows.

Semantic review records MUST identify the reviewed artifacts, applicable versions, review scope, findings, rationale, and relevant limitations.

Reviewer confidence, model identity, reviewer reputation, or repeated review passes MUST NOT independently establish semantic correctness.

Repeated review by the same reviewer MUST NOT be represented as independent verification.

Material unresolved semantic disagreements MUST prevent the affected mandatory semantic validation requirements from being considered satisfied.

Confirmed semantic defects MUST remain visible independently of successful structural validation.

Automated validators MAY verify semantic review record integrity and evaluate decision rules using independently established semantic findings.

Automated validation of a review record MUST NOT be represented as independent verification of the correctness of its semantic conclusions.

#### Semantic Validation Boundaries

Semantic validation MUST remain distinguishable from publication approval.

Successful taxonomy semantic validation MUST NOT independently establish atomic criterion catalog completeness.

Taxonomy approval MUST NOT independently establish product applicability, evidence sufficiency, criterion satisfaction, numerical scores, Security Gate outcomes, standards conformance, or production suitability.

## 10. Schema Validation

Schema validation establishes compliance with the declared structural contract.

| Rule | Requirement | Severity |
|---|---|---|
| VAL-SCH-001 | Every normative machine-readable artifact MUST have an identified governing schema. | Error |
| VAL-SCH-002 | Artifacts MUST conform to their governing schema. | Error |
| VAL-SCH-003 | Required properties MUST be present. | Error |
| VAL-SCH-004 | Property values MUST conform to their declared types and constraints. | Error |
| VAL-SCH-005 | Undeclared properties MUST be rejected unless explicitly permitted by the governing schema. | Error |
| VAL-SCH-006 | Schema references MUST resolve to identified compatible schema definitions. | Error |
| VAL-SCH-007 | Schema version compatibility MUST be established before validation. | Error |
| VAL-SCH-008 | Validation MUST NOT silently substitute default values for missing required information. | Error |
| VAL-SCH-009 | Validation MUST NOT silently coerce incompatible value types. | Error |

ARS JSON Schemas use JSON Schema Draft 2020-12 unless a later governing specification explicitly establishes another version.

Schema validation MUST operate on the parsed document without silently modifying its normative content.

## 11. General Catalog Integrity

| Rule | Requirement | Severity |
|---|---|---|
| VAL-CAT-001 | Catalog identifiers MUST be unique within their defined namespace. | Error |
| VAL-CAT-002 | Catalog records MUST declare compatible schema and catalog versions where required. | Error |
| VAL-CAT-003 | Catalog files MUST correspond to their declared category or assessment scope. | Error |
| VAL-CAT-004 | References MUST resolve within the declared catalog dependency set. | Error |
| VAL-CAT-005 | Catalog records MUST NOT depend on undocumented implicit identifiers. | Error |
| VAL-CAT-006 | Normative machine-readable definitions MUST NOT contradict their governing specifications. | Error |
| VAL-CAT-007 | Active records MUST NOT depend on incompatible draft, candidate, or retired records. | Error |
| VAL-CAT-008 | Dependencies on deprecated records MUST be explicitly identified. | Warning |
| VAL-CAT-009 | Normative definitions MUST NOT be duplicated across competing authoritative artifacts. | Error |
| VAL-CAT-010 | Catalog dependency versions MUST be reproducibly identifiable. | Error |

Narrative documentation MAY explain normative machine-readable definitions.

Where a specification explicitly designates a machine-readable catalog as authoritative, documentation MUST remain consistent with that catalog.

Conflicts between normative artifacts MUST be resolved rather than silently interpreted according to reviewer preference.

### 11.1. Criterion Catalog Structural Integrity

Criterion catalogs MUST conform to the governing criterion catalog schema.

Catalog structural validation MUST include:

- Required catalog metadata.
- Catalog identifier format.
- Catalog version format.
- Catalog lifecycle status.
- Assessment classification.
- Dependency declaration structure.
- Embedded criterion structure.
- Applicable lifecycle metadata.

Embedded criteria MUST conform to the governing criterion schema.

Catalog structural validation MUST resolve applicable schema references before claiming completed validation.

Where a required schema cannot be resolved, structural validation MUST remain incomplete unless an independently established structural defect determines an invalid outcome.

### 11.2. Catalog Classification Integrity

Each criterion catalog MUST represent a single technical subdomain or Product Assessment area.

Technical catalogs MUST declare their applicable domain and subdomain.

Product Assessment catalogs MUST declare their applicable assessment area.

Catalog identifiers MUST correspond to their declared authoritative classification.

Technical domain and subdomain declarations MUST be mutually consistent.

Embedded criteria MUST belong to the declared catalog assessment scope.

Approved criterion relocation MUST preserve applicable criterion identity and revision requirements.

Criterion identifier prefixes MUST NOT override authoritative criterion classification metadata.

Catalog classification MUST NOT independently introduce additional primary scoring contributions.

### 11.3. Criterion Collection Integrity

Criterion collections MUST contain structurally valid criterion records.

Identical criterion records MUST NOT appear more than once within the same catalog snapshot.

Criterion identifiers MUST be unique within the applicable catalog snapshot.

Multiple revisions of the same criterion identifier MUST NOT coexist within a single authoritative catalog snapshot.

Historical criterion revisions MUST remain distinguishable through versioned historical definitions.

Array item uniqueness MUST NOT be treated as sufficient evidence of criterion identifier uniqueness.

Criterion identity integrity MUST be validated independently of structural object equality.

### 11.4. Dependency Declaration Integrity

Criterion catalogs MUST declare their required standard, schema, taxonomy, and vocabulary dependencies.

Additional dependencies MUST be declared where required by catalog content.

Dependency identifiers and versions MUST conform to their governing structural requirements.

Structurally valid dependency declarations MUST NOT independently establish dependency availability, resolution, compatibility, or semantic integrity.

Dependency resolution MUST use the governing versioned dependency set.

Missing required dependencies MUST NOT be silently substituted with unrelated or incompatible versions.

### 11.5. Catalog Lifecycle Compatibility

Catalog lifecycle status MUST remain compatible with the lifecycle status of embedded criteria.

Candidate catalogs MUST NOT contain Draft criteria.

Active catalogs MUST NOT contain Draft or Candidate criteria.

Deprecated and Retired criterion records MAY remain present where permitted by the governing catalog lifecycle and historical traceability requirements.

The presence of a Deprecated or Retired criterion record MUST NOT independently authorize its contribution to current assessment results.

Catalog lifecycle metadata MUST conform to the applicable structural and evolution requirements.

Catalog lifecycle status MUST remain distinguishable from release approval.

### 11.6. Structural and Semantic Validation Boundaries

Structural catalog validity MUST remain distinguishable from:

- Catalog identifier uniqueness.
- Classification consistency.
- Criterion identity integrity.
- Dependency resolution.
- Cross-catalog reference integrity.
- Semantic correctness.
- Evolution compatibility.
- Release eligibility.

Structural validity MUST NOT independently establish complete catalog validity.

An Active status declaration MUST NOT substitute for mandatory validation or recorded release approval.

Invalid catalog definitions MUST be reported as standard definition defects.

Incomplete or invalid catalog validation MUST NOT be silently converted into product deficiencies, satisfaction scores, or Security Gate outcomes.

Catalog validation MUST NOT independently establish product correctness, security assurance, standards conformance, or production readiness.

### 11.7. Dependency Discovery

Catalog dependency discovery MUST identify the dependencies required by catalog content and governing specifications.

Dependency discovery MUST examine all applicable structured reference fields within the catalog.

Dependency discovery MUST include references contained within nested applicability expressions, verification paths, equivalence definitions, configuration definitions, security definitions, external reference mappings, classification tags, and criterion relationships.

Negated or conditionally evaluated applicability expressions MUST NOT bypass dependency discovery.

Dependencies required by multiple records MUST be included in the catalog dependency set.

Natural language mentions MUST NOT independently be interpreted as structured dependency references unless required by the governing specification.

Dependency discovery MUST remain distinguishable from dependency declaration, resolution, compatibility, and validation.

### 11.8. Conditional Dependency Requirements

Dependencies that are structurally optional MUST become mandatory where required by catalog content or governing policy.

Profile and profile-qualified role references MUST require the governing profile dependency.

External reference mappings MUST require the governing Industry Reference Catalog dependency.

Conformance claim references MUST require the governing conformance claim registry dependency.

Security Gate references MUST require the governing Security Gate dependency.

Concrete scenario references MUST require the governing scenario registry dependency.

External criterion references MUST require the applicable target criterion catalog dependency.

Vocabulary references MUST require dependencies on their corresponding vocabulary categories.

Internal criterion references within the same authoritative catalog snapshot MUST NOT require an external catalog dependency.

The absence of an unused conditional dependency MUST NOT independently invalidate a catalog.

Declared dependencies MUST remain subject to applicable resolution and compatibility requirements even where their current use is redundant.

Redundant dependencies MAY produce validation diagnostics.

### 11.9. Dependency Version Resolution

Catalog dependencies MUST resolve to their explicitly declared versions.

Dependency resolution MUST preserve the identity and version of each governing artifact.

Floating versions, implicit latest-version selection, and undocumented version substitution MUST NOT establish reproducible dependency resolution.

A newer or older artifact version MUST NOT silently replace the declared dependency version.

Claimed semantic compatibility MUST NOT independently authorize version substitution.

Different artifact types MAY use independent version sequences.

Identical version numbers MUST NOT independently establish compatibility between artifacts.

Version resolution MUST remain distinguishable from lifecycle compatibility, semantic compatibility, and release eligibility.

Prerelease dependency versions MAY be resolved where explicitly declared and permitted by the governing dependency model.

### 11.10. Authoritative Artifact Identity

Dependency resolution MUST establish the identity of the authoritative artifact corresponding to the declared dependency.

Artifact identity MUST NOT be inferred solely from filename, repository location, reviewer familiarity, or a matching version label.

Multiple copies of the same authoritative artifact MAY be used where their identity and applicable integrity are established.

Conflicting normative artifacts MUST NOT be treated as interchangeable definitions of the same artifact version.

Where authoritative integrity records are available, resolved artifacts MUST satisfy their applicable integrity requirements.

A locally available authoritative artifact MAY satisfy dependency resolution without requiring remote repository access.

Artifact availability MUST remain distinguishable from artifact identity and integrity verification.

### 11.11. Dependency Availability and Resolution Outcomes

Dependency validation MUST distinguish confirmed dependency defects from incomplete dependency verification.

A required dependency that is not declared MUST be reported as a dependency declaration defect.

A declared dependency that cannot be resolved within a confirmed complete authoritative inventory MUST be reported as a dependency resolution defect.

Where authoritative inventory access is incomplete, unavailable, or insufficient to establish dependency existence, resolution MUST remain incomplete unless a defect is independently established.

Unavailable artifacts MUST NOT automatically be classified as nonexistent artifacts.

Unverified artifact identity MUST NOT be represented as successful resolution.

Dependency resolution limitations MUST be explicitly reported.

### 11.12. Transitive Dependency Closure

Dependency validation MUST examine the complete applicable dependency closure.

Direct dependency resolution MUST NOT independently establish complete dependency validity.

Transitive dependencies MUST satisfy their applicable declaration, resolution, integrity, compatibility, and lifecycle requirements.

Dependencies reached through multiple paths MAY be resolved once per authoritative artifact identity and version.

Where a governing assessment release requires a single authoritative snapshot of a catalog, conflicting version requirements MUST be resolved before complete dependency validity can be established.

Undocumented version selection MUST NOT resolve dependency version conflicts.

Dependency closure validation MUST preserve the traceability of direct and transitive dependency relationships.

### 11.13. Dependency Graph Integrity

Dependency resolution MUST terminate deterministically for finite dependency inventories.

Reciprocal catalog reference dependencies MAY be valid where their governing versions and references can be resolved consistently.

Catalog reference dependency cycles MUST NOT automatically be classified as criterion prerequisite cycles.

Criterion prerequisite, replacement, and other restricted relationship graphs MUST independently satisfy their governing relationship integrity requirements.

Dependency graph traversal MUST prevent infinite recursion and repeated processing of already resolved artifact identities.

Successful dependency graph traversal MUST NOT independently establish semantic relationship validity.

### 11.14. Dependency Lifecycle Compatibility

Dependencies MUST satisfy the lifecycle and release eligibility requirements applicable to their use.

Active catalogs MUST NOT rely on unapproved Draft or Candidate definitions for current official assessment requirements.

Draft catalogs MAY reference Draft dependencies within explicitly identified development or experimental scopes.

Existing dependencies on Deprecated definitions MAY remain valid where permitted by the governing transition policy.

Dependencies on Deprecated definitions MUST be explicitly identified and MUST produce applicable lifecycle diagnostics.

Expired transition policies MUST NOT authorize continued dependency use.

Retired definitions MUST NOT govern new assessment requirements after their effective retirement.

Historical assessments MAY retain dependencies that were eligible under their original governing releases.

Historical dependency resolution MUST remain distinguishable from current release eligibility.

### 11.15. Deterministic Dependency Resolution

Dependency resolution MUST produce equivalent resolved dependency sets when supplied with identical authoritative artifacts, dependency declarations, governing versions, and resolution policies.

Dependency discovery order, artifact retrieval order, reviewer identity, or AI model selection MUST NOT alter the authoritative dependency set.

Resolution decisions MUST remain traceable to the declared dependency identities and versions.

Missing dependencies MUST NOT be silently inferred from unrelated repository contents or reviewer knowledge.

Redundant dependencies MUST NOT be silently removed from published catalog definitions.

Dependency resolution MUST NOT silently modify governing catalog content.

### 11.16. Dependency Validation Aggregation

Complete dependency validity MUST require all applicable dependency declarations, resolution operations, integrity checks, compatibility checks, and closure requirements to be satisfied.

A confirmed dependency defect MUST produce an Invalid aggregate dependency validation outcome.

Where no confirmed dependency defect exists but mandatory dependency verification remains incomplete, the aggregate dependency validation outcome MUST remain Incomplete.

Incomplete dependency findings MUST remain reportable when other dependency defects establish an Invalid aggregate outcome.

Successful individual dependency resolution MUST NOT conceal unresolved or incompatible dependencies elsewhere in the applicable closure.

Dependency validation outcomes MUST comply with the governing validation execution and reporting methodology.

### 11.17. Dependency Validation Boundaries

Successful dependency resolution MUST NOT independently establish:

- Reference interpretation correctness.
- Criterion atomicity.
- Applicability definition correctness.
- Satisfaction anchor adequacy.
- Evidence requirement adequacy.
- Security definition correctness.
- Complete catalog validity.
- Release approval.

Dependency validation MUST remain distinguishable from semantic validation and publication validation.

Invalid or incomplete dependency validation MUST NOT be converted into product deficiencies or satisfaction scores.

Dependency count MUST NOT independently affect criterion weighting or assessment contribution.

Successful dependency validation MUST NOT independently establish product requirement satisfaction, Security Gate passage, standards conformance, or production readiness.

### 11.18. Cross-Catalog Reference Resolution

Structured references MUST resolve within the governing versioned dependency set.

Reference resolution MUST establish:

- Source artifact identity.
- Source reference location.
- Expected target namespace.
- Target artifact identity.
- Target artifact version.
- Target record identity.
- Applicable lifecycle compatibility.

Reference resolution MUST NOT silently search unrelated namespaces, undeclared dependencies, or incompatible artifact versions.

A matching identifier outside the governing dependency set MUST NOT substitute for the required target record.

Display titles, aliases, and natural language similarities MUST NOT substitute for canonical identifiers unless explicitly permitted by the governing resolution policy.

Reference existence MUST remain distinguishable from semantic reference validity.

### 11.19. Contextual Namespace Integrity

Structured reference fields MUST resolve against their designated target namespaces.

Where a reference field defines its target namespace, an unqualified canonical identifier MAY be used.

Identical canonical keys MAY exist in distinct vocabulary categories where their meanings and identities remain independently defined.

Matching keys across vocabulary categories MUST NOT independently establish semantic equivalence.

Responsibility, capability, mechanism, security property, threat, verification method, configuration condition, and classification tag references MUST preserve their governing category boundaries.

A reference that cannot resolve within its designated namespace MUST NOT silently fall back to another namespace.

Classification tags MUST NOT substitute for authoritative applicability conditions.

### 11.20. Taxonomy Reference Integrity

Criterion classification references MUST resolve against the governing taxonomy version.

Technical classification references MUST preserve the declared domain, subdomain, topic, and evaluation dimension boundaries.

Product Assessment classification references MUST preserve the declared area and topic boundaries.

Topic references MUST resolve within their declared parent scope.

Identical topic keys under different parent scopes MUST remain independently identifiable.

Technical Assessment topics MUST NOT substitute for Product Assessment topics.

Approved criterion relocation MUST use current authoritative classification metadata.

Criterion identifier prefixes MUST NOT override approved taxonomy classification or catalog placement.

### 11.21. Vocabulary Reference Integrity

Structured vocabulary references MUST resolve against their corresponding declared vocabulary dependencies.

Reference validation MUST establish both vocabulary record existence and compatibility with the intended reference field.

Vocabulary mechanisms MUST NOT substitute for security properties solely because they may support those properties.

Vocabulary capabilities MUST NOT substitute for responsibilities solely because their names are similar.

Verification method references MUST NOT independently establish verification execution.

Threat references MUST NOT independently establish vulnerability existence.

Vocabulary reference validity MUST NOT independently establish product capability, security effectiveness, or requirement satisfaction.

### 11.22. Profile and Context Reference Integrity

The profiles dependency MUST identify the governing versioned definitions of:

- Responsibility Profiles.
- Profile-qualified roles.
- Delivery Models.
- Operational Contexts.

Profile references MUST resolve against registered profile identifiers.

Role references MUST resolve within their declared profile scope.

Delivery Model references MUST resolve against registered delivery model identifiers.

Operational Context references MUST resolve within their declared context families.

Matching role names or context sequences outside the declared scope MUST NOT substitute for the referenced records.

Valid profile, role, delivery model, or context references MUST NOT independently establish product applicability or responsibility allocation.

### 11.23. External Reference and Conformance Integrity

External publication mappings MUST resolve against the governing Industry Reference Catalog.

Reference catalog versions MUST remain distinguishable from referenced publication versions.

Publication identifiers, publication versions, reference roles, and applicable mapping scopes MUST satisfy their governing reference requirements.

Conformance claim references MUST resolve against the governing conformance claim registry.

Recognized protocol names MUST NOT substitute for registered conformance claim identifiers.

Conformance claim references MUST preserve applicable protocol roles, versions, profiles, and responsibility boundaries.

Successful external reference resolution MUST NOT independently establish normative interpretation correctness, product conformance, or external certification.

### 11.24. Security Gate and Scenario Reference Integrity

Security Gate references MUST resolve against the governing Security Gate definitions.

Criterion gate conditions MUST remain compatible with the referenced gate semantics.

Security Gate references MUST NOT weaken applicable gate failure conditions.

Concrete scenario references MUST resolve against the governing scenario registry.

Scenario family vocabulary entries MUST NOT substitute for concrete versioned scenario definitions.

Scenario references MUST preserve the applicable scenario requirement scope.

Valid Security Gate references MUST NOT independently establish gate passage or failure.

Valid scenario references MUST NOT independently establish product suitability.

### 11.25. Cross-Catalog Criterion Reference Integrity

Criterion references MUST resolve to their authoritative definitions within the governing catalog dependency set.

External criterion references MUST resolve through the applicable target catalog dependency.

Internal criterion references MUST resolve within the applicable catalog snapshot.

Criterion resolution MUST preserve the target criterion identifier and governing revision.

Criterion identifier prefixes MUST NOT be used as the sole basis for determining authoritative catalog placement.

Approved criterion relocation MUST remain traceable through current and historical catalog definitions.

Related, prerequisite, shared evidence, and replacement references MUST satisfy their governing relationship requirements.

Cross-catalog relationships MUST NOT bypass relationship graph integrity requirements.

### 11.26. Derived Reference Indexes

Reference indexes MAY be derived from the governing authoritative catalog inventory to support efficient and deterministic reference resolution.

Derived indexes MUST preserve applicable artifact identities, versions, record identifiers, revisions, and authoritative locations.

Derived indexes MUST remain consistent with their source catalog definitions.

Derived indexes MUST NOT introduce competing authoritative criterion definitions.

An index entry MUST NOT override its governing source record.

Conflicts between a derived index and authoritative catalog content MUST be resolved before successful reference validation is claimed.

### 11.27. Reference Lifecycle Compatibility

Cross-catalog references MUST satisfy lifecycle compatibility requirements applicable to their intended use.

Active assessment definitions MUST NOT rely on incompatible Draft, Candidate, or Retired definitions for current assessment requirements.

Existing references to Deprecated definitions MAY remain valid under an approved transition policy.

Deprecated reference usage MUST be explicitly identified.

Historical and replacement references MAY resolve against historical definitions where permitted by the governing lifecycle requirements.

Historical reference resolution MUST NOT independently authorize current assessment contribution.

### 11.28. Reference Traceability

Cross-catalog reference validation MUST preserve sufficient information to reproduce the resolution decision.

Reference diagnostics MUST identify, where applicable:

- Source artifact and version.
- Source record and revision.
- Source reference location.
- Expected target namespace.
- Target artifact and version.
- Target record identifier.
- Target record revision.
- Resolution outcome.
- Compatibility findings.
- Semantic validation findings.
- Relevant limitations.

Reference resolution MUST remain traceable independently of artifact retrieval order or reviewer identity.

### 11.29. Reference Validation Aggregation

Complete cross-catalog reference validity MUST require all applicable mandatory references to satisfy their governing resolution, compatibility, and semantic requirements.

A confirmed reference defect MUST produce an Invalid aggregate reference validation outcome.

Where no confirmed reference defect exists but mandatory reference validation remains incomplete, the aggregate outcome MUST remain Incomplete.

Incomplete reference findings MUST remain reportable when other reference defects establish an Invalid aggregate outcome.

Missing registry access MUST NOT automatically establish reference absence.

Successful reference resolution MUST NOT conceal incompatible or semantically invalid reference usage.

### 11.30. Cross-Catalog Reference Validation Boundaries

Successful cross-catalog reference validation MUST NOT independently establish:

- Product responsibility allocation.
- Product applicability.
- Capability availability.
- Requirement satisfaction.
- Evidence sufficiency.
- Verification execution.
- Vulnerability existence.
- Security Gate passage or failure.
- Scenario suitability.
- Standards conformance.
- External certification.
- Production readiness.

Cross-catalog references MUST NOT independently introduce additional primary scoring contributions.

Invalid reference definitions MUST be reported as standard or catalog definition defects.

Invalid or incomplete reference validation MUST NOT be silently converted into product deficiencies or satisfaction scores.

### 11.31. Authoritative Artifact Uniqueness

Authoritative artifacts MUST remain uniquely identifiable within the governing artifact namespace and version context.

Multiple physical copies of the same authoritative artifact MAY coexist where their authoritative content identity is established.

Conflicting normative definitions MUST NOT share the same authoritative artifact identity and version.

Multiple historical versions of an artifact MAY coexist where their version identities and historical contexts remain distinguishable.

A governing release inventory MUST NOT select competing authoritative artifact versions for the same assessment scope where a single authoritative snapshot is required.

Artifact filenames and physical storage locations MUST NOT independently establish authoritative artifact identity.

Artifact relocation MAY preserve artifact identity where governing content, version bindings, and inventory references remain consistent.

### 11.32. Catalog Identifier and Scope Uniqueness

Catalog identifiers MUST be unique within their governing authoritative namespace.

Each technical subdomain or Product Assessment area MUST have no more than one authoritative criterion catalog within the same governing release inventory.

Catalog identifiers MUST NOT be reassigned to unrelated assessment scopes.

Catalog titles MUST NOT independently determine catalog identity.

Historical and development catalog snapshots MUST remain distinguishable from current released catalog snapshots.

Incomplete catalog inventory access MUST NOT be represented as confirmed global catalog uniqueness.

### 11.33. Global Criterion Identity Integrity

Criterion identifiers MUST be globally unique across all authoritative criterion catalogs within the same governing release inventory.

A governing release inventory MUST NOT contain multiple authoritative primary records for the same criterion identifier.

Different revisions of the same criterion MUST NOT coexist as competing authoritative records within the same release inventory.

Historical criterion revisions MAY coexist in separately identifiable historical snapshots.

Approved criterion relocation MUST preserve a single authoritative current criterion record.

Cross-domain references, related-criterion references, derived indexes, and historical records MUST NOT create additional primary criterion identities.

Criterion identifier uniqueness MUST remain distinguishable from semantic requirement uniqueness.

### 11.34. Vocabulary and Taxonomy Namespace Integrity

Vocabulary canonical keys MUST be unique within their governing vocabulary category and authoritative snapshot.

Identical vocabulary keys MAY exist in distinct categories where their category-specific identities and meanings remain distinguishable.

Aliases MUST NOT introduce ambiguous authoritative identifier resolution.

Vocabulary categories MUST NOT contain competing authoritative definitions within the same governing snapshot.

Taxonomy topic identifiers MUST remain unique within their governing parent scopes.

Identical topic keys MAY exist under distinct parent scopes.

Taxonomy parent identifiers MUST NOT have competing authoritative definitions within the same governing taxonomy snapshot.

Namespace uniqueness MUST NOT independently establish semantic consistency.

### 11.35. Normative Definition Integrity

Normative machine-readable definitions MUST remain consistent with their governing specifications.

Narrative documentation MAY explain authoritative catalog definitions without introducing competing normative authority.

Equivalent serialized representations MAY coexist where their governing authority and content equivalence are established.

Derived representations and indexes MUST NOT override their authoritative source definitions.

Conflicts between normative artifacts MUST be reported and resolved through the governing standard maintenance process.

Reviewer preference, AI model interpretation, retrieval order, or artifact accessibility MUST NOT independently determine normative authority.

Where governing specifications are unavailable, consistency validation MUST remain incomplete unless a contradiction is independently established.

### 11.36. Semantic Uniqueness

Criterion semantic uniqueness MUST be evaluated independently of identifier uniqueness.

Distinct criterion identifiers MUST NOT independently establish distinct assessment requirements.

Semantic uniqueness review MUST consider, where applicable:

- Assessed outcomes.
- Security properties.
- Responsibility boundaries.
- Applicability conditions.
- Evaluation dimensions.
- Configuration scope.
- Satisfaction anchors.
- Evidence requirements.
- Primary scoring contributions.

Equivalent assessment requirements MUST NOT receive duplicate primary scoring contributions.

Semantic duplication MUST remain prohibited across catalog, domain, dimension, and Product Assessment boundaries.

Different wording, implementation mechanisms, reference mappings, or verification methods MUST NOT independently establish requirement independence.

### 11.37. Semantic Comparison Outcomes

Semantic comparison MAY classify criterion relationships as:

| Outcome | Meaning |
|---|---|
| Independent | Distinct and independently assessable requirements |
| Related | Associated requirements with distinguishable assessment outcomes |
| Overlapping | Requirements sharing assessment properties that require boundary review |
| Duplicate | Equivalent assessed outcomes creating redundant primary assessment contributions |
| Undetermined | Available analysis is insufficient to establish the relationship |

Independent and Related outcomes MAY support separate primary assessment contributions where the applicable atomicity and scoring requirements are satisfied.

Overlapping outcomes MUST undergo appropriate boundary and contribution review before final semantic approval.

Duplicate primary assessment contributions MUST be resolved before affected definitions are approved for released assessment use.

Undetermined outcomes MUST NOT be represented as confirmed independence or confirmed duplication.

Semantic comparison outcomes MUST remain distinguishable from product satisfaction scores.

### 11.38. Semantic Review Independence

Semantic uniqueness review MUST examine actual assessment properties rather than relying solely on textual similarity.

Automated similarity detection, keyword matching, embeddings, and AI-assisted comparison MAY identify potential overlap requiring further review.

Such methods MUST NOT independently establish semantic duplication or requirement independence.

A shared implementation mechanism MUST NOT require independently assessable security properties to be consolidated.

Shared evidence MUST NOT require independently assessable outcomes to be consolidated.

Different evaluation dimensions MAY assess distinct aspects of the same product feature.

Different evaluation dimensions MUST NOT be used to disguise duplicate assessment outcomes.

Product Assessment criteria MUST NOT repeat technical domain requirements without independently assessable product-wide outcomes.

### 11.39. Primary Contribution Integrity

Each criterion MUST contribute to primary assessment results only through its governing authoritative classification and scoring methodology.

Additional references, tags, verification methods, evidence records, configuration instances, and relationship declarations MUST NOT independently multiply primary criterion contributions.

Cross-Domain Assessment views MUST NOT introduce additional primary scoring contributions.

Security Gate associations MUST NOT independently introduce additional numerical scoring weight.

Any authorized scoring weight override MUST remain traceable to the governing versioned scoring methodology.

Primary contribution integrity MUST remain distinguishable from the number of available assessment artifacts or verification operations.

### 11.40. Criterion Granularity Integrity

Criterion subdivision MUST produce independently assessable requirements.

Artificial subdivision of an equivalent requirement MUST NOT increase its intended scoring influence.

Criterion consolidation MUST NOT conceal independently assessable outcomes or applicable security guarantees.

Changes to criterion granularity MUST undergo appropriate atomicity, applicability, evidence, and scoring impact review.

Scoring impact review MUST consider changes to effective assessment contributions caused by changes in criterion count or classification.

Criterion subdivision and consolidation MUST NOT automatically transfer historical satisfaction scores to replacement definitions.

### 11.41. Historical Identity Integrity

Published catalog and record identities MUST remain historically traceable.

Published criterion revisions MUST remain immutable.

Retired identifiers MUST remain reserved against reassignment.

Removal of a previously published record from a successor inventory MUST be traceable to an approved relocation, lifecycle transition, replacement, or other authorized evolution operation.

Historical definitions MUST remain reproducibly identifiable.

Unavailable historical inventories MUST limit historical integrity conclusions unless an evolution defect is independently established.

Current catalog uniqueness MUST NOT independently establish historical identity integrity.

### 11.42. Integrity Validation Aggregation

Complete catalog integrity validation MUST require all applicable mandatory identity, uniqueness, authority, semantic, contribution, and historical integrity checks to be satisfied.

A confirmed integrity defect MUST produce an Invalid aggregate integrity validation outcome.

Where no confirmed integrity defect exists but mandatory integrity checks remain incomplete, the aggregate outcome MUST remain Incomplete.

Incomplete findings MUST remain reportable when other defects establish an Invalid aggregate outcome.

Structural uniqueness MUST NOT substitute for semantic uniqueness review.

Successful current inventory validation MUST NOT conceal historical identity defects.

### 11.43. Catalog Integrity Validation Boundaries

Successful catalog integrity validation MUST NOT independently establish:

- Product capability availability.
- Product requirement satisfaction.
- Evidence sufficiency.
- Product security assurance.
- Security Gate passage.
- Standards conformance.
- Production readiness.

Catalog integrity defects MUST be reported as standard definition, catalog, or evolution defects.

Catalog integrity defects MUST NOT be silently converted into product deficiencies or satisfaction scores.

Catalog record count MUST NOT independently establish standard quality, assessment completeness, or product evaluation accuracy.

## 12. Vocabulary Validation

Vocabulary validation establishes the integrity of ARS canonical terminology.

### 12.1 Canonical Identifiers

| Rule | Requirement | Severity |
|---|---|---|
| VAL-VOC-001 | Canonical keys MUST be unique within their vocabulary category. | Error |
| VAL-VOC-002 | Canonical keys MUST conform to the governing identifier format. | Error |
| VAL-VOC-003 | Vocabulary categories MUST correspond to their declared catalog files. | Error |
| VAL-VOC-004 | Qualified vocabulary identifiers MUST resolve to existing records. | Error |
| VAL-VOC-005 | Contextual unqualified identifiers MUST resolve within the category required by their containing field. | Error |
| VAL-VOC-006 | Retired canonical keys MUST NOT be reassigned to unrelated concepts. | Error |

Identical canonical keys MAY exist in different vocabulary categories.

For example:

- `SEC:replay-resistance`
- `TAG:replay-resistance`

These are distinct vocabulary records.

### 12.2 Vocabulary Meaning

| Rule | Requirement | Severity |
|---|---|---|
| VAL-VOC-007 | Every vocabulary record MUST provide a meaningful definition. | Error |
| VAL-VOC-008 | Vocabulary definitions MUST remain consistent with their category semantics. | Error |
| VAL-VOC-009 | Semantically redundant canonical entries within the same category SHOULD be consolidated. | Warning |
| VAL-VOC-010 | Aliases MUST NOT silently establish equivalence between distinct canonical concepts. | Error |
| VAL-VOC-011 | General vocabulary definitions MUST NOT introduce unjustified product or technology preferences. | Error |
| VAL-VOC-012 | Vocabulary classifications MUST NOT independently imply criterion satisfaction or scoring credit. | Error |

Mechanism-specific vocabulary MAY identify particular protocols, algorithms, formats, or implementation approaches.

Their inclusion MUST NOT imply endorsement or security superiority.

### 12.3 Vocabulary Dependencies

| Rule | Requirement | Severity |
|---|---|---|
| VAL-VOC-013 | Active criteria MUST reference vocabulary records approved for their applicable standard version. | Error |
| VAL-VOC-014 | Vocabulary references MUST NOT substitute for required evidence, applicability, or assessment definitions. | Error |

Draft catalogs MAY reference other compatible draft records during development.

Such references MUST be resolved and reviewed before activation.

## 13. Atomic Criterion Validation

Atomic criterion validation establishes whether evaluation requirements can be interpreted and applied consistently.

### Atomic Criterion Structural Integrity

#### Governing Schema

Every atomic criterion MUST conform to the applicable version of the ARS criterion schema.

Structural validation MUST be performed against the governing schema version identified by the criterion catalog dependencies.

Draft status MUST NOT exempt a criterion from applicable structural requirements.

Unknown properties MUST be rejected where the governing schema prohibits additional properties.

Structural validation MUST NOT silently coerce invalid values into accepted data types.

#### Required Properties

Every atomic criterion MUST declare its identifier, revision, title, lifecycle status, classification, maturity, requirement basis, requirement, rationale, applicability definition, assessment definition, and evidence definition.

Required textual properties MUST contain non-whitespace textual content.

Null values MUST NOT satisfy required properties unless explicitly permitted by the governing schema.

Candidate and Active criteria MUST satisfy their additional metadata requirements.

The presence of required metadata MUST NOT independently establish its semantic adequacy.

#### Identifier Integrity

Criterion identifiers MUST conform to the applicable technical or Product Assessment identifier format.

Technical criteria MUST use technical criterion identifiers.

Product Assessment criteria MUST use Product Assessment criterion identifiers.

Identifier format validation MUST remain distinguishable from identifier allocation, taxonomy membership, uniqueness, and evolution validation.

Historical identifier prefixes MAY differ from current classification metadata following approved relocation.

Structural acceptance of such identifiers MUST NOT independently establish relocation approval.

#### Revision Integrity

Criterion revisions MUST be positive integers.

Structural revision validation MUST remain distinguishable from revision history and semantic evolution validation.

A structurally valid revision MUST NOT independently establish that the revision was correctly allocated.

#### Classification Integrity

Every atomic criterion MUST declare exactly one structurally valid primary classification.

Technical and Product Assessment classification structures MUST remain distinguishable.

Classification properties belonging exclusively to one assessment type MUST NOT be introduced into the other assessment type.

Structural classification validation MUST NOT substitute for taxonomy reference resolution or semantic responsibility review.

#### Maturity and Lifecycle Independence

Criterion maturity MUST use the applicable ARS maturity classifications.

Criterion lifecycle status MUST use the applicable ARS lifecycle classifications.

Maturity MUST remain independent of lifecycle status.

Active lifecycle status MUST NOT independently establish baseline maturity, universal applicability, or inclusion in the primary numerical assessment.

Product maturity and production suitability MUST NOT be inferred from criterion maturity or lifecycle status.

#### Requirement Basis Integrity

Every criterion MUST declare at least one recognized requirement basis.

Multiple distinct requirement basis classifications MAY be declared.

Duplicate basis classifications MUST NOT be permitted.

Criteria declaring a normative requirement basis MUST include the required normative reference mapping.

Structural reference mapping validity MUST NOT independently establish normative accuracy or reference applicability.

#### Publication Metadata

Candidate and Active criteria MUST include the additional metadata required by the governing criterion schema.

Active criteria MUST include applicable introduction metadata.

Reference verification status MUST satisfy the applicable lifecycle requirements.

Empty collections MAY be permitted where explicitly allowed by the governing schema.

Structural acceptance of an empty collection MUST NOT independently establish that the collection is semantically complete.

Structural validity MUST NOT independently establish publication approval.

#### Definition and Assessment Separation

Atomic criterion records MUST define assessment requirements rather than product-specific assessment results.

Product satisfaction scores, assessment findings, evidence execution outcomes, and Security Gate results MUST be recorded through their applicable assessment artifacts.

Numerical weighting MUST be governed by the applicable versioned scoring methodology.

Criterion records MUST NOT introduce unsupported scoring properties or arbitrary weighting overrides.

#### Structural Validation Boundaries

Structural validation success MUST NOT independently establish semantic correctness, catalog completeness, reference integrity, or publication approval.

Invalid criterion definitions MUST be reported as definition or catalog validation failures.

Such failures MUST NOT be silently converted into product deficiencies, zero satisfaction scores, or failed Security Gate outcomes.

Criteria with unresolved structural defects MUST NOT contribute to numerical assessment through invalid definitions.

### 13.1 Identification and Classification

| Rule | Requirement | Severity |
|---|---|---|
| VAL-CRT-001 | Criterion identifiers MUST be globally unique across all authoritative criterion catalogs within the same governing release inventory. | Error |
| VAL-CRT-002 | Criterion identifiers MUST conform to the governing identifier format. | Error |
| VAL-CRT-003 | Every criterion MUST have exactly one primary assessment classification. | Error |
| VAL-CRT-004 | Technical criteria MUST belong to a valid domain, subdomain, topic, and dimension. | Error |
| VAL-CRT-005 | Product Assessment criteria MUST belong to a valid assessment area and topic. | Error |
| VAL-CRT-006 | Initial criterion identifiers MUST correspond to their initial primary classification. | Error |
| VAL-CRT-007 | Historical classification changes MUST preserve criterion identity and revision traceability. | Error |
| VAL-CRT-008 | Criterion maturity MUST use a recognized maturity classification. | Error |

A criterion that has been relocated MAY retain its original identifier.

The current classification metadata remains authoritative.

### 13.2 Criterion Atomicity

| Rule | Requirement | Severity |
|---|---|---|
| VAL-CRT-009 | A criterion MUST define an independently assessable requirement. | Error |
| VAL-CRT-010 | A criterion MUST NOT combine unrelated outcomes that require independent assessment. | Error |
| VAL-CRT-011 | Equivalent requirements MUST NOT be duplicated solely to increase scoring influence. | Error |
| VAL-CRT-012 | Artificial subdivision of a single requirement MUST NOT increase its intended scoring influence. | Error |
| VAL-CRT-013 | Criterion requirements MUST remain distinguishable from implementation examples. | Error |

Related requirements MAY be evaluated separately when they establish materially different outcomes, responsibilities, security properties, or consumer consequences.

Shared evidence does not independently establish duplicate criteria.

### 13.3 Technology Neutrality

| Rule | Requirement | Severity |
|---|---|---|
| VAL-CRT-014 | General criteria MUST define required outcomes rather than unjustified implementation preferences. | Error |
| VAL-CRT-015 | Mechanism-specific requirements MUST have a justified applicability boundary. | Error |
| VAL-CRT-016 | Equivalent approaches MUST be permitted where the required outcome does not depend on a specific mechanism. | Error |
| VAL-CRT-017 | Standards conformance requirements MUST preserve applicable normative obligations. | Error |
| VAL-CRT-018 | Criterion definitions MUST NOT favor or disadvantage identified products without requirement-based justification. | Error |

Technology neutrality does not permit weakening required security properties or disregarding legitimate interoperability requirements.

### 13.4 Assessment Anchors

| Rule | Requirement | Severity |
|---|---|---|
| VAL-CRT-019 | Every criterion MUST define its permitted scoring model. | Error |
| VAL-CRT-020 | Every permitted score MUST have a criterion-specific assessment anchor. | Error |
| VAL-CRT-021 | Assessment anchors MUST describe distinguishable satisfaction levels. | Error |
| VAL-CRT-022 | Higher anchors MUST represent increased satisfaction of the same requirement. | Error |
| VAL-CRT-023 | Unknown evidence MUST NOT be represented as a satisfaction anchor. | Error |
| VAL-CRT-024 | Not Applicable MUST NOT be represented as a satisfaction anchor. | Error |
| VAL-CRT-025 | Assessment anchors MUST NOT depend solely on implementation count, popularity, or unsupported product claims. | Error |

### 13.5 Evidence Requirements

| Rule | Requirement | Severity |
|---|---|---|
| VAL-CRT-026 | Every criterion MUST define minimum evidence requirements. | Error |
| VAL-CRT-027 | Verification methods MUST reference recognized verification vocabulary. | Error |
| VAL-CRT-028 | Evidence requirements MUST be relevant to the assessed property. | Error |
| VAL-CRT-029 | Evidence requirements MUST distinguish implementation presence from demonstrated behavior where applicable. | Error |
| VAL-CRT-030 | Alternative evidence paths MUST establish the required property with adequate sufficiency. | Error |
| VAL-CRT-031 | Minimum evidence sufficiency MUST NOT be weakened solely because a shallower review workflow is selected. | Error |
| VAL-CRT-032 | Verification instructions MUST NOT require unauthorized testing. | Error |

Review depth may affect the amount of evidence collected, but not the minimum evidence necessary to support an assigned score.

## 14. Applicability Validation

Applicability validation establishes the integrity of criterion selection rules.

| Rule | Requirement | Severity |
|---|---|---|
| VAL-APP-001 | Applicability expressions MUST conform to the governing expression schema. | Error |
| VAL-APP-002 | Applicability condition types MUST be recognized by the governing applicability model. | Error |
| VAL-APP-003 | Applicability condition values MUST resolve to compatible registered identifiers. | Error |
| VAL-APP-004 | Logical operators MUST satisfy their declared operand requirements. | Error |
| VAL-APP-005 | Applicability evaluation MUST preserve the defined three-valued logic. | Error |
| VAL-APP-006 | Invalid expressions MUST NOT be interpreted as Not Applicable or Undetermined. | Error |
| VAL-APP-007 | Missing facts MUST NOT automatically be interpreted as false. | Error |
| VAL-APP-008 | Applicability MUST NOT depend on the score or satisfaction outcome of the criterion being evaluated. | Error |
| VAL-APP-009 | Missing required capabilities MUST NOT make their corresponding capability requirements inapplicable. | Error |
| VAL-APP-010 | Mechanism-specific applicability MUST NOT remove independently applicable baseline security requirements. | Error |
| VAL-APP-011 | Explicitly insecure configuration classification MUST NOT independently exempt applicable security requirements. | Error |
| VAL-APP-012 | Applicability expressions MUST be validated completely before logical evaluation. | Error |
| VAL-APP-013 | Duplicate or redundant logical operands SHOULD be identified. | Warning |
| VAL-APP-014 | Expressions that cannot become applicable under any valid scope MUST be identified. | Error |
| VAL-APP-015 | Applicability descriptions MUST remain consistent with their machine-readable expressions. | Error |
| VAL-APP-016 | Evaluation instance boundaries MUST preserve relevant configuration, responsibility, and operational distinctions. | Error |

Validation of expression structure MUST remain separate from evaluation of product-specific applicability facts.

An unresolved product fact is not a malformed catalog definition.

## 15. Reference Validation

External reference validation establishes traceability to identified publications and requirements.

| Rule | Requirement | Severity |
|---|---|---|
| VAL-REF-001 | Reference identifiers MUST resolve to registered reference records. | Error |
| VAL-REF-002 | Reference mappings MUST identify the applicable publication version. | Error |
| VAL-REF-003 | Normative mappings MUST identify sufficiently precise source locations. | Error |
| VAL-REF-004 | Reference roles MUST conform to recognized reference classifications. | Error |
| VAL-REF-005 | Active criterion mappings MUST satisfy applicable reference verification requirements. | Error |
| VAL-REF-006 | Reference mappings MUST accurately represent the source requirement or guidance. | Error |
| VAL-REF-007 | Historical or superseded references MUST NOT be represented as current without justification. | Error |
| VAL-REF-008 | Unavailable or inaccessible source content MUST NOT be represented as independently verified. | Error |
| VAL-REF-009 | Reference quantity MUST NOT independently affect criterion weight or authority. | Error |
| VAL-REF-010 | ARS-defined requirements MUST NOT fabricate external normative support. | Error |

Reference existence, publication identity, and semantic interpretation are distinct verification concerns.

Successful URL resolution does not establish accurate normative mapping.

## 16. Relationship Validation

Relationship validation establishes consistency between linked catalog records.

| Rule | Requirement | Severity |
|---|---|---|
| VAL-REL-001 | Relationship targets MUST resolve to existing compatible records. | Error |
| VAL-REL-002 | Relationship types MUST be recognized by their governing specification. | Error |
| VAL-REL-003 | Relationship source and target categories MUST be semantically compatible. | Error |
| VAL-REL-004 | Self-referential relationships MUST NOT be used. | Error |
| VAL-REL-005 | Hierarchical relationships MUST NOT contain cycles. | Error |
| VAL-REL-006 | Criterion prerequisite relationships MUST NOT contain cycles. | Error |
| VAL-REL-007 | Replacement relationships MUST NOT contain cycles. | Error |
| VAL-REL-008 | Duplicate relationships with identical type and target MUST NOT be present. | Error |
| VAL-REL-009 | Relationships MUST NOT independently establish inherited applicability, satisfaction, or scoring credit. | Error |
| VAL-REL-010 | Related-criterion relationships MUST NOT introduce duplicate primary scoring contributions. | Error |

Associative relationships MAY form cycles where their semantics permit them.

For example, two criteria may reference each other through a related-criterion relationship.

Such relationships are distinct from hierarchical and prerequisite relationships.

## 17. Security Validation

Security validation establishes the integrity of security-related classifications and gate definitions.

| Rule | Requirement | Severity |
|---|---|---|
| VAL-SEC-001 | Security property references MUST resolve to recognized security property records. | Error |
| VAL-SEC-002 | Threat references MUST resolve to recognized threat records. | Error |
| VAL-SEC-003 | Security gate references MUST resolve to defined security gates. | Error |
| VAL-SEC-004 | Security gate conditions MUST identify assessable security violations or required properties. | Error |
| VAL-SEC-005 | Security-critical verification requirements MUST be explicitly defined. | Error |
| VAL-SEC-006 | Security tags MUST NOT independently establish security-critical status or gate membership. | Error |
| VAL-SEC-007 | Gate outcomes MUST remain independent of compensating numerical scores. | Error |
| VAL-SEC-008 | Missing security evidence MUST NOT be interpreted as successful verification. | Error |
| VAL-SEC-009 | Security gate conditions MUST NOT depend solely on implementation mechanism preference. | Error |
| VAL-SEC-010 | Security gate applicability MUST preserve relevant responsibility and operational boundaries. | Error |

Validation of a security gate definition does not establish that an evaluated product satisfies that gate.

## 18. Scoring Validation

Scoring validation establishes consistency between catalog definitions and the governing scoring model.

| Rule | Requirement | Severity |
|---|---|---|
| VAL-SCR-001 | Scoring models MUST use permitted assessment scales. | Error |
| VAL-SCR-002 | Every relative weight assigned to an element participating in a numerical scoring hierarchy MUST be finite and strictly positive. Weighting configuration validity MUST be established before applicability filtering. | Error |
| VAL-SCR-003 | Non-empty applicable sibling sets MUST normalize to a total effective sibling weight of 1. Empty applicable sibling sets MUST NOT be normalized. Invalid weighting configurations MUST NOT be repaired through applicability filtering, default substitution, or artificial weight assignment. | Error |
| VAL-SCR-004 | A criterion MUST NOT contribute multiple times to the same primary aggregate. | Error |
| VAL-SCR-005 | Unknown results MUST remain distinguishable from zero-valued results. | Error |
| VAL-SCR-006 | Not Applicable results MUST NOT be treated as satisfied requirements. | Error |
| VAL-SCR-007 | Verification coverage MUST preserve applicable but insufficiently verified requirements. | Error |
| VAL-SCR-008 | Emerging criteria MUST follow the governing maturity-specific scoring rules. | Error |
| VAL-SCR-009 | Cross-domain assessment views MUST NOT introduce duplicate overall scoring contributions. | Error |
| VAL-SCR-010 | Configuration aggregation MUST NOT silently conceal mandatory security failures. | Error |
| VAL-SCR-011 | Scenario suitability MUST NOT independently increase the overall product score. | Error |
| VAL-SCR-012 | Scoring configuration MUST be reproducibly versioned. | Error |

Validation MUST distinguish criterion definitions from evaluated criterion results.

Scoring rules that require assessment results are evaluated when those results are available.

### 18.1. Weighting Configuration Integrity

Validation MUST distinguish relative weights from normalized weights, verified weight, weighted score contributions, and criterion satisfaction scores.

Relative weight validation MUST be performed against the governing weighting configuration before applicability-based exclusions are applied.

Zero-valued relative weights MUST be rejected even where the corresponding element is confirmed as Not Applicable.

A valid numerical score or weighted contribution of zero MUST NOT be rejected solely because relative weights are required to be strictly positive.

For every non-empty applicable sibling set, validation MUST establish that the governing normalization denominator is strictly positive.

An empty applicable sibling set MUST remain distinguishable from a non-empty sibling set with an invalid normalization denominator.

Invalid weighting configurations MUST prevent publication of the affected numerical assessment result.

Weighting configuration defects MUST NOT independently invalidate otherwise established security findings or Security Gate outcomes.

### 18.2. Empty Inventory Integrity

Validation MUST distinguish:

- Empty candidate inventories.
- Empty resolved applicable inventories.
- Unresolved applicability inventories.
- Non-empty applicable inventories without assigned scores.
- Invalid weighting configurations.

Coverage calculations MUST NOT divide by a zero denominator.

An unavailable or Not Applicable numerical measurement MUST NOT be silently converted into zero or 100 percent.

Applicability Resolution Coverage MUST remain independently evaluated from applicable scoring and verification coverage.

These requirements MUST be applied according to the governing scoring and applicability specifications.

## 19. Scenario Validation

Scenario validation establishes the integrity of versioned scenario requirement sets.

| Rule | Requirement | Severity |
|---|---|---|
| VAL-SCN-001 | Scenario identifiers and revisions MUST be uniquely identifiable. | Error |
| VAL-SCN-002 | Scenario family references MUST resolve to recognized scenario vocabulary. | Error |
| VAL-SCN-003 | Scenario requirement sets MUST define their applicable assessment boundaries. | Error |
| VAL-SCN-004 | Mandatory and optional requirements MUST be distinguishable. | Error |
| VAL-SCN-005 | Operational requirements MUST identify measurable conditions where measurement is required. | Error |
| VAL-SCN-006 | Scenario requirements MUST NOT introduce unjustified technology preferences. | Error |
| VAL-SCN-007 | Mechanism-specific interoperability requirements MUST have explicit justification. | Error |
| VAL-SCN-008 | Mandatory requirements MUST NOT be satisfied through unrelated compensating scores. | Error |
| VAL-SCN-009 | Scenario families MUST NOT independently establish concrete requirement sets. | Error |
| VAL-SCN-010 | Regulatory scenarios MUST identify their applicable jurisdiction and obligation boundaries. | Error |
| VAL-SCN-011 | Scenario criterion references MUST resolve to compatible criterion revisions. | Error |
| VAL-SCN-012 | Scenario requirement changes MUST be versioned. | Error |

Scenario validation does not establish product suitability.

Suitability requires assessment against the validated requirement set.

## 20. Cross-Domain Assessment View Validation

| Rule | Requirement | Severity |
|---|---|---|
| VAL-VIW-001 | Assessment views MUST have stable, versioned identifiers. | Error |
| VAL-VIW-002 | Tag references MUST resolve to recognized classification tags. | Error |
| VAL-VIW-003 | Normative criterion selection MUST NOT depend solely on tag discovery. | Error |
| VAL-VIW-004 | Assessment views MUST preserve primary criterion classification. | Error |
| VAL-VIW-005 | Assessment views MUST NOT introduce duplicate overall scoring contributions. | Error |
| VAL-VIW-006 | Assessment views MUST define their scope and interpretation limitations. | Error |
| VAL-VIW-007 | Referenced criteria MUST resolve to compatible criterion revisions. | Error |
| VAL-VIW-008 | View definitions MUST preserve applicable evidence and verification coverage requirements. | Error |

Tags support criterion discovery and organization.

They do not independently establish normative assessment scope.

## 21. Evolution Validation

Evolution validation establishes consistency between current and historical catalog versions.

| Rule | Requirement | Severity |
|---|---|---|
| VAL-EVO-001 | Published identifiers MUST NOT be reassigned to unrelated records. | Error |
| VAL-EVO-002 | Material record changes MUST follow the governing revision policy. | Error |
| VAL-EVO-003 | Materially different concepts MUST receive new identifiers where identity preservation would be misleading. | Error |
| VAL-EVO-004 | Deprecated and retired records MUST identify their lifecycle rationale. | Error |
| VAL-EVO-005 | Replacement references MUST resolve to compatible records. | Error |
| VAL-EVO-006 | Lifecycle transitions MUST conform to the governing lifecycle model. | Error |
| VAL-EVO-007 | Published historical revisions MUST remain reproducibly identifiable. | Error |
| VAL-EVO-008 | Breaking schema changes MUST follow the governing compatibility policy. | Error |
| VAL-EVO-009 | Historical assessments MUST retain their original standard and catalog version context. | Error |
| VAL-EVO-010 | Changes to applicability, scoring anchors, or minimum evidence requirements MUST be explicitly traceable. | Error |
| VAL-EVO-011 | Unexplained removal of previously published records MUST be rejected. | Error |
| VAL-EVO-012 | Changes affecting assessment comparability MUST be identified. | Error |

Historical assessment results MUST NOT be silently recalculated against modified requirements.

Reassessment under a newer standard version MUST be distinguishable from reproduction of the original assessment.

### 21.1. Independent Version Identities

Standard versions, schema versions, catalog versions, taxonomy versions, vocabulary versions, criterion revisions, and validation vector versions MUST remain independently identifiable.

Product versions MUST remain distinguishable from standard and assessment artifact versions.

Identical version numbers MUST NOT independently establish compatibility.

Different version numbers MUST NOT independently establish incompatibility.

A catalog version change MUST NOT require an unrelated schema version change where the governing schema remains compatible.

A catalog version change MUST NOT independently require revision changes to unchanged criterion records.

Version ordering MUST NOT independently establish structural, semantic, or assessment compatibility.

### 21.2. Compatibility Dimensions

Version compatibility MUST distinguish, where applicable:

- Structural compatibility.
- Semantic compatibility.
- Dependency compatibility.
- Historical reproducibility.
- Assessment comparability.

Successful structural validation MUST NOT independently establish semantic compatibility.

Semantic compatibility MUST NOT independently establish identical effective scoring contributions.

Historical reproducibility MUST NOT independently establish current assessment eligibility.

Compatibility conclusions MUST identify their applicable scope and limitations.

### 21.3. Structural Compatibility Direction

Structural compatibility MUST identify the direction of compatibility being evaluated.

Backward structural compatibility concerns whether instances valid under the previous schema remain valid under the successor schema.

Forward structural compatibility concerns whether instances valid under the successor schema remain valid under the previous schema.

Compatibility in one direction MUST NOT independently establish compatibility in the opposite direction.

Structural compatibility claims MUST be supported by analysis of the applicable schema constraints.

Successful validation of selected instances MUST NOT independently establish compatibility for all permitted instances.

### 21.4. Schema Evolution Integrity

Schema changes MUST undergo appropriate structural and normative compatibility review.

Changes to required properties, permitted values, accepted types, validation constraints, conditional requirements, and reference structures MUST be evaluated for compatibility impact.

A schema change intended to improve correctness or security MUST NOT be exempt from compatibility review.

Breaking schema changes MAY be introduced where the governing evolution policy permits them.

Breaking changes MUST be explicitly identified and appropriately documented.

Historical schema definitions MUST remain reproducibly identifiable.

Successful schema migration MUST NOT independently establish semantic preservation.

### 21.5. Catalog Version Integrity

Published catalog snapshots MUST remain immutable.

Changes to published catalog content MUST produce independently identifiable successor snapshots.

Catalog version increments MUST NOT authorize identifier reassignment, unexplained record removal, or untracked semantic changes.

Catalog evolution MUST preserve applicable record identity, revision, lifecycle, dependency, and historical traceability requirements.

Catalog metadata corrections MUST NOT silently overwrite previously published authoritative snapshots.

Development snapshots MUST remain distinguishable from immutable published snapshots.

### 21.6. Criterion Revision Compatibility

Unchanged criterion records MAY retain their revisions across catalog releases.

Changes to published criterion records MUST follow the governing revision policy.

Material changes to requirements, applicability, satisfaction anchors, minimum evidence, classification, security conditions, or assessment contribution MUST remain explicitly traceable.

Criterion revisions MUST preserve the identity of the assessed requirement.

Materially different requirements MUST receive new identifiers where continued identity would be misleading.

Criterion revision changes MUST NOT independently authorize historical satisfaction score transfer.

Approved criterion relocation MUST preserve applicable historical identity and scoring impact traceability.

### 21.7. Taxonomy and Vocabulary Evolution

Taxonomy and vocabulary evolution MUST preserve applicable identifier, namespace, revision, and lifecycle requirements.

New taxonomy topics and vocabulary entries MAY be introduced without changing unrelated existing definitions.

Taxonomy relocation MUST preserve historical scoped topic identities and update affected current references.

Vocabulary keys MUST NOT be reassigned to materially different concepts.

Deprecated reference usage MUST follow the governing transition policy.

Retired definitions MUST NOT silently govern current assessment requirements.

Replacement relationships MUST NOT independently authorize automatic reference rewriting.

Affected criterion semantics MUST be reviewed where taxonomy or vocabulary evolution changes the meaning or scope of referenced definitions.

### 21.8. Dependency Compatibility

Catalog dependencies MUST remain explicitly and reproducibly version-bound.

Successful dependency resolution MUST NOT independently establish compatibility between resolved artifacts.

The governing dependency set MUST satisfy applicable structural, semantic, lifecycle, and normative compatibility requirements.

Matching major versions MUST NOT independently authorize dependency substitution.

Prerelease artifacts MUST NOT silently substitute for required released artifacts.

Newer dependency versions MUST NOT silently replace declared dependency versions.

Any permitted dependency substitution MUST be explicitly authorized and reflected in the governing resolved dependency context.

### 21.9. Migration Integrity

Artifact migration MUST preserve traceability between source and target artifact identities and versions.

Migration validation MUST examine applicable changes to:

- Artifact structure.
- Canonical identifiers.
- Reference resolution.
- Requirement semantics.
- Applicability conditions.
- Satisfaction anchors.
- Evidence requirements.
- Security Gate conditions.
- Effective scoring contributions.
- Lifecycle and historical context.

Successful structural migration MUST NOT conceal unauthorized semantic changes.

Migration MUST NOT silently overwrite historical authoritative artifacts.

Where migration changes assessment semantics, the affected definitions MUST follow their governing revision and evolution requirements.

### 21.10. Historical Reproducibility

Historical assessments MUST preserve their original governing standard and catalog version context.

Historical reproducibility MUST identify, where applicable:

- Standard version.
- Governing schema versions.
- Taxonomy version.
- Vocabulary versions.
- Profile registry version.
- Criterion catalog versions.
- Criterion revisions.
- Reference catalog and publication versions.
- Security Gate definitions.
- Scenario definitions.
- Scoring methodology.
- Original assessment records.

Current artifact versions MUST NOT silently substitute for unavailable historical versions.

Historical governing context reproducibility MUST remain distinguishable from the ability to reproduce original product behavior, verification execution, or reviewer observations.

Unavailable historical artifacts MUST limit reproducibility conclusions unless the required original content can be independently recovered and verified.

### 21.11. Assessment Comparability Impact

Changes affecting assessment comparability MUST be explicitly identified.

Comparability impact review MUST consider, where applicable:

- Applicable criterion inventory.
- Assessed requirement semantics.
- Responsibility and profile scope.
- Applicability conditions.
- Configuration and scenario scope.
- Satisfaction anchors.
- Minimum evidence requirements.
- Effective criterion weights.
- Aggregation methodology.
- Verification coverage.
- Security Gate conditions.

Adding or removing criteria MAY change effective scoring contributions even where the scoring formula remains unchanged.

Matching standard versions MUST NOT independently establish assessment comparability.

Different standard versions MUST NOT independently prohibit comparison where compatibility is established within an explicitly documented comparison scope.

Numerical score equality MUST NOT independently establish equivalent assessment results.

### 21.12. Assessment Reassessment and Evidence Reuse

Reassessment under a successor standard version MUST apply the governing successor assessment requirements.

Historical evidence MAY be reused where its relevance, integrity, freshness, scope, and sufficiency remain established under the target requirements.

Historical evidence reuse MUST remain distinguishable from historical satisfaction score transfer.

Historical satisfaction scores MUST NOT be automatically assigned to revised or replacement criteria.

Reassessment MUST preserve the original published assessment and its governing context.

A reassessment MUST remain independently identifiable and traceable to any preceding assessment from which evidence is reused.

### 21.13. Compatibility Reporting

Compatibility findings MUST identify the applicable compatibility dimension and direction.

Compatibility records MUST preserve, where applicable:

- Source artifact identity and version.
- Target artifact identity and version.
- Governing compatibility policy.
- Affected records and revisions.
- Change classification.
- Compatibility analysis.
- Migration requirements.
- Historical preservation requirements.
- Assessment comparability impact.
- Relevant limitations.

A documented and authorized breaking change MUST NOT independently be classified as an evolution defect.

Successful evolution validation MUST NOT conceal established structural or semantic incompatibility.

### 21.14. Compatibility Validation Aggregation

Complete compatibility validation MUST require all applicable mandatory version, compatibility, migration, evolution, and historical traceability checks to be satisfied.

A confirmed compatibility or evolution defect MUST produce an Invalid aggregate validation outcome.

Where no confirmed defect exists but mandatory compatibility or evolution checks remain incomplete, the aggregate outcome MUST remain Incomplete.

Incomplete findings MUST remain reportable when other defects establish an Invalid aggregate outcome.

A compatibility declaration MUST NOT substitute for required compatibility verification.

### 21.15. Version Compatibility Validation Boundaries

Successful version compatibility validation MUST NOT independently establish:

- Product capability availability.
- Product requirement satisfaction.
- Evidence sufficiency.
- Product security assurance.
- Security Gate passage.
- Standards conformance.
- Production readiness.
- Historical satisfaction score transfer.

Historical assessment validity MUST remain distinguishable from current product security posture.

Version compatibility and evolution defects MUST be reported as standard, schema, catalog, dependency, migration, or assessment traceability defects.

Such defects MUST NOT be silently converted into product deficiencies or satisfaction scores.

## 22. Publication Validation

Publication validation establishes whether a catalog or governing release is eligible for its intended publication status.

| Rule | Requirement | Severity |
|---|---|---|
| VAL-PUB-001 | Published active catalogs MUST satisfy all applicable mandatory validation requirements. | Error |
| VAL-PUB-002 | Unresolved validation errors MUST prevent active publication. | Error |
| VAL-PUB-003 | Required semantic reviews MUST be completed before active publication. | Error |
| VAL-PUB-004 | Publication MUST identify the validated artifact versions. | Error |
| VAL-PUB-005 | Validation reports MUST identify unexecuted and inconclusive requirements. | Error |
| VAL-PUB-006 | Draft and candidate publication MUST NOT be represented as active normative approval. | Error |
| VAL-PUB-007 | Publication MUST NOT claim validation coverage beyond the checks actually performed. | Error |
| VAL-PUB-008 | Required validation test vectors MUST pass before active publication. | Error |

Draft artifacts MAY be distributed for development and review before all validation requirements are satisfied.

Their incomplete validation status MUST remain explicit.

### 22.1. Release Validation Architecture

Release validation MUST evaluate the governing release inventory as an integrated set of versioned artifacts.

Release validation MUST include all applicable mandatory requirements concerning:

- Syntax validation.
- Schema validation.
- Catalog integrity.
- Dependency resolution and compatibility.
- Cross-catalog reference integrity.
- Semantic validation.
- Evolution validation.
- Reference test execution.
- Artifact content integrity.
- Publication reporting.

Successful validation of individual artifacts MUST NOT independently establish complete release validity.

### 22.2. Release Lifecycle and Validation Independence

Release lifecycle status, validation outcome, and publication eligibility MUST remain independently identifiable.

Release lifecycle status MAY include:

- Draft.
- Candidate.
- Active.
- Deprecated.
- Retired.

Validation outcomes MUST follow the governing validation outcome model.

Publication eligibility MUST distinguish Eligible, Not Eligible, and Undetermined outcomes.

Successful validation MUST NOT independently change release lifecycle status.

Public distribution, repository availability, version tags, and release announcements MUST NOT independently establish active normative approval.

### 22.3. Release Scope and Inventory

Each release MUST identify its governing normative scope.

The governing release inventory MUST identify all artifacts required to support that scope.

Release completeness MUST be evaluated against the authorized release scope and mandatory dependency requirements.

An artifact that is otherwise optional MUST become a required dependency where an active definition relies on it.

A release MUST NOT omit mandatory artifacts solely to avoid unresolved validation failures.

Explicitly limited releases MAY be published where their scope is authorized, fully validated, and accurately disclosed.

Limited release scope MUST NOT be represented as complete standard or industry coverage.

Artifact count MUST NOT independently establish release completeness.

### 22.4. Release Manifest

An Active release MUST have a reproducibly identifiable release manifest.

The release manifest MUST identify:

- Release identity.
- Governing standard version.
- Declared release scope.
- Authoritative artifact inventory.
- Artifact identities and versions.
- Artifact locations.
- Artifact content identities.

The manifest MUST identify the exact artifact snapshots governed by the release.

The release manifest MUST NOT silently select competing authoritative artifact versions.

Published release manifests MUST remain immutable.

Mutable lifecycle information MUST remain distinguishable from immutable release manifest content.

### 22.5. Artifact Content Integrity

Active release artifacts MUST have verifiable content identities.

Content identity verification MUST use the governing artifact representation and an explicitly identified verification method.

Where cryptographic digests are used, the digest algorithm and expected digest value MUST be recorded.

Digest values MUST correspond to the actual governing artifact content.

Placeholder, fabricated, or unverified digest values MUST NOT establish content integrity.

A digest mismatch MUST prevent successful integrity validation of the affected artifact.

Matching filenames, paths, version labels, or metadata MUST NOT independently establish content identity.

### 22.6. Content Integrity and Authenticity

Content integrity MUST remain distinguishable from publisher authenticity, provenance, semantic validity, and release approval.

A matching artifact digest MUST NOT independently establish publisher authenticity.

Cryptographic signatures MAY provide additional authenticity or provenance evidence.

Signature verification MUST NOT substitute for mandatory catalog, semantic, evolution, or reference test validation.

The governing release policy MUST identify any mandatory authenticity requirements.

### 22.7. Mandatory Validation Requirements

Active publication MUST require all applicable mandatory validation requirements to be satisfied.

Failed mandatory requirements MUST prevent active publication.

Unexecuted or inconclusive mandatory requirements MUST prevent confirmed release eligibility.

Non-applicable requirements MAY be excluded only where their non-applicability is established under the governing validation rules.

Non-applicable requirements MUST NOT be represented as successfully executed requirements.

A validation requirement MUST NOT be reclassified as non-applicable solely to avoid an unfavorable validation result.

Validation percentages MUST NOT override failed or unresolved mandatory requirements.

### 22.8. Warning and Information Handling

Warning and Information diagnostics MUST remain distinguishable from validation errors.

Warnings MUST undergo appropriate review before active publication.

A warning MAY coexist with release eligibility where it does not establish an unresolved mandatory requirement or another blocking defect.

Nonblocking warnings MUST remain reportable.

Diagnostic severity MUST NOT be reduced solely to avoid publication restrictions.

A mandatory requirement violation MUST NOT be treated as nonblocking solely because it is recorded using a Warning or Information severity.

### 22.9. Semantic Release Approval

All applicable mandatory semantic reviews MUST be completed before active publication.

Semantic approval MUST be supported by traceable analysis of the governing definitions.

Successful deterministic validation MUST NOT substitute for required semantic review.

AI-assisted semantic review MAY contribute to semantic validation where its conclusions are adequately supported and its limitations are disclosed.

Unsupported approval statements MUST NOT establish semantic validity.

Semantic approval MUST remain bound to the reviewed artifact versions and content identities.

Material changes MUST trigger appropriate review of affected semantic requirements.

### 22.10. Reference Test Execution

Required reference test vectors MUST be successfully executed before active publication.

Reference test execution MUST identify:

- Governing test vector identities and versions.
- Applicable standard and schema versions.
- Validation implementation or execution method.
- Expected outcomes.
- Observed outcomes.
- Execution status.
- Relevant limitations.

Drafting, inspecting, or counting reference test vectors MUST NOT be represented as successful test execution.

Unexecuted mandatory reference vectors MUST prevent complete reference test validation.

Unexpected outcomes in required reference vectors MUST prevent active publication until resolved.

Reference test execution MAY be performed using any implementation or method capable of establishing the required observable results.

No specific implementation language, runtime, or validation engine is required.

### 22.11. Invalid Fixtures and Test Boundaries

Intentionally invalid reference fixtures MUST remain distinguishable from authoritative normative artifacts.

Expected rejection of an invalid fixture MAY establish successful reference test execution where all applicable expected assertions are satisfied.

An invalid reference fixture MUST NOT become eligible for normative assessment use solely because its test execution succeeds.

Passing reference test vectors MUST NOT establish correctness beyond the tested conditions.

Reference test execution MUST NOT substitute for required semantic validation.

### 22.12. Validation Eligibility Determination

Validation eligibility MUST be determined using the complete applicable mandatory validation inventory.

| Eligibility | Condition |
|---|---|
| Eligible | All applicable mandatory validation requirements are satisfied |
| Not Eligible | At least one applicable mandatory requirement has a confirmed failure |
| Undetermined | No confirmed mandatory failure exists, but required validation remains incomplete |

A confirmed mandatory validation failure MUST take precedence over incomplete validation findings when determining eligibility.

Incomplete findings MUST remain reportable when eligibility is Not Eligible.

An absent or incomplete validation inventory MUST NOT establish eligibility through an empty set of recorded failures.

Both Not Eligible and Undetermined outcomes MUST prevent active publication.

### 22.13. Release Approval and Activation

An Eligible validation outcome MUST NOT independently activate a release.

Active publication MUST require an explicit authorized release approval and activation decision.

Release approval MUST identify the exact approved release manifest and artifact content identities.

Approval MUST NOT override failed or unresolved mandatory validation requirements.

The validated, approved, and activated release snapshots MUST remain consistent.

Approval for one release snapshot MUST NOT automatically authorize a materially different snapshot.

Release activation MUST follow the governing lifecycle policy.

### 22.14. Validation and Approval Invalidation

Changes to a validated artifact MUST trigger appropriate reassessment.

## 23. Deterministic and Semantic Validation

ARS distinguishes deterministic validation from semantic review.

Deterministic validation includes requirements such as:

- Syntax correctness.
- Schema conformance.
- Identifier uniqueness.
- Reference resolution.
- Relationship cycle detection.
- Recognized vocabulary usage.
- Logical expression structure.
- Scoring configuration constraints.
- Historical revision consistency.

Semantic review includes requirements such as:

- Criterion atomicity.
- Meaningful assessment anchors.
- Technology neutrality.
- Appropriate evidence sufficiency.
- Accurate external reference interpretation.
- Justified security gate conditions.
- Semantic duplication.
- Correct responsibility allocation.
- Appropriate scenario requirements.

Some semantic requirements MAY be partially evaluated through deterministic checks.

Automated similarity analysis, language model review, or heuristic detection MAY identify potential semantic inconsistencies.

Such detection MUST NOT be represented as conclusive validation unless the applicable requirement has been adequately established.

### 23.1. Catalog-Level Semantic Consistency

Semantic validation MUST evaluate individual definitions and their combined effect within the governing assessment system.

Catalog-level semantic validation MUST examine, where applicable:

- Requirement independence.
- Semantic duplication.
- Assessment classification.
- Technology neutrality.
- Product independence.
- Applicability coherence.
- Responsibility allocation.
- Security requirement coverage.
- Lifecycle consistency.
- Scoring integrity.
- Evidence consistency.
- Normative authority.
- Assessment fairness.

Successful semantic validation of individual records MUST NOT independently establish semantic consistency of the complete catalog.

### 23.2. Requirement Independence

Requirements contributing independently to assessment results MUST establish independently assessable outcomes.

Different identifiers, wording, external references, verification methods, or implementation examples MUST NOT independently establish requirement independence.

Related requirements MAY remain separate where they assess distinct properties, responsibilities, trust boundaries, or independently meaningful outcomes.

Shared evidence MUST NOT independently establish requirement duplication.

Requirement independence MUST be evaluated using the actual assessed property, applicable scope, satisfaction conditions, and assessment contribution.

### 23.3. Semantic Duplication and Overlap

Semantic duplication review MUST distinguish:

- Equivalent requirements.
- Partially overlapping requirements.
- Related but independent requirements.
- Mechanism-specific requirements.
- Distinct normative obligations.
- Repeated assessment instances.
- Cross-domain references.
- Shared evidence.

Equivalent requirements MUST NOT introduce unjustified duplicate assessment contributions.

Partial semantic overlap MUST NOT independently establish invalid duplication.

Where overlap exists, the governing definitions MUST preserve independently meaningful assessment boundaries.

Automated similarity detection MAY identify candidates for semantic review.

Similarity detection MUST NOT independently establish semantic equivalence or confirmed duplication.

### 23.4. Assessment Classification Coherence

Each criterion MUST retain exactly one primary assessment classification.

Related Capability, Quality, and Experience criteria MAY assess different consequences or properties of the same underlying feature.

Such criteria MUST preserve independently meaningful assessment outcomes.

Security-defined capabilities MUST preserve the intrinsic security properties necessary to establish the claimed capability.

The absence of an optional capability MUST NOT independently establish failure of an inapplicable implementation-specific Quality or Experience requirement.

Product Assessment requirements MUST NOT duplicate domain-specific assessment contributions.

Cross-domain references MUST NOT introduce additional primary scoring contributions.

### 23.5. Technology Neutrality

General assessment requirements MUST define required outcomes rather than unjustified implementation preferences.

Catalog definitions MUST NOT favor or disadvantage technologies solely because of their:

- Programming language.
- Runtime or framework.
- Token representation.
- Persistence technology.
- State management model.
- Deployment architecture.
- Infrastructure provider.
- Source availability.
- Product delivery model.

Mechanism-specific requirements MAY be defined where justified by applicable normative obligations, interoperability requirements, distinct security properties, or relevant threat conditions.

Such requirements MUST preserve explicit applicability boundaries.

Equivalent approaches MUST remain eligible where they establish the required outcome and satisfy applicable normative obligations.

Technology neutrality MUST NOT weaken legitimate security requirements.

### 23.6. Product Independence

Catalog requirements MUST remain independent of the desired assessment results of identified products.

Product popularity, commercial success, repository activity, adoption statistics, architectural familiarity, or maintainer preference MUST NOT independently establish requirement satisfaction.

Product-specific implementation characteristics MUST NOT become general assessment requirements without independent requirement-based justification.

Product evaluations MAY identify legitimate gaps or improvement opportunities within ARS.

Such improvements MUST follow the governing semantic, applicability, scoring, and evolution requirements.

A requirement MUST NOT be introduced, removed, weakened, strengthened, or reclassified solely to produce a preferred product assessment result.

### 23.7. Applicability Coherence

Catalog requirements MUST preserve coherent applicability boundaries.

Requirements that mandate mutually incompatible outcomes MUST NOT govern the same assessment scope unless an explicit and valid conditional relationship resolves the apparent conflict.

Conditional normative obligations MUST retain their applicable activation conditions.

Generalized requirements derived from conditional obligations MUST have independent justification for their broader applicability.

Baseline security requirements MUST NOT depend solely on the presence of the mechanisms intended to satisfy them.

Unresolved applicability overlap MUST remain distinguishable from a confirmed requirement contradiction.

### 23.8. Responsibility Coherence

Responsibility definitions MUST remain consistent across applicable catalogs.

Catalog boundaries MUST preserve the distinction between:

- Direct product responsibilities.
- Integrated component responsibilities.
- Delegated responsibilities.
- Retained integration responsibilities.
- Application responsibilities.
- Operator responsibilities.
- External provider responsibilities.

Delegation MUST NOT silently remove responsibilities retained by the evaluated product.

The same responsibility MUST NOT be interpreted inconsistently across catalogs without an explicit contextual justification.

### 23.9. Security Requirement Coverage

Security properties required by the declared normative scope MUST have identifiable assessment ownership.

Domain, subdomain, topic, and assessment boundaries MUST NOT create gaps in mandatory security requirement coverage.

Security coverage review MUST consider relevant interactions between authentication, authorization, identity lifecycle, access continuity, infrastructure, and external trust boundaries.

Catalog development coverage MUST remain distinguishable from product verification coverage.

A missing requirement outside the declared release scope MUST NOT independently establish a defect in that release.

A missing mandatory requirement within the declared release scope MUST remain reportable as a catalog coverage defect.

### 23.10. Lifecycle and Cross-Domain Consistency

Catalog requirements MUST preserve applicable security guarantees across lifecycle operations and relevant state transitions.

Where required by the governing security properties, semantic review MUST consider:

- Establishment.
- Validation.
- Modification.
- Renewal.
- Rotation.
- Revocation.
- Deactivation.
- Deletion.
- Restoration.
- Recovery.
- Expiration.
- Concurrent operations.
- Partial failures.

Successful assessment of individual operations MUST NOT independently establish correctness of their interactions.

Recovery and restoration requirements MUST NOT contradict applicable invalidation or revocation guarantees.

Related lifecycle requirements MAY belong to different primary domains where they establish independently assessable outcomes.

### 23.11. Security Gate Consistency

Criterion catalogs MUST preserve applicable governing Security Gate conditions.

Catalog interpretations MUST NOT silently narrow, weaken, or remove mandatory gate failure conditions.

Security Gate requirements MUST remain independent of numerical scoring contributions.

Security-related catalog coverage MUST NOT independently establish Security Gate passage.

Catalog semantic validation MUST NOT substitute for product-specific security verification.

### 23.12. Assessment Influence Integrity

Criterion decomposition, consolidation, relocation, and classification MUST preserve justified assessment influence.

Artificial fragmentation of a single requirement MUST NOT increase its intended scoring contribution.

Artificial consolidation MUST NOT conceal independently meaningful requirement failures.

Changes to the applicable criterion inventory MUST undergo appropriate effective weight and assessment comparability review.

The number of equivalent implementation mechanisms MUST NOT independently increase satisfaction of the same assessed outcome.

Distinct interoperability, capability, assurance, or operational outcomes MAY receive independent contributions where explicitly defined and justified.

### 23.13. Aggregate Scoring Boundaries

Catalog definitions MUST preserve the governing scoring architecture.

A criterion MUST NOT contribute multiple times to the same primary aggregate.

Emerging criteria MUST follow their governing maturity-specific scoring policy.

Cross-domain assessment views MUST NOT introduce additional overall scoring contributions.

Scenario suitability MUST NOT independently increase the overall product score.

Configuration-specific evaluation instances MUST NOT silently multiply criterion weight.

Semantic validation MUST examine the combined scoring effects of related catalog definitions.

### 23.14. Evidence Consistency

Requirements assessing equivalent properties within equivalent assurance and applicability contexts MUST use coherent minimum evidence thresholds.

Differences in evidence requirements MUST be justified by relevant differences in:

- Assessed properties.
- Responsibility boundaries.
- Threat conditions.
- Assurance requirements.
- Normative obligations.
- Verification scope.
- Evidence reliability.

Alternative evidence paths MAY use different verification methods where they establish adequate sufficiency for the same required property.

Evidence requirements MUST NOT impose unjustified disadvantages based on product delivery model or source availability.

Review depth MUST NOT weaken governing minimum evidence thresholds.

Evidence uncertainty MUST remain distinguishable from requirement non-satisfaction.

Verification instructions MUST preserve applicable authorization boundaries.

### 23.15. Normative Authority Consistency

Machine-readable catalog definitions MUST remain consistent with their governing specifications and declared version dependencies.

Competing authoritative definitions MUST NOT silently govern the same normative identity and version context.

Conflicts between authoritative definitions MUST be explicitly resolved through the governing authority, versioning, or evolution process.

Reviewers and validation implementations MUST NOT arbitrarily select whichever conflicting definition produces a preferred result.

Structural validity MUST NOT override established normative inconsistency.

### 23.16. Semantic Review Traceability

Semantic review findings MUST identify, where applicable:

- Affected catalog identities and versions.
- Affected criterion identifiers and revisions.
- Governing validation requirements.
- Relevant assessed properties.
- Applicability and responsibility boundaries.
- Identified overlap or contradiction.
- Assessment contribution implications.
- Supporting observations.
- Review conclusions.
- Relevant limitations.

Semantic review MUST distinguish confirmed defects from potential inconsistencies requiring further investigation.

Unsupported approval or rejection statements MUST NOT establish semantic validation outcomes.

### 23.17. Semantic Validation Aggregation

Complete semantic validation MUST require all applicable mandatory semantic reviews within the declared scope to be completed successfully.

A confirmed semantic defect violating a mandatory requirement MUST produce an Invalid aggregate outcome.

Where no confirmed mandatory defect exists but required semantic review remains incomplete, the aggregate outcome MUST remain Incomplete.

Incomplete findings MUST remain reportable when other findings establish an Invalid aggregate outcome.

Successful semantic validation MUST remain bounded by the declared catalog and release scope.

### 23.18. Semantic Validation Boundaries

Successful catalog semantic validation MUST NOT independently establish:

- Exhaustive industry requirement coverage.
- Universal product assessment coverage.
- Product capability availability.
- Product requirement satisfaction.
- Product security assurance.
- Security Gate passage.
- External standards conformance.
- Product certification.
- Production readiness.

Semantic defects in ARS definitions MUST be reported as standard, catalog, methodology, or assessment definition defects.

Such defects MUST NOT be silently converted into product deficiencies or satisfaction scores.

## 24. AI-Assisted Catalog Validation

AI agents MAY assist with catalog validation, particularly where semantic interpretation is required.

AI-assisted validation MUST:

- Identify the evaluated artifact and revision.
- Identify the applicable validation rule.
- Explain the relevant inconsistency or requirement.
- Distinguish observed facts from interpretation.
- Identify supporting source locations.
- Report unresolved uncertainty.
- Avoid inventing validation execution results.
- Preserve the distinction between independent reviews and repeated reviews by the same agent.

AI-generated validation findings MUST be reviewable.

An AI agent MUST NOT claim successful parser execution, schema validation, test execution, or external reference verification unless the corresponding operation was actually performed.

AI review does not replace deterministic validation.

Deterministic validation does not replace required semantic review.

## 25. Validation Diagnostics

Validation findings MUST provide sufficient information to identify and investigate the affected requirement.

A diagnostic record SHOULD include:

| Field | Purpose |
|---|---|
| rule_id | Stable validation rule identifier |
| severity | Error, Warning, or Information |
| outcome | Validation execution outcome |
| artifact | Affected artifact |
| artifact_version | Evaluated artifact version |
| record_id | Affected catalog record, where applicable |
| location | Source location or structured property path |
| message | Description of the validation finding |
| expected | Expected condition, where applicable |
| observed | Observed condition, where applicable |
| related_locations | Other affected source locations |
| validation_method | Method used to establish the finding |
| limitations | Relevant validation limitations |

Diagnostic messages SHOULD be actionable.

Validation tools MUST NOT silently modify normative catalog records to eliminate reported findings.

## 26. Validation Test Vectors

ARS MUST maintain reference validation test vectors for applicable deterministic requirements.

Test vectors SHOULD include:

- Valid minimal records.
- Valid complete records.
- Missing required properties.
- Invalid property types.
- Duplicate identifiers.
- Duplicate mapping keys.
- Unknown vocabulary references.
- Incompatible vocabulary categories.
- Invalid applicability expressions.
- Three-valued applicability evaluation.
- Unresolved applicability facts.
- Circular hierarchical relationships.
- Circular prerequisite relationships.
- Invalid scoring anchors.
- Incompatible lifecycle transitions.
- Invalid historical identifier reuse.
- Unresolved security gate references.
- Invalid scenario references.
- Duplicate scoring contributions.

Test vectors MUST identify expected validation outcomes and relevant validation rule identifiers.

Intentionally invalid test vectors MUST remain distinguishable from normative catalog artifacts.

Passing reference test vectors establishes demonstrated behavior for the tested conditions only.

### 26.1. Reference Vector Traceability

Each reference test vector MUST identify the governing validation requirements that it is intended to exercise.

Validation rule mappings MUST use stable rule identifiers where such identifiers are defined.

Reference vector mappings MUST remain distinguishable from criterion references and product assessment evidence.

A reference vector MAY exercise multiple validation requirements.

Multiple reference vectors MAY exercise the same validation requirement.

The existence of a reference vector mapping MUST NOT independently establish successful execution or complete requirement coverage.

### 26.2. Reference Vector Execution Integrity

Reference vector definitions MUST remain distinguishable from reference vector execution results.

Expected outcomes MUST NOT be represented as observed outcomes without actual verification.

Execution results MUST identify the governing vector version and applicable execution context.

Changes to reference vector definitions MUST preserve applicable version and historical traceability requirements.

Previously recorded execution results MUST NOT automatically establish successful execution of materially changed reference vectors.

### 26.3. Reference Vector Coverage

Reference vector coverage MUST remain distinguishable from:

- Validation execution coverage.
- Semantic review coverage.
- Catalog development coverage.
- Product assessment coverage.
- Product verification coverage.

Reference vector count MUST NOT independently establish validation completeness.

Required reference vector inventories MUST be explicitly identifiable for the governing release.

Missing mandatory reference vector coverage MUST remain reportable and MUST prevent unsupported claims of complete validation coverage.

## 27. Validation Reporting

A validation report MUST identify:

- The evaluated standard version.
- The evaluated artifact set.
- Applicable catalog and schema versions.
- The validation implementation and version, where available.
- The validation rules evaluated.
- Validation rules not executed.
- Inconclusive validation results.
- Detected errors and warnings.
- Semantic review status.
- Relevant limitations.
- The resulting validation status.

ARS defines the following aggregate validation statuses.

| Status | Meaning |
|---|---|
| Valid | All applicable mandatory validation requirements have been evaluated and satisfied. |
| Invalid | At least one applicable mandatory validation requirement has failed. |
| Incomplete | No mandatory failure has been established, but required validation remains unexecuted or inconclusive. |

A confirmed mandatory validation failure takes precedence over incomplete validation.

Warnings and informational findings MAY coexist with a Valid result unless the governing publication policy establishes additional restrictions.

Validation status MUST NOT be inferred solely from the absence of reported errors.

## 28. Validation Reproducibility

Validation MUST be reproducible against an identified artifact set and dependency configuration.

Validation implementations SHOULD support operation using locally available, versioned normative artifacts.

External reference verification MAY require network access or separately obtained source material.

Validation MUST NOT silently substitute newer catalog or reference versions for the versions declared by the evaluated standard.

Equivalent validation implementations MUST produce consistent outcomes for the same deterministic requirements and inputs.

## 29. Implementation Independence

ARS does not prescribe a validation implementation language, framework, runtime, package manager, or continuous integration provider.

Conforming validation implementations MAY use any suitable technology.

The governing specifications, schemas, validation rules, and reference test vectors define the expected behavior.

A particular implementation MUST NOT become the sole normative authority for interpreting ARS validation requirements.

## 30. Validation Governance

Validation rules are part of the versioned ARS specification.

New validation rules MUST identify:

- Their stable rule identifier.
- Their intended validation scope.
- The requirement being enforced.
- Their severity.
- Applicable lifecycle or publication conditions.
- Their validation approach.
- Expected behavior where deterministically testable.

Validation requirements SHOULD evolve alongside the catalogs and schemas they govern.

Changes MUST preserve historical interpretation and identify compatibility consequences.

## 31. Specification Status

This specification establishes the initial ARS catalog validation architecture.

Some validation requirements concern artifacts whose governing schemas and registries have not yet been introduced.

Those requirements become operationally applicable when the corresponding artifacts are introduced.

The existence of a validation requirement does not establish that a validation implementation currently supports it.

Validation implementation coverage, semantic review coverage, and publication readiness MUST be reported independently.