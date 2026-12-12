# Product Assessment

| Property | Value |
|---|---|
| Assessment ID | PRA |
| Assessment Type | Product-Level |
| Status | Draft |

## 1. Purpose

Product Assessment evaluates the characteristics of an authentication and identity product that affect its overall trustworthiness, adoptability, maintainability, usability, sustainability, and operational confidence.

While technical domain assessments evaluate specific functional capabilities, implementation quality, and experience, Product Assessment considers the product as a whole.

Product Assessment complements the technical evaluation matrix without duplicating domain-specific criteria or replacing technical security verification.

A product with extensive technical capabilities may demonstrate limited product-level maturity.

A product with a narrow functional scope may demonstrate excellent product-level characteristics.

Neither outcome must automatically determine the other.

## 2. Scope

Product Assessment covers:

- Product architecture and design.
- Adoption and integration.
- Product experience.
- Documentation and learning.
- Maintenance and evolution.
- Security governance.
- Verification and assurance.
- Software supply chain security.

The assessment applies to libraries, frameworks, SDKs, standalone products, managed services, identity providers, authorization servers, and other applicable authentication and identity products.

Product-level requirements must be interpreted according to the product's responsibilities, intended consumers, distribution model, operational context, and applicable product profiles.

## 3. Evaluation Principles

### 3.1. Product Independence

Product Assessment must remain independent of:

- Programming language.
- Development framework.
- Runtime environment.
- Architectural pattern.
- Licensing model.
- Commercial model.
- Distribution platform.
- Organization size.
- Development team size.
- Funding model.
- Product age.
- Market position.

These characteristics may provide relevant context but must not independently establish product quality or maturity.

### 3.2. Outcome-Based Assessment

Product-level criteria must primarily describe required outcomes rather than prescribing organizational structures, development methodologies, tools, or implementation patterns.

Different approaches may satisfy equivalent requirements where sufficient evidence demonstrates the required outcomes.

For example:

- Automated verification may be implemented through different testing systems.
- Release integrity may be established through different signing and provenance mechanisms.
- Vulnerability reporting may be supported through different communication channels.
- Product extensibility may be achieved through different architectural mechanisms.
- Compatibility management may follow different versioning policies.

The existence of a particular mechanism must not automatically establish the intended outcome.

The assessment must verify the effectiveness of the mechanism within the applicable product context.

### 3.3. Product Size and Organizational Neutrality

A product must not receive a higher assessment solely because it is developed by a large organization.

A product must not receive a lower assessment solely because it is developed by an individual or a small team.

Formal organizational structures, dedicated security departments, extensive development teams, and commercial support contracts must not be universal requirements.

The assessment must evaluate whether the applicable responsibilities are fulfilled effectively.

Where continuity, support capacity, incident response, or maintenance commitments are relevant, their actual limitations must be evaluated regardless of organization size.

### 3.4. Licensing and Source Availability Neutrality

Open-source, source-available, proprietary, and managed products may satisfy equivalent product-level requirements.

Source availability must not automatically establish implementation quality, security, or maintainability.

Restricted source availability must not automatically establish a product deficiency.

However, source availability and assessment access affect the evidence available to reviewers.

The assessment must distinguish between:

- Verified product characteristics.
- Documented product claims.
- Independently assessed characteristics.
- Characteristics inferred from indirect evidence.
- Characteristics that cannot be sufficiently verified.

Where source code is unavailable, alternative evidence may include independent assessments, reproducible behavioral tests, technical documentation, assurance reports, and other verifiable materials.

Alternative evidence must be evaluated according to its relevance, scope, independence, and reliability.

Evidence limitations must remain visible in the assessment results.

Insufficient evidence must not be converted into either an unsupported positive conclusion or an unsupported negative conclusion.

### 3.5. Popularity and Reputation Independence

The following indicators must not independently determine product-level scores:

- Repository stars.
- Repository forks.
- Download counts.
- Package installation counts.
- Number of contributors.
- Social media activity.
- Market share.
- Customer counts.
- Revenue.
- Brand recognition.
- Product age.
- Number of published releases.

Such information may provide contextual information but must not substitute for criterion-specific evidence.

A widely adopted product may contain significant deficiencies.

A recently introduced or less widely adopted product may demonstrate strong implementation and product-level characteristics.

### 3.6. Security Transparency

The disclosure of a security vulnerability must not automatically reduce a product's assessment merely because the vulnerability became publicly known.

The assessment must consider:

- The affected product versions.
- The severity and impact of the vulnerability.
- The current remediation status.
- The effectiveness of the remediation.
- The handling of affected users.
- The transparency of relevant communications.
- The timeliness of the response.
- Measures addressing the underlying cause.

Unresolved vulnerabilities must be evaluated according to their actual impact and applicability.

Historical vulnerabilities that have been remediated must not be treated as current vulnerabilities unless the underlying deficiency remains present.

The absence of publicly disclosed vulnerabilities must not be interpreted as evidence that a product is free from vulnerabilities.

### 3.7. Current and Planned Characteristics

Product Assessment must distinguish between:

- Currently available characteristics.
- Experimentally available characteristics.
- Documented but unverified characteristics.
- Deprecated characteristics.
- Planned characteristics.
- Discontinued characteristics.

Roadmaps, design proposals, announced integrations, and future development commitments must not receive implemented capability or assurance credit.

Roadmap transparency may be evaluated separately where relevant to maintenance and evolution.

### 3.8. Product Scope and Maturity

Functional breadth, product maturity, and implementation quality are distinct properties.

A narrowly scoped product may demonstrate excellent product-level maturity.

An extensively featured product may demonstrate insufficient maintenance, assurance, or operational readiness.

Development status and version numbering must not automatically establish maturity.

A pre-release product may demonstrate strong verified characteristics while retaining explicit stability limitations.

A product with a stable release designation may still contain significant deficiencies.

### 3.9. Assessment Independence

Product Assessment must remain independent of the technical domain scoring matrix.

Product-level strengths must not compensate for unresolved technical security deficiencies.

Technical capabilities must not automatically compensate for inadequate product-level maintenance, assurance, or governance.

The relationship between Product Assessment and any overall ARS result must be defined by the general scoring methodology.

## 4. Assessment Areas

### PRA.01 — Product Architecture & Design

Evaluates the overall structural integrity, design coherence, maintainability, and adaptability of the product.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PRA.01.01 | Architectural Coherence |
| PRA.01.02 | Responsibility and Component Boundaries |
| PRA.01.03 | Dependency Management and Coupling |
| PRA.01.04 | Public Contract Design |
| PRA.01.05 | Product Extensibility |
| PRA.01.06 | Configuration Architecture |
| PRA.01.07 | Cross-Component Behavioral Consistency |
| PRA.01.08 | Security Architecture Integration |
| PRA.01.09 | Architectural Maintainability |
| PRA.01.10 | Architectural Transparency |

#### Assessment Considerations

The assessment must evaluate whether the product architecture supports its intended responsibilities without introducing unnecessary complexity, inconsistent behavior, or uncontrolled security risks.

The standard does not require:

- Clean Architecture.
- Domain-Driven Design.
- Microservices.
- Modular monoliths.
- Dependency injection.
- Object-oriented programming.
- Functional programming.
- A particular layering strategy.
- A particular design pattern.

Architectural approaches must be evaluated according to their actual consequences.

Relevant characteristics may include:

- Clarity of responsibility ownership.
- Predictability of component interactions.
- Appropriate dependency direction.
- Consistency of public contracts.
- Isolation of security-sensitive responsibilities.
- Ability to modify behavior without unintended consequences.
- Ability to extend the product without weakening required security properties.
- Ability to understand and maintain the implementation.

A large number of modules, abstractions, interfaces, or extension points must not automatically establish architectural quality.

A small or consolidated architecture must not automatically establish insufficient separation of responsibilities.

Extensibility must be evaluated according to the supported customization outcomes and the security guarantees maintained during customization.

The theoretical ability to modify source code must not automatically establish a supported extension mechanism.

Domain-specific architectural correctness belongs to the respective technical domain.

Product-wide architectural coherence belongs to this assessment area.

### PRA.02 — Adoption & Integration

Evaluates the ability of consumers to adopt the product, integrate it into applicable systems, and transition to or from its supported product model.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PRA.02.01 | Product Acquisition and Installation |
| PRA.02.02 | Initial Product Setup |
| PRA.02.03 | Application Integration |
| PRA.02.04 | Existing System Adoption |
| PRA.02.05 | Migration and Transition Support |
| PRA.02.06 | Integration Compatibility |
| PRA.02.07 | Configuration Portability |
| PRA.02.08 | Product Dependency Requirements |
| PRA.02.09 | Product Exit and Data Portability |
| PRA.02.10 | Adoption Constraints and Transparency |

#### Assessment Considerations

Adoption must be evaluated according to the effort and requirements associated with achieving a functional and appropriately secured integration.

Relevant scenarios may include:

- Adoption in a new application.
- Adoption in an existing application.
- Replacement of an existing authentication system.
- Integration with existing identity infrastructure.
- Incremental adoption.
- Migration between supported product configurations.
- Migration away from the product.

The standard does not universally require migration tools, compatibility with every existing identity system, or support for every application platform.

Where migration is supported, the assessment must evaluate the preservation of applicable identity, authentication, authorization, and security properties.

The assessment must distinguish between supported integrations and integrations that are merely theoretically possible.

The availability of an extension mechanism must not automatically establish compatibility with every system that could potentially be integrated through that mechanism.

Product-specific dependencies, licensing conditions, service dependencies, and operational requirements must be disclosed where they materially affect adoption.

Commercial pricing and licensing models must not independently determine product quality.

However, material restrictions affecting access to evaluated capabilities, portability, or continued operation must be reported.

Protocol interoperability belongs to Protocols & Federation.

Infrastructure deployment belongs to Infrastructure.

The overall adoption and integration process belongs to this assessment area.

### PRA.03 — Product Experience

Evaluates the consistency, usability, accessibility, predictability, and effectiveness of product-wide interaction mechanisms.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PRA.03.01 | Public API Consistency |
| PRA.03.02 | Configuration Experience |
| PRA.03.03 | Error Reporting and Diagnostics |
| PRA.03.04 | Discoverability and Predictability |
| PRA.03.05 | Developer Workflow Efficiency |
| PRA.03.06 | Administrative Experience |
| PRA.03.07 | Operational Management Experience |
| PRA.03.08 | Product-Wide Accessibility |
| PRA.03.09 | Localization and Internationalization |
| PRA.03.10 | Misconfiguration Prevention |

#### Assessment Considerations

Product Experience must consider the needs of applicable product consumers, including:

- Application developers.
- Integration developers.
- Administrators.
- Security operators.
- Infrastructure operators.
- End users.

Not every consumer category is applicable to every product.

The standard does not require a graphical interface, command-line interface, software development kit, particular API style, or particular configuration format.

Equivalent interaction mechanisms may satisfy the applicable requirements.

The assessment must consider whether consumers can:

- Discover relevant functionality.
- Understand expected behavior.
- Configure the product correctly.
- Identify and resolve failures.
- Avoid common integration mistakes.
- Perform supported operations efficiently.
- Maintain secure configurations.

A small number of configuration steps must not automatically establish good experience if those steps conceal unsafe defaults or important security decisions.

A large number of configuration options must not automatically establish flexibility or poor experience.

Complexity must be evaluated according to its necessity, clarity, and operational consequences.

Where user interfaces are provided, accessibility requirements must be evaluated according to their applicable scope.

Domain-specific interaction experience belongs to the respective technical domain.

Consistency across the product belongs to this assessment area.

### PRA.04 — Documentation & Learning

Evaluates the availability, correctness, organization, completeness, and practical usefulness of product documentation and learning resources.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PRA.04.01 | Documentation Availability |
| PRA.04.02 | Getting Started Guidance |
| PRA.04.03 | Conceptual and Architectural Documentation |
| PRA.04.04 | Public API and Configuration Reference |
| PRA.04.05 | Integration Examples and Samples |
| PRA.04.06 | Security Configuration Guidance |
| PRA.04.07 | Operational and Troubleshooting Guidance |
| PRA.04.08 | Documentation Accuracy and Version Alignment |
| PRA.04.09 | Documentation Organization and Discoverability |
| PRA.04.10 | Limitations and Responsibility Documentation |

#### Assessment Considerations

Documentation must be evaluated according to its ability to support correct understanding, adoption, configuration, operation, and maintenance.

The standard does not require a dedicated documentation website, particular documentation generator, video tutorials, interactive examples, or specific documentation format.

Documentation may be provided through different mechanisms where those mechanisms satisfy applicable consumer needs.

The assessment must consider:

- Accuracy of technical explanations.
- Alignment with the evaluated product version.
- Completeness of relevant instructions.
- Correctness of examples.
- Visibility of security requirements.
- Clarity of configuration defaults.
- Disclosure of limitations.
- Identification of external responsibilities.
- Discoverability of relevant information.

Documentation volume must not automatically establish documentation quality.

Examples must not receive positive assessment solely because they compile or execute successfully.

Where examples demonstrate security-sensitive functionality, the assessment must consider whether they encourage appropriate security practices.

Documentation describing unavailable functionality must not be treated as evidence that the functionality is implemented.

Documentation must distinguish development configurations from production configurations where their security properties differ.

The existence of accurate documentation describing an insecure behavior must not establish that the behavior itself is acceptable.

Domain-specific configuration and usage guidance may provide evidence for the relevant technical Experience criteria.

Product-wide documentation structure, accuracy management, discoverability, and learning support belong to this assessment area.

### PRA.05 — Maintenance & Evolution

Evaluates the product's ability to remain usable, maintainable, compatible, and appropriately supported throughout its lifecycle.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PRA.05.01 | Maintenance Status |
| PRA.05.02 | Release Management |
| PRA.05.03 | Versioning and Stability Policies |
| PRA.05.04 | Backward Compatibility Management |
| PRA.05.05 | Breaking Change Management |
| PRA.05.06 | Deprecation and End-of-Life Management |
| PRA.05.07 | Upgrade and Migration Guidance |
| PRA.05.08 | Issue Handling and Support Mechanisms |
| PRA.05.09 | Development Continuity and Sustainability |
| PRA.05.10 | Roadmap and Lifecycle Transparency |

#### Assessment Considerations

Maintenance must be evaluated according to the product's lifecycle commitments, actual maintenance behavior, and applicable consumer requirements.

The standard does not require:

- A particular release frequency.
- Semantic Versioning.
- Long-term support releases.
- Commercial support.
- Public issue tracking.
- A public development roadmap.
- A minimum number of maintainers.

Equivalent approaches may satisfy applicable maintenance and lifecycle requirements.

Release frequency must not automatically establish maintenance quality.

A stable product may require infrequent changes.

A frequently updated product may demonstrate instability or inadequate release management.

The assessment must distinguish between:

- Active maintenance.
- Security-only maintenance.
- Limited maintenance.
- Planned end-of-life.
- Unsupported or discontinued operation.
- Maintenance status that cannot be verified.

Backward compatibility must be evaluated according to the product's declared stability commitments and the actual impact of changes.

Breaking changes are not inherently unacceptable.

The assessment must consider whether breaking changes are justified, communicated, appropriately managed, and consistent with applicable compatibility commitments.

Pre-release status must not automatically excuse security deficiencies or misleading compatibility claims.

Development continuity must be evaluated according to actual continuity risks and available mitigation mechanisms.

The number of maintainers must not independently determine the assessment.

Product release policies and lifecycle communication belong to this assessment area.

Technical upgrade execution and infrastructure compatibility belong to Infrastructure.

### PRA.06 — Security Governance

Evaluates the mechanisms and practices through which the product identifies, communicates, manages, and responds to security risks and vulnerabilities.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PRA.06.01 | Security Responsibility Definition |
| PRA.06.02 | Security Policy and Reporting Channels |
| PRA.06.03 | Vulnerability Intake and Triage |
| PRA.06.04 | Vulnerability Assessment and Prioritization |
| PRA.06.05 | Security Remediation Management |
| PRA.06.06 | Coordinated Vulnerability Disclosure |
| PRA.06.07 | Security Advisory and Consumer Communication |
| PRA.06.08 | Security Incident Response |
| PRA.06.09 | Product-Wide Security Monitoring |
| PRA.06.10 | Security Risk and Root Cause Management |

#### Assessment Considerations

Security governance must be evaluated according to the effectiveness of the applicable security responsibilities.

The standard does not require a dedicated security team, public bug bounty program, particular vulnerability tracking platform, or formal organizational security department.

The assessment must consider whether the product provides an appropriate mechanism for:

- Receiving security reports.
- Protecting sensitive vulnerability information.
- Evaluating reported vulnerabilities.
- Determining affected versions and configurations.
- Prioritizing remediation.
- Communicating relevant security information.
- Providing remediation or mitigation.
- Addressing recurring causes of security deficiencies.

The existence of a security policy must not automatically establish effective vulnerability handling.

The existence of a vulnerability reporting channel must not automatically establish that reports receive appropriate responses.

The absence of historical security reports must not automatically establish effective security governance.

Where historical vulnerability handling is evaluated, the assessment must distinguish between observed deficiencies, remediation effectiveness, and improvements introduced after the event.

Response and remediation expectations must be appropriate to the severity, exposure, and operational consequences of the vulnerability.

Where product-wide security monitoring is provided, the assessment must consider the ability to identify and investigate relevant security events without exposing unnecessary sensitive information.

The assessment must distinguish product-level security governance from the security governance of adopting organizations.

Technical security controls belong to their respective domains.

Product-wide security management practices belong to this assessment area.

### PRA.07 — Verification & Assurance

Evaluates the mechanisms used to establish confidence in the correctness, security, reliability, and intended behavior of the product.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PRA.07.01 | Verification Strategy |
| PRA.07.02 | Functional Verification |
| PRA.07.03 | Integration and End-to-End Verification |
| PRA.07.04 | Security Verification |
| PRA.07.05 | Regression Verification |
| PRA.07.06 | Adverse Condition Verification |
| PRA.07.07 | Verification Automation |
| PRA.07.08 | Verification Reproducibility |
| PRA.07.09 | Independent Review and Assurance |
| PRA.07.10 | Verification Coverage and Traceability |

#### Assessment Considerations

Verification must be evaluated according to the confidence established in applicable product requirements and security properties.

The standard does not require a particular testing framework, testing methodology, continuous integration platform, formal verification tool, or minimum number of tests.

Relevant verification approaches may include:

- Unit testing.
- Integration testing.
- End-to-end testing.
- Contract testing.
- Property-based testing.
- Fuzz testing.
- Concurrency testing.
- Failure injection.
- Static analysis.
- Dynamic analysis.
- Formal verification.
- Manual review.
- Penetration testing.
- Independent security assessment.

No particular verification approach must automatically establish sufficient assurance.

The assessment must consider:

- Relevance of the verification to applicable requirements.
- Correctness of expected outcomes.
- Coverage of security-sensitive behavior.
- Coverage of negative and adverse scenarios.
- Ability to detect regressions.
- Reproducibility of verification results.
- Independence of relevant verification activities.
- Known verification limitations.

Test counts, assertion counts, and code coverage percentages must not independently determine assurance quality.

High code coverage must not be interpreted as evidence that security invariants have been adequately verified.

A successful test execution establishes evidence only for the behavior and conditions actually evaluated.

The existence of a test must not automatically establish that the test is correct or that it has been successfully executed.

Independent assessments must be evaluated according to their scope, methodology, date, evaluated version, findings, and remediation status.

Multiple reviews of the same evidence must not automatically be treated as independent verification.

Automated and AI-assisted verification must be evaluated according to its actual effectiveness and limitations.

The use of artificial intelligence must not independently establish higher or lower assurance.

Domain-specific tests provide evidence for the corresponding technical criteria.

Product-wide verification strategy, traceability, and assurance processes belong to this assessment area.

### PRA.08 — Software Supply Chain

Evaluates the protection, integrity, transparency, and traceability of the mechanisms through which the product is developed, built, packaged, distributed, and updated.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PRA.08.01 | Source and Change Integrity |
| PRA.08.02 | Development Environment Protection |
| PRA.08.03 | Dependency Inventory and Transparency |
| PRA.08.04 | Dependency Security Management |
| PRA.08.05 | Build Environment Integrity |
| PRA.08.06 | Build and Release Traceability |
| PRA.08.07 | Artifact Integrity and Authenticity |
| PRA.08.08 | Distribution Channel Security |
| PRA.08.09 | Build Reproducibility and Provenance |
| PRA.08.10 | Supply Chain Compromise Response |

#### Assessment Considerations

Software supply chain security must be evaluated according to the actual development, build, release, distribution, and update mechanisms of the product.

The standard does not universally require:

- A public source repository.
- A particular source control platform.
- A particular continuous integration provider.
- A particular package registry.
- A particular artifact signing mechanism.
- A particular dependency scanning tool.
- A particular Software Bill of Materials format.
- A particular build provenance format.
- A particular supply chain assurance framework.

Alternative mechanisms may satisfy equivalent security requirements where sufficient evidence demonstrates the required properties.

The assessment must consider:

- Protection against unauthorized source changes.
- Protection of development and release credentials.
- Identification of direct and relevant transitive dependencies.
- Handling of vulnerable dependencies.
- Protection of build and release environments.
- Traceability between source and distributed artifacts.
- Verification of artifact authenticity and integrity.
- Protection against unauthorized distribution.
- Detection and handling of supply chain compromise.

A signed artifact must not automatically establish that the artifact was built from the expected source.

Build provenance must not automatically establish that the source code or dependencies are secure.

A reproducible build must not automatically establish that the reproduced artifact is free from vulnerabilities.

A Software Bill of Materials (SBOM) must not automatically establish effective dependency security management.

The absence of reported dependency vulnerabilities must not automatically establish dependency security.

Where external build, hosting, or distribution services are used, the assessment must distinguish their security guarantees from the guarantees established by the product's configuration and use of those services.

Where specific supply chain assurance levels are claimed, the assessment must verify the applicable specification version, track, level, scope, and supporting evidence.

Runtime dependency integration belongs to Infrastructure where applicable.

Development-time dependency management and artifact supply chain security belong to this assessment area.

## 5. Relationship with Technical Domains

Product Assessment must complement rather than duplicate the technical domain assessments.

| Responsibility | Primary Assessment |
|---|---|
| Identity lifecycle correctness | Identity |
| Authentication mechanism correctness | Authentication |
| Session and token security | Session & Token Management |
| Authorization correctness | Authorization |
| Protocol interoperability | Protocols & Federation |
| Infrastructure reliability and deployment security | Infrastructure |
| Domain-specific API and configuration experience | Relevant Technical Domain |
| Product-wide API and configuration consistency | Product Assessment |
| Product-wide architectural coherence | Product Assessment |
| General adoption and migration experience | Product Assessment |
| Product-wide documentation quality | Product Assessment |
| Maintenance and release governance | Product Assessment |
| Vulnerability handling practices | Product Assessment |
| Verification strategy and assurance | Product Assessment |
| Software supply chain security | Product Assessment |

A single piece of evidence may support multiple independently defined requirements.

However, a single product characteristic or deficiency must not automatically receive repeated scoring credit or penalties.

For example, a session revocation test may provide evidence of correct session termination behavior.

The test may also contribute evidence concerning the product's broader verification strategy.

These are distinct evaluation properties.

The successful test must not receive additional Product Assessment credit merely because it has already supported a technical Quality criterion.

Product Assessment must evaluate the broader verification practice through independently defined requirements.

## 6. Applicability

Product-level responsibilities differ between product types, distribution models, and operational environments.

A product is not inherently required to provide:

- A graphical administration interface.
- End-user interfaces.
- A public source repository.
- A public issue tracker.
- Commercial support.
- Formal service-level agreements.
- Dedicated security personnel.
- Public security audit reports.
- Formal certifications.
- Migration tooling.
- Multiple language integrations.
- A dedicated documentation website.
- Reproducible builds.
- A particular release governance model.

Applicability must be determined through predefined product profiles, criterion-specific conditions, and actual product responsibilities.

The absence of a characteristic must not be classified as non-applicable solely because the product does not currently provide it.

Where a product distributes executable artifacts, packages, or updates, the applicable supply chain responsibilities must be evaluated.

Where a product accepts external contributions, the applicable source change and contribution security responsibilities must be evaluated.

Where a product provides user-facing interfaces, applicable usability and accessibility requirements must be evaluated.

Where a product claims a support commitment, certification, assurance level, or compatibility guarantee, the corresponding claim must be evaluated within its defined scope.

## 7. Evidence and Verification

### 7.1. Evidence Sources

Relevant Product Assessment evidence may include:

- Source code.
- Architectural documentation.
- Public API contracts.
- Product documentation.
- Integration examples.
- Product configuration.
- Release artifacts.
- Release notes.
- Compatibility policies.
- Maintenance policies.
- Security policies.
- Vulnerability advisories.
- Issue and change history.
- Verification implementations.
- Verification execution results.
- Independent assessment reports.
- Dependency inventories.
- Build configurations.
- Artifact signatures.
- Build provenance.
- Operational observations.

The existence of an evidence source must not automatically establish its accuracy, completeness, or relevance.

### 7.2. Evidence Freshness

Evidence must be associated with the evaluated product version or an explicitly justified applicable version range.

Historical evidence must not automatically establish current product behavior.

An assessment must distinguish current evidence from historical evidence, planned improvements, and claims that have not been independently verified.

### 7.3. Evidence Accessibility

Assessment access limitations must be recorded explicitly.

Relevant limitations may include:

- Unavailable source code.
- Restricted build infrastructure access.
- Unavailable operational measurements.
- Restricted security reports.
- Inaccessible historical records.
- Unavailable product configurations.
- Inability to execute verification procedures.

The assessment must not assume that inaccessible evidence establishes either compliance or non-compliance.

Evidence coverage and confidence must be reported independently of verified product characteristics.

### 7.4. Claims and Demonstrated Outcomes

The assessment must distinguish between declared practices and demonstrated practices.

Examples include:

- A documented compatibility policy and demonstrated compatibility behavior.
- A documented security policy and demonstrated vulnerability handling.
- A documented verification strategy and executed verification.
- A declared supply chain assurance level and verifiable supporting evidence.
- A documented extension mechanism and demonstrated secure extensibility.

Declared practices may constitute relevant evidence but must not automatically establish their effectiveness.

### 7.5. Reviewer Independence

Reviewers must disclose material relationships with the evaluated product.

Relevant relationships may include:

- Product ownership.
- Product development responsibilities.
- Employment relationships.
- Commercial relationships.
- Sponsorship.
- Participation in the evaluated implementation.
- Other material conflicts of interest.

The same criteria, applicability rules, evidence requirements, and scoring methodology must be applied regardless of the reviewer's relationship with the product.

Reviewers must not modify criteria or scoring expectations to favor or disadvantage a particular evaluated product.

AI-assisted assessments must not treat familiarity with a product as a substitute for current evidence.

### 7.6. Equivalent Practice Verification

Where a product uses an alternative approach to an established practice, the assessment must identify:

1. The required outcome.
2. The applicable security, quality, or experience properties.
3. The relevant reference requirements.
4. The alternative approach.
5. The supporting evidence.
6. The demonstrated equivalence.
7. Material differences and limitations.
8. Residual uncertainty.

An alternative approach must not be rejected solely because it uses different terminology, tooling, organizational structures, or implementation mechanisms.

An alternative approach must not be accepted solely because its intended purpose resembles the referenced practice.

Equivalence must be demonstrated against the applicable requirements.

## 8. Assessment Results

Product Assessment results must remain distinguishable from the technical domain assessment results.

The assessment should provide visibility into:

- Product architecture and design.
- Adoption and integration.
- Product experience.
- Documentation and learning.
- Maintenance and evolution.
- Security governance.
- Verification and assurance.
- Software supply chain security.
- Evidence coverage.
- Assessment limitations.
- Material product-level risks.

The assessment must not represent product-level maturity as proof of technical security.

The assessment must not represent technical capability breadth as proof of product-level maturity.

Product-level scores, aggregation rules, maturity classifications, and their relationship to the overall ARS assessment remain subject to the general scoring methodology.

## 9. Industry References

The following publications and frameworks provide the initial reference foundation for Product Assessment.

Their inclusion does not establish universal applicability or require formal adoption of every referenced framework.

### 9.1. Software Product Quality and Architecture

| Reference | Version / Publication | Relevance |
|---|---|---|
| [ISO/IEC 25010 — Product quality model](https://www.iso.org/standard/78176.html) | 2023, Edition 2 | Software product quality characteristics |
| [NIST SP 800-160 Vol. 1 Rev. 1 — Engineering Trustworthy Secure Systems](https://doi.org/10.6028/NIST.SP.800-160v1r1) | Revision 1, 2022 | Security engineering, architecture, requirements, and assurance |

These references provide product quality and systems engineering concepts.

ARS does not require a particular architecture or directly equate its assessment results with ISO product quality classifications.

### 9.2. Secure Software Development

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-218 — Secure Software Development Framework (SSDF)](https://doi.org/10.6028/NIST.SP.800-218) | Version 1.1, 2022 | Secure development practices |
| [OWASP Software Assurance Maturity Model (SAMM)](https://owaspsamm.org/) | Version 2 model family | Software assurance and security maturity practices |
| [CISA Secure by Design](https://www.cisa.gov/securebydesign) | Maintained guidance | Product security responsibility and secure development |
| [OpenSSF Open Source Project Security Baseline](https://baseline.openssf.org/) | v2026.08.28 | Security practices for open-source projects |

The NIST SSDF defines the following practice groups:

| Identifier | Practice Group |
|---|---|
| PO | Prepare the Organization |
| PS | Protect the Software |
| PW | Produce Well-Secured Software |
| RV | Respond to Vulnerabilities |

These practice groups provide relevant foundations for product-level security governance, verification, maintenance, and software supply chain assessment.

Organizational requirements must be interpreted according to the responsibilities and operating model of the evaluated product.

Open-source-specific requirements must not automatically be generalized into universal requirements for proprietary or managed products.

### 9.3. Product Experience and Accessibility

| Reference | Version / Publication | Relevance |
|---|---|---|
| [W3C Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/TR/WCAG22/) | Version 2.2 | Accessibility of applicable web-based interfaces |
| [ISO/IEC 25010 — Product quality model](https://www.iso.org/standard/78176.html) | 2023 | Interaction-related product quality characteristics |

Accessibility requirements must be mapped according to the interfaces actually provided by the product.

WCAG conformance must not be inferred from an ARS Experience or Product Assessment score.

### 9.4. Maintenance and Compatibility

| Reference | Version / Publication | Relevance |
|---|---|---|
| [Semantic Versioning](https://semver.org/spec/v2.0.0.html) | 2.0.0 | Public API compatibility and versioning conventions |
| [RFC 9745 — The Deprecation HTTP Response Header Field](https://www.rfc-editor.org/info/rfc9745) | 2025 | HTTP resource deprecation communication |
| [RFC 8594 — The Sunset HTTP Header Field](https://www.rfc-editor.org/info/rfc8594) | 2019 | Communication of expected resource unavailability |

These references provide examples of compatibility and lifecycle communication mechanisms.

Semantic Versioning must not be treated as the only acceptable versioning policy.

HTTP-specific lifecycle communication requirements apply only where relevant.

### 9.5. Vulnerability Management and Security Governance

| Reference | Version / Publication | Relevance |
|---|---|---|
| [ISO/IEC 29147 — Vulnerability disclosure](https://www.iso.org/standard/72311.html) | 2018 | Vulnerability disclosure practices |
| [ISO/IEC 30111 — Vulnerability handling processes](https://www.iso.org/standard/69725.html) | 2019 | Vulnerability handling and remediation processes |
| [NIST SP 800-218 — SSDF](https://doi.org/10.6028/NIST.SP.800-218) | Version 1.1, 2022 | Vulnerability response and root cause management |
| [NIST SP 800-61 Rev. 3 — Incident Response Recommendations and Considerations for Cybersecurity Risk Management](https://doi.org/10.6028/NIST.SP.800-61r3) | Revision 3, 2025 | Incident response and cybersecurity risk management |
| [FIRST Common Vulnerability Scoring System (CVSS)](https://www.first.org/cvss/v4.0/) | Version 4.0 | Vulnerability severity assessment |
| [Common Security Advisory Framework (CSAF)](https://docs.oasis-open.org/csaf/csaf/v2.0/csaf-v2.0.html) | Version 2.0, 2022 | Structured security advisory communication |

Vulnerability severity, remediation status, and product-level security governance must remain distinct assessment properties.

CVSS scores must not be directly converted into ARS product scores without an explicitly defined methodology.

Structured advisory formats may provide useful interoperability but must not be treated as the only acceptable means of vulnerability communication.

### 9.6. Verification and Assurance

| Reference | Version / Publication | Relevance |
|---|---|---|
| [OWASP Application Security Verification Standard (ASVS)](https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release) | 5.0.0, 2025 | Application security verification requirements |
| [OWASP Web Security Testing Guide (WSTG)](https://owasp.org/www-project-web-security-testing-guide/v42/) | 4.2 | Web application security testing methodology |
| [OWASP Software Assurance Maturity Model (SAMM)](https://owaspsamm.org/) | Version 2 model family | Verification and software assurance practices |
| [NIST SP 800-160 Vol. 1 Rev. 1](https://doi.org/10.6028/NIST.SP.800-160v1r1) | Revision 1, 2022 | Requirements-based engineering and assurance |
| [NIST SP 800-218](https://doi.org/10.6028/NIST.SP.800-218) | Version 1.1, 2022 | Secure development verification practices |

These references inform verification requirements and evidence expectations.

The existence of a security assessment or testing process must not automatically establish compliance with the referenced publications.

### 9.7. Software Supply Chain Security

| Reference | Version / Publication | Relevance |
|---|---|---|
| [Supply-chain Levels for Software Artifacts (SLSA)](https://slsa.dev/spec/v1.2/) | Version 1.2 | Source and build supply chain assurance |
| [NIST SP 800-218](https://doi.org/10.6028/NIST.SP.800-218) | Version 1.1, 2022 | Secure development and software protection |
| [NIST SP 800-161 Rev. 1 — Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations](https://doi.org/10.6028/NIST.SP.800-161r1) | Revision 1, 2022 | Supply chain risk management |
| [OpenSSF Open Source Project Security Baseline](https://baseline.openssf.org/) | v2026.08.28 | Open-source project security controls |
| [OpenSSF Scorecard](https://scorecard.dev/) | Maintained project | Automated software supply chain security checks |

SLSA assurance levels must be evaluated according to the applicable specification version and track.

An OpenSSF Scorecard result must not be directly treated as an ARS score.

Automated checks may provide evidence but must not substitute for evaluation of the underlying security requirements.

### 9.8. Software Inventory and Attestation

| Reference | Version / Publication | Relevance |
|---|---|---|
| [SPDX Specifications](https://spdx.dev/use/specifications/) | Versioned specifications | Software component and supply chain information |
| [CycloneDX Specification](https://cyclonedx.org/specification/overview/) | Versioned specification | Software and supply chain inventory |
| [in-toto Attestation Framework](https://github.com/in-toto/attestation) | Versioned specification | Verifiable software supply chain attestations |

These specifications provide mechanisms for representing software inventory, provenance, and assurance information.

The assessment must distinguish between the existence of a structured inventory or attestation and the correctness, completeness, and trustworthiness of its contents.

Where conformance with a specific format is claimed, the applicable specification version must be recorded.

### 9.9. Draft and Evolving References

Draft publications and evolving industry guidance may inform future Product Assessment criteria.

Draft requirements must not automatically become established baseline requirements.

The publication status and revision must be recorded when draft material is used.

Requirements independently supported by finalized publications may remain applicable regardless of their inclusion in a draft.

### 9.10. Reference Interpretation

Each atomic Product Assessment criterion must identify:

- Its applicable source references.
- The relevant publication or specification version.
- The applicable section, practice, or control identifier.
- The publication status.
- The nature of the referenced requirement.
- The applicable product responsibilities.
- The required outcome.
- The expected evidence.
- Whether equivalent approaches are permitted.
- Any ARS-specific interpretation or extension.

Industry references must not be applied beyond their intended scope without justification.

Organization-level requirements must not automatically be attributed to individual software products.

Where a referenced publication mandates specific conformance requirements, outcome-based evaluation must not be used to establish formal conformance without satisfying those requirements.

Applicable updates, amendments, errata, and successor publications must be considered during criterion development.

Continuously maintained references must be associated with a specific version, revision, commit, or dated snapshot where reproducibility requires a fixed reference.

ARS does not provide formal certification against the referenced publications.

## 10. Specification Status

This document defines the initial Product Assessment taxonomy, product-level evaluation principles, assessment boundaries, applicability considerations, evidence expectations, and industry reference foundation.

Atomic criteria, scoring anchors, evidence thresholds, maturity classifications, applicability rules, and criterion-level reference mappings remain to be defined.

Product Assessment scoring and its relationship to the overall ARS assessment must be established by the general scoring methodology.

The assessment taxonomy may evolve as additional product models, assurance practices, industry requirements, and evaluation needs are incorporated into the standard.