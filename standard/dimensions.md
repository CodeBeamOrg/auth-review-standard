# Evaluation Dimensions

| Property | Value |
|---|---|
| Specification | Evaluation Dimensions |
| Status | Draft |

## 1. Purpose

This document defines the evaluation dimensions used by the Auth Review Standard (ARS).

ARS evaluates authentication and identity products through three distinct technical evaluation dimensions:

- Capability.
- Quality.
- Experience.

These dimensions describe different properties of an evaluated product.

Their separation enables the assessment to distinguish functional breadth, implementation integrity, and interaction effectiveness without treating any individual property as sufficient evidence of overall product quality.

The evaluation dimensions apply consistently across all technical domains.

## 2. Evaluation Model

| Identifier | Dimension | Primary Question |
|---|---|---|
| C | Capability | What can the product do? |
| Q | Quality | How correctly, securely, and reliably does the product fulfill its responsibilities? |
| E | Experience | How effectively can applicable consumers use the product? |

Each technical domain is evaluated through these three dimensions.

| Domain | Capability | Quality | Experience |
|---|---|---|---|
| Identity | IDN-C | IDN-Q | IDN-E |
| Authentication | ATH-C | ATH-Q | ATH-E |
| Session & Token Management | STM-C | STM-Q | STM-E |
| Authorization | AZN-C | AZN-Q | AZN-E |
| Protocols & Federation | PFD-C | PFD-Q | PFD-E |
| Infrastructure | INF-C | INF-Q | INF-E |

Together, these dimensions form the eighteen-cell technical evaluation matrix.

Product Assessment complements this matrix through independently defined product-level criteria.

Cross-domain assessments provide additional perspectives on existing evaluation results without automatically introducing additional scoring weight.

## 3. General Principles

### 3.1. Dimension Independence

Capability, Quality, and Experience must be evaluated independently.

A positive result in one dimension must not automatically establish a positive result in another dimension.

Similarly, a deficiency in one dimension must not automatically establish a deficiency in another dimension.

Examples include:

- Extensive functionality does not establish secure implementation.
- Secure implementation does not establish extensive functionality.
- Simple configuration does not establish secure behavior.
- Complex configuration does not establish implementation correctness.
- Extensive documentation does not establish functional correctness.
- High performance does not establish security.
- Strong security controls do not establish usability.
- Limited functional scope does not establish poor implementation quality.

Each dimension must be evaluated according to its independently defined requirements and supporting evidence.

### 3.2. Outcome-Based Evaluation

Evaluation criteria must primarily describe required outcomes and observable properties.

Different mechanisms, architectures, technologies, and implementation approaches may satisfy equivalent requirements.

The assessment must evaluate the actual outcome rather than the terminology or implementation mechanism used to achieve it.

Equivalent outcomes must receive equivalent assessments where the applicable requirements and evidence are equivalent.

The standard must not favor a particular product, architecture, programming language, framework, protocol, storage technology, or deployment model without a criterion-specific justification.

### 3.3. Conditional Requirements

Some requirements become applicable only when a corresponding capability, mechanism, configuration, responsibility, or product claim exists.

Conditional requirements must be defined independently of the evaluated product.

The absence of a capability may make implementation-specific requirements non-applicable.

However, the absence of a control required to fulfill an applicable security, correctness, or reliability responsibility must not be classified as non-applicable.

A product must not avoid applicable Quality requirements by omitting the mechanisms necessary to satisfy them.

### 3.4. Independent Criterion Ownership

Each atomic technical criterion must have:

- One primary technical domain.
- One primary evaluation dimension.
- An independently defined evaluation objective.
- Explicit applicability conditions.
- Defined evidence expectations.
- Defined evaluation outcomes.

A criterion may reference related domains, dimensions, requirements, and evidence.

Cross-references must not automatically introduce additional scoring weight.

An evaluation topic may contain multiple atomic criteria belonging to different dimensions.

An evaluation topic is not required to contain criteria in every dimension.

### 3.5. Evidence Independence

Evidence availability and product characteristics must remain distinct.

Insufficient evidence does not establish the absence of a capability.

Insufficient evidence does not establish an implementation deficiency.

Insufficient evidence does not establish poor experience.

Similarly, insufficient evidence must not be interpreted as proof that a requirement is satisfied.

Evidence coverage, confidence, and assessment limitations must remain visible alongside evaluation results.

### 3.6. Scope Independence

A dimension result must be interpreted within its applicable assessment scope.

A high Quality result for a narrowly scoped product must not be interpreted as evidence that the product satisfies requirements outside that scope.

A high Capability result must not be interpreted as evidence that every available capability has been adequately verified.

A high Experience result must not be interpreted as evidence that the product is suitable for every consumer or operational scenario.

Assessment scope, product profile, evaluated configurations, and evidence limitations must accompany dimension results.

## 4. Capability

### 4.1. Definition

Capability evaluates the functional outcomes, supported operations, applicable use cases, integration possibilities, and operational scenarios provided by the evaluated product.

Capability describes what the product enables its consumers to accomplish.

An effective implementation trace can establish the operation from a supported entry point through
the outcome available to its intended consumer. Include the selected integration when it delivers
part of the required operation. Evaluate the functional outcome at the boundary stated by the
Capability criterion.

Capability does not independently establish the security, correctness, reliability, performance, or usability of the corresponding implementation.

### 4.2. Capability Objectives

Capability criteria may evaluate:

- Supported functional outcomes.
- Supported security-related functions.
- Supported identity and authentication scenarios.
- Supported lifecycle operations.
- Supported authorization requirements.
- Supported interoperability mechanisms.
- Supported infrastructure environments.
- Supported operational models.
- Supported integration mechanisms.
- Supported customization outcomes.
- Supported configuration alternatives.
- Supported consumer responsibilities.

Capability requirements must be expressed in terms appropriate to the applicable technical domain and product profile.

### 4.3. Functional Availability

A capability must represent functionality that is available within the evaluated product scope.

The assessment must distinguish between:

- Implemented functionality.
- Supported external integrations.
- Supported extension mechanisms.
- Partially implemented functionality.
- Experimental functionality.
- Deprecated functionality.
- Documented but unverified functionality.
- Planned functionality.
- Unsupported functionality.

Roadmaps, design proposals, and future development commitments must not receive implemented Capability credit.

The existence of a public API, configuration option, interface, endpoint, or documentation entry does not automatically establish that the corresponding capability is operational.

Capability evidence must demonstrate the availability of the required functional outcome.

### 4.4. Functional Completeness

Capability must consider the completeness of the supported functional outcome.

A product may provide only a subset of an applicable capability.

Partial support must be distinguished from complete support and absence of support.

Functional completeness must be determined according to criterion-specific requirements rather than the number of implementation components.

A capability must not receive full credit solely because a related mechanism exists.

For example:

- Token issuance does not automatically establish token renewal capability.
- Identity deletion does not automatically establish identity restoration capability.
- Role assignment does not automatically establish effective permission inspection.
- Authentication initiation does not automatically establish a complete authentication flow.
- Support for multiple execution instances does not automatically establish distributed operation capability.

The assessment must evaluate the actual supported outcome.

### 4.5. Capability Breadth

Capability breadth describes the range of independently meaningful outcomes supported by the product.

The number of implementation mechanisms must not independently determine capability breadth.

Multiple mechanisms providing the same functional outcome must not automatically receive repeated credit.

Distinct mechanisms may represent independently meaningful capabilities where they satisfy different requirements, such as:

- Different interoperability requirements.
- Different consumer accessibility requirements.
- Different deployment environments.
- Different assurance requirements.
- Different operational scenarios.
- Different external system compatibility requirements.

The distinction must be established by predefined criteria rather than by the evaluated product's feature organization.

### 4.6. Capability Equivalence

A capability may be provided through an alternative mechanism that differs from a commonly recognized implementation.

The assessment must identify:

1. The required functional outcome.
2. The applicable functional constraints.
3. The supported operating conditions.
4. The mechanism provided by the product.
5. Evidence demonstrating the required outcome.
6. Material differences and limitations.

Alternative mechanisms must receive equivalent Capability credit where they satisfy equivalent functional requirements.

Functional equivalence must not automatically establish security, reliability, usability, or protocol conformance equivalence.

Where a criterion specifically evaluates interoperability with a named specification, implementation of a different mechanism does not establish that interoperability capability.

### 4.7. Capability Delivery Models

A capability may be provided through different delivery models.

| Delivery Model | Description |
|---|---|
| Native | Functionality implemented directly by the evaluated product |
| Integrated | Functionality available through a supported external integration |
| Extended | Functionality available through an implemented extension included within the evaluated scope |
| Extension-Ready | Functionality not provided directly, but supported by a defined extension mechanism |
| Delegated | Functionality assigned to an external system or adopting application |
| Custom | Functionality requiring an independently developed implementation |
| Unsupported | Functionality not provided within the evaluated scope |

Delivery models describe how functionality is provided.

They do not independently establish capability quality or scoring equivalence.

A supported integration may satisfy a capability requirement where the complete functional outcome is available within the evaluated configuration.

An extension-ready product may receive credit for the extension capability itself.

It must not automatically receive credit for every capability that could theoretically be implemented through that extension mechanism.

Custom functionality must not be attributed to the evaluated product unless the custom implementation is explicitly included within the assessment scope.

Delegated functionality must be attributed to the responsible component or evaluated integrated system.

### 4.8. Capability and External Dependencies

A product may depend on external components to provide an applicable capability.

The assessment must identify:

- Required external components.
- Supported integration mechanisms.
- Configuration requirements.
- Responsibility boundaries.
- Functional dependencies.
- Material limitations.

The existence of an external component capable of providing an outcome does not establish that the evaluated product supports that outcome.

The product's integration and contribution must be demonstrated.

External dependencies must not automatically reduce Capability credit where the required integrated outcome is available.

Dependency-related security, reliability, and experience consequences must be evaluated through the corresponding criteria.

### 4.9. Capability and Implementation Deficiencies

A capability may exist while its implementation contains security, correctness, or reliability deficiencies.

The assessment must distinguish between functional availability and implementation quality.

A security deficiency must not automatically erase evidence that a capability exists.

However, an implementation that cannot achieve the required functional outcome must not receive full Capability credit.

Where a deficiency affects both functional availability and implementation integrity, each affected property may be evaluated independently through its corresponding criteria.

The assessment must explain the distinct consequences rather than applying duplicate penalties for the same property.

### 4.10. Capability and Product Scope

Capability requirements must be derived from independently defined product profiles and criterion applicability rules.

A product must not be evaluated against every possible authentication and identity capability without regard to its responsibilities.

However, a product's current feature set must not independently define the requirements against which its capability breadth is evaluated.

The absence of an applicable capability must remain visible as a capability limitation.

The absence of a non-applicable capability must not reduce the profile-specific Capability assessment.

Profile-specific capability and broader ecosystem coverage must remain distinguishable.

## 5. Quality

### 5.1. Definition

Quality evaluates the correctness, security, reliability, robustness, consistency, and efficiency with which the evaluated product fulfills its applicable technical responsibilities.

Quality describes whether the product's implemented mechanisms and applicable security controls satisfy their required properties under the evaluated conditions.

Quality must be based on demonstrated behavior, implementation evidence, and applicable requirements.

In a Standard Assessment, trace the effective implementation through the decision, state change,
enforcement, or reported result required by the Quality criterion. For overlapping updates, consider
effective version checks, conditional writes, transaction boundaries, conflict handling and the
caller-visible result when they affect the required invariant. A trace may establish that invariant
across material cases without executing a test. Use targeted verification when provider semantics,
deployment behavior or another material condition remains unresolved.

### 5.2. Quality Objectives

Quality criteria may evaluate:

| Property | Evaluation Objective |
|---|---|
| Functional Correctness | Required behavior is implemented correctly |
| Security | Applicable security properties are preserved |
| Reliability | Required behavior remains dependable |
| Integrity | Unauthorized or inconsistent state changes are prevented |
| Robustness | Adverse and unexpected conditions are handled appropriately |
| Consistency | Applicable state and behavioral guarantees are preserved |
| Isolation | Relevant security and resource boundaries are maintained |
| Efficiency | Applicable performance and resource requirements are satisfied |
| Recoverability | Required behavior and security properties can be restored |
| Conformance | Applicable normative specification requirements are satisfied |

These properties are not necessarily mutually exclusive.

Their applicability must be established by the corresponding atomic criteria.

### 5.3. Security Properties

Security-related Quality criteria must evaluate the actual protection provided by the product.

The existence of a security mechanism must not automatically establish its effectiveness.

Examples include:

- Encryption does not automatically establish confidentiality.
- Digital signatures do not automatically establish trustworthy token validation.
- Multi-factor authentication does not automatically establish resistance to authentication bypass.
- Rate limiting does not automatically establish resistance to distributed abuse.
- Transactions do not automatically establish correct state transitions.
- Revocation mechanisms do not automatically establish effective access invalidation.
- Tenant identifiers do not automatically establish tenant isolation.
- Hardware-backed key storage does not automatically establish correct key usage.
- Standardized protocol support does not automatically establish secure protocol implementation.

The assessment must verify the applicable security properties and identify relevant limitations.

### 5.4. Correctness and Security Invariants

Quality criteria must consider the invariants that must remain satisfied during applicable product operations.

An invariant describes a property that must remain valid throughout the relevant operation or lifecycle.

Examples may include:

- An unauthorized subject must not acquire protected authority.
- Invalid authentication material must not establish authenticated access.
- A terminated access context must not be renewed contrary to its applicable termination guarantees.
- An identity lifecycle transition must not violate applicable identity constraints.
- An authorization decision must not permit access contrary to applicable policy.
- A tenant boundary must not be bypassed through alternate execution paths.
- Infrastructure failure must not silently grant otherwise unauthorized authority.

The specific invariants, exceptions, timing constraints, and operating conditions must be defined by the applicable criteria.

Quality must consider the preservation of invariants across related operations rather than evaluating isolated mechanisms exclusively.

### 5.5. Adverse Condition Behavior

Quality must consider applicable adverse conditions.

Relevant conditions may include:

- Invalid input.
- Unexpected operation ordering.
- Concurrent operations.
- Repeated operations.
- Malicious requests.
- Resource exhaustion.
- Dependency failures.
- Network disruption.
- Partial operation completion.
- Stale state.
- Configuration changes.
- Lifecycle transitions.
- Infrastructure recovery.
- Compromise of security-sensitive material.

Successful behavior under normal operating conditions does not automatically establish correct behavior under adverse conditions.

The required adverse condition coverage must be defined according to the product's applicable responsibilities and threat model.

### 5.6. Quality and Missing Capabilities

The absence of an optional or independently evaluated capability must not automatically reduce the Quality assessment of unrelated implemented capabilities.

For example, a product that does not support a particular authentication method must not automatically receive a lower Quality assessment for another authentication method that it implements correctly.

However, a missing mechanism or control must constitute a Quality deficiency where it is necessary to satisfy an applicable security, correctness, reliability, or conformance requirement.

The assessment must distinguish between:

- An unsupported independent capability.
- A missing control required by an implemented capability.
- A missing control required by an applicable baseline responsibility.
- An implemented control that fails to satisfy its requirements.

The absence of an implementation must not be used to avoid evaluation of an independently applicable responsibility.

### 5.7. Quality and Architectural Choices

Quality must be evaluated independently of architectural preference.

The assessment must not assume that a product is more secure, reliable, or correct solely because it uses:

- Stateful processing.
- Stateless processing.
- Self-contained tokens.
- Reference tokens.
- Centralized validation.
- Local validation.
- Distributed infrastructure.
- Relational persistence.
- Non-relational persistence.
- A standardized protocol.
- A proprietary mechanism.
- Hardware-backed cryptography.
- A particular programming language or runtime.

The assessment must identify the guarantees achieved by the selected approach.

Architectural limitations must be evaluated through their observable consequences.

Architecture neutrality must not be used to weaken applicable requirements.

### 5.8. Quality Equivalence

Different mechanisms may satisfy equivalent Quality requirements.

The assessment must identify:

1. The required property.
2. The applicable threat model.
3. The required operating conditions.
4. The implemented mechanism.
5. Relevant dependencies and assumptions.
6. Evidence demonstrating the required property.
7. Adverse condition behavior.
8. Material differences and limitations.
9. Residual uncertainty.

Equivalent Quality credit requires evidence that the relevant properties are satisfied.

A similar intended purpose is not sufficient evidence of equivalence.

Functional equivalence is not sufficient evidence of security equivalence.

Security equivalence in one operating condition does not automatically establish equivalence in other operating conditions.

Where an applicable normative specification mandates particular behavior, equivalent general security outcomes must not be used to establish formal conformance without satisfying the specification requirements.

### 5.9. Quality and Configuration Variants

Products may expose different security, reliability, and performance characteristics across supported configurations.

The assessment must distinguish between:

- Default configurations.
- Recommended production configurations.
- Optional configurations.
- Alternative implementation modes.
- Experimental configurations.
- Legacy configurations.
- Explicitly insecure development configurations.
- Custom configurations.

A secure configuration must not automatically establish that every supported configuration is secure.

An insecure configuration must not automatically establish that every supported configuration is insecure.

Materially different configurations must be evaluated according to their applicable properties.

The assessment must identify the conditions under which each guarantee is established.

Unsafe defaults, misleading configuration guidance, and unsupported security claims must remain visible.

### 5.10. Quality and Performance

Performance and resource efficiency may constitute Quality properties where independently defined requirements exist.

Performance measurements must be interpreted according to the functionality, security controls, workload, and operating conditions evaluated.

A faster mechanism must not automatically receive a higher Quality assessment where it provides materially different guarantees.

A slower mechanism must not automatically receive a higher security assessment merely because it performs additional processing.

The assessment must evaluate the actual properties established by that processing.

Performance comparisons must use equivalent requirements or explicitly disclose material differences.

### 5.11. Quality and Verification

Quality must be established through evidence relevant to the evaluated property.

Relevant evidence may include:

- Source code inspection.
- Behavioral verification.
- Security testing.
- Integration testing.
- Concurrency testing.
- Failure condition testing.
- Formal analysis.
- Operational measurements.
- Independent assessments.

The existence of tests, certifications, audits, or verification tools must not automatically establish Quality.

Evidence must be evaluated according to its relevance, scope, correctness, freshness, and limitations.

The absence of a discovered deficiency must not automatically establish that the evaluated mechanism is free from deficiencies.

### 5.12. Quality and Security Findings

Confirmed security deficiencies must be represented explicitly in the assessment results.

The severity and impact of a security deficiency must not be concealed by high Capability, Experience, or unrelated Quality results.

Security findings must retain their applicable scope, affected configurations, evidence, impact, and remediation status.

The general scoring methodology must define security-related assessment restrictions and critical finding handling.

A numerical Quality result must not be interpreted as an unconditional security guarantee.

## 6. Experience

### 6.1. Definition

Experience evaluates the effectiveness, efficiency, clarity, accessibility, predictability, and usability with which applicable consumers can interact with the product and achieve supported outcomes.

Experience considers the effort required to adopt, configure, integrate, use, administer, operate, and maintain applicable functionality.

Evaluate the contract and workflow available to the applicable actor. An inspected SDK, public API,
example, documentation set, effective default or UI can establish an anchor when it demonstrates the
required task, feedback or next action. Inspect the actual consumer path when the task depends on
implementation behavior. Live interaction is necessary where the property requires observed actor
behavior or other facts that the available evidence cannot establish.

Experience must include the ability to achieve intended security outcomes without unnecessary difficulty or avoidable mistakes.

### 6.2. Consumer Perspectives

Experience may be evaluated from multiple consumer perspectives.

| Perspective | Description |
|---|---|
| Developer Experience | Integration, configuration, customization, and application development |
| Administrator Experience | Identity, access, policy, and security administration |
| Operator Experience | Deployment, monitoring, diagnosis, maintenance, and recovery |
| End-User Experience | Authentication, account interaction, access, and recovery |
| Security Practitioner Experience | Security configuration, investigation, verification, and response |

Not every perspective is applicable to every product or criterion.

Applicable consumer perspectives must be determined according to the product's responsibilities and interaction surfaces.

The assessment must not require a product to provide an interaction surface outside its applicable scope.

### 6.3. Experience Objectives

Experience criteria may evaluate:

- Discoverability.
- Learnability.
- Configuration clarity.
- Integration effort.
- Interaction consistency.
- Behavioral predictability.
- Error comprehensibility.
- Diagnostic usefulness.
- Accessibility.
- Task completion effectiveness.
- Task completion efficiency.
- Customization usability.
- Operational visibility.
- Misconfiguration prevention.
- Recovery usability.
- Security-related interaction clarity.

Experience must be evaluated through applicable consumer tasks rather than through superficial product characteristics.

### 6.4. Experience and Interaction Mechanisms

Different interaction mechanisms may satisfy equivalent Experience requirements.

Examples include:

- Programmatic APIs.
- Configuration files.
- Declarative configuration.
- Graphical interfaces.
- Command-line interfaces.
- Software development kits.
- Administrative endpoints.
- Automation interfaces.
- Interactive workflows.

No interaction mechanism must automatically receive a higher or lower assessment.

The assessment must consider whether the selected mechanism enables the applicable consumers to achieve the required outcomes effectively.

The existence of a graphical interface does not automatically establish good administrative experience.

The existence of a software development kit does not automatically establish good developer experience.

The existence of a concise API does not automatically establish ease of integration.

### 6.5. Experience and Complexity

Complexity must be evaluated according to its necessity, clarity, and consequences.

A product must not receive positive Experience credit solely because it provides:

- Fewer configuration options.
- Fewer lines of integration code.
- Fewer interaction steps.
- Fewer public APIs.
- More automation.
- More customization options.

The assessment must determine whether the interaction model is appropriate to the required outcome.

Necessary complexity must be distinguished from avoidable complexity.

A security-sensitive operation may require additional interaction, configuration, or verification.

Such requirements must not automatically constitute an Experience deficiency.

However, unnecessary repetition, unclear requirements, inconsistent behavior, and avoidable operational effort may constitute Experience deficiencies.

### 6.6. Secure Experience

Experience must consider the ability of consumers to achieve and maintain secure outcomes.

Relevant properties may include:

- Clear security-related configuration.
- Discoverable secure defaults.
- Understandable security warnings.
- Prevention of common configuration errors.
- Explicit identification of insecure configurations.
- Predictable security-related behavior.
- Clear recovery instructions.
- Appropriate handling of sensitive information.
- Understandable authentication and authorization requirements.

A simplified interaction must not receive positive Experience credit solely because it removes necessary security decisions or controls.

An interaction that appears successful while producing an insecure configuration must not be treated as successful task completion for a secure integration scenario.

Security correctness belongs to Quality.

The ability of consumers to achieve and understand secure behavior belongs to Experience.

### 6.7. Experience and Accessibility

Where the product provides applicable user-facing interfaces, Experience must consider accessibility.

Accessibility evaluation may include:

- Keyboard interaction.
- Assistive technology compatibility.
- Understandable instructions.
- Accessible authentication mechanisms.
- Error identification.
- Appropriate alternatives.
- Interaction timing.
- Cognitive accessibility.

Applicable accessibility requirements must be derived from the relevant interface type, product responsibilities, and reference specifications.

A product without user-facing interfaces must not automatically receive a lower Experience assessment for the absence of interface-specific accessibility features.

However, accessibility-related limitations in provided interfaces must remain visible.

### 6.8. Experience and Functional Scope

The absence of a capability must not automatically reduce the Experience assessment of unrelated implemented functionality.

Where a capability is absent, interaction-specific criteria for that capability may be non-applicable.

Where an independently applicable consumer task is supported but difficult to complete, the corresponding Experience requirements remain applicable.

Where an applicable interaction requirement is not fulfilled, the assessment must determine whether the deficiency concerns:

- Functional availability.
- Interaction effectiveness.
- Implementation correctness.
- More than one independently defined property.

For example, the absence of an administrative operation may represent a Capability limitation.

An available administrative operation that is unnecessarily difficult to discover or execute may represent an Experience deficiency.

An administrative operation that executes incorrectly may represent a Quality deficiency.

### 6.9. Experience and Documentation

Documentation may provide evidence for Experience criteria.

Domain-specific documentation must be evaluated according to its contribution to the relevant consumer tasks.

The existence of documentation must not automatically establish that a task can be completed effectively.

The assessment should consider whether instructions are accurate, complete, understandable, and aligned with the evaluated product version.

Product-wide documentation organization, learning resources, and documentation maintenance belong to Product Assessment.

Domain-specific task effectiveness belongs to the corresponding technical Experience criteria.

### 6.10. Experience Verification

Experience must be evaluated through evidence appropriate to the applicable consumer task.

Use a structured walkthrough when product guidance, interfaces, configuration contracts, examples, and implementation establish the interaction outcome. Record the intended actor and expected competence, starting state and prerequisites, allowed supported resources, representative tasks and variants, expected completion and relevant unsuccessful outcomes, and evidence for each material step and feedback signal. Attribute a failure to the product only when it persists with the declared prerequisites and permitted resources. Missing review access is an evidence limitation. Identify inspected and executed walkthroughs explicitly. Use targeted execution when inspection cannot establish a material step or feedback signal. Inspected walkthroughs establish evidence about the interaction contract; observed consumer behavior requires actual observations.

Use Binary anchors for minimum usable outcomes such as completing a task and interpreting its result. Use intermediate anchors only when independently observable levels measure meaningfully different interaction outcomes. Capability existence and correctness of an internal control do not establish that the actor can operate or interpret the supported workflow.

Relevant evidence may include:

- Public API inspection.
- Configuration inspection.
- Integration exercises.
- Administrative task execution.
- Operational task execution.
- Usability evaluation.
- Accessibility evaluation.
- Error and recovery scenario evaluation.
- Documentation-guided task execution.
- Reproducible consumer workflows.

Subjective preference must not substitute for criterion-specific evidence.

Where measurements are used, the assessment must identify the task, starting conditions, required outcome, consumer perspective, and relevant prerequisites.

Reviewer familiarity with a product or technology must not automatically establish that the product is easy to use.

The assessment must distinguish between prior expertise requirements and unnecessary product-specific complexity.

## 7. Cross-Dimension Relationships

### 7.1. Independent Properties

A single product mechanism may expose multiple independently assessable properties.

For example, an access invalidation mechanism may be evaluated through:

| Dimension | Property |
|---|---|
| Capability | Availability of access invalidation operations |
| Quality | Effectiveness and correctness of access invalidation |
| Experience | Ease of configuring and executing access invalidation |

These properties may receive different assessment results.

The existence of an access invalidation operation does not establish that invalidation is effective.

Effective invalidation does not establish that the operation is easy to use.

### 7.2. Missing Functionality

Where an independently applicable capability is unsupported:

- The Capability result must reflect the unsupported functionality.
- Implementation-specific Quality criteria may be non-applicable.
- Interaction-specific Experience criteria may be non-applicable.
- Independently applicable security and correctness requirements remain applicable.

The absence of functionality must not automatically create deficiencies in all three dimensions.

The assessment must also prevent unsupported functionality from artificially improving Quality or Experience through inappropriate exclusion of applicable requirements.

### 7.3. Defective Functionality

Where functionality exists but contains a deficiency, the assessment must identify the affected properties.

A deficiency may affect:

- Functional availability.
- Functional completeness.
- Security.
- Correctness.
- Reliability.
- Interaction effectiveness.
- Multiple independently defined properties.

A single deficiency may legitimately affect more than one dimension where it causes distinct requirement failures.

The assessment must document those distinct failures.

Repeated penalties for the same evaluation property must be avoided.

### 7.4. Security Controls as Capabilities

A security control may represent an independently meaningful capability.

Examples include:

- Authentication rate limiting.
- Credential revocation.
- Session invalidation.
- Multi-factor authentication.
- Cryptographic key rotation.
- Security event integration.

The availability of a security control may be evaluated through Capability.

The effectiveness of the control must be evaluated through Quality.

The usability of the control may be evaluated through Experience.

Where the control is required to satisfy an independently applicable security requirement, its absence must also be reflected in the corresponding Quality assessment.

This distinction must not be used to apply repeated scoring penalties to the same requirement.

### 7.5. Secure Defaults

Secure defaults may affect different evaluation properties.

The assessment must distinguish between:

- Availability of supported secure configuration options.
- Security properties of the default configuration.
- Ability of consumers to identify and apply appropriate configurations.

The availability of a secure configuration does not automatically establish secure default behavior.

The existence of secure defaults does not automatically establish that alternative configurations are safe.

A clear warning does not automatically make an insecure default acceptable.

### 7.6. External Integrations

External integrations may affect each dimension differently.

| Dimension | Evaluation Focus |
|---|---|
| Capability | Availability of the integrated functional outcome |
| Quality | Correctness and security of the integration and its applicable guarantees |
| Experience | Effort and clarity of configuring, using, and maintaining the integration |

The use of external dependencies must not independently increase or decrease dimension results.

Their actual functional, security, reliability, and interaction consequences must be evaluated.

### 7.7. Standards and Equivalent Mechanisms

Support for a named specification and satisfaction of its underlying objectives are distinct properties.

A product may achieve a general functional or security outcome without implementing a particular standardized protocol.

Such a product may receive credit for the demonstrated outcome.

It must not receive credit for named protocol support or formal specification conformance unless the corresponding requirements are satisfied.

The assessment must distinguish between:

- Functional equivalence.
- Security equivalence.
- Reliability equivalence.
- Experience equivalence.
- Interoperability.
- Normative specification conformance.

Equivalence in one property must not automatically establish equivalence in another property.

## 8. Applicability and Evaluation States

### 8.1. Applicability

Applicability determines whether a criterion must be evaluated within the defined assessment scope.

Applicability must be determined independently of whether the product satisfies the criterion.

The assessment must distinguish between:

- Applicable requirements.
- Conditionally applicable requirements.
- Non-applicable requirements.
- Requirements whose applicability cannot yet be determined.

A criterion must not be excluded solely because the product cannot satisfy it.

The detailed applicability model is defined separately by the ARS product profile and applicability methodology.

### 8.2. Evaluation Outcomes

Evaluation outcomes must distinguish demonstrated satisfaction, partial satisfaction, demonstrated deficiencies, and unresolved evaluation uncertainty.

The following conceptual outcomes apply across the evaluation dimensions:

| Outcome | Meaning |
|---|---|
| Satisfied | The applicable requirement is demonstrated to be satisfied |
| Partially Satisfied | The applicable requirement is demonstrated to be satisfied only in part |
| Not Satisfied | The applicable requirement is demonstrated not to be satisfied |
| Unknown | Available evidence is insufficient to determine satisfaction |
| Not Applicable | The requirement does not apply within the defined scope |

These outcomes describe criterion evaluation results rather than numerical scores.

Criterion-specific scoring anchors and evidence thresholds must determine their numerical interpretation.

Unknown and Not Applicable must remain distinct.

Unknown must not automatically receive full credit or zero credit.

Not Applicable must not be interpreted as a successfully satisfied requirement.

### 8.3. Evaluation Outcome Examples

| Scenario | Capability | Quality | Experience |
|---|---|---|---|
| An optional capability is unsupported | Not Satisfied, if applicable | Not Applicable to absent implementation | Not Applicable to absent interaction |
| A capability is available but insecure | Evaluated functional availability | Applicable security deficiency | Independently evaluated |
| A capability is available but incomplete | Partial or insufficient satisfaction | Independently evaluated | Independently evaluated |
| A required security control is missing | Evaluated if independently applicable | Not Satisfied | Independently evaluated |
| A secure capability is difficult to configure | Evaluated functional availability | Evaluated security properties | Applicable experience deficiency |
| A capability is claimed but cannot be verified | Unknown where evidence is insufficient | Unknown where evidence is insufficient | Independently evaluated |
| An alternative mechanism satisfies the required outcome | Equivalent functional assessment | Independently verified properties | Independently evaluated |

These examples illustrate dimension independence.

They do not override criterion-specific applicability rules, evidence requirements, or scoring anchors.

## 9. Product Assessment Relationship

Product Assessment evaluates product-level characteristics outside the primary technical evaluation matrix.

Relevant areas include:

- Product architecture and design.
- Adoption and integration.
- Product-wide experience.
- Documentation and learning.
- Maintenance and evolution.
- Security governance.
- Verification and assurance.
- Software supply chain security.

The technical dimensions must not be applied mechanically to every Product Assessment criterion.

Product Assessment may use independently defined evaluation structures appropriate to its responsibilities.

Domain-specific correctness, security, functionality, and interaction effectiveness must remain within their corresponding technical criteria.

Product-wide practices and characteristics must remain within their corresponding Product Assessment criteria.

A product-level strength must not conceal a technical deficiency.

A technical strength must not conceal a product-level deficiency.

The relationship between technical dimension results, Product Assessment results, and any overall ARS result must be defined by the scoring methodology.

## 10. Cross-Domain Assessment Relationship

Cross-domain assessments provide additional perspectives on existing technical and product-level evaluation results.

Examples may include:

- Security posture.
- Standards alignment.
- Privacy protection.
- Enterprise readiness.
- Zero trust readiness.
- Operational resilience.
- Future readiness.

Cross-domain assessments may select and interpret relevant criteria from multiple domains and dimensions.

The inclusion of a criterion in a cross-domain assessment must not automatically increase its contribution to the overall ARS score.

Cross-domain assessments must retain traceability to their underlying criteria and evidence.

A cross-domain assessment must not establish formal certification or compliance solely through aggregated ARS results.

## 11. Reporting Requirements

Technical evaluation results must preserve the distinction between Capability, Quality, and Experience.

Reports must identify:

- Evaluated product and version.
- Applicable product profiles.
- Assessment scope.
- Evaluated configurations.
- Applicable criteria.
- Dimension-specific results.
- Evidence coverage.
- Material findings.
- Unresolved uncertainty.
- Unsupported applicable capabilities.
- Applicable requirements that are not satisfied.
- Non-applicable requirements.
- Assessment limitations.

Dimension results must not be presented without sufficient context to interpret their scope.

A high result based on a limited set of applicable or verified criteria must not be represented as comprehensive product excellence.

Product comparisons must disclose material differences in scope, applicability, evidence coverage, evaluated configurations, and standard versions.

An overall numerical result must not replace the underlying dimension results.

Confirmed critical security deficiencies must remain visible regardless of aggregated numerical results.

## 12. Scoring Relationship

This document defines the conceptual meaning and evaluation boundaries of the three technical dimensions.

It does not establish:

- Numerical scoring scales.
- Criterion weights.
- Domain weights.
- Dimension weights.
- Aggregation formulas.
- Evidence coverage thresholds.
- Confidence thresholds.
- Security-related score restrictions.
- Overall score eligibility.
- Product Assessment weights.
- Maturity classifications.

These properties must be defined by the general ARS scoring and evidence methodologies.

The scoring methodology must preserve dimension independence, applicability correctness, evidence transparency, and resistance to duplicate scoring.

## 13. Specification Status

This document defines the initial ARS technical evaluation dimensions and their relationships.

Atomic criteria, product profiles, applicability rules, evidence thresholds, numerical scoring anchors, aggregation methods, and security-related assessment restrictions remain to be defined.

The evaluation dimensions may evolve through documented standard revisions and independent assessment calibration.