# ARS Atomic Criterion Catalogs

Machine-readable atomic evaluation criteria for the Auth Review Standard (ARS).

## 1. Purpose

This directory contains the atomic criteria used to evaluate authentication and identity products.

Each criterion represents an independently assessable requirement supported by explicit applicability conditions, satisfaction anchors, and evidence requirements.

Criterion catalogs are independent of individual products, programming languages, implementation architectures, and assessment executors.

## 2. Catalog Organization

| Directory | Assessment Area |
|---|---|
| `identity/` | Identity |
| `authentication/` | Authentication |
| `session-and-token-management/` | Session & Token Management |
| `authorization/` | Authorization |
| `protocols-and-federation/` | Protocols & Federation |
| `infrastructure/` | Infrastructure |
| `product-assessment/` | Product Assessment |

Each technical catalog corresponds to one technical subdomain.

Each Product Assessment catalog corresponds to one product assessment area.

Catalog files use descriptive, lowercase, hyphen-separated filenames.

Catalog identifiers and classification metadata establish authoritative catalog identity independently of filenames.

## 3. Governing Specifications

Criterion authors should consult the following specifications:

| Specification | Responsibility |
|---|---|
| [Atomic Criteria](../standard/criteria.md) | Criterion structure, semantics, and lifecycle |
| [Dimensions](../standard/dimensions.md) | Capability, Quality, and Experience boundaries |
| [Profiles](../standard/profiles.md) | Product responsibilities and assessment scope |
| [Applicability](../standard/applicability.md) | Applicability expressions and evaluation |
| [Evidence](../standard/evidence.md) | Evidence sufficiency and verification |
| [Scoring](../standard/scoring.md) | Satisfaction scoring and aggregation |
| [Vocabulary](../standard/vocabulary.md) | Canonical terminology |
| [References](../standard/references.md) | External requirement traceability |
| [Security Gates](../standard/security-gates.md) | Security-critical evaluation boundaries |
| [Catalog Validation](../standard/catalog-validation.md) | Structural and semantic integrity |

This authoring guide does not introduce independent normative requirements.

The governing specifications remain authoritative.

## 4. Machine-Readable Format

Criterion catalogs use YAML and conform to the following structural contracts:

- [Criterion Schema](../schemas/criterion.schema.json)
- [Criterion Catalog Schema](../schemas/criterion-catalog.schema.json)

Catalogs reference versioned taxonomy, vocabulary, and other governing dependencies.

Structural schema validity does not independently establish semantic validity or publication eligibility.

## 5. Authoring Workflow

### 5.1. Identify the Evaluation Topic

Select an existing topic from the governing taxonomy.

Determine its intended evaluation boundaries before defining individual criteria.

A taxonomy topic may require multiple atomic criteria.

A topic does not automatically require criteria in all three technical dimensions.

### 5.2. Identify the Required Outcome

Define the independently assessable property that the criterion evaluates.

The requirement should answer:

What must the evaluated product demonstrably provide, preserve, prevent, or enable within its applicable responsibility?

Avoid defining criteria solely around named technologies, implementation patterns, or product-specific features.

### 5.3. Establish Atomicity

Determine whether the proposed requirement can be assessed independently.

Separate materially distinct requirements where their satisfaction can vary independently.

Keep multiple verification conditions together where they establish the same underlying outcome.

Avoid artificial fragmentation intended to increase criterion count or scoring influence.

### 5.4. Select the Primary Dimension

For technical criteria, select exactly one primary evaluation dimension.

| Dimension | Primary Question |
|---|---|
| Capability | Is the required functional outcome available? |
| Quality | Does the applicable implementation or responsibility satisfy the required properties? |
| Experience | Can relevant actors effectively perform the applicable task? |

Product Assessment criteria follow their separate assessment architecture.

Do not create parallel criteria merely to populate every dimension.

### 5.5. Establish the Requirement Basis

Identify the technical justification for the requirement.

A criterion may be based on applicable normative requirements, recommended practices, established industry needs, emerging practices, or ARS-defined methodology.

External normative mappings must identify the applicable publication, version, requirement, and responsibility boundary.

Do not invent external requirements or imply standards conformance without adequate justification.

### 5.6. Define Applicability

Establish the conditions under which the requirement applies.

Use registered applicability conditions and versioned dependencies.

Capability applicability should preserve required but unsupported functionality.

Quality applicability should preserve required correctness and security properties.

Experience applicability should reflect relevant actors, tasks, and product responsibilities.

Do not use implementation absence to exclude a required capability or security control.

### 5.7. Allocate Responsibilities

Identify the responsibility being evaluated.

Distinguish native implementation, supported integration, delegated responsibility, application responsibility, operator responsibility, and external infrastructure responsibility.

Evaluate the actual guarantees provided within the assessment boundary.

Theoretical extensibility does not establish an implemented capability.

### 5.8. Select an Assessment Model

Choose the assessment model appropriate to the requirement.

| Model | Permitted Scores |
|---|---|
| Binary | 0, 4 |
| Ternary | 0, 2, 4 |
| Ordinal | 0, 1, 2, 3, 4 |

Use binary scoring where intermediate satisfaction has no meaningful interpretation.

Use intermediate scores only where distinct, observable satisfaction levels can be defined.

Do not select a more granular scoring model solely to increase apparent precision.

### 5.9. Define Satisfaction Anchors

Write criterion-specific anchors for every permitted score.

Each anchor should describe observable satisfaction conditions.

Higher anchors must represent stronger satisfaction of the same requirement.

Do not use unavailable evidence as a satisfaction level.

Do not introduce unrelated requirements into higher scoring anchors.

The maximum anchor should establish complete satisfaction of the defined requirement, not theoretical product perfection.

### 5.10. Define Evidence Requirements

Identify the evidence necessary to establish each relevant assessment outcome.

Consider applicable positive, negative, boundary, lifecycle, concurrency, failure, and configuration conditions.

Allow alternative verification paths where they establish equivalent required properties.

Do not require source code access where sufficient alternative evidence can establish the same outcome.

Minimum evidence thresholds remain independent of review depth.

### 5.11. Define Equivalence

Determine whether different implementation mechanisms may satisfy the requirement.

Where equivalence is permitted, identify the properties that must be preserved.

Illustrative mechanisms are examples rather than mandatory implementation choices.

Applicable normative conformance requirements remain effective.

### 5.12. Define Configuration Boundaries

Identify the relevant configuration scope and aggregation method.

Preserve material differences between supported configurations.

Do not silently average incompatible security guarantees.

Do not exclude unfavorable configurations solely because they reduce an assessment result.

### 5.13. Establish Security Relevance

Determine whether the requirement evaluates security-relevant properties.

Identify applicable security properties and threat categories.

Establish whether security-critical verification is required.

Security Gate references must resolve to governing gate definitions.

Do not invent gate conditions or derive gate failure solely from a low numerical score.

### 5.14. Establish Traceability

Reference applicable taxonomy, vocabulary, external publications, and related criteria.

Use relationships to support evidence discovery and cross-domain analysis.

Do not create duplicate scoring contributions through relationships.

Do not introduce unresolved references merely to make a criterion appear complete.

### 5.15. Review the Criterion

Validate structural correctness and semantic consistency.

Review the requirement against neighboring criteria and related evaluation topics.

Identify unresolved assumptions, dependency gaps, and verification limitations.

A criterion should remain in draft status until the applicable promotion requirements have been satisfied.

## 6. Technology-Neutral Authoring

Criteria should evaluate required properties rather than preferred mechanisms.

For example, stable identity identification should not universally require:

- UUID identifiers.
- Numeric database identifiers.
- A particular database technology.
- A particular identity class hierarchy.
- A centralized identity repository.

These mechanisms may be relevant to individual implementations.

They do not independently establish the required identity properties.

Mechanism-specific criteria remain appropriate where the mechanism introduces applicable security, correctness, interoperability, or conformance requirements.

## 7. Criterion Granularity

The number of criteria associated with a topic should reflect meaningful evaluation distinctions.

Criterion authors should not target a predetermined number of criteria per topic, subdomain, domain, or dimension.

A small number of well-defined criteria is preferable to a larger number of overlapping or weakly assessable criteria.

Distinct security invariants must not be omitted merely to reduce criterion count.

Catalog development coverage remains distinguishable from product assessment coverage.

## 8. Draft Catalog Development

Draft catalogs may be developed incrementally.

A partially authored catalog does not establish complete evaluation coverage for its corresponding subdomain.

Missing criteria, unresolved dependencies, and unverified reference mappings must remain identifiable.

Draft catalogs must not be represented as active normative inventories.

Pilot assessments using draft criteria should identify the exact catalog revisions and applicable limitations.

## 9. Criterion Review Checklist

Before proposing a criterion for lifecycle promotion, establish that:

- [ ] The criterion has a unique and stable identifier.
- [ ] Its classification resolves to the governing taxonomy.
- [ ] It evaluates one independently assessable requirement.
- [ ] Its primary dimension is appropriate.
- [ ] Its requirement is technology-neutral where applicable.
- [ ] Its rationale does not introduce hidden requirements.
- [ ] Its maturity and requirement basis are justified.
- [ ] Its applicability preserves required but unsupported outcomes.
- [ ] Its responsibility boundaries are explicit.
- [ ] Its assessment model is appropriate.
- [ ] All permitted scores have distinguishable anchors.
- [ ] Insufficient evidence remains separate from non-satisfaction.
- [ ] Minimum evidence requirements are explicit.
- [ ] Relevant adverse conditions are addressed.
- [ ] Equivalent verification paths are permitted where justified.
- [ ] Configuration boundaries and aggregation are coherent.
- [ ] Security relevance and critical verification are justified.
- [ ] All required references resolve.
- [ ] No duplicate scoring contribution is introduced.
- [ ] Structural and semantic validation requirements are satisfied.
- [ ] Lifecycle promotion requirements are satisfied.

This checklist supports review consistency.

Completing the checklist does not replace the governing validation and approval requirements.

## 10. Initial Development Approach

The initial criterion authoring pilot focuses on Identity Model within the Identity domain.

The pilot is intended to evaluate the practical usability of the existing criterion architecture before broader catalog development.

Lessons from the pilot should be generalized, documented, and incorporated through controlled standard evolution.

Criterion authoring should prioritize technical correctness, assessment consistency, and evidence quality over inventory size.