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

### 13.1 Identification and Classification

| Rule | Requirement | Severity |
|---|---|---|
| VAL-CRT-001 | Criterion identifiers MUST be unique across the applicable criterion catalog. | Error |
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
| VAL-SCR-002 | Scoring weights MUST be finite and non-negative. | Error |
| VAL-SCR-003 | Weight distributions MUST satisfy the applicable normalization requirements. | Error |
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

## 22. Publication Validation

Publication validation establishes whether a catalog is eligible for its intended publication status.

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