# Protocols & Federation

| Property | Value |
|---|---|
| Domain ID | PFD |
| Domain Group | Extended |
| Status | Draft |

See the [Draft catalogs and coverage inventory](../criteria/protocols-and-federation/coverage.md), [scenario registry](../scenarios/protocols-and-federation.yaml), and [Security Gates](../security-gates/protocols-and-federation.yaml).

## 1. Purpose

The Protocols & Federation domain evaluates a product's capabilities, implementation quality, and experience related to establishing trust, exchanging identity and authorization information, coordinating security operations, and enabling interoperability across independently acting systems.

The domain evaluates both standardized and alternative approaches according to their demonstrated functional outcomes, security properties, interoperability characteristics, and applicable specification requirements.

No protocol, federation model, trust architecture, message format, or implementation approach is inherently considered secure, insecure, superior, or inferior solely because of its classification, origin, or adoption.

The domain recognizes the value of established industry standards while allowing alternative approaches to satisfy equivalent functional and security requirements where equivalence is demonstrated through sufficient evidence.

## 2. Scope

The Protocols & Federation domain covers:

- Cross-system delegated authorization.
- Identity federation and assertion exchange.
- Single sign-on and coordinated logout.
- Identity brokering and account linking.
- Cross-system trust establishment and security context exchange.
- Security signal and event exchange.
- Protocol interoperability and specification conformance.

The domain applies to human and non-human subjects, including individuals, services, machines, workloads, devices, and software agents.

The domain does not require every product to operate as an identity provider, authorization server, federation broker, relying party, or security signal exchange participant.

Applicability is determined according to predefined product profiles, criterion-specific conditions, and actual product responsibilities.

## 3. Protocol-Neutral Evaluation

### 3.1. Outcome-Based Evaluation

Evaluation criteria must primarily describe the required functional outcomes, security properties, and interoperability requirements.

A particular protocol must not be required unless:

- The criterion explicitly evaluates support for that protocol.
- The applicable product profile requires interoperability through that protocol.
- An applicable external specification mandates its use.
- The evaluated product claims conformance with that protocol.

Alternative approaches may satisfy outcome-based criteria when they demonstrably achieve the required outcomes under the applicable threat model and operating conditions.

The absence of a named protocol must not automatically be interpreted as the absence of its underlying functional capabilities.

Conversely, the presence of a named protocol must not automatically be interpreted as evidence that its intended functional or security outcomes are achieved.

### 3.2. Functional Equivalence

Functional equivalence establishes whether different approaches satisfy the same defined functional requirement.

Relevant considerations may include:

- Supported participants and responsibilities.
- Supported interaction scenarios.
- Information exchange capabilities.
- Delegation semantics.
- Identity and security context preservation.
- Lifecycle coordination.
- Supported operating environments.
- Functional limitations.

Functional equivalence must be evaluated against a specific requirement rather than inferred from similarities in terminology, message structure, or architectural design.

An alternative approach may satisfy a functional criterion without implementing the protocol from which the criterion was originally derived.

Functional equivalence does not establish security equivalence, interoperability, or specification conformance.

### 3.3. Security Equivalence

Security equivalence establishes whether different approaches satisfy the same applicable security requirements under comparable threat models and operating conditions.

Relevant security properties may include:

- Participant authenticity.
- Message integrity.
- Confidentiality.
- Transaction binding.
- Replay resistance.
- Recipient and purpose restriction.
- Authority preservation.
- Resistance to message injection.
- Resistance to participant substitution.
- Trust boundary enforcement.
- Secure failure behavior.
- Privacy protection.
- Compromise containment.

Security equivalence must be established through evidence.

The assessment must consider whether the alternative approach:

- Addresses the applicable threats.
- Provides the required security properties.
- Preserves those properties throughout the complete interaction lifecycle.
- Introduces additional security assumptions.
- Introduces additional attack surfaces.
- Depends on external controls.
- Maintains its guarantees under applicable failure and concurrency conditions.

A mechanism addressing one threat must not automatically be considered equivalent to a mechanism addressing multiple threats.

An alternative mechanism must not receive equivalence credit for security properties that have not been demonstrated.

### 3.4. Interoperability

Interoperability evaluates the ability of independently implemented systems to communicate and cooperate correctly.

Interoperability may be achieved through:

- Open industry standards.
- Publicly specified protocols.
- Documented application programming interfaces.
- Supported adapters and connectors.
- Agreed message formats.
- Shared trust frameworks.
- Other demonstrably interoperable mechanisms.

Interoperability must be evaluated according to its actual scope.

Communication between components of the same product does not, by itself, establish interoperability with independently implemented systems.

A product-specific client library may provide a valid integration mechanism without establishing protocol-level interoperability.

The assessment must distinguish between:

- Internal component compatibility.
- Product ecosystem compatibility.
- Supported third-party integrations.
- Independently implementable interoperability.
- Standardized protocol interoperability.

These outcomes must not be treated as interchangeable.

### 3.5. Standards Conformance

Standards conformance evaluates whether an implementation satisfies the applicable requirements of an identified specification, version, role, and profile.

Functional or security equivalence does not establish standards conformance.

A product providing an alternative approach must not receive conformance credit for a specification it does not implement.

The assessment must distinguish between:

- Full conformance within a defined scope.
- Partial implementation.
- Support for selected specification features.
- Compatibility through an adapter.
- Functional equivalence without specification conformance.
- Unsupported or unverified conformance claims.

Where a product claims conformance with a specification, its applicable normative requirements must be evaluated.

Alternative mechanisms must not be accepted as substitutes for mandatory specification requirements unless the specification permits such alternatives.

Formal certification must be reported separately from ARS evaluation findings.

ARS must not represent its own assessment as certification issued by an external standards organization.

### 3.6. Equal Evaluation Principles

Standardized and alternative approaches must be evaluated using the same applicable outcome-based criteria.

The assessment must not:

- Assume that standardized protocols are securely implemented.
- Assume that non-standardized protocols are insecure.
- Assume that proprietary protocols provide equivalent security.
- Treat popularity as proof of security.
- Treat novelty as proof of improvement.
- Treat protocol complexity as proof of maturity.
- Treat protocol simplicity as proof of correctness.
- Treat successful integration as proof of security.
- Treat the absence of reported vulnerabilities as proof of security.
- Accept product terminology as evidence of technical equivalence.

Established standards may provide independently reviewed threat models, security requirements, interoperability specifications, and testing resources.

These resources may contribute to the available evidence but do not replace implementation-specific verification.

Alternative approaches may require additional investigation where equivalent independently reviewed material is unavailable.

The required evidence must be proportionate to the security claims, complexity, novelty, and applicable risks rather than the identity of the product or its vendor.

### 3.7. Protocol Design and Implementation Independence

The security properties of a protocol design and the correctness of its implementation must be evaluated separately.

A well-designed protocol may be implemented incorrectly.

A correctly implemented protocol may contain design-level weaknesses or insufficient security guarantees.

The assessment must consider:

- Protocol design assumptions.
- Participant trust assumptions.
- Cryptographic assumptions.
- Message and transaction semantics.
- Implementation correctness.
- Configuration requirements.
- Deployment assumptions.
- Integration responsibilities.
- Known protocol limitations.
- Applicable attack scenarios.

Evidence of conformance does not eliminate the need to evaluate applicable implementation and deployment risks.

### 3.8. Cryptographic Mechanism Evaluation

Protocol neutrality does not imply unrestricted acceptance of cryptographic mechanisms.

Cryptographic constructions must be evaluated according to applicable security requirements, established cryptographic knowledge, and available independent analysis.

The use of a recognized cryptographic algorithm does not establish that the surrounding protocol is secure.

The use of a custom protocol does not necessarily imply the use of custom cryptography.

Novel or non-standard cryptographic constructions require evidence appropriate to their security claims and risk.

Unsupported claims of cryptographic equivalence must not receive security credit.

### 3.9. Capability and Quality Independence

Capability evaluates which cross-system trust, federation, authorization, coordination, and interoperability outcomes the product supports.

Quality evaluates whether supported outcomes are achieved securely, correctly, and reliably.

Experience evaluates how effectively those outcomes can be configured, integrated, operated, and used.

The absence of a particular protocol must not automatically reduce the quality assessment of unrelated implemented capabilities.

The absence of a security control required by an implemented protocol or cross-system capability constitutes a quality deficiency rather than a non-applicable requirement.

Functional, security, interoperability, and conformance assessments must be assigned to their appropriate evaluation dimensions without duplicate scoring.

## 4. Subdomains

### PFD.01 — Delegated Authorization Protocols

Evaluates cross-system interactions through which a participant obtains or exercises limited access authority.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PFD.01.01 | Cross-System Authorization Initiation |
| PFD.01.02 | Participant Identification and Authentication |
| PFD.01.03 | Authorization Request Representation |
| PFD.01.04 | Authorization Approval and Consent |
| PFD.01.05 | Authorization Response Processing |
| PFD.01.06 | Delegated Access Establishment |
| PFD.01.07 | Authority Scope and Resource Restriction |
| PFD.01.08 | Authorization Transaction Binding |
| PFD.01.09 | Redirect and Callback Security |
| PFD.01.10 | Public and Confidential Participant Models |
| PFD.01.11 | Cross-Device and Decoupled Authorization |
| PFD.01.12 | Non-Human Delegated Authorization |
| PFD.01.13 | Protocol Error and Failure Handling |

#### Evaluation Dimensions

- **Capability:** Supported cross-system authorization scenarios, participant types, approval mechanisms, transaction models, delegation mechanisms, and authority restrictions.
- **Quality:** Transaction integrity, participant authentication, authority preservation, secure request and response processing, resistance to injection and substitution, and prevention of unauthorized access establishment.
- **Experience:** Ease of integrating participants, configuring authorization interactions, managing approval experiences, and diagnosing protocol failures.

OAuth is an established framework for delegated authorization but is not the only possible mechanism for achieving cross-system authorization outcomes.

An alternative approach may satisfy applicable outcome-based criteria without implementing OAuth.

Where OAuth is implemented, its applicable protocol requirements and current security guidance must be evaluated.

Authorization approval must not automatically be treated as authentication.

The assessment must distinguish between:

- Authentication of the requesting participant.
- Authentication of the subject granting authority.
- Approval of the requested authority.
- Establishment of delegated access.
- Enforcement of the resulting access restrictions.

Where authorization transactions use intermediate artifacts, the assessment must consider their intended recipient, transaction association, validity, and permitted reuse.

Where redirects or callbacks are used, their destinations and transaction associations must be appropriately validated.

A mechanism such as PKCE may provide relevant security properties for authorization code-based interactions.

Alternative mechanisms may satisfy equivalent outcome-based transaction binding requirements when the required security properties are demonstrated.

The absence of an authorization code must not automatically be interpreted as the absence of transaction binding.

### PFD.02 — Identity Federation

Evaluates mechanisms through which a system accepts identity or authentication information established by another trusted participant.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PFD.02.01 | Federated Identity Establishment |
| PFD.02.02 | Identity Provider Responsibilities |
| PFD.02.03 | Relying Party Responsibilities |
| PFD.02.04 | Identity Assertion Issuance |
| PFD.02.05 | Identity Assertion Validation |
| PFD.02.06 | Federated Subject Identification |
| PFD.02.07 | Identity Attribute Exchange |
| PFD.02.08 | Authentication Context and Assurance Exchange |
| PFD.02.09 | Federation Transaction Binding |
| PFD.02.10 | Assertion Replay and Injection Protection |
| PFD.02.11 | Federation Privacy and Selective Disclosure |
| PFD.02.12 | Federated Identity Lifecycle Coordination |
| PFD.02.13 | Subscriber-Controlled Identity Presentation |

#### Evaluation Dimensions

- **Capability:** Supported federation roles, identity assertion mechanisms, attribute exchange, assurance representation, federation interactions, and privacy-preserving identity presentation.
- **Quality:** Assertion authenticity, integrity, recipient restriction, subject association, transaction binding, replay resistance, trust enforcement, and privacy protection.
- **Experience:** Ease of establishing federation relationships, configuring identity exchange, interpreting authentication context, and integrating federated identities.

Identity federation may be implemented using OpenID Connect, SAML, verifiable credential mechanisms, or other suitable approaches.

The evaluation must determine whether the receiving participant can establish sufficient confidence in the received identity information.

The assessment must consider the authority of the issuing participant to assert the relevant information.

A cryptographically valid assertion must not automatically be considered acceptable for every recipient, purpose, subject, or transaction.

Where authentication assurance information is exchanged, its origin, meaning, freshness, and trustworthiness must be evaluated.

The receiving participant must not assign stronger identity or authentication assurance than is justified by the available evidence and applicable trust agreement.

Identity federation must be distinguished from the mere transmission of identity attributes.

A product must not receive federation credit solely because it can serialize, transmit, or deserialize identity information.

NIST Federation Assurance Levels must not be inferred solely from the use of a particular federation protocol or assertion format.

### PFD.03 — Single Sign-On & Logout

Evaluates the coordination of authentication and access termination across participating systems.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PFD.03.01 | Cross-System Single Sign-On |
| PFD.03.02 | Authentication Context Reuse |
| PFD.03.03 | Participant-Initiated Sign-On |
| PFD.03.04 | Authentication Freshness Coordination |
| PFD.03.05 | Cross-System Logout Initiation |
| PFD.03.06 | Logout Request Authentication |
| PFD.03.07 | Logout Scope and Participant Coordination |
| PFD.03.08 | Logout Propagation and Confirmation |
| PFD.03.09 | Partial Logout and Failure Handling |
| PFD.03.10 | Cross-System Session Association |
| PFD.03.11 | Sign-On and Logout Experience |

#### Evaluation Dimensions

- **Capability:** Supported single sign-on scenarios, authentication context reuse, logout initiation, participant coordination, and cross-system termination mechanisms.
- **Quality:** Authentication context integrity, secure sign-on and logout processing, correct participant association, propagation reliability, and accurate enforcement of termination guarantees.
- **Experience:** Ease of integrating participating systems, configuring sign-on and logout behavior, and understanding cross-system access outcomes.

Single sign-on may be achieved through federation, shared authentication services, coordinated trust mechanisms, or other suitable approaches.

The evaluation must distinguish between:

- Reuse of a common authentication session.
- Acceptance of a previously established authentication context.
- Shared access material.
- Independent sessions established through federation.
- Reuse of stored primary authentication credentials.

These approaches must be evaluated according to their actual behavior and security properties.

The ability to sign into multiple applications using the same credentials does not, by itself, establish single sign-on.

Cross-system logout must be evaluated according to its actual scope.

The assessment must distinguish between:

- Logout from the initiating application.
- Logout from a shared authentication service.
- Notification of other participants.
- Termination of participant-local sessions.
- Invalidation of related access material.
- Prevention of automatic access reestablishment.

Successful delivery of a logout request must not automatically be interpreted as successful termination of every related session.

Cross-system logout coordination belongs to this domain.

The actual invalidation of local sessions and access material belongs to the Session & Token Management domain.

### PFD.04 — Identity Brokering & Account Linking

Evaluates mechanisms that mediate identity relationships between systems and associate externally established identities with local or other federated identities.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PFD.04.01 | Identity Brokering |
| PFD.04.02 | Multiple Identity Provider Integration |
| PFD.04.03 | Identity Provider Selection and Routing |
| PFD.04.04 | External Identity Resolution |
| PFD.04.05 | Federated Account Linking |
| PFD.04.06 | Federated Account Unlinking |
| PFD.04.07 | Identity and Attribute Transformation |
| PFD.04.08 | Authentication Context Transformation |
| PFD.04.09 | Identity Collision and Conflict Handling |
| PFD.04.10 | Broker Trust and Authority Preservation |
| PFD.04.11 | Account Linking Recovery and Management |

#### Evaluation Dimensions

- **Capability:** Supported brokering scenarios, external identity integrations, identity routing, account association, information transformation, and relationship management.
- **Quality:** Correct identity resolution, secure account linking, collision resistance, trust preservation, transformation correctness, and prevention of account takeover.
- **Experience:** Ease of configuring external identity sources, managing identity associations, resolving conflicts, and troubleshooting brokered interactions.

Identity brokering must preserve applicable trust and authority constraints.

A broker must not silently elevate the assurance, privileges, or trustworthiness of received information.

Account linking must establish sufficient authority to associate the relevant identities.

Matching mutable attributes, display names, usernames, or email addresses must not automatically be treated as proof that two identities belong to the same subject.

The evaluation must consider identifier stability, issuer context, attribute verification, and the possibility of reassignment or collision.

Account unlinking must not leave unintended authentication or access paths available.

Local identity record management belongs to the Identity domain.

Cross-system identity association and federation-specific linking belong to this domain.

### PFD.05 — Cross-System Trust & Token Exchange

Evaluates the establishment, maintenance, and use of trust relationships and the exchange or transformation of security material across system boundaries.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PFD.05.01 | Trust Relationship Establishment |
| PFD.05.02 | Participant Registration and Onboarding |
| PFD.05.03 | Participant Discovery and Metadata |
| PFD.05.04 | Trust Anchor and Verification Material Exchange |
| PFD.05.05 | Trust Relationship Lifecycle |
| PFD.05.06 | Dynamic and Federated Trust |
| PFD.05.07 | Security Material Exchange |
| PFD.05.08 | Security Context Transformation |
| PFD.05.09 | Cross-System Delegation and Actor Context |
| PFD.05.10 | Authority and Assurance Preservation |
| PFD.05.11 | Trust Chain Validation |
| PFD.05.12 | Trust Revocation and Compromise Handling |
| PFD.05.13 | Cross-System Trust Isolation |

#### Evaluation Dimensions

- **Capability:** Supported trust establishment models, participant discovery, registration, security material exchange, trust lifecycle management, and cross-system security context transformation.
- **Quality:** Trust integrity, participant authenticity, correct trust chain validation, authority preservation, recipient restriction, resistance to trust substitution, and effective compromise containment.
- **Experience:** Ease of establishing trust relationships, configuring participants, managing trust changes, and diagnosing cross-system validation failures.

Trust may be established through preconfigured relationships, public-key infrastructure, federation authorities, signed metadata, dynamic registration, or other suitable mechanisms.

Dynamic discovery does not, by itself, establish trust.

The availability of public verification material does not establish that the associated participant is authorized to issue security information for a particular purpose.

The assessment must distinguish between:

- Discovering a participant.
- Identifying a participant.
- Authenticating a participant.
- Establishing trust in a participant.
- Authorizing a participant to perform a specific role.

Trust in one participant must not automatically imply trust in every participant with which it communicates.

Where security material is exchanged or transformed, the resulting authority must remain within the limits permitted by applicable policies.

A token exchange operation must not automatically inherit all privileges, assurance characteristics, or trust properties of its input.

The assessment must consider whether actor information, subject information, recipient restrictions, and applicable authority constraints are preserved.

The standard does not require a particular token exchange format or trust topology.

General cryptographic key infrastructure belongs to the Infrastructure domain.

The establishment and validation of cross-system trust relationships belong to this domain.

### PFD.06 — Security Signal Exchange

Evaluates mechanisms for communicating security-relevant events, context changes, and risk information between systems.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PFD.06.01 | Security Event Representation |
| PFD.06.02 | Security Signal Publication |
| PFD.06.03 | Security Signal Reception |
| PFD.06.04 | Signal Source Authentication |
| PFD.06.05 | Signal Integrity and Confidentiality |
| PFD.06.06 | Subject and Resource Correlation |
| PFD.06.07 | Signal Subscription and Distribution |
| PFD.06.08 | Delivery Reliability and Retry Handling |
| PFD.06.09 | Signal Ordering and Duplicate Handling |
| PFD.06.10 | Signal Freshness and Replay Protection |
| PFD.06.11 | Signal Privacy and Disclosure Control |
| PFD.06.12 | Signal Exchange Monitoring and Recovery |

#### Evaluation Dimensions

- **Capability:** Supported security event types, publication and reception mechanisms, subscription models, delivery guarantees, and signal integration capabilities.
- **Quality:** Signal authenticity, integrity, correct correlation, delivery reliability, replay resistance, privacy protection, and secure failure handling.
- **Experience:** Ease of integrating signal participants, configuring event subscriptions, interpreting events, and diagnosing delivery failures.

Security signals may be exchanged through standardized event protocols, documented APIs, messaging infrastructure, or other suitable mechanisms.

The standard does not require a particular event transport, message broker, event format, or delivery topology.

Signal exchange capabilities must be evaluated according to their actual delivery semantics and security guarantees.

The assessment must consider whether duplicate, delayed, missing, reordered, or malicious signals can cause unintended security outcomes.

The receipt of a security signal does not establish that its information is trustworthy.

A trusted security signal does not automatically establish that a particular security action is authorized.

The ability to transmit or receive a signal must not be treated as evidence that the receiving system subsequently enforces the intended security response.

Signal-driven authentication decisions belong to the Authentication domain.

Signal-driven authorization decisions belong to the Authorization domain.

Signal-driven session and access material invalidation belong to the Session & Token Management domain.

The secure exchange and interpretation of cross-system signals belong to this domain.

### PFD.07 — Protocol Interoperability & Conformance

Evaluates the ability of a product to communicate with independently implemented systems and satisfy applicable protocol specifications.

#### Evaluation Topics

| ID | Topic |
|---|---|
| PFD.07.01 | Protocol Specification Availability |
| PFD.07.02 | Protocol Role and Profile Support |
| PFD.07.03 | Standardized Protocol Interoperability |
| PFD.07.04 | Independently Implementable Interfaces |
| PFD.07.05 | Message and Data Format Compatibility |
| PFD.07.06 | Protocol Discovery and Negotiation |
| PFD.07.07 | Protocol Version Compatibility |
| PFD.07.08 | Protocol Extension Compatibility |
| PFD.07.09 | Specification Requirement Conformance |
| PFD.07.10 | Security Profile Conformance |
| PFD.07.11 | Interoperability and Conformance Testing |
| PFD.07.12 | Protocol Adaptation and Translation |
| PFD.07.13 | Protocol Evolution and Migration |

#### Evaluation Dimensions

- **Capability:** Supported interoperability scenarios, protocol roles, profiles, independently implementable interfaces, adaptation mechanisms, and compatibility capabilities.
- **Quality:** Specification conformance, message processing correctness, compatibility reliability, secure negotiation, extension handling, and preservation of security properties during protocol translation.
- **Experience:** Ease of integrating independent implementations, understanding supported protocol profiles, diagnosing compatibility problems, and migrating between protocol versions.

Protocol support must be evaluated according to the actual implemented roles, profiles, extensions, and requirements.

The presence of an endpoint, message field, protocol identifier, or configuration option must not automatically establish protocol conformance.

A product supporting only selected parts of a specification must not be described as fully conformant without sufficient evidence.

An alternative protocol may provide independently implementable interoperability without conforming to an established industry standard.

The assessment must recognize this capability while preserving the distinction between general interoperability and standardized interoperability.

Protocol adapters may provide valid interoperability capabilities.

The assessment must consider whether adaptation preserves applicable identity, authority, confidentiality, integrity, and lifecycle semantics.

A protocol translation must not silently remove required security restrictions or introduce stronger trust claims than the original interaction supports.

Compatibility with one implementation must not automatically establish compatibility with all conforming implementations.

The assessment must distinguish between:

- Vendor-provided compatibility claims.
- Implementation-specific integration tests.
- Independent interoperability tests.
- Specification-based conformance tests.
- Formal certification issued by an authorized organization.

Formal certification may provide relevant evidence within its documented scope.

Certification must not automatically establish the security of unrelated capabilities, configurations, extensions, or later product versions.

## 5. Domain Boundaries

| Responsibility | Primary Domain |
|---|---|
| Local identity representation and lifecycle | Identity |
| Identity provisioning and directory synchronization | Identity |
| Local identifier and attribute management | Identity |
| Primary authentication methods | Authentication |
| Authenticator lifecycle | Authentication |
| Authentication assurance establishment | Authentication |
| Authentication flow execution | Authentication |
| Access material issuance and local validation | Session & Token Management |
| Local session lifecycle | Session & Token Management |
| Access material protection | Session & Token Management |
| Local access invalidation | Session & Token Management |
| Access control models and policies | Authorization |
| Delegation authority and effective permissions | Authorization |
| Resource authorization decisions and enforcement | Authorization |
| Continuous authorization decisions | Authorization |
| Cross-system authorization transactions | Protocols & Federation |
| Identity assertion exchange | Protocols & Federation |
| Federation trust and assertion validation | Protocols & Federation |
| Cross-system sign-on and logout coordination | Protocols & Federation |
| Federated identity linking and brokering | Protocols & Federation |
| Cross-system trust establishment | Protocols & Federation |
| Standardized security material exchange | Protocols & Federation |
| Cross-system security signal exchange | Protocols & Federation |
| Protocol interoperability and conformance | Protocols & Federation |
| General communication infrastructure | Infrastructure |
| General cryptographic key infrastructure | Infrastructure |
| Product-wide integration documentation | Product Assessment |

Cross-domain interactions must be evaluated according to the responsibility of each participating domain.

For example, a federated authentication transaction may involve:

- Authentication of a subject by an identity provider.
- Issuance and exchange of an identity assertion.
- Validation of the assertion by a relying party.
- Establishment of a local authentication session.
- Evaluation of resource access permissions.

These responsibilities belong to their respective domains.

The assessment must not award duplicate credit for the same underlying outcome merely because it appears in multiple protocol operations or domain contexts.

Mechanism-specific requirements and general security requirements must have clearly defined criterion ownership.

## 6. Applicability

Products may differ in their cross-system responsibilities, protocol roles, trust models, supported participants, and interoperability requirements.

A product is not inherently required to support:

- OAuth.
- OpenID Connect.
- SAML.
- OpenID Federation.
- Standardized token exchange.
- Dynamic participant registration.
- Dynamic federation.
- Single sign-on.
- Cross-system logout.
- Identity brokering.
- Federated account linking.
- Security signal exchange.
- A particular federation assurance framework.
- A particular high-security protocol profile.
- Every standardized protocol extension.

Applicability must be determined through predefined product profiles, criterion-specific conditions, and actual product responsibilities.

The absence of a named protocol must not automatically make its underlying functional or security outcomes non-applicable.

An unsupported outcome must not be classified as non-applicable solely because the selected architecture or protocol cannot provide it.

Where an applicable criterion explicitly requires standardized interoperability, an alternative non-interoperable mechanism must not be accepted as an equivalent capability.

Where an applicable criterion evaluates a general functional or security outcome, an alternative mechanism may satisfy the criterion through demonstrated equivalence.

Requirements arising from implemented specifications, claimed protocol profiles, supported integrations, or explicit product guarantees remain applicable.

The assessment must distinguish between:

- Native protocol implementations.
- Supported protocol integrations.
- Supported protocol adapters.
- Independently implementable alternative protocols.
- Product-specific communication mechanisms.
- Custom protocol implementations required from the adopting application.
- Responsibilities outside the applicable product scope.

The theoretical ability to implement a protocol using arbitrary application code must not automatically be treated as an implemented product capability.

## 7. Evaluation and Evidence Considerations

### 7.1. Protocol and Trust Model Identification

The assessment must identify the actual protocol and trust model before evaluating its security properties.

Relevant information may include:

- Participants and their responsibilities.
- Trust boundaries.
- Participant authentication mechanisms.
- Communication channels.
- Message and artifact types.
- Transaction lifecycle.
- State and context dependencies.
- Cryptographic mechanisms.
- Authority and assurance semantics.
- Failure behavior.
- Deployment assumptions.
- External security dependencies.

Product-specific terminology must be mapped to its actual technical meaning.

Similar terminology must not be treated as proof that two mechanisms have equivalent behavior.

### 7.2. Equivalence Assessment Procedure

Where a product uses an alternative approach to satisfy an outcome-based criterion derived from an established specification, the assessment must:

1. Identify the required outcome.
2. Identify the applicable security properties.
3. Identify the relevant threats and trust assumptions.
4. Identify the alternative mechanism and its actual behavior.
5. Determine which required properties are demonstrated.
6. Identify missing properties and additional assumptions.
7. Evaluate applicable negative, failure, and lifecycle scenarios.
8. Record the evidence supporting the equivalence conclusion.
9. Record limitations and unresolved uncertainty.

The assessment must not require an alternative approach to reproduce the internal structure of the reference protocol when that structure is not necessary to achieve the required outcome.

The assessment must not weaken the required outcome to accommodate limitations of the evaluated product.

Equivalence conclusions must be specific to the evaluated criterion and applicable conditions.

A demonstrated equivalence for one criterion must not automatically establish equivalence for other criteria or for the reference protocol as a whole.

### 7.3. Equivalence Findings

An equivalence assessment may produce the following findings:

| Finding | Meaning |
|---|---|
| Demonstrated | Sufficient evidence establishes the required equivalence within the evaluated scope. |
| Partially Demonstrated | Some required outcomes or security properties are established, but others remain unmet or unverified. |
| Not Equivalent | Evidence establishes that one or more required outcomes or security properties are not satisfied. |
| Undetermined | Available evidence is insufficient to establish or reject equivalence. |
| Not Applicable | The equivalence question is outside the applicable criterion scope. |

These findings describe equivalence evidence and must not be interpreted as independent numerical scores.

An undetermined equivalence finding must not automatically be treated as a demonstrated security failure.

It must also not receive credit as verified equivalence.

The final scoring and evidence methodology defines how these findings contribute to criterion results and assessment coverage.

### 7.4. Security Verification

Protocol security evaluation must consider applicable positive and negative scenarios.

Relevant security scenarios may include:

- Unauthorized participant interactions.
- Participant or issuer substitution.
- Incorrect recipient acceptance.
- Message injection.
- Message modification.
- Transaction substitution.
- Replay of previously accepted artifacts.
- Cross-context artifact reuse.
- Unauthorized authority expansion.
- Trust relationship manipulation.
- Authentication or assurance downgrade.
- Redirect or callback manipulation.
- Account linking conflicts.
- Compromised participant credentials.
- Invalid or expired security material.
- Unavailable trust or validation dependencies.

The assessment must consider protocol-specific threats and additional threats introduced by alternative approaches.

A successful legitimate interaction does not establish resistance to malicious interactions.

### 7.5. Complete Interaction Lifecycle

Cross-system security mechanisms must be evaluated throughout their applicable lifecycle.

Relevant lifecycle stages may include:

- Participant onboarding.
- Trust establishment.
- Transaction initiation.
- Request processing.
- Approval or authentication.
- Response processing.
- Security material issuance.
- Security material consumption.
- Access establishment.
- Context changes.
- Trust or authority changes.
- Termination.
- Recovery.
- Participant removal.

Security properties demonstrated during one stage must not automatically be attributed to the complete lifecycle.

The assessment must consider interactions between participants, protocol operations, local state, and external dependencies.

### 7.6. Interoperability Evidence

Interoperability claims should be supported by evidence appropriate to their scope.

Relevant evidence may include:

- Published protocol specifications.
- Public interface contracts.
- Independent implementations.
- Integration tests.
- Protocol traces.
- Conformance test suites.
- Interoperability test results.
- Compatibility matrices.
- Independent certification records.
- Documented compatibility limitations.

The availability of a product-specific SDK may demonstrate supported integration but does not independently establish protocol interoperability.

A protocol specification may establish independent implementability without proving that independent implementations currently exist.

The assessment must report these distinctions.

### 7.7. Conformance Evidence

Where specification conformance is evaluated, the assessment must identify:

- The specification and version.
- The implemented protocol role.
- The applicable profile.
- Mandatory requirements.
- Conditional requirements.
- Implemented optional capabilities.
- Applicable updates and errata.
- Known implementation limitations.
- Available conformance evidence.

Optional specification features must not be treated as mandatory unless required by the applicable profile or criterion.

Deprecated or insecure protocol modes must not receive positive quality credit merely because they remain described in an older specification.

The assessment must consider current applicable security guidance.

### 7.8. Evidence Sufficiency and Independent Analysis

Evidence may include:

- Source code inspection.
- Protocol specification inspection.
- Threat model analysis.
- Configuration inspection.
- Functional testing.
- Security testing.
- Concurrency and failure testing.
- Independent security reviews.
- Formal analysis.
- Interoperability testing.
- Conformance testing.
- Operational evidence.

The required evidence must be proportionate to the evaluated claim.

A standardized protocol may benefit from existing independent protocol analysis, but its implementation still requires evaluation.

An alternative protocol may require additional design-level analysis where relevant security properties have not been independently established.

The absence of independent analysis must not automatically establish insecurity.

However, unsupported security claims must remain unverified.

A reviewer must not lower the evidence threshold because a product is familiar, widely adopted, open source, commercially successful, or associated with the reviewer.

### 7.9. Configuration and Deployment Variants

Where a product supports multiple protocols, trust models, participant roles, or deployment configurations, materially different variants must be evaluated according to their applicable behavior.

Security properties demonstrated in one configuration must not automatically be attributed to another configuration.

The assessment must distinguish between:

- Default behavior.
- Supported secure configurations.
- Optional protocol extensions.
- Legacy compatibility modes.
- External security dependencies.
- Custom implementations required from the adopting application.

A secure configuration must not conceal insecure default behavior.

Support for a secure protocol profile must not conceal weaknesses in other supported configurations.

### 7.10. Protocol and Federation Experience

Experience evaluation must consider the needs of developers, administrators, operators, integration partners, and end users.

Relevant considerations may include:

- Clarity of participant responsibilities.
- Discoverability of supported protocol capabilities.
- Availability of integration guidance.
- Ease of trust configuration.
- Ease of secure participant onboarding.
- Quality of protocol diagnostics.
- Clarity of interoperability limitations.
- Understandability of consent and approval interactions.
- Reliability of sign-on and logout experiences.
- Ease of managing trust and protocol changes.

The use of a familiar industry standard may provide experience benefits where it demonstrably reduces integration effort or operational complexity.

An alternative approach may provide equivalent or improved experience where supported by evidence.

Neither familiarity nor novelty must automatically determine the experience assessment.

## 8. Industry References

The following publications provide the initial reference foundation for Protocols & Federation domain criteria.

References may inform general outcomes, mechanism-specific requirements, interoperability criteria, or specification conformance criteria.

Their inclusion does not require every product to implement every referenced protocol.

### 8.1. Digital Identity and Federation

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-63-4 — Digital Identity Guidelines](https://doi.org/10.6028/NIST.SP.800-63-4) | Revision 4, 2025 | Digital identity, assurance, and risk management |
| [NIST SP 800-63C-4 — Federation and Assertions](https://doi.org/10.6028/NIST.SP.800-63C-4) | Revision 4, 2025 | Federation trust, assertions, federation assurance, and participant responsibilities |
| [NIST SP 800-63B-4 — Authentication and Authenticator Management](https://doi.org/10.6028/NIST.SP.800-63B-4) | Revision 4, 2025 | Authentication context, assurance, and session relationships |

Primary reference areas in NIST SP 800-63C-4 include:

| Section | Subject |
|---|---|
| 2 | Federation Assurance Levels |
| 3 | Common Federation Requirements |
| 4 | General-Purpose IdP |
| 5 | Subscriber-Controlled Wallets |
| 7 | Privacy Considerations |
| 8 | Usability Considerations |

NIST federation guidance provides a foundation for evaluating trust relationships, assertion protection, recipient restriction, replay protection, identity association, and federation assurance.

NIST requirements must be interpreted according to their applicable scope and assurance objectives.

Human federation assurance requirements must not automatically be applied to non-human trust models.

### 8.2. Application Security Verification

| Reference | Version / Publication | Relevance |
|---|---|---|
| [OWASP Application Security Verification Standard](https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release) | 5.0.0, 2025 | Application security verification requirements |
| [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/v42/) | 4.2 | Application security testing methodology |

Relevant ASVS chapters include:

| Chapter | Subject |
|---|---|
| V6 | Authentication |
| V7 | Session Management |
| V8 | Authorization |
| V9 | Self-contained Tokens |
| V10 | OAuth and OIDC |
| V11 | Cryptography |
| V12 | Secure Communication |

V10 provides the primary OAuth and OpenID Connect reference area.

Other chapters provide applicable security requirements for authentication, access material, authorization, cryptography, and communication.

OAuth-specific and OpenID Connect-specific requirements must be distinguished from generally applicable security outcomes.

ASVS verification levels and WSTG test results must not be directly equated with ARS scores.

### 8.3. OAuth Authorization Framework and Security

| Reference | Publication | Relevance |
|---|---|---|
| [RFC 6749 — The OAuth 2.0 Authorization Framework](https://www.rfc-editor.org/info/rfc6749) | 2012 | Authorization framework and participant responsibilities |
| [RFC 6750 — The OAuth 2.0 Authorization Framework: Bearer Token Usage](https://www.rfc-editor.org/info/rfc6750) | 2012 | Bearer access token usage |
| [RFC 9700 — Best Current Practice for OAuth 2.0 Security](https://www.rfc-editor.org/info/rfc9700) | BCP 240, 2025 | Current OAuth security requirements and recommendations |
| [RFC 7636 — Proof Key for Code Exchange by OAuth Public Clients](https://www.rfc-editor.org/info/rfc7636) | 2015 | Authorization code transaction binding |
| [RFC 8252 — OAuth 2.0 for Native Apps](https://www.rfc-editor.org/info/rfc8252) | BCP 212, 2017 | Native application authorization security |
| [RFC 8628 — OAuth 2.0 Device Authorization Grant](https://www.rfc-editor.org/info/rfc8628) | 2019 | Authorization for input-constrained devices |
| [RFC 10017 — OAuth 2.0 for Browser-Based Applications](https://www.rfc-editor.org/info/rfc10017) | BCP 212, 2026 | Browser-based application security and deployment patterns |
| [RFC 9207 — OAuth 2.0 Authorization Server Issuer Identification](https://www.rfc-editor.org/info/rfc9207) | 2022 | Authorization server identification and mix-up attack mitigation |

RFC 9700 updates the security guidance associated with RFC 6749, RFC 6750, and RFC 6819.

OAuth implementations must be evaluated using applicable current security guidance rather than relying exclusively on the original OAuth 2.0 specifications.

The presence of a mechanism in an older specification does not establish that its continued use is appropriate.

### 8.4. OAuth Participant Management and Advanced Interactions

| Reference | Publication | Relevance |
|---|---|---|
| [RFC 7591 — OAuth 2.0 Dynamic Client Registration Protocol](https://www.rfc-editor.org/info/rfc7591) | 2015 | Dynamic participant registration |
| [RFC 7592 — OAuth 2.0 Dynamic Client Registration Management Protocol](https://www.rfc-editor.org/info/rfc7592) | 2015 | Registered participant lifecycle management |
| [RFC 8414 — OAuth 2.0 Authorization Server Metadata](https://www.rfc-editor.org/info/rfc8414) | 2018 | Authorization server metadata and discovery |
| [RFC 9728 — OAuth 2.0 Protected Resource Metadata](https://www.rfc-editor.org/info/rfc9728) | 2025 | Protected resource metadata |
| [RFC 7521 — Assertion Framework for OAuth 2.0 Client Authentication and Authorization Grants](https://www.rfc-editor.org/info/rfc7521) | 2015 | Assertion-based client authentication and grants |
| [RFC 7522 — Security Assertion Markup Language (SAML) 2.0 Profile for OAuth 2.0 Client Authentication and Authorization Grants](https://www.rfc-editor.org/info/rfc7522) | 2015 | SAML assertion integration |
| [RFC 7523 — JSON Web Token (JWT) Profile for OAuth 2.0 Client Authentication and Authorization Grants](https://www.rfc-editor.org/info/rfc7523) | 2015 | JWT assertion integration |
| [RFC 8707 — Resource Indicators for OAuth 2.0](https://www.rfc-editor.org/info/rfc8707) | 2020 | Resource-specific access requests |
| [RFC 9101 — The OAuth 2.0 Authorization Framework: JWT-Secured Authorization Request (JAR)](https://www.rfc-editor.org/info/rfc9101) | 2021 | Protected authorization requests |
| [RFC 9126 — OAuth 2.0 Pushed Authorization Requests](https://www.rfc-editor.org/info/rfc9126) | 2021 | Direct authorization request submission |
| [RFC 9396 — OAuth 2.0 Rich Authorization Requests](https://www.rfc-editor.org/info/rfc9396) | 2023 | Structured authorization requirements |
| [RFC 9470 — OAuth 2.0 Step Up Authentication Challenge Protocol](https://www.rfc-editor.org/info/rfc9470) | 2023 | Cross-system authentication assurance requirements |

These specifications define distinct protocol capabilities and extensions.

Their applicability depends on the supported OAuth roles, interaction scenarios, and claimed profiles.

A product is not required to implement every OAuth extension solely because it supports OAuth.

### 8.5. Token Exchange and Access Material Interoperability

| Reference | Publication | Relevance |
|---|---|---|
| [RFC 7009 — OAuth 2.0 Token Revocation](https://www.rfc-editor.org/info/rfc7009) | 2013 | Standardized token revocation |
| [RFC 7662 — OAuth 2.0 Token Introspection](https://www.rfc-editor.org/info/rfc7662) | 2015 | Standardized access material state queries |
| [RFC 8693 — OAuth 2.0 Token Exchange](https://www.rfc-editor.org/info/rfc8693) | 2020 | Security material exchange, delegation, and impersonation |
| [RFC 8705 — OAuth 2.0 Mutual-TLS Client Authentication and Certificate-Bound Access Tokens](https://www.rfc-editor.org/info/rfc8705) | 2020 | Client authentication and certificate-bound access |
| [RFC 9068 — JSON Web Token (JWT) Profile for OAuth 2.0 Access Tokens](https://www.rfc-editor.org/info/rfc9068) | 2021 | Interoperable JWT access token representation |
| [RFC 9449 — OAuth 2.0 Demonstrating Proof of Possession (DPoP)](https://www.rfc-editor.org/info/rfc9449) | 2023 | Application-layer proof-of-possession access |
| [RFC 8725 — JSON Web Token Best Current Practices](https://www.rfc-editor.org/info/rfc8725) | BCP 225, 2020 | Secure JWT processing |

These references inform cross-system protocol interactions and interoperability.

General access material lifecycle and protection requirements primarily belong to the Session & Token Management domain.

### 8.6. OpenID Connect

| Reference | Version / Publication | Relevance |
|---|---|---|
| [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0-errata2.html) | 1.0, Errata Set 2, 2023 | Federated authentication, identity assertions, and claims |
| [OpenID Connect Discovery](https://openid.net/specs/openid-connect-discovery-1_0-errata2.html) | 1.0, Errata Set 2, 2023 | Provider discovery and metadata |
| [OpenID Connect Dynamic Client Registration](https://openid.net/specs/openid-connect-registration-1_0-errata2.html) | 1.0, Errata Set 2, 2023 | Relying party registration |
| [OpenID Connect Session Management](https://openid.net/specs/openid-connect-session-1_0.html) | 1.0, Final Specification, 2022 | Cross-system session coordination |
| [OpenID Connect RP-Initiated Logout](https://openid.net/specs/openid-connect-rpinitiated-1_0.html) | 1.0, Final Specification, 2022 | Relying party-initiated logout |
| [OpenID Connect Front-Channel Logout](https://openid.net/specs/openid-connect-frontchannel-1_0.html) | 1.0, Final Specification, 2022 | User-agent-mediated logout |
| [OpenID Connect Back-Channel Logout](https://openid.net/specs/openid-connect-backchannel-1_0-errata1.html) | 1.0, Errata Set 1, 2023 | Direct participant logout communication |
| [OpenID Connect Client-Initiated Backchannel Authentication Flow — Core](https://openid.net/specs/openid-client-initiated-backchannel-authentication-core-1_0.html) | 1.0, Final Specification, 2021 | Decoupled authentication interactions |

OpenID Connect requirements must be evaluated according to the implemented roles, flows, and applicable specification profiles.

OAuth authorization support must not automatically be interpreted as OpenID Connect authentication support.

The use of JWT does not establish OpenID Connect conformance.

### 8.7. SAML Federation

| Reference | Version / Publication | Relevance |
|---|---|---|
| [Assertions and Protocols for the OASIS Security Assertion Markup Language](https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf) | SAML 2.0, OASIS Standard, 2005 | Assertion and protocol semantics |
| [Bindings for the OASIS Security Assertion Markup Language](https://docs.oasis-open.org/security/saml/v2.0/saml-bindings-2.0-os.pdf) | SAML 2.0, OASIS Standard, 2005 | Protocol message transport |
| [Profiles for the OASIS Security Assertion Markup Language](https://docs.oasis-open.org/security/saml/v2.0/saml-profiles-2.0-os.pdf) | SAML 2.0, OASIS Standard, 2005 | Federation, single sign-on, and logout profiles |
| [Metadata for the OASIS Security Assertion Markup Language](https://docs.oasis-open.org/security/saml/v2.0/saml-metadata-2.0-os.pdf) | SAML 2.0, OASIS Standard, 2005 | Participant metadata and trust configuration |
| [Security and Privacy Considerations for the OASIS Security Assertion Markup Language](https://docs.oasis-open.org/security/saml/v2.0/saml-sec-consider-2.0-os.pdf) | SAML 2.0, 2005 | Federation threats and security considerations |

Applicable SAML errata, profiles, and current security guidance must be considered during criterion development.

The age of a specification must not, by itself, determine its security assessment.

SAML implementations must be evaluated according to their actual security properties, supported profiles, cryptographic choices, and implementation correctness.

### 8.8. Advanced Security Profiles

| Reference | Version / Publication | Relevance |
|---|---|---|
| [FAPI 2.0 Security Profile](https://openid.net/specs/fapi-security-profile-2_0-final.html) | 2.0, Final Specification, 2025 | High-security OAuth interactions |
| [FAPI Working Group Specifications](https://openid.net/wg/fapi/specifications/) | Official specification catalog | Applicable FAPI profiles, extensions, and security models |

High-security protocol profiles provide additional requirements for particular security and interoperability objectives.

The absence of FAPI support must not automatically be treated as a general protocol security deficiency.

Where a product claims FAPI conformance, the applicable profile requirements must be evaluated.

Alternative approaches may satisfy individual outcome-based security criteria derived from a FAPI security model without establishing FAPI conformance.

### 8.9. Security Signal Exchange

| Reference | Version / Publication | Relevance |
|---|---|---|
| [RFC 8417 — Security Event Token (SET)](https://www.rfc-editor.org/info/rfc8417) | 2018 | Security event representation |
| [RFC 8935 — Push-Based Security Event Token (SET) Delivery Using HTTP](https://www.rfc-editor.org/info/rfc8935) | 2020 | Push-based security event delivery |
| [RFC 8936 — Poll-Based Security Event Token (SET) Delivery Using HTTP](https://www.rfc-editor.org/info/rfc8936) | 2020 | Poll-based security event delivery |
| [RFC 9493 — Subject Identifiers for Security Event Tokens](https://www.rfc-editor.org/info/rfc9493) | 2023 | Security event subject identification |
| [OpenID Shared Signals Framework](https://openid.net/specs/openid-sharedsignals-framework-1_0-final.html) | 1.0, Final Specification, 2025 | Interoperable security signal exchange |
| [OpenID Continuous Access Evaluation Profile](https://openid.net/specs/openid-caep-1_0-final.html) | 1.0, Final Specification, 2025 | Access-related security event semantics |
| [OpenID Risk Incident Sharing and Coordination](https://openid.net/specs/openid-risc-1_0-final.html) | 1.0, Final Specification, 2025 | Cross-system risk and security incident signals |

These references inform standardized security signal representation, delivery, and participant interaction.

Equivalent non-standardized signal exchange mechanisms may satisfy applicable outcome-based criteria.

Standardized signal exchange must be distinguished from the actual enforcement of authentication, authorization, or access invalidation decisions.

### 8.10. Alternative and Emerging Trust Models

| Reference | Version / Publication | Relevance |
|---|---|---|
| [RFC 9635 — Grant Negotiation and Authorization Protocol (GNAP)](https://www.rfc-editor.org/info/rfc9635) | 2024 | Alternative authorization negotiation framework |
| [RFC 9767 — Grant Negotiation and Authorization Protocol Resource Server Connections](https://www.rfc-editor.org/info/rfc9767) | 2025 | GNAP resource server interactions |
| [W3C Verifiable Credentials Data Model](https://www.w3.org/TR/vc-data-model-2.0/) | Version 2.0, W3C Recommendation, 2025 | Verifiable credential representation and presentation |
| [W3C Decentralized Identifiers (DIDs)](https://www.w3.org/TR/did-core/) | Version 1.0, W3C Recommendation, 2022 | Decentralized identifier and verification concepts |
| [OpenID Foundation Specification Catalog](https://openid.net/developers/specs/) | Official specification catalog | Federation, credential issuance, credential presentation, and evolving identity specifications |

These references provide foundations for evaluating alternative authorization and identity trust models.

Publication maturity and adoption maturity must be distinguished.

A formally published specification may still represent an emerging implementation ecosystem.

Emerging mechanisms must not automatically become universal baseline requirements.

Additional specifications, including OpenID Federation, OpenID for Verifiable Presentations, and OpenID for Verifiable Credential Issuance, should be incorporated through explicitly versioned references when corresponding atomic criteria are established.

### 8.11. Communication and Cryptographic Security

| Reference | Publication | Relevance |
|---|---|---|
| [RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3](https://www.rfc-editor.org/info/rfc8446) | 2018 | Protected cross-system communication |
| [RFC 9325 — Recommendations for Secure Use of Transport Layer Security (TLS) and Datagram Transport Layer Security (DTLS)](https://www.rfc-editor.org/info/rfc9325) | BCP 195, 2022 | Secure communication configuration |
| [RFC 5280 — Internet X.509 Public Key Infrastructure Certificate and Certificate Revocation List (CRL) Profile](https://www.rfc-editor.org/info/rfc5280) | 2008 | Certificate-based trust and validation |
| [RFC 7515 — JSON Web Signature (JWS)](https://www.rfc-editor.org/info/rfc7515) | 2015 | Signed message integrity |
| [RFC 7516 — JSON Web Encryption (JWE)](https://www.rfc-editor.org/info/rfc7516) | 2015 | Encrypted message representation |
| [RFC 7517 — JSON Web Key (JWK)](https://www.rfc-editor.org/info/rfc7517) | 2015 | Verification key representation |
| [RFC 7519 — JSON Web Token (JWT)](https://www.rfc-editor.org/info/rfc7519) | 2015 | Token and assertion representation |
| [W3C XML Signature Syntax and Processing](https://www.w3.org/TR/xmldsig-core1/) | Version 1.1, W3C Recommendation, 2013 | XML signature processing |

These references apply according to the communication and cryptographic mechanisms implemented by the evaluated product.

The use of a recognized message format or cryptographic primitive does not establish the security of the complete protocol.

### 8.12. Implementation Guidance

The following OWASP Cheat Sheets provide supplementary implementation guidance.

| Reference | Relevance |
|---|---|
| [OAuth2 Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html) | OAuth security and implementation guidance |
| [SAML Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html) | SAML assertion processing and federation security |
| [Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) | Applicable authentication security requirements |
| [Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | Authority and access enforcement |
| [Unvalidated Redirects and Forwards Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) | Redirect and callback security |
| [Transport Layer Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html) | Secure cross-system communication |
| [XML Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/XML_Security_Cheat_Sheet.html) | Secure XML processing |
| [REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) | API-based protocol security |

OWASP Cheat Sheets are continuously maintained documents.

Criterion-level references should identify a specific revision, repository commit, or dated snapshot where reproducibility requires a fixed reference.

### 8.13. Draft and Evolving Specifications

Draft specifications may inform emerging capability assessments and future criterion development.

They must not be represented as finalized standards.

For example:

| Reference | Status |
|---|---|
| [OAuth 2.1 Authorization Framework](https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/) | Active Internet-Draft as of 12 December 2026 |

The specific draft revision must be recorded when a draft is used as an evaluation reference.

Draft requirements must not automatically be treated as established baseline requirements.

Security requirements independently supported by finalized publications may remain applicable regardless of their inclusion in a draft specification.

### 8.14. Reference Interpretation

Each atomic criterion must identify:

- Its applicable source references.
- The relevant publication or version.
- The applicable section or control identifier.
- The publication status.
- The nature of the referenced requirement or recommendation.
- The applicable protocol roles and conditions.
- The required functional or security outcome.
- Whether standardized interoperability is required.
- Whether alternative mechanisms may satisfy the criterion.
- Any ARS-specific interpretation or extension.

Protocol-specific requirements must not be generalized into universal implementation requirements without justification.

Where a criterion permits alternative mechanisms, the required equivalence properties must be defined independently of the evaluated product.

Where an applicable specification mandates a particular mechanism, protocol neutrality does not override that requirement.

Applicable updates, errata, successor publications, and current security guidance must be considered during criterion development.

ARS does not provide formal certification against the referenced publications.

## 9. Specification Status

This document defines the initial Protocols & Federation domain taxonomy, protocol-neutral evaluation principles, equivalence assessment methodology, and industry reference foundation.

Atomic criteria, scoring anchors, applicability rules, evidence requirements, and criterion-level industry mappings remain to be defined.

The equivalence findings defined in this document must be aligned with the general ARS evidence and scoring methodology.

The taxonomy and reference foundation may evolve as additional protocols, trust models, interoperability requirements, and security mechanisms are incorporated into the standard.