# Product Profiles and Applicability

| Property | Value |
|---|---|
| Specification | Product Profiles and Applicability |
| Status | Draft |

## 1. Purpose

This document defines the product classification and criterion applicability model used by the Auth Review Standard (ARS).

Authentication and identity products may differ significantly in their responsibilities, delivery mechanisms, intended consumers, integration boundaries, and operational environments.

ARS must accommodate these differences without creating product-specific evaluation standards or weakening applicable requirements.

The profile model establishes a consistent foundation for determining which requirements apply to an evaluated product.

It also enables meaningful comparisons between products that share responsibilities while preserving visibility into differences in functional scope.

## 2. Classification Model

ARS classifies evaluated products through three independent classification axes.

| Classification Axis | Purpose |
|---|---|
| Responsibility Profiles | Identify the functional and security responsibilities of the product |
| Delivery Models | Identify how the product is delivered and consumed |
| Operational Contexts | Identify the conditions and environments relevant to its operation |

A product may have multiple responsibility profiles, delivery models, and operational contexts.

These classifications must not be treated as mutually exclusive unless explicitly defined otherwise.

Classification identifies the assessment scope.

Classification does not establish product quality, security, maturity, or suitability.

No classification category must independently provide scoring credit.

## 3. General Principles

### 3.1. Product Independence

Profiles must be defined independently of individual evaluated products.

A profile must describe a recognizable set of responsibilities rather than reproduce the feature organization, architecture, terminology, or implementation model of a particular product.

Profiles must not be created or modified solely to improve or reduce the assessment result of an individual product.

Changes to profile definitions must be documented as revisions to the standard.

### 3.2. Responsibility-Based Classification

Product classification must primarily consider the responsibilities undertaken by the evaluated product.

Relevant classification evidence may include:

- Product purpose.
- Public product descriptions.
- Documented responsibilities.
- Public interfaces and contracts.
- Implemented functionality.
- Supported integration scenarios.
- Security guarantees.
- Operational responsibilities.
- Applicable specification roles.
- Explicit product limitations.

Marketing terminology alone must not determine classification.

The absence of an expected capability must not automatically remove the corresponding responsibility from the assessment scope.

### 3.3. Architecture and Technology Neutrality

Profiles must remain independent of:

- Programming language.
- Runtime environment.
- Application framework.
- Storage technology.
- Token representation.
- Communication protocol.
- Deployment architecture.
- Licensing model.
- Commercial model.
- Organizational structure.

A responsibility may be fulfilled through different mechanisms.

Equivalent mechanisms must be evaluated according to the applicable outcomes and evidence requirements.

Where a responsibility specifically concerns interoperability or conformance with a named specification, the corresponding specification requirements remain applicable.

### 3.4. Classification and Evaluation Independence

Classification determines the requirements against which a product is evaluated.

Evaluation determines whether those requirements are satisfied.

A product may belong to a responsibility profile while failing to satisfy some or all applicable requirements associated with that profile.

Profile membership must not be interpreted as evidence that the corresponding responsibilities are fulfilled correctly.

### 3.5. Multi-Profile Products

A product may undertake multiple responsibilities.

Each applicable responsibility profile must be recorded.

The assessment must evaluate the combined applicable requirements without duplicating criteria shared between profiles.

The number of assigned profiles must not independently increase or decrease the product's score.

### 3.6. Scope Stability

The assessment scope must be established before numerical evaluation.

Scope decisions must be supported by classification evidence and predefined applicability rules.

A profile or applicable requirement must not be removed solely because its evaluation produces an unfavorable result.

Where new evidence requires a classification change, the assessment must document:

- The original classification.
- The newly identified evidence.
- The revised classification.
- The justification for the change.
- The resulting applicability changes.

Scope revisions must remain traceable.

## 4. Assessment Units

### 4.1. Definition

An assessment unit identifies the product, component, service, distribution, or integrated system to which an assessment result applies.

An assessment unit may represent:

- An individual distribution package or implementation component.
- A library.
- A framework.
- A standalone application.
- A deployed service.
- A managed service.
- A product edition.
- A supported product configuration.
- A product and its established functional ecosystem.
- An explicitly defined integrated system.

The assessment unit must be identified before applicability is determined.

### 4.2. Product and Component Boundaries

Products may consist of multiple packages, modules, services, extensions, or infrastructure components.

The assessment must distinguish between:

- The complete product.
- Individual product components.
- Optional product components.
- Officially supported extensions.
- External integrations.
- Independently maintained components.
- Consumer-developed implementations.

Capabilities and guarantees must be attributed to the assessment unit that actually provides them.

A component must not automatically receive credit for functionality provided by another component outside its evaluated scope.

The primary unit for Standard Assessment is the evaluated product at its identified version and edition, including its established functional ecosystem. A repository, package, deployment unit, or ownership boundary is an input to discovery. It defines the assessment unit only when a component-specific assessment is explicitly in scope.

Include a native implementation component, separately distributed package, maintained community integration, third-party integration, or external service when version-specific evidence establishes actual integration, compatibility, functional availability, prerequisites and effective configuration, identifiable maintenance and support status, and responsibility and trust boundaries. Identify the component and delivery model for each credited outcome. Ownership, authorship, implementation language, runtime, distribution mechanism, and component architecture have no independent effect on satisfaction. An extension point, hypothetical integration, or related repository alone cannot establish availability.

Score equivalent Capability outcomes by the same anchors. Evaluate Quality, Experience, and gate obligations against their own properties. For delegated behavior, identify which guarantees are established for the integrated outcome and which responsibilities remain with the product, including trust establishment, validation, enforcement, and failure handling. Provider-wide assurances do not transfer to the product. Apply configuration aggregation to actual compatible combinations and keep mutually exclusive alternatives visible.

### 4.3. Product Editions and Distributions

Where a product provides multiple editions, distributions, or service tiers, the assessment must identify the evaluated edition or distribution.

Capabilities available only in another edition must not automatically be attributed to the evaluated edition.

The assessment must distinguish between:

- Available functionality.
- Optional functionality.
- Commercially restricted functionality.
- Experimentally available functionality.
- Externally supplied functionality.
- Functionality unavailable within the evaluated edition.

Commercial restrictions must be reported where they materially affect capability availability.

Pricing alone must not establish product quality.

### 4.4. Configuration-Specific Assessment

Where product behavior materially differs between supported configurations, the assessment must identify the evaluated configurations.

A configuration-specific assessment must not be represented as a comprehensive assessment of the entire product.

A product-wide assessment must account for materially different supported configurations or explicitly disclose the configurations that remain unevaluated.

Configuration selection must not conceal known security deficiencies or unsupported applicable capabilities.

### 4.5. Integrated System Assessment

An assessment may evaluate multiple products as an integrated system.

The assessment must identify:

- Participating products.
- Product versions.
- Integration mechanisms.
- Responsibility ownership.
- Trust boundaries.
- External dependencies.
- Evaluated configurations.
- Shared and delegated guarantees.

An integrated system result must not automatically be attributed to every participating product.

Individual product results and integrated system results must remain distinguishable.

## 5. Responsibility Profiles

Responsibility profiles identify independently meaningful functional and security responsibilities.

The domain mappings provided in this section are indicative.

Final criterion applicability must be established at the atomic criterion level.

A responsibility profile may activate requirements across multiple technical domains and Product Assessment areas.

### PRF.01 — Identity Management

#### Responsibility

Management of digital identities, their representations, attributes, relationships, organizational structures, and applicable lifecycle operations.

#### Classification Indicators

- Identity creation and registration.
- Identity representation and resolution.
- Identity attribute management.
- Identity lifecycle management.
- Identity organization.
- Identity administration.

#### Primary Domain

Identity.

#### Related Domains

- Authentication.
- Session & Token Management.
- Authorization.
- Infrastructure.

#### Boundaries

Identity Management does not inherently require real-world identity proofing, external identity provisioning, authentication, or authorization.

The profile must evaluate the identity management responsibilities undertaken by the product.

Where identity lifecycle changes affect authentication, sessions, or authorization, the applicable cross-domain guarantees must be evaluated.

### PRF.02 — Identity Proofing

#### Responsibility

Establishment or verification of identity claims through applicable identity evidence, verification processes, enrollment mechanisms, and assurance requirements.

#### Classification Indicators

- Identity evidence collection.
- Identity evidence validation.
- Identity verification.
- Identity assurance establishment.
- Proofing fraud prevention.
- Identity proofing workflows.

#### Primary Domain

Identity.

#### Related Domains

- Authentication.
- Protocols & Federation.
- Infrastructure.

#### Boundaries

Identity Proofing must be distinguished from authentication and identifier ownership verification.

Verification of an email address or telephone number does not automatically establish verification of a real-world identity.

Human identity proofing requirements must not automatically be applied to non-human identity establishment.

Applicable assurance requirements must be derived from the evaluated proofing responsibilities and relevant specifications.

### PRF.03 — Identity Provisioning

#### Responsibility

Establishment, modification, synchronization, and removal of identities or identity-related information across systems.

#### Classification Indicators

- External directory integration.
- Automated identity provisioning.
- Automated identity deprovisioning.
- Identity synchronization.
- Identity reconciliation.
- Attribute mapping.

#### Primary Domain

Identity.

#### Related Domains

- Authorization.
- Protocols & Federation.
- Infrastructure.

#### Boundaries

Identity Provisioning does not inherently require a particular provisioning protocol.

Standardized provisioning interoperability must be evaluated separately where applicable.

The profile must distinguish identity provisioning from federated authentication and delegated authorization.

### PRF.04 — Authentication

#### Responsibility

Verification of authentication claims and establishment of authenticated subject or principal context.

#### Classification Indicators

- Credential verification.
- Authenticator verification.
- Authentication initiation and completion.
- Authentication challenge processing.
- Authentication assurance establishment.
- Authenticator lifecycle responsibilities.
- Authentication recovery and protection.

#### Primary Domain

Authentication.

#### Related Domains

- Identity.
- Session & Token Management.
- Authorization.
- Protocols & Federation.
- Infrastructure.

#### Boundaries

Authentication does not inherently require a particular credential type, authentication method, protocol, or access representation.

The applicable authentication capabilities must be determined according to the product's responsibilities and profile requirements.

A product undertaking authentication responsibilities must not be exempted from applicable authentication protection requirements merely because the corresponding protection mechanisms are absent.

Authentication of a subject must be distinguished from validation of previously issued security material.

A product performing only security material validation does not automatically belong to this profile.

### PRF.05 — Session & Access Continuity

#### Responsibility

Establishment, continuation, management, renewal, restriction, and termination of authenticated or otherwise established access contexts.

#### Classification Indicators

- Access context establishment.
- Session management.
- Access lifetime management.
- Access renewal.
- Persistent access.
- Access termination.
- Access context management.

#### Primary Domain

Session & Token Management.

#### Related Domains

- Authentication.
- Identity.
- Authorization.
- Infrastructure.

#### Boundaries

The profile does not require server-side sessions, refresh tokens, cookies, self-contained tokens, or persistent session storage.

The assessment must evaluate the actual continuity and termination guarantees provided.

The absence of a particular session representation must not automatically exclude applicable access continuity requirements.

### PRF.06 — Security Material Issuance

#### Responsibility

Creation and issuance of security material used to establish, represent, continue, delegate, or communicate access, identity, or authority.

#### Classification Indicators

- Access token issuance.
- Session reference issuance.
- Refresh material issuance.
- Security assertion issuance.
- Signed security material creation.
- Security material exchange.

#### Primary Domains

- Session & Token Management.
- Protocols & Federation, where applicable.

#### Related Domains

- Authentication.
- Authorization.
- Infrastructure.

#### Boundaries

The profile does not require a particular token format, cryptographic representation, issuance protocol, or access model.

Security material issuance must be distinguished from authentication, authorization decision-making, and security material validation.

The generation of generic cryptographic data does not automatically establish security material issuance responsibilities.

The assessment must consider the security purpose and semantics of the issued material.

### PRF.07 — Security Material Validation

#### Responsibility

Resolution, verification, interpretation, and validation of security material used by participating systems or components.

#### Classification Indicators

- Token validation.
- Session reference validation.
- Security assertion validation.
- Issuer and trust verification.
- Intended recipient verification.
- Temporal validity enforcement.
- Security context resolution.

#### Primary Domains

- Session & Token Management.
- Protocols & Federation, where applicable.

#### Related Domains

- Authentication.
- Authorization.
- Infrastructure.

#### Boundaries

The profile does not inherently require security material issuance, identity management, primary authentication, or session management.

Validation must be evaluated according to the security semantics and guarantees of the accepted material.

Parsing or decoding security material must not automatically establish validation capability.

Generic cryptographic signature verification must not automatically establish complete security material validation.

### PRF.08 — Authorization Management

#### Responsibility

Definition, administration, assignment, modification, removal, and inspection of access policies, permissions, entitlements, and related authorization information.

#### Classification Indicators

- Permission management.
- Role or entitlement management.
- Policy administration.
- Access assignment.
- Access review.
- Authorization state management.

#### Primary Domain

Authorization.

#### Related Domains

- Identity.
- Infrastructure.

#### Boundaries

The profile does not require role-based, attribute-based, relationship-based, or any other particular access control model.

Authorization Management must be distinguished from authorization decision evaluation and enforcement.

A product may manage authorization information without directly enforcing the resulting access decisions.

### PRF.09 — Authorization Decision & Enforcement

#### Responsibility

Evaluation of access requirements, production of authorization decisions, enforcement of those decisions, or a defined combination of these responsibilities.

#### Classification Indicators

- Access policy evaluation.
- Permission evaluation.
- Authorization decision generation.
- Resource access enforcement.
- Operation access enforcement.
- Contextual authorization.
- Continuous access evaluation.

#### Primary Domain

Authorization.

#### Related Domains

- Identity.
- Authentication.
- Session & Token Management.
- Infrastructure.

#### Responsibility Roles

| Role | Description |
|---|---|
| Decision | Evaluates authorization requirements and produces decisions |
| Enforcement | Applies authorization decisions at applicable access boundaries |
| Combined | Performs both decision and enforcement responsibilities |

The applicable roles must be recorded.

#### Boundaries

A decision-only component must not automatically receive enforcement credit.

An enforcement-only component must not automatically receive policy evaluation credit.

A product undertaking enforcement responsibilities must be evaluated according to the actual enforcement coverage and guarantees.

Authorization decision generation does not automatically establish effective enforcement.

### PRF.10 — Delegated Authorization

#### Responsibility

Establishment, communication, restriction, and coordination of delegated authority between participating systems or subjects.

#### Classification Indicators

- Cross-system authorization requests.
- Delegated access establishment.
- Authorization approval.
- Authority scope restriction.
- Delegated security material issuance.
- Delegated security material exchange.
- Cross-system actor representation.

#### Primary Domain

Protocols & Federation.

#### Related Domains

- Authorization.
- Session & Token Management.
- Authentication.
- Infrastructure.

#### Responsibility Roles

| Role | Description |
|---|---|
| Authority Provider | Establishes or grants delegated authority |
| Authority Consumer | Obtains or uses delegated authority |
| Protected Resource | Accepts and enforces delegated authority |
| Intermediary | Coordinates or transforms delegated authority between participants |

A product may undertake multiple roles.

#### Boundaries

The profile does not require OAuth or any particular delegated authorization protocol.

Alternative mechanisms may satisfy general delegated authorization requirements where their functional and security equivalence is demonstrated.

Named protocol support and formal specification conformance must be evaluated separately.

Delegated authorization must be distinguished from primary authentication and identity federation.

### PRF.11 — Identity Federation

#### Responsibility

Establishment, communication, acceptance, coordination, or transformation of identity and authentication context across trust boundaries.

#### Classification Indicators

- Identity assertion issuance.
- Identity assertion acceptance.
- External identity provider integration.
- Federated authentication.
- Identity brokering.
- Cross-system single sign-on.
- Federated account linking.
- Cross-system trust establishment.

#### Primary Domain

Protocols & Federation.

#### Related Domains

- Identity.
- Authentication.
- Session & Token Management.
- Authorization.
- Infrastructure.

#### Responsibility Roles

| Role | Description |
|---|---|
| Identity Provider | Establishes and communicates identity or authentication context |
| Relying Party | Accepts and relies on external identity or authentication context |
| Broker | Coordinates or transforms identity context between participating systems |
| Trust Coordinator | Establishes or manages applicable federation trust relationships |
| Holder | Holds and presents identity information within an applicable identity model |

A product may undertake multiple roles.

#### Boundaries

The profile does not require OpenID Connect, SAML, or any particular federation protocol.

The transmission of identity attributes does not automatically establish identity federation.

Federation must be evaluated according to the actual trust relationships, security properties, and participating responsibilities.

Federation interoperability and formal specification conformance must remain distinguishable from general federation outcomes.

### PRF.12 — Security Signal Exchange

#### Responsibility

Publication, reception, coordination, or transformation of security-related signals between participating systems.

#### Classification Indicators

- Security event publication.
- Security event reception.
- Security signal distribution.
- Security event subscription.
- Cross-system security event correlation.
- Security signal brokering.

#### Primary Domain

Protocols & Federation.

#### Related Domains

- Authentication.
- Session & Token Management.
- Authorization.
- Infrastructure.

#### Responsibility Roles

| Role | Description |
|---|---|
| Transmitter | Produces or transmits security signals |
| Receiver | Receives and processes security signals |
| Intermediary | Coordinates or distributes security signals between participants |

A product may undertake multiple roles.

#### Boundaries

The profile does not require a particular event format, delivery mechanism, messaging technology, or security signal specification.

Internal application events must not automatically establish cross-system security signal exchange.

Receiving a security signal does not automatically establish effective access restriction, session invalidation, or authentication risk response.

The resulting security actions must be evaluated through their corresponding technical domains.

## 6. Delivery Models

Delivery models describe how an evaluated product is provided to its consumers.

Delivery models are independent of responsibility profiles.

| ID | Delivery Model | Description |
|---|---|---|
| DLV.01 | Library | Reusable functionality incorporated into another software product |
| DLV.02 | Framework | A structured foundation providing application-level integration and extensibility |
| DLV.03 | SDK | Consumer-side functionality supporting integration with a product or service |
| DLV.04 | Standalone Service | Independently executable software providing defined service interfaces |
| DLV.05 | Managed Service | A service operated by a provider on behalf of its consumers |
| DLV.06 | Extension or Plugin | Functionality extending an existing product or execution environment |
| DLV.07 | Integrated Distribution | Multiple coordinated components delivered as a supported product distribution |

A product may have multiple delivery models.

For example, a product may provide a standalone service together with libraries and client SDKs.

The assessment must identify which delivery models are included within the assessment unit.

### 6.1. Library Responsibilities

A library may delegate hosting, deployment, operational management, and other infrastructure responsibilities to its adopting application.

The assessment must evaluate the library's actual contribution to those responsibilities.

A library must not be penalized for the absence of an independently hosted administration interface where that interface is outside its applicable scope.

The library must nevertheless satisfy applicable security, correctness, integration, and experience requirements.

### 6.2. Framework Responsibilities

A framework may provide coordinated functionality, extension mechanisms, configuration systems, and application integration.

The framework classification must not automatically establish broad functional capability.

Applicable responsibilities must be identified through the corresponding responsibility profiles.

The assessment must consider the guarantees maintained across supported integration and extension scenarios.

### 6.3. SDK Responsibilities

An SDK may provide consumer-side integration, communication, state handling, and interaction mechanisms.

The assessment must distinguish between functionality implemented by the SDK and functionality provided by the external service.

A client SDK must not automatically receive credit for every capability provided by its corresponding server.

Client-side security, integration correctness, and interaction responsibilities remain applicable.

### 6.4. Standalone Service Responsibilities

A standalone service may undertake additional runtime, deployment, communication, administration, and operational responsibilities.

The assessment must determine which responsibilities are implemented by the service and which are delegated to its hosting environment.

Standalone execution must not automatically establish operational readiness or infrastructure reliability.

### 6.5. Managed Service Responsibilities

A managed service may undertake infrastructure and operational responsibilities on behalf of consumers.

The assessment must consider applicable:

- Service availability.
- Operational security.
- Consumer isolation.
- Service lifecycle management.
- Data protection.
- Incident communication.
- Recovery commitments.
- Service configuration.
- Responsibility transparency.

A managed service must not automatically receive credit for guarantees provided by its infrastructure provider unless the corresponding service-level guarantees are demonstrated.

Restricted access to implementation and operational evidence must be recorded as an assessment limitation rather than an automatic product deficiency.

### 6.6. Extension and Plugin Responsibilities

An extension may depend on a host product or execution environment.

The assessment must identify:

- Supported host environments.
- Integration boundaries.
- Extension responsibilities.
- Host-provided guarantees.
- Extension-specific security properties.
- Compatibility limitations.

An extension must not automatically receive credit for functionality supplied exclusively by its host product.

### 6.7. Integrated Distribution Responsibilities

An integrated distribution may provide functionality through multiple coordinated components.

The assessment must evaluate the supported integration as delivered.

The availability of separate components must not automatically establish a complete integrated outcome.

Cross-component compatibility, security, configuration, and responsibility boundaries must be considered.

## 7. Operational Contexts

Operational contexts describe conditions that influence criterion applicability and evaluation requirements.

Operational contexts are grouped into independent context families.

A product may support multiple contexts within each family.

### 7.1. Execution Context

| ID | Context |
|---|---|
| CTX.EXE.01 | Embedded Execution |
| CTX.EXE.02 | Single-Instance Execution |
| CTX.EXE.03 | Multi-Instance Execution |
| CTX.EXE.04 | Distributed Execution |
| CTX.EXE.05 | Geographically Distributed Execution |
| CTX.EXE.06 | Disconnected or Intermittently Connected Execution |

Execution contexts describe operational conditions rather than prescribed architectures.

The use of multiple processes or components does not automatically establish distributed operation guarantees.

### 7.2. Identity Context

| ID | Context |
|---|---|
| CTX.IDN.01 | Human Identity |
| CTX.IDN.02 | Application and Service Identity |
| CTX.IDN.03 | Workload Identity |
| CTX.IDN.04 | Device Identity |
| CTX.IDN.05 | Autonomous Agent Identity |
| CTX.IDN.06 | Mixed Identity Environment |

Identity contexts identify the types of subjects relevant to the assessment.

Human-specific requirements must not automatically be applied to non-human subjects.

Non-human identities must not be treated as exempt from applicable identity, authentication, authorization, or lifecycle requirements.

### 7.3. Consumer Context

| ID | Context |
|---|---|
| CTX.CON.01 | Interactive Human Consumer |
| CTX.CON.02 | Programmatic Consumer |
| CTX.CON.03 | Public Client |
| CTX.CON.04 | Confidential Client |
| CTX.CON.05 | Administrative Consumer |
| CTX.CON.06 | Automated or Autonomous Consumer |

Consumer contexts describe relevant interaction and trust characteristics.

Public and confidential client classifications must be interpreted according to the applicable security model.

A product's terminology must not override the actual ability of a consumer to protect confidential material.

### 7.4. Isolation Context

| ID | Context |
|---|---|
| CTX.ISO.01 | Single Security Domain |
| CTX.ISO.02 | Multiple Security Domains |
| CTX.ISO.03 | Single-Tenant Operation |
| CTX.ISO.04 | Multi-Tenant Operation |
| CTX.ISO.05 | Shared Infrastructure |
| CTX.ISO.06 | Dedicated Infrastructure |

Isolation contexts identify applicable trust, data, resource, and authority boundaries.

The existence of tenant identifiers or separate infrastructure components does not automatically establish effective isolation.

### 7.5. Interaction Context

| ID | Context |
|---|---|
| CTX.INT.01 | Developer Interaction |
| CTX.INT.02 | Administrator Interaction |
| CTX.INT.03 | Operator Interaction |
| CTX.INT.04 | End-User Interaction |
| CTX.INT.05 | Security Practitioner Interaction |
| CTX.INT.06 | Machine-to-Machine Interaction |

Interaction contexts inform applicable Experience and Product Assessment requirements.

The absence of a particular interaction mechanism must not automatically establish poor experience where an equivalent mechanism satisfies the applicable consumer needs.

### 7.6. State Context

| ID | Context |
|---|---|
| CTX.STA.01 | Local Volatile State |
| CTX.STA.02 | Local Persistent State |
| CTX.STA.03 | Shared Persistent State |
| CTX.STA.04 | Distributed or Replicated State |
| CTX.STA.05 | Externally Managed State |
| CTX.STA.06 | Stateless Operation |

State contexts may differ between product components and individual operations.

A product must not be classified as entirely stateless solely because one operation does not require persistent state.

State contexts activate applicable implementation-specific requirements.

They must not remove independently applicable security outcomes.

### 7.7. Operational Requirement Sets

Additional operational requirements may be established through predefined assessment scenarios.

Relevant requirements may concern:

- Workload capacity.
- Availability.
- Recovery objectives.
- Data durability.
- Consistency.
- Geographic distribution.
- Security assurance.
- Privacy.
- Regulatory obligations.
- Interoperability.
- Operational continuity.

These requirements must be expressed as explicit assessment conditions rather than inferred solely from labels such as enterprise, production-ready, cloud-native, or high-security.

The detailed operational requirement sets remain to be defined.

## 8. Profile Assignment

### 8.1. Classification Procedure

The assessment must establish product classification through the following procedure:

1. Identify the assessment unit.
2. Identify the evaluated product version and distribution.
3. Identify the product's intended responsibilities.
4. Examine available classification evidence.
5. Assign applicable responsibility profiles.
6. Assign applicable responsibility roles.
7. Identify applicable delivery models.
8. Identify relevant operational contexts.
9. Identify material responsibility and trust boundaries.
10. Record classification uncertainties and exclusions.
11. Establish the initial criterion applicability scope.

Classification must be completed before numerical aggregation.

### 8.2. Declared Responsibilities

Product declarations may provide evidence of undertaken responsibilities.

Relevant declarations may include:

- Product descriptions.
- Public contracts.
- Supported use cases.
- Integration documentation.
- Security guarantees.
- Operational commitments.
- Specification conformance claims.

A declared responsibility may establish that corresponding requirements are applicable.

It does not establish that those requirements are satisfied.

### 8.3. Demonstrated Responsibilities

Implemented functionality may establish responsibilities not explicitly identified in product descriptions.

A product must not avoid applicable requirements merely by omitting relevant functionality from its marketing or documentation.

Where the product implements or exposes a security-sensitive responsibility, the corresponding applicable Quality requirements must be evaluated.

### 8.4. Incomplete Responsibilities

A product may undertake a responsibility without providing every expected capability.

Incomplete implementation must not automatically remove the responsibility profile.

The assessment must distinguish between:

- A responsibility outside the product scope.
- A responsibility undertaken but incompletely implemented.
- A responsibility delegated through a supported integration.
- A responsibility whose existence cannot be determined.

### 8.5. Responsibility Delegation

Where responsibilities are delegated, the assessment must identify the responsible component or party.

Delegation may be appropriate where responsibility boundaries are explicit and supported.

Delegation must not automatically establish that the corresponding outcome is available.

A product must not receive credit for a delegated outcome unless its contribution and the applicable integrated outcome are demonstrated within the evaluated scope.

### 8.6. Classification Uncertainty

Where evidence is insufficient to establish classification, the assessment must record the uncertainty.

Uncertain classification must not be resolved solely in the manner most favorable or unfavorable to the evaluated product.

The assessment may evaluate alternative scope interpretations where necessary.

Material classification uncertainty must remain visible in the assessment results.

## 9. Criterion Applicability

### 9.1. Definition

Applicability determines whether an atomic criterion must be evaluated within a defined assessment scope.

Applicability is independent of criterion satisfaction.

A criterion may be applicable even when the evaluated product provides no mechanism capable of satisfying it.

### 9.2. Applicability Categories

Each atomic criterion must define its applicability category.

| Category | Description |
|---|---|
| Universal | Applies to every assessment unit within the standard's supported product scope |
| Profile-Based | Applies when specified responsibility profiles or roles are present |
| Delivery-Based | Applies when specified delivery models are present |
| Context-Based | Applies under specified operational contexts |
| Mechanism-Conditional | Applies when a specified mechanism is implemented or accepted |
| Claim-Conditional | Applies when a corresponding product claim or commitment exists |
| Scenario-Based | Applies under a predefined assessment scenario or requirement set |

A criterion may combine multiple applicability categories through explicit conditions.

These categories describe the basis of applicability rather than scoring priority.

### 9.3. Applicability Conditions

Applicability conditions must be explicit, independently defined, and reproducible.

Conditions may reference:

- Responsibility profiles.
- Responsibility roles.
- Delivery models.
- Operational contexts.
- Implemented mechanisms.
- Accepted security material.
- Supported configurations.
- Specification roles.
- Declared guarantees.
- Assessment scenarios.
- External responsibilities.

Conditions must not depend on whether the product successfully satisfies the evaluated requirement.

### 9.4. Applicability Outcomes

The assessment must distinguish between the following applicability outcomes.

| Outcome | Meaning |
|---|---|
| Applicable | The criterion applies within the defined scope |
| Not Applicable | The criterion does not apply within the defined scope |
| Undetermined | Available information is insufficient to establish applicability |

Conditional applicability describes a criterion's rule.

It is not a final applicability outcome.

Where a condition is evaluated, the resulting applicability must be recorded.

An undetermined applicability outcome must not automatically be treated as Not Applicable.

### 9.5. Applicability and Satisfaction Separation

Applicability must be established before criterion satisfaction is determined.

The following combinations illustrate this separation.

| Applicability | Satisfaction | Interpretation |
|---|---|---|
| Applicable | Satisfied | The applicable requirement is demonstrated to be satisfied |
| Applicable | Partially Satisfied | The applicable requirement is demonstrated to be satisfied only in part |
| Applicable | Not Satisfied | The applicable requirement is demonstrated not to be satisfied |
| Applicable | Unknown | Satisfaction cannot be determined from available evidence |
| Not Applicable | Not Evaluated | The requirement is outside the applicable scope |
| Undetermined | Not Determined | Applicability remains unresolved |

Not Applicable must not be treated as successful satisfaction.

Unknown satisfaction must not be used to remove an applicable criterion.

Undetermined applicability must remain distinguishable from unknown satisfaction.

### 9.6. Applicability Justification

Each applicability decision must be traceable to its corresponding rule.

Not Applicable decisions must include a sufficient justification.

The justification must identify the relevant condition, classification, or responsibility boundary.

The following reasons are insufficient on their own:

- The product does not support the feature.
- The product uses a different architecture.
- The product uses different terminology.
- The implementation is difficult to inspect.
- The reviewer could not find relevant code.
- The requirement would reduce the product's score.

### 9.7. Shared Criteria

A criterion may apply through multiple profiles, roles, delivery models, or operational contexts.

A criterion must not receive duplicate scoring weight solely because multiple applicability conditions are satisfied.

The assessment must retain all relevant applicability relationships while evaluating the criterion according to its defined assessment scope.

Where materially different configurations or responsibilities require separate evaluations, the corresponding evaluation instances must remain distinguishable.

## 10. Baseline and Conditional Requirements

### 10.1. Responsibility Baselines

Responsibility baselines identify requirements that apply because a product undertakes a defined responsibility.

These requirements must not depend on the presence of a particular implementation mechanism.

For example, a product undertaking authentication responsibilities may be subject to applicable authentication abuse protection requirements regardless of whether it provides a dedicated rate limiting mechanism.

The required outcome must remain applicable.

### 10.2. Mechanism-Specific Requirements

Mechanism-specific requirements apply when the corresponding mechanism is implemented, accepted, or required by an applicable specification.

For example:

- Password storage requirements apply where passwords are stored or verified through the relevant mechanisms.
- Self-contained token validation requirements apply where such tokens are accepted.
- Cookie-specific protections apply where cookies are used for relevant security-sensitive purposes.
- Distributed coordination requirements apply where operations require distributed coordination.
- Federation assertion requirements apply where federation assertions are processed.

The absence of a mechanism may make its implementation-specific requirements non-applicable.

It must not remove independently applicable outcome-based requirements.

### 10.3. Capability Requirements

Capability requirements must be derived from predefined profiles and assessment scenarios.

An applicable capability may be unsupported.

Unsupported applicable capabilities must remain visible in the Capability assessment.

The absence of a capability must not automatically make its Capability criterion non-applicable.

### 10.4. Quality Requirements

Quality requirements may arise from:

- Undertaken responsibilities.
- Implemented capabilities.
- Required security controls.
- Accepted security material.
- Supported configurations.
- Applicable specifications.
- Declared guarantees.
- Operational requirements.

A missing control required by an applicable Quality criterion must be evaluated as a deficiency.

Implementation-specific Quality requirements for an absent independent capability may be non-applicable.

### 10.5. Experience Requirements

Experience requirements may arise from applicable consumer responsibilities, supported tasks, interaction surfaces, and integration scenarios.

A product must not be required to provide an interaction mechanism outside its applicable scope.

However, the absence of a particular interaction mechanism must not exclude a required consumer outcome where the product undertakes responsibility for that outcome.

### 10.6. Requirement Maturity

Requirement maturity and criterion applicability are distinct properties.

A requirement may represent:

- An established baseline.
- An established additional capability.
- An advanced requirement.
- An emerging requirement.

The maturity of a requirement must not independently determine its applicability.

An advanced requirement may be mandatory within a particular assessment scenario.

An emerging requirement must not automatically become a universal baseline.

The detailed maturity model and its scoring relationship must be defined separately.

## 11. Scope Integrity and Anti-Gaming Rules

### 11.1. Unsupported Capability Exclusion

A product must not improve its assessment by classifying unsupported applicable capabilities as Not Applicable.

Applicability must remain independent of implementation availability.

### 11.2. Selective Configuration Exclusion

A product-wide assessment must not exclude materially relevant supported configurations solely because they contain known deficiencies.

Configuration-specific assessments may be performed where their limited scope is clearly identified.

### 11.3. Artificial Profile Narrowing

A product must not be assigned an artificially narrow profile solely to obtain favorable results.

The assigned profiles must reflect actual undertaken responsibilities.

### 11.4. Artificial Profile Expansion

A product must not be assigned additional responsibility profiles solely because it contains related terminology, generic extension mechanisms, or theoretically compatible components.

Profile assignment must be supported by evidence of actual or declared responsibilities.

### 11.5. Delegation Misattribution

External functionality must not automatically be attributed to the evaluated product.

The assessment must distinguish between product capabilities, supported integrated outcomes, and external responsibilities.

### 11.6. Evidence-Based Scope Manipulation

Limited evidence must not be used to remove potentially applicable requirements without justification.

Where applicability cannot be established, the corresponding uncertainty must remain visible.

### 11.7. Reviewer Consistency

Reviewers must apply equivalent classification and applicability rules to products undertaking equivalent responsibilities.

Material differences in classification must be justified through relevant evidence.

Reviewer familiarity, product ownership, architectural preference, or commercial relationships must not influence applicability decisions.

### 11.8. Standard Revision Integrity

Changes to profile definitions, applicability rules, or operational requirement sets must be versioned.

Changes must be justified independently of their effect on individual product results.

Historical assessment results must retain their original standard and profile versions.

## 12. Product Comparison

### 12.1. Profile-Specific Assessment

A profile-specific assessment evaluates a product against requirements applicable to a defined responsibility profile or combination of profiles.

The result must identify:

- Included profiles.
- Applicable roles.
- Applicable delivery models.
- Relevant operational contexts.
- Applicable criteria.
- Evaluated configurations.
- Evidence coverage.
- Material limitations.

A profile-specific result must not be represented as an assessment of unrelated responsibilities.

### 12.2. Shared-Scope Comparison

Products may be compared through a predefined common assessment scope.

The common scope must be established independently of the products' respective strengths and weaknesses.

The assessment must not define the comparison scope solely as the intersection of capabilities successfully implemented by all compared products.

Unsupported capabilities within the selected comparison scope must remain visible.

Material differences in delivery models, operational conditions, and evidence availability must be disclosed.

### 12.3. Broad Capability Coverage

A product's broader capability coverage may be evaluated against a predefined reference catalog.

Broad capability coverage must remain distinguishable from profile-specific capability satisfaction.

A narrowly scoped product may achieve a strong profile-specific Capability result while providing limited coverage of the broader authentication and identity ecosystem.

Broader coverage must not automatically establish higher implementation quality.

The detailed coverage calculation must be defined by the scoring methodology.

### 12.4. Cross-Profile Comparison

Products with materially different responsibility profiles must not be presented as directly equivalent solely through their overall numerical results.

Cross-profile comparisons must identify:

- Shared responsibilities.
- Distinct responsibilities.
- Differences in applicable requirements.
- Differences in functional breadth.
- Differences in operating conditions.
- Differences in evidence coverage.
- Material comparison limitations.

A higher profile-specific score must not automatically establish superiority outside the corresponding profile.

### 12.5. Common Scenario Comparison

Products may be compared against a predefined use case or operational scenario.

Scenario requirements must be defined independently of the evaluated products.

A scenario may combine requirements from multiple responsibility profiles.

Products unable to satisfy an applicable scenario requirement must not receive an exemption solely because their existing product scope is narrower.

Scenario suitability must remain distinguishable from general product quality.

## 13. Illustrative Applicability Cases

The following examples illustrate the application of the classification and applicability model.

They do not establish final atomic criterion requirements.

### 13.1. Security Material Validation Library

A library that validates previously issued security material may belong to PRF.07 and DLV.01.

Identity registration, primary authentication, account recovery, and identity provisioning requirements may be non-applicable where those responsibilities are not undertaken.

Applicable validation correctness, trust verification, temporal validity, input handling, and integration experience requirements remain applicable.

### 13.2. Authentication Product Without Multi-Factor Authentication

A product undertaking authentication responsibilities remains classified under PRF.04 even if it does not support multi-factor authentication.

Where multi-factor authentication is an applicable Capability requirement, its absence must be recorded as an unsupported capability.

Implementation-specific Quality criteria for absent multi-factor mechanisms may be non-applicable.

Independently applicable authentication assurance and security requirements remain applicable.

### 13.3. Product Using Alternative Security Material

A product may provide access establishment and validation through a representation that differs from a commonly used token format.

Applicable outcome-based requirements remain unchanged.

Requirements specific to an unused token format may be non-applicable.

The alternative representation must still satisfy applicable functional and security properties.

Named format interoperability must not be credited unless demonstrated.

### 13.4. Product Using External Identity Providers

A product may delegate primary authentication to an external identity provider.

The assessment must identify its actual federation, relying party, integration, session, and authorization responsibilities.

The product must not automatically receive credit for all authentication capabilities of the external provider.

An explicitly evaluated integrated system may receive credit for demonstrated combined outcomes.

### 13.5. Decision-Only Authorization Component

An authorization component may evaluate policies and produce decisions without directly enforcing access restrictions.

The component may belong to PRF.09 with the Decision role.

Enforcement-specific requirements may be non-applicable to the component where enforcement is outside its responsibility.

Decision correctness, policy interpretation, integration contracts, and applicable failure behavior remain applicable.

### 13.6. Single-Instance Product

A product may support only single-instance operation.

Distributed mechanism-specific requirements may be non-applicable.

Applicable capability requirements concerning multi-instance or distributed operation must remain visible where required by the selected profile or assessment scenario.

Single-instance correctness and security requirements remain applicable.

### 13.7. Product Without Persistent Security State

A product may avoid persistent security state for some or all operations.

Storage-specific requirements may be non-applicable where no corresponding storage responsibility exists.

Applicable access validity, lifetime, termination, consistency, and security outcomes remain subject to evaluation.

The absence of persistent state must not automatically establish or invalidate those guarantees.

### 13.8. Managed Service with Restricted Implementation Access

A managed service may provide relevant identity and authentication functionality without exposing its implementation.

Applicable responsibilities must still be evaluated.

Behavioral evidence, independent assessments, service documentation, and operational evidence may support evaluation.

Where evidence remains insufficient, the corresponding result must remain Unknown.

Restricted implementation access must not automatically make applicable requirements non-applicable.

## 14. Profile and Applicability Reporting

Every assessment must provide a classification and applicability record.

The record must include:

- Assessment unit.
- Product version.
- Product edition or distribution.
- Responsibility profiles.
- Responsibility roles.
- Delivery models.
- Operational contexts.
- Evaluated configurations.
- External dependencies.
- Responsibility boundaries.
- Classification evidence.
- Applicable assessment scenarios.
- Applicable criteria.
- Non-applicable criteria and justifications.
- Undetermined applicability.
- Material scope limitations.
- Profile and standard versions.

The assessment must identify whether the result represents:

- A component assessment.
- A product-wide assessment.
- A configuration-specific assessment.
- A profile-specific assessment.
- An integrated system assessment.
- A scenario-specific assessment.

Assessment classifications may be combined where appropriate.

The report must not imply broader evaluation coverage than the recorded scope establishes.

## 15. Relationship with Other ARS Specifications

This specification establishes the classification and applicability foundation for ARS.

The evaluation dimensions specification defines the distinction between Capability, Quality, and Experience.

The evidence methodology must define the evidence required to establish classification, applicability, and criterion satisfaction.

The scoring methodology must define:

- Applicable criterion aggregation.
- Treatment of non-applicable criteria.
- Treatment of undetermined applicability.
- Profile-specific scoring.
- Broad capability coverage.
- Shared-scope comparison.
- Scenario-specific scoring.
- Evidence coverage thresholds.
- Overall score eligibility.

Atomic criteria must reference the applicable profiles, roles, delivery models, contexts, mechanisms, and scenarios defined by the standard.

Product Assessment must use the same applicability principles while retaining its independent evaluation structure.

## 16. Profile Governance

Responsibility profiles, delivery models, operational contexts, and applicability rules are versioned components of the standard.

New classifications may be introduced where existing classifications cannot adequately represent independently meaningful responsibilities or operating conditions.

Classification changes must consider:

- General applicability.
- Industry relevance.
- Responsibility overlap.
- Technology neutrality.
- Assessment reproducibility.
- Comparison consistency.
- Compatibility with existing criteria.

Profiles must not be created solely to accommodate a named product.

Deprecated classifications must remain traceable to their historical definitions.

Changes affecting existing assessment results must be documented.

### Profile Registry Dependency Scope

The versioned profile registry MUST provide authoritative definitions for Responsibility Profiles, profile-qualified roles, Delivery Models, and Operational Contexts.

A declared profiles dependency MUST identify the governing version of these definitions.

Separate dependency declarations for Delivery Models and Operational Contexts are not required where they are governed by the same profile registry version.

All structured references MUST preserve their applicable identifier namespaces and scope boundaries.

## 17. Specification Status

This document defines the initial ARS product classification and applicability model.

The responsibility profiles, delivery models, operational contexts, applicability categories, and classification procedures remain subject to independent validation and calibration.

Final profile-specific criterion mappings, baseline requirement sets, operational scenarios, evidence thresholds, and numerical aggregation rules remain to be defined.

The classification model must evolve through documented standard revisions rather than product-specific exceptions.