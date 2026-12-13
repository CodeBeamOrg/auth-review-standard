# ARS Reference Test Vectors

Implementation-independent reference test vectors for the Auth Review Standard (ARS).

## Overview

The ARS reference test vector inventory defines reproducible expectations for assessment, scoring, applicability, security gate evaluation, and catalog validation.

These vectors are designed for use by:

- Validation engine developers.
- Independent implementation maintainers.
- Human reviewers.
- AI-assisted reviewers.
- ARS contributors.
- Release validation processes.

The reference test architecture is independent of programming languages, frameworks, runtimes, and AI providers.

## 1. Reference Test Inventory

The initial draft inventory contains 2,909 reference test vectors organized into 47 suites across seven validation categories.

| Category | Identifier | Suites | Vectors |
|---|---|---:|---:|
| Applicability | APP | 6 | 314 |
| Scoring | SCR | 8 | 492 |
| Security Gates | GATE | 5 | 311 |
| Vocabulary | VOC | 5 | 320 |
| Taxonomy | TAX | 5 | 320 |
| Atomic Criteria | CRT | 11 | 704 |
| Catalogs | CAT | 7 | 448 |
| **Total** | | **47** | **2,909** |

These counts describe the initial draft inventory. They do not represent successful execution, verified normative coverage, or release approval.

The inventory may evolve as the standard develops.

## 2. Directory Organization

| Directory | Responsibility |
|---|---|
| [applicability/](applicability/) | Applicability expressions, fact resolution, configuration conditions, and evaluation instances |
| [scoring/](scoring/) | Atomic satisfaction, normalization, weighting, aggregation, coverage, uncertainty, and publication status |
| [security-gates/](security-gates/) | Security Gate applicability, evidence, evaluation, aggregation, and conclusions |
| [vocabulary/](vocabulary/) | Canonical keys, vocabulary entries, relationships, lifecycle, and semantic consistency |
| [taxonomy/](taxonomy/) | Taxonomy structure, hierarchy, classification, lifecycle, and semantic consistency |
| [criteria/](criteria/) | Atomic criterion structure, requirements, evidence, applicability, equivalence, security, references, and lifecycle |
| [catalogs/](catalogs/) | Catalog structure, dependencies, references, uniqueness, compatibility, release validation, and semantic consistency |

Directory organization is intended to improve discoverability.

It does not independently establish execution order, normative priority, or assessment importance.

## 3. Governing Specifications

The following documents define the governing reference test architecture:

| Document | Responsibility |
|---|---|
| [Reference Test Vector Specification](../standard/test-vectors.md) | Reference vector semantics, execution requirements, and lifecycle |
| [Catalog Validation](../standard/catalog-validation.md) | Validation rules and catalog integrity requirements |
| [Applicability](../standard/applicability.md) | Applicability evaluation and three-valued logic |
| [Scoring](../standard/scoring.md) | Numerical assessment and aggregation |
| [Security Gates](../standard/security-gates.md) | Security Gate evaluation and conclusions |
| [Vocabulary](../standard/vocabulary.md) | Vocabulary definitions and integrity |
| [Atomic Criteria](../standard/criteria.md) | Atomic criterion architecture |
| [Evidence](../standard/evidence.md) | Evidence requirements and verification boundaries |

Reference test vectors remain subordinate to their governing normative specifications.

Where a vector conflicts with its governing specification, the inconsistency must be investigated rather than silently resolved in favor of the expected outcome.

## 4. Machine-Readable Contracts

ARS defines separate structural contracts for test definitions and execution results.

| Schema | Purpose |
|---|---|
| [Test Vector Suite Schema](../schemas/test-vector-suite.schema.json) | Defines canonical suites, fixtures, vectors, dependencies, and requirement mappings |
| [Test Vector Result Schema](../schemas/test-vector-result.schema.json) | Defines individual execution records, observations, assertions, and execution context |

Both schemas use JSON Schema Draft 2020-12.

Reference test vectors may be represented using YAML or JSON, subject to their governing structural and semantic requirements.

Structural schema validation is only one part of reference vector validation.

Operation-specific execution contracts define the additional requirements necessary to interpret inputs and expected outcomes.

## 5. Execution Models

ARS distinguishes three execution models.

### 5.1. Deterministic

Deterministic vectors evaluate explicitly defined operations.

Typical examples include:

- Logical expression evaluation.
- Schema validation.
- Identifier resolution.
- Score normalization.
- Hierarchical aggregation.
- Dependency resolution.
- Graph integrity.

These vectors are suitable for automated execution where a conforming implementation is available.

### 5.2. Semantic

Semantic vectors evaluate requirements that depend on contextual interpretation or reasoned judgment.

Typical examples include:

- Requirement atomicity.
- Semantic duplication.
- Technology neutrality.
- Evidence relevance.
- Responsibility coherence.
- Security property equivalence.

Semantic execution requires traceable analysis rather than unsupported agreement with expected outcomes.

### 5.3. Hybrid

Hybrid vectors combine deterministic operations with semantic evaluation.

Both aspects must be established according to the governing execution contract.

### 5.4. Execution Model Independence

Execution models describe the nature of the verification, not the type of executor.

A deterministic vector may be evaluated by software, a human, or an AI agent where the required behavior can be reliably established.

The use of a particular execution method does not independently establish successful verification.

## 6. Canonical Suite Structure

A canonical reference test suite contains:

- Suite identity and version.
- Governing dependencies.
- Lifecycle status.
- Reusable fixtures, where applicable.
- Individual reference vectors.
- Execution kinds and models.
- Normative requirement mappings.
- Inputs and expected outcomes.

The suite schema defines the common structural contract.

Individual execution contracts define operation-specific requirements.

## 7. Fixtures

Fixtures provide reusable input representations.

ARS distinguishes four fixture representations:

| Representation | Purpose |
|---|---|
| Complete | Complete artifact representation |
| Projected | Selected properties required by an operation |
| Synthetic | Hypothetical conditions or observations |
| Raw | Unparsed textual input |

A complete fixture is not necessarily a valid artifact.

A projected fixture is not necessarily sufficient for complete schema validation.

Synthetic fixtures do not constitute evidence about actual products.

Raw fixtures preserve input conditions that may otherwise be lost during parsing or normalization.

### 7.1. Fixture Transformations

Structured fixture transformations follow JSON Patch operation semantics and JSON Pointer path syntax.

Transformations are evaluated in their declared order.

Fixture transformations must not modify the original reusable fixture.

Transformation failure must remain distinguishable from failure of the operation under test.

### 7.2. Invalid Test Inputs

A valid reference vector may intentionally contain invalid input.

For example, a vector may remove a required criterion property and expect the resulting artifact to be rejected.

The validity of the reference vector must remain distinguishable from the validity of its tested input.

## 8. Executing Reference Vectors

The Identity Model CI check executes the focused [Standard Assessment numerical suite](scoring/standard-assessment.yaml) using relative sibling weights and atomic scores to exercise hierarchical normalization, coverage, fixed-denominator bounds, and qualification. It validates the structure and criterion or gate references of the [semantic evidence and scope suite](criteria/standard-assessment.yaml). The semantic cases require reviewer execution under Section 5.2. The pilot check does not execute the entire reference corpus.

A reference execution process should follow these stages:

1. Identify the governing suite and vector versions.
2. Validate the reference vector definition.
3. Resolve governing dependencies.
4. Identify the execution contract.
5. Resolve and transform fixtures.
6. Establish the required input conditions.
7. Perform the tested operation or semantic evaluation.
8. Record independently established observations.
9. Compare observations with required expected assertions.
10. Produce an execution result record.

Expected outcomes must not be used as substitutes for independently established observations.

Unsupported operations, unavailable dependencies, and unresolved execution conditions must be reported explicitly.

## 9. Execution Results

ARS distinguishes the following execution outcomes:

| Status | Meaning |
|---|---|
| Passed | All required expected assertions are established |
| Failed | At least one required expected assertion is contradicted |
| Inconclusive | Execution occurred but required conclusions remain unresolved |
| Blocked | A required dependency, precondition, or execution limitation prevents completion |
| Not Executed | Execution was not attempted |
| Not Applicable | The vector is legitimately excluded under the governing execution scope |

Operation outcomes and execution outcomes are separate concepts.

For example, an operation that correctly rejects invalid input may produce a Passed reference test result.

A failed reference test must not be represented as successful merely because other vectors pass.

## 10. Assertion Comparison

Individual assertions distinguish:

- Matched.
- Mismatched.
- Undetermined.

Successful execution requires the complete required assertion inventory to be established as matched.

An omitted assertion is not a matched assertion.

A confirmed mismatch takes precedence over unresolved assertions.

An empty assertion inventory does not independently establish successful execution.

Comparison behavior follows the governing execution contract and reference test specification.

## 11. AI-Assisted Execution

AI agents may participate in reference vector execution where the required verification can be adequately established.

AI-assisted execution records should identify available information concerning:

- Model identity and version.
- Reasoning configuration.
- Tools used.
- Source access.
- Execution method.
- Execution participants.
- Token usage, where available.
- Independence boundaries.
- Relevant limitations.

Unavailable metadata must not be fabricated.

Reading a vector, inspecting its expected outcome, or agreeing with its expected conclusion does not constitute successful execution.

An AI agent may report semantic conclusions, reproducible calculations, tool-supported observations, and execution limitations.

Private internal model reasoning traces are not required.

Multiple AI agents or repeated review passes do not independently establish independent verification.

## 12. Execution Coverage

Execution coverage must be reported against an identifiable reference vector inventory.

Coverage reporting should distinguish:

- Required vectors.
- Optional vectors.
- Applicable vectors.
- Attempted vectors.
- Passed vectors.
- Failed vectors.
- Inconclusive vectors.
- Blocked vectors.
- Unexecuted vectors.
- Justified non-applicable vectors.

Execution coverage is not the same as successful execution coverage.

A high passing percentage does not override a mandatory vector failure.

The number of reference vectors does not independently establish complete normative coverage.

## 13. Implementing an ARS Validation Engine

Independent implementations are encouraged.

An implementation may use any programming language, framework, runtime, or execution architecture.

A conforming implementation should:

- Support the governing structural contracts.
- Resolve exact governing artifact versions.
- Implement supported execution contracts.
- Preserve input semantics.
- Apply fixture transformations correctly.
- Produce traceable execution observations.
- Evaluate required assertions.
- Report unsupported or unresolved operations.
- Generate reproducible execution records.

Implementations may support a subset of execution contracts.

Partial implementation support must remain explicitly identifiable.

Unsupported contracts must not be silently reported as successfully executed.

Implementation-specific optimizations are permitted where governing observable behavior remains equivalent.

## 14. Contributing Reference Vectors

Contributions should address an identifiable normative requirement, validation behavior, regression risk, or unresolved boundary condition.

Each proposed vector should establish:

- A meaningful and independently identifiable test purpose.
- Reproducible input conditions.
- A supported execution kind.
- An appropriate execution model.
- Explicit expected outcomes.
- Traceable governing requirement mappings.
- Relevant limitations.

Contributors should avoid:

- Duplicate vectors without distinct verification value.
- Artificial fragmentation intended to increase vector counts.
- Expected outcomes that introduce unsupported normative requirements.
- Ambiguous fixture transformations.
- Technology-specific assumptions without applicable justification.
- Unverified claims of successful execution.

Existing published vector identifiers must remain stable.

Material changes must follow the governing vector evolution requirements.

## 15. Reporting Reference Vector Defects

Reference vectors may themselves contain defects.

Examples include:

- Incorrect expected outcomes.
- Ambiguous inputs.
- Invalid fixture references.
- Incomplete execution requirements.
- Incorrect normative mappings.
- Incompatible dependency declarations.
- Contradictions with governing specifications.

Defect reports should identify the affected suite, vector identifier, governing version, observed inconsistency, and relevant normative requirement.

Reference vector defects must remain distinguishable from implementation defects.

An implementation should not be changed solely to satisfy a demonstrably incorrect reference vector.

## 16. Current Development Status

The initial reference vector inventory was created before the canonical suite and execution result contracts were finalized.

Existing draft suites may therefore use provisional representations.

The inventory requires further work, including:

- Canonical format migration.
- Execution contract definition.
- Structural schema validation.
- Fixture and dependency integrity verification.
- Normative requirement mapping.
- Semantic consistency review.
- Independent reference execution.

The presence of a reference vector in this repository does not establish that it has been executed or approved.

Draft vectors must not be represented as an active, fully validated normative inventory.

## 17. Validation Boundaries

Successful reference vector execution demonstrates behavior under the tested conditions.

It does not independently establish:

- Exhaustive implementation correctness.
- Complete standard coverage.
- Product security.
- Product assessment criterion satisfaction.
- Product Security Gate passage.
- External standards conformance.
- Certification.
- Production readiness.

ARS reference vectors support consistent verification. They do not replace independent technical judgment or adequate product-specific evidence.