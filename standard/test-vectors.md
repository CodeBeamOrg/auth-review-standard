# Reference Test Vector Specification

## 1. Purpose

This specification defines the structure, semantics, execution requirements, and lifecycle of Auth Review Standard reference test vectors.

Reference test vectors establish reproducible expectations for the behavior of ARS assessment and validation processes.

They support independent implementations, human reviewers, AI-assisted reviewers, and automated validation systems.

Reference test vectors MUST remain independent of any particular programming language, runtime, framework, or execution implementation.

## 2. Objectives

The reference test vector architecture is intended to provide:

- Reproducible validation expectations.
- Consistent assessment behavior.
- Implementation-independent verification.
- Normative requirement traceability.
- Explicit execution boundaries.
- Comparable validation results.
- Regression detection.
- Historical compatibility verification.
- Transparent validation coverage.

Reference test vectors MUST NOT independently establish product assessment results.

## 3. Governing Authority

Reference test vectors MUST conform to their governing ARS specifications.

A test vector MUST NOT introduce, modify, or override a normative requirement solely through its expected outcome.

Where a test vector conflicts with its governing specification, the inconsistency MUST be reported and resolved through the governing evolution process.

An implementation MUST NOT be modified solely to satisfy an incorrect reference test vector.

Successful execution of a conflicting test vector MUST NOT establish normative conformity.

## 4. Reference Test Architecture

The reference test architecture consists of:

- Test vector suites.
- Individual test vectors.
- Reusable fixtures.
- Execution contracts.
- Expected outcomes.
- Normative requirement mappings.
- Execution results.
- Validation coverage records.

Test definitions MUST remain distinguishable from execution results.

Expected outcomes MUST remain distinguishable from observed outcomes.

## 5. Execution Models

### 5.1. Deterministic

A Deterministic test vector evaluates behavior whose expected result can be established through explicitly defined operations and inputs.

Examples include:

- Schema validation.
- Identifier validation.
- Reference resolution.
- Logical expression evaluation.
- Numerical scoring.
- Weight normalization.
- Graph integrity.
- Lifecycle transition validation.

Equivalent conforming implementations MUST produce equivalent required outcomes for the same governing inputs.

### 5.2. Semantic

A Semantic test vector evaluates a requirement that requires interpretation, contextual analysis, or reasoned judgment.

Examples include:

- Requirement atomicity.
- Semantic duplication.
- Technology neutrality.
- Product independence.
- Evidence relevance.
- Responsibility coherence.
- Security property equivalence.

Semantic execution MUST establish its conclusions through traceable analysis.

A reviewer MUST NOT establish successful semantic execution solely by repeating the expected outcome.

### 5.3. Hybrid

A Hybrid test vector combines deterministic operations with semantic evaluation.

Deterministic and semantic observations MUST remain distinguishable within the execution result.

Successful deterministic checks MUST NOT substitute for required semantic conclusions.

### 5.4. Execution Model Independence

Execution models describe the nature of the required verification.

They MUST NOT prescribe whether execution is performed by software, a human reviewer, an AI agent, or a combination of these.

The use of AI MUST NOT independently classify a test as Semantic.

The use of automated software MUST NOT independently establish deterministic correctness.

## 6. Test Vector Suites

A test vector suite is a versioned collection of related reference test vectors.

Each suite MUST identify:

- Schema version.
- Vector version.
- Suite identifier.
- Title.
- Description.
- Lifecycle status.
- Governing dependencies.
- Contained test vectors.

A suite MAY define reusable fixtures and additional execution metadata.

A suite MUST contain at least one test vector.

Suite boundaries SHOULD reflect coherent validation or assessment responsibilities.

Suite organization MUST NOT alter the normative meaning of individual vectors.

## 7. Identifiers

### 7.1. Suite Identifiers

Suite identifiers MUST use the following general structure:

`TV-{CATEGORY}-{SUITE-NAME}`

Examples:

- `TV-APP-LOGICAL-OPERATORS`
- `TV-SCR-ATOMIC-SATISFACTION`
- `TV-GATE-EVALUATION`
- `TV-CAT-SEMANTIC-CONSISTENCY`

Category identifiers MUST correspond to recognized reference test categories.

### 7.2. Vector Identifiers

Individual reference test vectors MUST use the following general structure:

`TV-{CATEGORY}-{SEQUENCE}`

Examples:

- `TV-APP-001`
- `TV-SCR-042`
- `TV-GATE-120`
- `TV-CAT-448`

Vector identifiers MUST remain unique within the governing reference vector inventory.

Sequence values MUST NOT independently establish execution order, priority, severity, or normative importance.

### 7.3. Identifier Stability

Published vector identifiers MUST remain stable.

Identifiers MUST NOT be reassigned to unrelated test behavior.

Moving a vector between suites MUST NOT independently require a new identifier.

Material replacement of the tested normative behavior MUST follow the governing vector evolution requirements.

### 7.4. Fixture Identifiers

Fixture identifiers MUST be unique within their declared resolution scope.

Fixture identifiers MUST remain distinguishable from normative criterion, vocabulary, profile, and catalog identifiers.

A synthetic fixture identifier MUST NOT establish a normative artifact identity.

## 8. Reference Test Categories

The initial reference test inventory defines the following categories:

| Category | Responsibility |
|---|---|
| APP | Applicability evaluation |
| SCR | Scoring and assessment aggregation |
| GATE | Security Gate evaluation |
| VOC | Vocabulary validation |
| TAX | Taxonomy validation |
| CRT | Atomic criterion validation |
| CAT | Catalog and release validation |

Additional categories MAY be introduced through the governing evolution process.

A category MUST NOT independently determine the execution model of its vectors.

## 9. Versioning

### 9.1. Schema Version

The schema version identifies the governing structural contract used to represent a test vector suite.

Schema version MUST remain distinguishable from the standard version and vector version.

### 9.2. Vector Version

The vector version identifies the governing suite snapshot and contained vector definitions.

Published vector definitions MUST be reproducibly identifiable using their suite identity, vector identity, and governing vector version.

### 9.3. Governing Standard Version

Each suite MUST identify its governing ARS standard version.

A vector MUST NOT silently inherit a different standard version from the execution environment.

### 9.4. Historical Execution Context

Execution results MUST identify the exact governing vector definitions.

Previously recorded execution results MUST NOT automatically establish successful execution of materially changed vectors.

## 10. Dependencies

A suite MUST declare the normative dependencies required to interpret and execute its vectors.

Dependencies MAY include:

- Governing standard specifications.
- Schemas.
- Vocabulary catalogs.
- Taxonomy catalogs.
- Criterion catalogs.
- Profile definitions.
- Reference registries.
- Security Gate definitions.
- Scenario definitions.
- Execution contracts.
- External fixture artifacts.

Dependency identities and versions MUST be reproducibly resolvable.

Missing required dependency declarations MUST remain distinguishable from declared dependencies that are temporarily inaccessible.

Execution MUST NOT silently substitute an incompatible or unspecified dependency version.

## 11. Individual Test Vector Structure

Each reference test vector MUST define:

- Identifier.
- Title.
- Execution kind.
- Execution model.
- Input.
- Expected outcome.
- Governing requirement mappings.

A vector MAY additionally define:

- Description.
- Fixture references.
- Execution preconditions.
- Explicit comparison requirements.
- Supporting rationale.
- Execution limitations.
- Lifecycle metadata.

The vector definition MUST contain sufficient information to identify the required operation and expected behavior.

## 12. Execution Kind

The execution kind identifies the operation or review responsibility exercised by a test vector.

Examples include:

- Applicability evaluation.
- Schema validation.
- Score normalization.
- Hierarchical aggregation.
- Dependency resolution.
- Lifecycle review.
- Semantic duplication review.
- Release eligibility review.

Execution kinds MUST have defined semantics.

An execution implementation MUST NOT infer an unsupported operation solely from a vector title or identifier.

An unknown execution kind MUST NOT be silently treated as successfully executed.

Execution kinds MUST remain distinguishable from execution models.

## 13. Execution Contracts

An execution contract defines the interpretation of a particular execution kind.

Each execution contract MUST establish, where applicable:

- Required input structure.
- Optional input properties.
- Fixture resolution requirements.
- Governing dependencies.
- Input validation requirements.
- Required operations.
- Expected output structure.
- Comparison semantics.
- Permitted execution models.
- Error and limitation handling.

Execution contracts MAY use operation-specific schemas.

The common suite schema MUST NOT be represented as sufficient validation of every operation-specific input or expected outcome.

Execution contract definitions MUST remain versioned and reproducibly identifiable.

## 14. Input Representation

### 14.1. Input Data

The input field defines the data and conditions supplied to the governing execution contract.

Input values MUST retain their declared types and semantics.

Inputs MUST NOT be silently modified to produce the expected outcome.

### 14.2. Invalid Inputs

Reference test vectors MAY intentionally contain invalid inputs.

Invalid input MUST remain distinguishable from an invalid test vector definition.

An invalid input MAY constitute a valid reference test vector where rejection or other specified handling is the intended behavior.

### 14.3. Input Isolation

Expected outcomes MUST NOT be treated as input facts.

Execution implementations MUST NOT use expected results as substitutes for independently computed or established observations.

### 14.4. Synthetic Observations

Semantic and Hybrid vectors MAY define synthetic observations or established hypothetical conditions.

Such conditions MUST remain distinguishable from observations collected from real products or actual execution environments.

Synthetic observations MUST NOT be represented as product assessment evidence.

## 15. Fixture Architecture

### 15.1. Reusable Fixtures

Fixtures provide reusable input data for one or more reference test vectors.

Each fixture MUST identify:

- Fixture identifier.
- Fixture kind.
- Fixture data.

Fixtures MAY contain complete artifacts, projected records, synthetic observations, or reusable execution inputs.

### 15.2. Fixture Representations

Each fixture MUST declare its representation.

ARS defines the following fixture representations:

| Representation | Meaning |
|---|---|
| Complete | A complete artifact intended for evaluation against its governing structural contract |
| Projected | A partial representation containing the properties required by a defined operation |
| Synthetic | Hypothetical conditions, observations, or assessment inputs |
| Raw | Unparsed textual input intended for syntax, parsing, or serialization verification |

A Complete fixture MAY intentionally violate its governing artifact schema.

Complete representation MUST NOT independently establish structural validity.

A Projected fixture MUST NOT be represented as a complete schema-valid artifact unless complete structural validity has independently been established.

Synthetic fixtures MUST NOT be represented as observations obtained from actual products or execution environments.

Raw fixtures MUST preserve their textual input without premature parsing or normalization that would alter the tested behavior.

Raw fixtures MUST identify their media type.

Raw fixtures MUST be used where parsed representations cannot preserve the relevant invalid or ambiguous input conditions.

Execution contracts MUST identify the permitted fixture representations.

Fixture representation MUST remain distinguishable from fixture validity and execution outcome.

### 15.3. Fixture Resolution

Fixture references MUST resolve within the declared fixture scope and dependency context.

Missing, ambiguous, or incompatible fixture references MUST prevent successful execution of the affected vector.

Fixture resolution MUST NOT silently select an unrelated fixture.

### 15.4. Fixture Isolation

Reusable fixtures MUST remain unchanged by individual vector execution.

Each vector MUST receive an independent resolved input representation unless an explicitly defined execution contract requires shared state.

Execution order MUST NOT alter unrelated vector outcomes.

### 15.5. Fixture Derivation

A fixture MAY derive its data from another fixture where the derivation mechanism is explicitly defined.

Fixture derivation MUST be deterministic.

Circular fixture derivation MUST be rejected.

Derived fixtures MUST NOT silently mutate their source fixtures.

## 16. Fixture Transformations

## 16. Fixture Transformations

### 16.1. Governing Transformation Model

Structured fixture transformations MUST follow the JSON Patch operation semantics defined by RFC 6902.

Transformation paths MUST follow the JSON Pointer syntax defined by RFC 6901.

ARS defines a strict structural representation of supported patch operations.

Additional operation properties not defined by the governing ARS schema MUST NOT be accepted as part of a canonical transformation record.

### 16.2. Supported Operations

The canonical transformation model supports:

- `add`
- `remove`
- `replace`
- `copy`
- `move`
- `test`

Each operation MUST contain the properties required by its governing operation semantics.

Operations MUST be evaluated in their declared order.

The same operation MAY appear multiple times within a transformation sequence.

Transformation sequences MUST NOT be reordered or deduplicated.

### 16.3. Transformation Targets

Transformation targets MUST be resolved against the current intermediate fixture representation.

JSON Pointer escaping MUST be interpreted according to its governing syntax.

Array positions MUST be evaluated against the current array state.

Array append behavior MUST follow the governing JSON Patch operation semantics.

The empty JSON Pointer MUST identify the root value.

A structurally valid pointer MUST NOT independently establish that its target exists or is valid for the requested operation.

### 16.4. Fixture Derivation

A derived fixture MUST resolve its source fixture before applying transformations.

Transformations MUST operate on an independent representation of the resolved source data.

The original source fixture MUST remain unchanged.

Cross-suite fixture references MUST resolve through an explicitly declared suite dependency.

Circular fixture derivation MUST be rejected.

### 16.5. Transformation Failure

Transformation failures MUST remain distinguishable from failures produced by the operation under test.

A failed transformation MUST NOT be silently ignored.

Subsequent transformation operations MUST NOT be evaluated after an operation failure.

A partially transformed representation MUST NOT be supplied to the tested operation as a successfully resolved input.

Where a vector explicitly evaluates transformation failure, the governing execution contract MUST identify that failure as part of the tested behavior.

### 16.6. Invalid Artifact Construction

A successful transformation MAY produce an artifact that violates its governing artifact schema.

Such an artifact MAY constitute a valid test input where invalidity is intentionally tested.

Successful transformation MUST NOT independently establish validity of the transformed artifact.

### 16.7. Raw Fixture Boundaries

Structured JSON Patch transformations MUST NOT be interpreted as textual editing operations.

Raw textual fixtures MUST NOT be parsed solely to enable structured transformations.

Where textual transformation is required, its semantics MUST be explicitly defined by a governing execution contract.

### 16.8. Transformation Reproducibility

Fixture resolution and transformation MUST produce reproducible inputs for the same governing fixture definitions and transformation sequence.

Execution implementations MUST NOT introduce undocumented default values, implicit corrections, or normalization steps that alter the intended test behavior.

## 17. Expected Outcomes

### 17.1. Expected Outcome Definition

Each vector MUST identify the required observable outcome.

Expected outcomes MAY contain:

- Logical values.
- Validation states.
- Numerical results.
- Applicability outcomes.
- Error categories.
- Required diagnostics.
- Security Gate outcomes.
- Semantic conclusions.
- Required state transitions.

Expected outcomes MUST remain consistent with the governing normative requirements.

### 17.2. Expected Assertions

Each explicitly declared expected property MUST be evaluated according to the governing comparison semantics.

An implementation MUST NOT report a vector as Passed where a required expected assertion is unresolved or contradicted.

### 17.3. Additional Observations

Observed results MAY contain additional properties not specified by the expected outcome.

Additional properties MUST NOT independently cause failure unless the execution contract requires exact output equivalence or prohibits the additional behavior.

### 17.4. Missing and Null Values

An absent property MUST remain distinguishable from an explicitly null property.

An explicitly null expected value MUST NOT be treated as an instruction to ignore the corresponding observed property.

### 17.5. Expected Errors

A vector MAY expect rejection, failure, invalidity, or another negative operation outcome.

Successful observation of the expected negative outcome MAY establish successful vector execution.

Operation failure MUST remain distinguishable from reference test execution failure.

## 18. Comparison Semantics

### 18.1. Default Comparison

Unless otherwise defined by the governing execution contract, expected outcome properties MUST be compared against the corresponding observed properties.

Primitive values MUST match their expected types and values.

Object comparison MUST evaluate all explicitly expected properties.

Array comparison MUST preserve element order and cardinality unless an alternative collection comparison is explicitly defined.

### 18.2. Exact Comparison

An execution contract MAY require exact structural equivalence.

Exact comparison MUST reject unexpected properties or collection elements where they are prohibited by the governing contract.

### 18.3. Unordered Collections

An execution contract MAY define unordered collection comparison.

Unordered comparison MUST preserve required membership and multiplicity unless set semantics are explicitly defined.

### 18.4. Numerical Comparison

Numerical comparison MUST follow the governing calculation and precision requirements.

Numerical tolerances MUST be explicitly justified and defined.

An implementation MUST NOT introduce arbitrary tolerances that conceal incorrect calculations.

Internal numerical comparison MUST remain distinguishable from published numerical formatting.

Equivalent numerical representations, such as 50.0 and 50.00, MAY represent the same numerical value.

Where a vector specifically evaluates publication formatting, the required textual representation MUST be tested independently.

### 18.5. Diagnostic Comparison

Expected diagnostics MUST be evaluated using stable diagnostic identifiers, categories, or explicitly required properties.

Implementation-specific message wording MUST NOT be required to match unless the wording itself is a normative requirement.

## 19. Normative Requirement Traceability

Each reference test vector MUST identify the governing normative requirements it exercises.

Stable validation rule identifiers MUST be used where available.

A vector MAY reference multiple governing requirements.

Where no stable validation rule identifier exists, the governing specification, version, and section MUST be identifiable.

Requirement mappings MUST NOT be fabricated or inferred solely from similar terminology.

Reference vector mappings MUST remain distinguishable from product assessment criterion mappings.

## 20. Semantic Execution Requirements

Semantic execution MUST evaluate the governing requirement using the supplied conditions and applicable execution contract.

Semantic execution records MUST identify:

- Relevant governing requirements.
- Established input conditions.
- Material assumptions.
- Supporting analysis.
- Observed conclusions.
- Unresolved questions.
- Relevant limitations.

A Semantic vector MUST NOT be considered successfully executed solely because a reviewer agrees with its expected conclusion.

Where the supplied conditions are insufficient to establish the required conclusion, execution MUST remain Inconclusive.

## 21. Execution Independence

Execution implementations MUST derive observed outcomes independently of expected outcomes.

The expected outcome MAY be used after evaluation to determine whether the observed behavior satisfies the vector.

Where practicable, semantic review SHOULD establish its conclusion before examining the expected outcome.

Repeated execution by the same reviewer or model MUST NOT automatically establish independent verification.

Independent execution claims MUST identify the actual independence boundaries.

## 22. Execution Result States

Reference test execution MUST distinguish the following states:

| State | Meaning |
|---|---|
| Passed | All required expected assertions have been established |
| Failed | At least one required expected assertion is contradicted |
| Inconclusive | Execution occurred but required conclusions could not be established |
| Blocked | A required execution precondition or dependency prevented execution |
| Not Executed | Execution was not attempted |
| Not Applicable | The vector is legitimately excluded under the governing execution scope |

A Not Applicable result MUST include an established applicability rationale.

Blocked and Not Executed results MUST NOT be represented as successful execution.

## 23. Assertion Outcomes

Individual expected assertions MUST remain distinguishable from the aggregate vector execution result.

Assertion outcomes MUST distinguish:

- Matched.
- Mismatched.
- Undetermined.

A confirmed mismatch MUST prevent a Passed vector result.

Where no mismatch is established but at least one required assertion remains undetermined, an attempted execution MUST remain Inconclusive.

Assertion comparison MUST follow the governing execution contract.

### 23.1. Assertion Inventory Integrity

Each execution contract MUST establish the required assertion inventory for the governing vector.

Execution results MUST account for every required assertion.

An omitted required assertion MUST NOT be interpreted as a matched assertion.

An execution result MUST NOT establish successful execution using only a selected subset of favorable assertions.

An empty required assertion inventory MUST NOT independently establish successful execution.

### 23.2. Assertion Aggregation

For an attempted evaluation with an established assertion inventory, aggregate execution status MUST follow the following precedence:

1. Failed, where at least one required assertion is contradicted.
2. Inconclusive, where no required assertion is contradicted but at least one required assertion remains undetermined.
3. Passed, where all required assertions are established as matched.

A confirmed mismatch MUST take precedence over unresolved assertions.

Unresolved assertions MUST remain reportable when another assertion establishes failure.

### 23.3. Execution Preconditions

Blocked, Not Executed, and Not Applicable outcomes MUST remain distinguishable from assertion aggregation outcomes.

A Blocked outcome MUST identify the dependency, precondition, or execution limitation preventing completion.

A confirmed required assertion mismatch MUST NOT be concealed by assigning a Blocked outcome.

A Not Executed outcome MUST NOT contain fabricated operation observations.

A Not Applicable outcome MUST identify an established exclusion rationale.

### 23.4. Assertion Presence

Assertion comparison MUST distinguish:

- An observed property containing a value.
- An observed property containing an explicit null value.
- An absent observed property.
- An undetermined property presence.

Property absence MUST NOT be silently converted into an explicit null value.

Where property presence cannot be established, the corresponding assertion MUST remain undetermined unless the governing execution contract establishes another required outcome.

## 24. Execution Result Records

Each execution result MUST identify, where applicable:

- Suite identifier.
- Vector identifier.
- Vector version.
- Governing standard version.
- Execution contract identity and version.
- Governing dependency context.
- Execution implementation or reviewer.
- Execution model.
- Execution date.
- Observed outcome.
- Assertion outcomes.
- Aggregate execution status.
- Supporting observations.
- Diagnostics.
- Limitations.

Execution results MUST remain traceable to the exact governing vector definition.

Expected outcomes MUST NOT be copied into observed outcomes without actual verification.

### 24.1. Individual Execution Records

Each execution result MUST represent one identifiable execution or disposition of one reference test vector.

Each result MUST have a unique result identity within its governing result inventory.

Repeated execution of the same vector MUST produce independently identifiable result records.

Multiple execution results MAY reference the same vector definition.

### 24.2. Execution Run Association

Execution results MAY be associated with a common execution run.

A run identifier MUST identify the execution grouping without replacing individual result identities.

Run association MUST NOT independently establish execution independence or successful execution.

### 24.3. Governing Vector Identity

Each result MUST identify the governing suite, vector, vector version, standard version, and execution kind.

Where available, the governing artifact locator and content identity SHOULD be recorded.

Successful execution claims MUST remain bound to the exact governing vector definition.

### 24.4. Dependency Context

Execution results MUST identify material dependencies required by the governing execution contract.

Required dependency versions MUST remain distinguishable from resolved dependency versions.

An unavailable, incompatible, invalid, or unresolved mandatory dependency MUST NOT be silently treated as successfully resolved.

Dependency resolution MUST NOT silently substitute a different governing artifact version.

### 24.5. Execution Participants

Execution records MUST identify material execution participants.

Participants MAY include software implementations, human reviewers, and AI agents.

Each participant MUST identify its execution role.

The number of recorded participants MUST NOT independently establish the number of independent reviewers.

Participant identities referenced by observations, evidence, or independence records MUST resolve within the governing execution context.

### 24.6. Execution Timing

Execution records MUST distinguish recording time from actual execution timing.

Attempted execution MUST identify its start time.

Completed execution MUST identify its completion time.

Execution duration MAY be recorded where reliably established.

Execution timestamps and durations MUST NOT be fabricated.

A record that represents an unattempted execution MUST NOT claim actual execution timing.

### 24.7. Execution Observations

Observed outcomes MUST remain distinguishable from supporting observations, diagnostics, and expected assertions.

Supporting observations MUST identify the relevant execution findings or semantic conclusions.

Execution diagnostics MUST distinguish failures of the tested operation from failures of the execution infrastructure.

Evidence references MUST remain traceable to their associated observations or assertions.

Synthetic example records MUST NOT be included in actual execution coverage or release validation results.

### 24.8. Result Integrity Validation

Structural validity of an execution result MUST NOT independently establish the correctness of its reported outcome.

Result integrity validation MUST establish, where applicable:

- Governing vector identity.
- Execution contract compatibility.
- Dependency resolution integrity.
- Required assertion inventory completeness.
- Assertion comparison correctness.
- Execution status consistency.
- Participant reference integrity.
- Observation and evidence reference integrity.
- Timestamp consistency.
- Semantic review sufficiency.

Execution result validation MUST NOT substitute for actual execution evidence.

## 25. AI-Assisted Execution

AI-assisted execution MAY be used where the governing execution contract permits the required operation to be adequately established.

AI-assisted execution records SHOULD identify available information concerning:

- Model identity and version.
- Reasoning configuration.
- Tools used.
- Source access.
- Execution method.
- Reviewer or agent count.
- Independent verification boundaries.
- Relevant resource limitations.

Unavailable execution metadata MUST remain explicitly unknown where material.

AI-generated calculations, semantic conclusions, and validation claims MUST remain subject to the same verification requirements as other execution methods.

The use of AI MUST NOT independently establish successful execution or independent assurance.

### 25.1. AI Metadata Availability

AI-assisted execution records MUST distinguish available metadata from unavailable metadata.

Model identifiers, model versions, reasoning configurations, token usage, tool usage, and agent identities MUST NOT be fabricated.

Provider-specific reasoning configurations MAY be recorded using their original terminology.

ARS MUST NOT require a provider-specific reasoning configuration vocabulary.

Token usage measurements MUST identify their relevant measurement scope where available.

Token usage fields MUST NOT be assumed to have identical semantics across different providers.

### 25.2. Execution Model and Executor Independence

The execution model MUST describe the nature of the required verification.

The executor type MUST describe the participant performing the verification.

A deterministic calculation performed by an AI agent MUST NOT be reclassified as semantic solely because an AI agent performed it.

A semantic conclusion produced using software assistance MUST NOT be reclassified as deterministic solely because software was involved.

### 25.3. Independent Verification

Independent verification claims MUST identify the relevant independence boundaries.

Independence records MUST distinguish established, partial, not-established, and undetermined independence.

Multiple execution participants MUST NOT independently establish independent verification.

Repeated passes by the same reviewer or agent MUST NOT be represented as separate independent reviewers.

Shared prompts, shared intermediate conclusions, shared execution context, and other material dependencies SHOULD be disclosed where relevant to independence.

### 25.4. Expected Outcome Visibility

Execution records SHOULD identify whether expected outcomes were visible during evaluation.

Visibility of expected outcomes MUST NOT independently establish invalid execution.

Where practicable, independent semantic evaluation SHOULD establish its conclusion before comparison with the expected outcome.

Expected outcome visibility MUST NOT permit unsupported agreement to substitute for actual verification.

### 25.5. Semantic Analysis Records

Semantic execution MUST provide a traceable analysis summary, established conditions, and supported conclusions.

Relevant assumptions and unresolved questions MUST remain identifiable.

ARS MUST NOT require disclosure of private internal model reasoning traces.

Observable analysis, supporting evidence, reproducible calculations, and documented conclusions MUST provide the basis for verification.

### 25.6. AI Execution Boundaries

Model capability, reasoning configuration, token consumption, execution duration, agent count, and tool count MUST NOT independently establish successful execution.

AI-assisted execution MUST satisfy the same governing assertion and evidence requirements as other permitted execution methods.

## 26. Execution Coverage

Execution coverage MUST be calculated against an explicitly identified vector inventory.

Coverage reporting MUST distinguish:

- Required vectors.
- Optional vectors.
- Applicable vectors.
- Passed vectors.
- Failed vectors.
- Inconclusive vectors.
- Blocked vectors.
- Unexecuted vectors.
- Justified non-applicable vectors.

Vector execution coverage MUST remain distinguishable from successful execution coverage.

Neither vector count nor execution percentage MUST independently establish normative completeness.

## 27. Release Integration

Reference vector inventories required for a release MUST be explicitly identifiable.

All applicable mandatory reference vectors MUST satisfy the governing release validation requirements.

A mandatory vector failure MUST NOT be overridden solely by a high overall passing percentage.

Reference vector execution MUST remain bound to compatible governing artifact versions.

Reference test execution MUST NOT substitute for mandatory semantic or governance requirements.

## 28. Lifecycle

Reference vector definitions MUST follow the governing artifact lifecycle policy.

Draft vectors MAY be distributed for development and review.

Candidate vectors MUST be sufficiently defined for their intended validation and approval process.

Active vectors MUST satisfy applicable structural, semantic, dependency, and traceability requirements.

Deprecated vectors MUST remain historically identifiable.

Retired vectors MUST NOT be silently reintroduced as active normative reference vectors.

## 29. Vector Evolution

Published reference vector definitions MUST remain immutable within their governing version context.

Corrections to inputs, expected outcomes, dependencies, or execution semantics MUST remain traceable.

A correction MAY preserve vector identity where the fundamental tested behavior remains unchanged.

A materially different tested requirement MUST receive an independently identifiable vector identity.

Changes MUST identify affected execution contracts and normative requirements.

Historical execution results MUST remain distinguishable from execution results obtained against successor definitions.

## 30. Legacy Vector Migration

Existing draft reference vectors MAY use provisional representations that predate the common reference vector contract.

Such representations MUST remain distinguishable from conforming canonical vector definitions.

Migration MUST preserve:

- Vector identity.
- Intended tested behavior.
- Input semantics.
- Expected outcomes.
- Applicable normative mappings.
- Fixture relationships.
- Relevant historical context.

Migration MUST NOT silently change the intended tested behavior.

Where migration reveals an incorrect or ambiguous expected outcome, the defect MUST be resolved explicitly.

Legacy representation support MUST NOT weaken the canonical structural contract.

## 31. Validation Boundaries

Successful reference vector execution establishes demonstrated behavior for the tested conditions.

It MUST NOT independently establish:

- Exhaustive implementation correctness.
- Complete normative coverage.
- Product security.
- Product requirement satisfaction.
- Security Gate passage for an evaluated product.
- External standards conformance.
- Product certification.
- Production readiness.

Reference test defects MUST remain distinguishable from validation implementation defects and product assessment findings.

## 32. Specification Status

This specification is under development.

The canonical reference vector schema, execution result schema, execution contracts, and migration requirements are subject to validation and approval before active normative publication.