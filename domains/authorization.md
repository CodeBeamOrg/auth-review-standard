# Authorization

| Property | Value |
|---|---|
| Domain ID | AZN |
| Domain Group | Core |
| Status | Draft |

See the [Draft criterion catalogs and coverage inventory](../criteria/authorization/coverage.md), [scope scenarios](../scenarios/authorization.yaml), and [Security Gates](../security-gates/authorization.yaml).

## 1. Purpose

The Authorization domain evaluates a product's capabilities, implementation quality, and experience related to determining, managing, enforcing, and continuously evaluating access rights.

Authorization determines whether a subject is permitted to perform an action on a resource under applicable policies and conditions.

The domain applies to human and non-human subjects, including individuals, services, machines, workloads, devices, and software agents.

The domain evaluates access control outcomes rather than prescribing particular access control models, policy languages, decision architectures, or enforcement mechanisms.

## 2. Scope

The Authorization domain covers:

- Access control models and expressiveness.
- Policy and entitlement management.
- Access decision-making and enforcement.
- Delegation and privileged access.
- Contextual authorization.
- Continuous access evaluation.

The domain distinguishes authorization from identity representation, authentication, access material validation, and standardized authorization protocol processing.

Authentication establishes confidence in a claimed identity. Authorization determines what a subject is permitted to do.

A successfully authenticated subject must not automatically be considered authorized to access a resource or perform an operation.

Authorization may also apply to anonymous subjects where public or unauthenticated access is explicitly permitted.

## 3. Architecture-Neutral Evaluation

### 3.1. Outcome-Based Access Control

Authorization criteria must primarily evaluate the access control requirements and security outcomes achieved by the product.

A particular access control model must not be required unless that model is explicitly part of the capability being evaluated or is mandated by an applicable specification.

Different implementation approaches may satisfy equivalent access control requirements.

Examples of access control approaches include:

- Role-Based Access Control (RBAC).
- Attribute-Based Access Control (ABAC).
- Relationship-Based Access Control (ReBAC).
- Discretionary Access Control (DAC).
- Mandatory Access Control (MAC).
- Access Control Lists (ACLs).
- Capability-based access control.
- Rule-based access control.
- Policy-based authorization.
- Combined or application-specific access control models.

These approaches are not necessarily mutually exclusive.

The number of supported access control models must not, by itself, determine the capability assessment.

### 3.2. Expressiveness and Effectiveness

Access control expressiveness and enforcement effectiveness must be evaluated independently.

Expressiveness determines which access requirements can be represented.

Effectiveness determines whether the represented requirements are correctly enforced.

A product supporting a limited set of access control requirements may implement those requirements with high quality.

A product supporting extensive access control requirements may nevertheless contain incorrect or insecure enforcement mechanisms.

The evaluation must distinguish between:

- Requirements that cannot be represented.
- Requirements that can be represented but are incorrectly evaluated.
- Requirements that are correctly evaluated but incorrectly enforced.
- Requirements that are supported and correctly enforced.

These outcomes must not be treated as equivalent.

### 3.3. Decision and Enforcement Architecture

Authorization may be implemented through centralized, decentralized, embedded, distributed, or combined architectures.

Policy administration, decision-making, information retrieval, and enforcement may be performed by separate components or within the same component.

The standard does not require separate policy decision points, policy enforcement points, policy information points, or policy administration points.

The evaluation must assess whether the applicable responsibilities are correctly fulfilled, regardless of their architectural representation.

A centralized architecture must not automatically receive a higher quality assessment than an embedded or decentralized architecture.

### 3.4. Security Invariants

Architectural neutrality does not remove applicable authorization security requirements.

Applicable security properties may include:

- Prevention of unauthorized access.
- Enforcement of least privilege.
- Secure handling of missing or invalid authorization information.
- Protection against horizontal and vertical privilege escalation.
- Resource and tenant isolation.
- Consistent policy enforcement.
- Protection against unauthorized policy modification.
- Prevention of unauthorized delegation.
- Correct enforcement of access restrictions after relevant state changes.
- Prevention of authorization bypass through alternate execution paths.

The evaluation must determine whether these properties hold under the applicable threat model and operating conditions.

### 3.5. Authorization Responsibility

Products may provide complete authorization systems, decision services, enforcement middleware, policy libraries, integration mechanisms, or combinations of these responsibilities.

The assessment must distinguish between:

- Authorization requirements expressed by the deploying application.
- Authorization decisions produced by the evaluated product.
- Authorization decisions enforced by the evaluated product.
- Enforcement delegated to external components.
- Security responsibilities explicitly assigned to the adopting application.

A decision service must not be penalized solely for not directly enforcing decisions where enforcement is outside its defined responsibilities.

However, the assessment must not attribute enforcement guarantees to a product that only provides authorization decisions.

### 3.6. Capability and Quality Independence

Capability evaluates the access control requirements, management operations, decision mechanisms, and enforcement scenarios supported by the product.

Quality evaluates whether supported authorization responsibilities are fulfilled securely, correctly, and reliably.

Experience evaluates how effectively authorization capabilities can be understood, configured, integrated, operated, and used.

The absence of an advanced access control capability must not automatically reduce the quality assessment of unrelated implemented capabilities.

The absence of a security control required for an implemented authorization capability constitutes a quality deficiency rather than a non-applicable requirement.

## 4. Subdomains

### AZN.01 — Access Control Models

Evaluates the ability of a product to represent access requirements and express relationships between subjects, resources, actions, and applicable conditions.

#### Evaluation Topics

| ID | Topic |
|---|---|
| AZN.01.01 | Subject and Principal Representation |
| AZN.01.02 | Resource and Action Representation |
| AZN.01.03 | Permission and Entitlement Representation |
| AZN.01.04 | Reusable Permission Grouping |
| AZN.01.05 | Attribute-Based Access Requirements |
| AZN.01.06 | Relationship-Based Access Requirements |
| AZN.01.07 | Ownership and Discretionary Access |
| AZN.01.08 | Classification and Mandatory Access |
| AZN.01.09 | Hierarchical and Inherited Access |
| AZN.01.10 | Resource and Operation Granularity |
| AZN.01.11 | Access Rule Composition |
| AZN.01.12 | Access Model Extensibility |

#### Evaluation Dimensions

- **Capability:** Supported access requirements, permission representations, resource granularity, rule composition, inheritance, and extension mechanisms.
- **Quality:** Semantic correctness, consistency, unambiguous interpretation, isolation, and resistance to unintended privilege expansion.
- **Experience:** Ease of representing access requirements, understanding permission relationships, extending access models, and maintaining access rules.

Access control capabilities must be evaluated according to the requirements they can express.

A product does not need to expose a mechanism explicitly named RBAC, ABAC, or ReBAC to satisfy an equivalent outcome-based criterion.

The use of a recognized access control model does not, by itself, demonstrate that its security properties are correctly implemented.

Support for multiple models must receive additional capability credit only where those models enable distinct access control outcomes.

Identity group membership belongs to the Identity domain. The interpretation of that membership as an access entitlement belongs to the Authorization domain.

### AZN.02 — Policy & Entitlement Management

Evaluates the creation, modification, assignment, removal, governance, and maintenance of access rules and entitlements.

#### Evaluation Topics

| ID | Topic |
|---|---|
| AZN.02.01 | Policy Definition and Management |
| AZN.02.02 | Permission and Entitlement Assignment |
| AZN.02.03 | Permission and Entitlement Removal |
| AZN.02.04 | Role and Permission Group Management |
| AZN.02.05 | Policy Composition and Reuse |
| AZN.02.06 | Policy Conflict and Precedence Management |
| AZN.02.07 | Policy Validation and Consistency |
| AZN.02.08 | Policy Change and Version Management |
| AZN.02.09 | Effective Permission Inspection |
| AZN.02.10 | Access Review and Certification |
| AZN.02.11 | Separation of Duties |
| AZN.02.12 | Policy Administration and Governance |
| AZN.02.13 | Policy and Entitlement Change History |

#### Evaluation Dimensions

- **Capability:** Supported policy operations, entitlement management, policy composition, governance controls, access review, and change management.
- **Quality:** Policy integrity, valid state transitions, conflict resolution correctness, administrative access protection, consistency, and prevention of unauthorized entitlement changes.
- **Experience:** Ease of defining, assigning, reviewing, modifying, troubleshooting, and maintaining access policies.

Authorization policies may be represented through source code, configuration, declarative rules, stored data, external policy services, or other suitable mechanisms.

No particular policy representation or management interface is universally required.

Policy management capabilities must be evaluated according to the supported product responsibilities.

Policy composition and inheritance must not produce unintended access rights.

Where multiple rules apply, their combination and precedence semantics must be sufficiently defined to permit reliable evaluation.

Policy modification must be subject to appropriate authorization controls.

The ability to define a policy must be distinguished from the ability to correctly evaluate and enforce that policy.

### AZN.03 — Access Decision & Enforcement

Evaluates how authorization decisions are produced, communicated, and enforced at applicable security boundaries.

#### Evaluation Topics

| ID | Topic |
|---|---|
| AZN.03.01 | Authorization Decision Evaluation |
| AZN.03.02 | Authorization Decision Semantics |
| AZN.03.03 | Trusted Enforcement |
| AZN.03.04 | Enforcement Coverage |
| AZN.03.05 | Function and Operation-Level Authorization |
| AZN.03.06 | Object and Resource-Level Authorization |
| AZN.03.07 | Field and Property-Level Authorization |
| AZN.03.08 | Collection and Query-Level Authorization |
| AZN.03.09 | Subject and Resource Isolation |
| AZN.03.10 | Tenant Boundary Enforcement |
| AZN.03.11 | Privilege Escalation Prevention |
| AZN.03.12 | Authorization Bypass Prevention |
| AZN.03.13 | Decision Consistency and Concurrency |
| AZN.03.14 | Authorization Failure and Dependency Handling |
| AZN.03.15 | Decision Traceability and Explainability |
| AZN.03.16 | Decision Performance and Efficiency |

#### Evaluation Dimensions

- **Capability:** Supported decision mechanisms, enforcement scopes, resource granularity, isolation controls, decision information, and integration mechanisms.
- **Quality:** Decision correctness, enforcement completeness, trusted execution, consistency, resistance to bypass, secure failure behavior, and prevention of unauthorized access.
- **Experience:** Ease of integrating authorization checks, understanding decisions, diagnosing denied access, and verifying enforcement behavior.

Authorization decisions must be evaluated against the applicable subject, resource, action, policy, and security context.

The existence of an authorization check must not be treated as proof of correct authorization.

Enforcement must occur at a security boundary appropriate to the threat model.

Controls that can be bypassed or manipulated by an untrusted subject must not be treated as sufficient enforcement.

Client-side visibility controls may improve user experience but must not be considered equivalent to trusted authorization enforcement.

Authorization must be evaluated across all applicable execution paths, including alternative interfaces, bulk operations, indirect resource access, and background processing.

The evaluation must consider whether authorization decisions remain valid when relevant state changes between decision-making and execution.

No specific concurrency control mechanism is required, provided that applicable authorization invariants are preserved.

Missing, invalid, indeterminate, or unavailable authorization information must be handled according to explicitly defined security semantics.

An error or unavailable dependency must not silently result in access that is otherwise unauthorized.

Decision explainability must not expose sensitive policy information, protected resource information, or unrelated subject entitlements to unauthorized parties.

### AZN.04 — Delegation & Privileged Access

Evaluates mechanisms through which access rights are delegated, elevated, restricted, or exercised on behalf of another subject.

#### Evaluation Topics

| ID | Topic |
|---|---|
| AZN.04.01 | Delegated Access |
| AZN.04.02 | Delegation Scope and Constraints |
| AZN.04.03 | Delegation Lifetime and Termination |
| AZN.04.04 | Acting on Behalf of Another Subject |
| AZN.04.05 | Impersonation and Subject Substitution |
| AZN.04.06 | Privileged Access Management |
| AZN.04.07 | Temporary and Just-in-Time Privileges |
| AZN.04.08 | Privilege Elevation and Approval |
| AZN.04.09 | Emergency Access |
| AZN.04.10 | Delegation Chain and Authority Preservation |
| AZN.04.11 | Delegated and Privileged Action Accountability |

#### Evaluation Dimensions

- **Capability:** Supported delegation mechanisms, scoped access, temporary privileges, administrative access, approval workflows, and accountability controls.
- **Quality:** Delegation integrity, authority preservation, privilege restriction, correct expiration, resistance to privilege amplification, and reliable attribution of actions.
- **Experience:** Ease of granting, requesting, inspecting, using, approving, and terminating delegated or privileged access.

Delegation and impersonation must be distinguished according to their authority and identity semantics.

The ability to act on behalf of another subject must not automatically imply the ability to assume all privileges of that subject.

Delegated access must remain within the authority permitted by applicable delegation policies.

Where a product supports multi-stage delegation, the assessment must consider the preservation of applicable restrictions throughout the delegation chain.

Intermediary services must not unintentionally substitute their own privileges for the authority of an originating subject.

The evaluation must consider confused deputy risks where a component can exercise privileges on behalf of another subject.

Temporary privileges must be evaluated according to their actual activation, expiration, and termination behavior.

Emergency access mechanisms must be evaluated according to their applicable security, accountability, and recovery requirements.

Standardized delegation and token exchange protocol processing belongs to the Protocols & Federation domain.

The authorization semantics and effective authority resulting from those operations belong to this domain.

### AZN.05 — Contextual Authorization

Evaluates the ability of a product to incorporate contextual information and changing conditions into authorization decisions.

#### Evaluation Topics

| ID | Topic |
|---|---|
| AZN.05.01 | Subject Context |
| AZN.05.02 | Resource Context |
| AZN.05.03 | Action and Transaction Context |
| AZN.05.04 | Environmental and Temporal Conditions |
| AZN.05.05 | Device and Client Security Context |
| AZN.05.06 | Authentication Assurance Requirements |
| AZN.05.07 | Risk-Based Authorization |
| AZN.05.08 | Conditional Access Policies |
| AZN.05.09 | Conditional and Restricted Access Outcomes |
| AZN.05.10 | Context Signal Integrity and Extensibility |

#### Evaluation Dimensions

- **Capability:** Supported contextual information, conditional policies, risk-based decisions, assurance requirements, and restricted access outcomes.
- **Quality:** Context integrity, policy correctness, resistance to context manipulation, reliable handling of unavailable information, and prevention of unauthorized access.
- **Experience:** Ease of defining contextual policies, integrating context sources, understanding conditional decisions, and resolving access restrictions.

Contextual authorization may use static or dynamic information from internal or external sources.

The standard does not require a particular risk scoring system, device management platform, policy language, or contextual information provider.

Contextual information must be evaluated according to its origin, integrity, freshness, and relevance to the authorization decision.

A client-supplied attribute must not automatically be treated as a trusted security signal.

Network location, device association, or previous authentication must not automatically establish authorization.

The evaluation must distinguish between contextual conditions used to determine access and authentication factors used to establish identity confidence.

Where authorization requires additional authentication, the decision to require additional authentication belongs to this domain.

The execution and verification of the additional authentication belong to the Authentication domain.

### AZN.06 — Continuous Access Evaluation

Evaluates the ability of a product to maintain appropriate authorization outcomes when relevant conditions change after access has initially been established.

#### Evaluation Topics

| ID | Topic |
|---|---|
| AZN.06.01 | Authorization Reevaluation |
| AZN.06.02 | Policy and Entitlement Change Detection |
| AZN.06.03 | Subject and Resource State Change Handling |
| AZN.06.04 | Security Context Change Handling |
| AZN.06.05 | Security Event-Driven Reevaluation |
| AZN.06.06 | Authorization Decision Freshness |
| AZN.06.07 | Cached Decision Invalidation |
| AZN.06.08 | Access Restriction and Attenuation |
| AZN.06.09 | Ongoing Operation and Connection Control |
| AZN.06.10 | Reevaluation Latency and Propagation |
| AZN.06.11 | Reevaluation Failure and Recovery |

#### Evaluation Dimensions

- **Capability:** Supported reevaluation mechanisms, change detection, access restriction, ongoing access control, and enforceable decision freshness guarantees.
- **Quality:** Reevaluation correctness, timeliness, consistency, resistance to stale authorization, and reliable enforcement of changed access requirements.
- **Experience:** Ease of configuring reevaluation behavior, understanding access changes, investigating security events, and managing operational consequences.

Continuous access evaluation does not require a particular event-driven architecture or standardized security signal exchange protocol.

Applicable outcomes may be achieved through:

- Authorization evaluation on each relevant request.
- Periodic reevaluation.
- Event-driven reevaluation.
- Time-bounded authorization decisions.
- State or policy version validation.
- External decision services.
- Combined evaluation strategies.

These approaches must be evaluated according to their actual security outcomes and limitations.

The evaluation must distinguish between the detection of a relevant change, the production of an updated authorization decision, and the enforcement of that decision.

The ability to receive a security event must not automatically be interpreted as evidence that access is subsequently restricted.

A cached authorization decision must not remain usable beyond its applicable validity or freshness constraints.

Where a product claims immediate or time-bounded enforcement of authorization changes, the assessment must evaluate the actual enforcement delay under applicable operating and failure conditions.

Continuous authorization must be distinguished from continuous authentication and session invalidation.

A subject may remain authenticated while losing authorization to perform a particular action.

The evaluation must not require termination of an entire authentication session when an appropriately scoped authorization restriction satisfies the applicable security requirement.

Cross-system security signal exchange belongs to the Protocols & Federation domain.

The resulting authorization decisions and restrictions belong to this domain.

## 5. Domain Boundaries

| Responsibility | Primary Domain |
|---|---|
| Identity representation and lifecycle | Identity |
| Group and organization membership | Identity |
| Identity attributes and relationships | Identity |
| Authentication methods and assurance establishment | Authentication |
| Adaptive authentication | Authentication |
| Reauthentication and step-up authentication execution | Authentication |
| Access material authenticity and validity | Session & Token Management |
| Access lifetime and renewal | Session & Token Management |
| Session and token invalidation | Session & Token Management |
| Access control expressiveness | Authorization |
| Permission and entitlement management | Authorization |
| Policy definition and evaluation | Authorization |
| Authorization decision enforcement | Authorization |
| Resource and operation access restrictions | Authorization |
| Authorization-related tenant isolation | Authorization |
| Delegation authority and privilege management | Authorization |
| Contextual authorization | Authorization |
| Continuous authorization evaluation | Authorization |
| Standardized authorization protocol processing | Protocols & Federation |
| Standardized token exchange | Protocols & Federation |
| Cross-system security signal exchange | Protocols & Federation |
| General distributed infrastructure | Infrastructure |
| General persistence and availability | Infrastructure |
| Product-wide governance and operational tooling | Product Assessment |

Cross-domain interactions must be evaluated according to the responsibility of each participating domain.

For example, removing a subject from an organizational group is an identity management operation.

Determining the resulting effective permissions and enforcing their removal are authorization responsibilities.

Similarly, an authorization change may require access material invalidation. The authorization decision belongs to Authorization, while the invalidation of the corresponding access material belongs to Session & Token Management.

The same atomic criterion must not be scored more than once.

## 6. Applicability

Products may differ in their authorization responsibilities, access control models, resource types, supported subjects, and deployment environments.

A product is not inherently required to support:

- Every recognized access control model.
- A centralized authorization service.
- A standalone policy engine.
- A particular policy language.
- Persistent role or permission records.
- Hierarchical authorization models.
- Relationship-based authorization.
- Field-level authorization for products without field-level resources.
- Multi-tenant authorization.
- Delegated access.
- Privileged access management.
- Temporary privilege elevation.
- Risk-based authorization.
- Continuous access evaluation.
- Standardized security signal exchange.

Applicability must be determined through predefined product profiles, criterion-specific conditions, and the actual responsibilities of the product.

An unsupported outcome must not be classified as non-applicable solely because the selected access control model cannot represent it.

An alternative implementation may satisfy an outcome-based criterion when its equivalence is demonstrated.

The assessment must distinguish between:

- Native authorization capabilities.
- Supported authorization integrations.
- Documented application-level extension mechanisms.
- Custom authorization implementations required from the adopting application.
- Responsibilities outside the applicable product scope.

The theoretical ability to implement an authorization requirement using arbitrary application code must not automatically be treated as an implemented product capability.

A product providing authorization integration mechanisms must be evaluated according to the functionality and security properties of those mechanisms.

Requirements arising from implemented specifications, supported security profiles, or explicit product guarantees remain applicable.

## 7. Evaluation and Evidence Considerations

### 7.1. Positive and Negative Authorization Outcomes

Authorization evaluation must consider both permitted and prohibited operations.

Successful execution of an authorized operation does not demonstrate that unauthorized execution is prevented.

Relevant evaluation scenarios may include:

- An authorized subject accessing an allowed resource.
- An unauthorized subject attempting the same operation.
- An authenticated subject accessing another subject's resource.
- A subject attempting an operation outside its assigned permissions.
- A subject attempting to access resources belonging to another tenant.
- An anonymous subject attempting access to a protected resource.
- An intermediary attempting to exercise authority beyond the originating subject's permissions.

The applicable scenarios depend on the product's responsibilities and supported access models.

### 7.2. Enforcement Coverage

Authorization mechanisms must be evaluated across applicable security boundaries and execution paths.

Evidence may include:

- Implementation inspection.
- Endpoint and operation inventories.
- Policy and configuration inspection.
- Integration testing.
- Negative authorization testing.
- Resource isolation testing.
- Cross-tenant testing.
- Policy mutation testing.
- Concurrency testing.
- Failure condition testing.

The existence of a common authorization mechanism must not automatically establish that every protected operation uses that mechanism correctly.

Where enforcement is delegated to the adopting application, the assessment must identify the remaining integration responsibilities.

### 7.3. Policy and Model Verification

Authorization policies and access models should be evaluated for their ability to represent intended access requirements without unintended privileges.

Relevant considerations include:

- Policy completeness.
- Rule consistency.
- Conflict resolution.
- Inheritance behavior.
- Effective permissions.
- Unreachable or contradictory rules.
- Unauthorized privilege combinations.
- Separation of duties.
- Changes to previously established permissions.

Formal verification, automated testing, policy simulation, and implementation inspection may provide evidence where applicable.

No particular verification technique is universally required.

### 7.4. Lifecycle and State Interaction

Authorization behavior must be evaluated when relevant state changes occur.

Relevant interaction scenarios may include:

- Permission removal during an active session.
- Group membership changes during ongoing access.
- Policy modification during operation execution.
- Resource ownership changes.
- Tenant membership removal.
- Expiration of delegated authority.
- Expiration of temporary privileges.
- Changes in authentication assurance.
- Changes in device or environmental security context.
- Failure of an external policy or information service.

The assessment must determine whether applicable authorization invariants remain satisfied throughout these interactions.

### 7.5. Time-Bounded Authorization Guarantees

Where authorization decisions depend on changing information, the assessment must consider applicable timing guarantees.

Examples include:

- Maximum authorization decision age.
- Maximum policy propagation delay.
- Maximum entitlement change enforcement delay.
- Maximum context information age.
- Maximum cached decision lifetime.
- Maximum privileged access lifetime.
- Maximum delegation lifetime.

The terms immediate, real-time, continuous, periodic, and eventual must not be treated as equivalent.

Timing requirements must be defined independently of the evaluated product.

Where delayed enforcement is permitted, the assessment must consider the resulting exposure and applicable compensating controls.

### 7.6. Configuration and Deployment Variants

Where a product supports multiple authorization models, policy evaluation strategies, or enforcement configurations, materially different variants must be evaluated according to their applicable behavior.

A security property demonstrated in one configuration must not automatically be attributed to another configuration.

The assessment must distinguish between default behavior, supported secure configurations, optional capabilities, and custom implementations required from the adopting application.

### 7.7. Authorization Experience

Authorization experience must consider the ability of developers, administrators, operators, and other applicable users to express and manage intended access requirements correctly.

Relevant considerations may include:

- Clarity of authorization APIs.
- Discoverability of supported access control capabilities.
- Understandability of policy semantics.
- Ease of secure integration.
- Visibility of effective permissions.
- Diagnostic usefulness of authorization outcomes.
- Safe management of policy changes.
- Prevention of common configuration errors.

A product must not receive a higher experience assessment solely because it provides more configuration options, a graphical interface, or a particular policy language.

Experience must be evaluated according to the needs and responsibilities of the intended users.

## 8. Industry References

The following publications provide the initial reference foundation for Authorization domain criteria.

Their inclusion does not require every product to implement every referenced access control model, protocol, or governance mechanism.

### 8.1. Access Control Models and Verification

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-162 — Guide to Attribute Based Access Control (ABAC) Definition and Considerations](https://csrc.nist.gov/pubs/sp/800/162/upd2/final) | 2014, including updates of 2 August 2019 | Attribute-based access control concepts, policy evaluation, and access control architecture |
| [NIST SP 800-192 — Verification and Test Methods for Access Control Policies/Models](https://doi.org/10.6028/NIST.SP.800-192) | June 2017 | Access control model verification, policy consistency, and testing |
| [NIST SP 800-205 — Attribute Considerations for Access Control Systems](https://doi.org/10.6028/NIST.SP.800-205) | June 2019 | Attribute management, trust, and considerations for attribute-based decisions |
| [NIST Role Based Access Control](https://csrc.nist.gov/projects/role-based-access-control) | NIST research and reference materials | Role-based access control concepts, hierarchies, and constraints |
| [OASIS eXtensible Access Control Markup Language (XACML) Version 3.0](https://docs.oasis-open.org/xacml/3.0/xacml-3.0-core-spec-os-en.html) | OASIS Standard, 22 January 2013 | Policy representation, authorization decision semantics, and policy combination |

These publications provide conceptual, architectural, and verification foundations.

NIST access control guidance must not be interpreted as requiring every evaluated product to implement ABAC or a particular access control architecture.

XACML-specific requirements apply where the evaluated product implements or claims conformance with XACML.

General authorization outcomes may be achieved through alternative mechanisms.

### 8.2. Application Security Verification

| Reference | Version / Publication | Relevance |
|---|---|---|
| [OWASP Application Security Verification Standard](https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release) | 5.0.0, 2025 | Application authorization security requirements |
| [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/v42/) | 4.2 | Authorization security testing methodology |
| [OWASP API Security Top 10](https://owasp.org/API-Security/editions/2023/en/0x11-t10/) | 2023 | Common API authorization risks |

The primary ASVS reference chapter is V8 — Authorization.

Relevant ASVS sections include:

| Section | Subject |
|---|---|
| V8.1 | Authorization Documentation |
| V8.2 | General Authorization Design |
| V8.3 | Operation Level Authorization |
| V8.4 | Other Authorization Considerations |

Additional requirements from other ASVS chapters may apply where they directly relate to authorization responsibilities.

The primary WSTG reference area is [Authorization Testing (WSTG-ATHZ)](https://owasp.org/www-project-web-security-testing-guide/v42/4-Web_Application_Security_Testing/05-Authorization_Testing/).

Relevant WSTG test identifiers include:

| Identifier | Subject |
|---|---|
| WSTG-ATHZ-01 | Directory traversal and file inclusion |
| WSTG-ATHZ-02 | Authorization bypass |
| WSTG-ATHZ-03 | Privilege escalation |
| WSTG-ATHZ-04 | Insecure direct object references |

Relevant OWASP API Security Top 10 categories include:

| Identifier | Subject |
|---|---|
| API1:2023 | Broken Object Level Authorization |
| API3:2023 | Broken Object Property Level Authorization |
| API5:2023 | Broken Function Level Authorization |
| API6:2023 | Unrestricted Access to Sensitive Business Flows |

API6:2023 may involve authorization and other abuse prevention responsibilities. Its applicability must be determined according to the evaluated capability.

OWASP Top 10 publications provide risk awareness and classification rather than exhaustive verification requirements.

ASVS verification levels, WSTG test results, and OWASP risk categories must not be directly equated with ARS scores.

### 8.3. Access Control Governance

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-53 Rev. 5 — Security and Privacy Controls for Information Systems and Organizations](https://doi.org/10.6028/NIST.SP.800-53r5) | Revision 5, 2020 | Access control, least privilege, separation of duties, and security governance |

Relevant controls from the Access Control (AC) family include:

| Control | Subject |
|---|---|
| AC-2 | Account Management |
| AC-3 | Access Enforcement |
| AC-4 | Information Flow Enforcement |
| AC-5 | Separation of Duties |
| AC-6 | Least Privilege |
| AC-16 | Security and Privacy Attributes |
| AC-24 | Access Control Decisions |
| AC-25 | Reference Monitor |

These controls address organizational and system-level responsibilities.

Only requirements attributable to the evaluated product or its supported integrations should be mapped to Authorization domain criteria.

Identity management, infrastructure, organizational governance, and operational responsibilities must remain assigned to their respective domains.

The inclusion of NIST SP 800-53 does not imply that the evaluated product must satisfy an entire organizational control baseline.

### 8.4. Zero Trust and Contextual Access

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-207 — Zero Trust Architecture](https://doi.org/10.6028/NIST.SP.800-207) | August 2020 | Dynamic access decisions, contextual trust evaluation, and resource protection |
| [NIST SP 800-207A — A Zero Trust Architecture Model for Access Control in Cloud-Native Applications in Multi-Cloud Environments](https://doi.org/10.6028/NIST.SP.800-207A) | September 2023 | Application and service-level access control in distributed environments |

Zero Trust references provide architectural and security principles for evaluating access decisions under changing conditions.

The assessment must focus on applicable security outcomes rather than requiring a particular Zero Trust architecture.

Support for contextual authorization or continuous access evaluation does not, by itself, establish that a product implements a complete Zero Trust architecture.

### 8.5. Delegation and Authorization Semantics

| Reference | Publication | Relevance |
|---|---|---|
| [RFC 6749 — The OAuth 2.0 Authorization Framework](https://www.rfc-editor.org/info/rfc6749) | 2012 | Delegated authorization and access scope |
| [RFC 8693 — OAuth 2.0 Token Exchange](https://www.rfc-editor.org/info/rfc8693) | 2020 | Delegation, impersonation, and actor semantics |
| [RFC 9396 — OAuth 2.0 Rich Authorization Requests](https://www.rfc-editor.org/info/rfc9396) | 2023 | Structured and fine-grained authorization requirements |
| [RFC 9470 — OAuth 2.0 Step Up Authentication Challenge Protocol](https://www.rfc-editor.org/info/rfc9470) | 2023 | Authentication assurance requirements for protected resource access |
| [RFC 9700 — Best Current Practice for OAuth 2.0 Security](https://www.rfc-editor.org/info/rfc9700) | BCP 240, 2025 | Access privilege restriction and applicable OAuth security requirements |

OAuth protocol processing and interoperability requirements primarily belong to the Protocols & Federation domain.

These references inform Authorization criteria where they define authority, delegation, access restrictions, or authorization-related security outcomes.

OAuth scopes must not automatically be treated as equivalent to complete resource-level authorization.

The issuance or possession of an access token does not establish that every operation permitted by a resource server has been correctly authorized.

### 8.6. Continuous Access Evaluation and Security Signals

| Reference | Version / Publication | Relevance |
|---|---|---|
| [OpenID Continuous Access Evaluation Profile (CAEP)](https://openid.net/specs/openid-caep-1_0-final.html) | 1.0, Final Specification, 2025 | Standardized events supporting access reevaluation and restriction |
| [OpenID Shared Signals Framework (SSF)](https://openid.net/specs/openid-sharedsignals-framework-1_0-final.html) | 1.0, Final Specification, 2025 | Interoperable security signal exchange |
| [OpenID Risk Incident Sharing and Coordination (RISC)](https://openid.net/specs/openid-risc-1_0-final.html) | 1.0, Final Specification, 2025 | Cross-system risk and security incident signals |
| [RFC 8417 — Security Event Token (SET)](https://www.rfc-editor.org/info/rfc8417) | 2018 | Representation of security events |
| [RFC 8935 — Push-Based Security Event Token (SET) Delivery Using HTTP](https://www.rfc-editor.org/info/rfc8935) | 2020 | Push-based security event delivery |
| [RFC 8936 — Poll-Based Security Event Token (SET) Delivery Using HTTP](https://www.rfc-editor.org/info/rfc8936) | 2020 | Poll-based security event delivery |

Standardized security signal exchange primarily belongs to the Protocols & Federation domain.

The use of security signals to reevaluate or restrict access belongs to the Authorization domain.

The ability to exchange standardized events must not automatically be treated as evidence of effective continuous authorization.

Alternative reevaluation mechanisms may satisfy outcome-based Authorization criteria without implementing CAEP, SSF, or RISC.

### 8.7. Implementation Guidance

The following OWASP Cheat Sheets provide supplementary implementation guidance.

| Reference | Relevance |
|---|---|
| [Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | Authorization design, least privilege, enforcement, and testing |
| [Insecure Direct Object Reference Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html) | Object-level authorization and resource access restrictions |
| [REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) | API authorization and trusted enforcement |
| [Multi Tenant Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html) | Tenant isolation and cross-tenant access prevention |
| [Transaction Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) | Security requirements for sensitive operation authorization |
| [OAuth2 Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html) | Delegated authorization and applicable OAuth security guidance |
| [Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) | Authorization event recording and security accountability |

Technology-specific implementation guidance may inform technology-neutral criteria where the underlying security properties are generally applicable.

OWASP Cheat Sheets are continuously maintained documents.

Criterion-level references should identify a specific revision, repository commit, or dated snapshot where reproducibility requires a fixed reference.

### 8.8. Reference Interpretation

Industry references may contain normative requirements, recommended practices, informational material, architectural guidance, or risk classifications.

Each reference must be interpreted according to its publication status, applicable responsibilities, implementation scope, and security context.

Each atomic criterion must identify:

- Its applicable source references.
- The relevant publication or version.
- The applicable section or control identifier.
- The nature of the referenced requirement or recommendation.
- Its applicability conditions.
- The required security or functional outcome.
- Any ARS-specific interpretation or extension.

Model-specific requirements must not be generalized into universal access control requirements without justification.

Where an applicable specification mandates particular semantics or mechanisms, architectural neutrality does not override those requirements.

Applicable updates, errata, successor publications, and security guidance must be considered during criterion development.

ARS does not provide formal certification against the referenced publications.

## 9. Specification Status

This document defines the initial Authorization domain taxonomy, architecture-neutral evaluation principles, and industry reference foundation.

Atomic criteria, scoring anchors, applicability rules, evidence requirements, and criterion-level industry mappings remain to be defined.

The taxonomy and reference foundation may evolve as additional access control requirements, product profiles, industry specifications, and security mechanisms are incorporated into the standard.