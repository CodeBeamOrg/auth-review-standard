# Session & Token Management

| Property | Value |
|---|---|
| Domain ID | STM |
| Domain Group | Core |
| Status | Draft |

See the [six Draft criterion catalogs and topic inventory](../criteria/session-and-token-management/coverage.md), [scope scenarios](../scenarios/session-and-token-management.yaml), and [independent Security Gates](../security-gates/session-and-token-management.yaml).

## 1. Purpose

The Session & Token Management domain evaluates a product's capabilities, implementation quality, and experience related to establishing, representing, maintaining, validating, protecting, and terminating authenticated or delegated access.

The domain evaluates the security and functional outcomes of access lifecycle management rather than prescribing specific implementation mechanisms.

A product may implement these responsibilities through server-maintained sessions, reference tokens, self-contained tokens, cryptographic proofs, connection-bound mechanisms, or other suitable approaches.

No particular session architecture, token format, transport mechanism, persistence model, or validation strategy is inherently preferred.

## 2. Scope

The Session & Token Management domain covers:

- Access establishment and representation.
- Access validation and validity enforcement.
- Access continuity, expiration, and renewal.
- Access termination and invalidation.
- Session context, visibility, and control.
- Protection of session and token material.

The domain applies to human and non-human subjects, including users, services, machines, workloads, devices, and software agents, according to their applicable access models.

The domain distinguishes the validity of authenticated or delegated access from the verification of primary authentication material and the authorization of specific actions.

## 3. Architecture-Neutral Evaluation

### 3.1. Outcome-Based Evaluation

Evaluation criteria must primarily describe required capabilities, observable behavior, security properties, or measurable outcomes.

Criteria must not require a specific implementation mechanism unless that mechanism is explicitly part of the capability being evaluated or is required by an applicable external specification.

The existence of an implementation mechanism does not, by itself, demonstrate that its intended outcome has been achieved.

### 3.2. Implementation Equivalence

Different implementation approaches may satisfy the same criterion when they provide equivalent outcomes under the applicable requirements, threat model, and operating conditions.

Examples of implementation approaches include:

- Stateful access management.
- Stateless access management.
- Combined stateful and stateless approaches.
- Reference-based access representation.
- Self-contained access representation.
- Bearer-based access.
- Proof-of-possession access.
- Local validation.
- Remote validation.
- Combined validation strategies.

These approaches must not receive inherently different scores solely because of their architectural classification.

Equivalence must be established through evidence rather than assumed from architectural descriptions.

### 3.3. Conditional Requirements

Mechanism-specific requirements apply when the evaluated product implements, supports, or is responsible for the relevant mechanism.

For example:

- JWT-specific requirements apply to JWT implementations.
- Reference-token requirements apply to reference-token implementations.
- Cookie-specific requirements apply to cookie-based transport.
- Refresh-token requirements apply to refresh-token mechanisms.
- Proof-of-possession requirements apply to mechanisms claiming proof of possession.

A product must not receive a quality penalty solely for not implementing a mechanism that is outside its applicable scope.

However, the absence of a mechanism does not exempt the product from an applicable outcome-based requirement.

### 3.4. Security Invariants

Architectural neutrality does not permit the relaxation of applicable security requirements.

Regardless of implementation approach, a product must satisfy the security properties required by its supported access model.

Applicable security properties may include:

- Authenticity and integrity of access material.
- Resistance to unauthorized access establishment.
- Correct enforcement of validity constraints.
- Protection against access material substitution.
- Prevention of unauthorized privilege or assurance elevation.
- Enforcement of expiration and invalidation guarantees.
- Protection against applicable replay and theft threats.
- Isolation between subjects and security contexts.
- Prevention of unauthorized access continuation.

Security requirements must be evaluated according to the actual responsibilities and threat model of the product.

### 3.5. Explicit Architectural Trade-offs

Architectural decisions may affect security, performance, availability, consistency, scalability, privacy, and operational complexity.

These effects must be evaluated through their observable consequences.

For example, a locally validated access token may reduce dependency on a remote service while introducing limitations on immediate invalidation.

Neither characteristic is inherently positive or negative in isolation.

The assessment must determine whether the resulting behavior satisfies the applicable requirements.

### 3.6. Access Model Distinctions

An authentication session, access token, refresh token, identity assertion, and authentication credential may serve different purposes.

They must not be treated as interchangeable solely because they contain or reference identity information.

In particular:

- Valid access material does not necessarily establish current user presence.
- Access renewal does not necessarily constitute reauthentication.
- An identity assertion does not necessarily authorize resource access.
- Client-side removal of access material does not necessarily invalidate other copies.
- Token expiration does not necessarily establish that an authentication session has ended.
- A device identifier does not, by itself, establish cryptographic possession or device authenticity.

The evaluation must identify the actual purpose, trust boundary, and validity semantics of each mechanism.

### 3.7. Capability and Quality Independence

Capability evaluates which access lifecycle outcomes and scenarios the product supports.

Quality evaluates whether supported outcomes are achieved securely, correctly, and reliably.

Experience evaluates how effectively those outcomes can be configured, integrated, operated, and used.

The absence of an advanced capability must not automatically reduce the quality assessment of unrelated implemented capabilities.

However, an absent control required for the secure operation of an implemented capability constitutes a quality deficiency rather than a non-applicable requirement.

## 4. Subdomains

### STM.01 — Access Establishment & Representation

Evaluates how authenticated or delegated access is established and represented within the applicable security context.

#### Evaluation Topics

| ID | Topic |
|---|---|
| STM.01.01 | Access Establishment |
| STM.01.02 | Access Material Issuance |
| STM.01.03 | Access Representation Models |
| STM.01.04 | Subject and Principal Association |
| STM.01.05 | Access Purpose and Context |
| STM.01.06 | Identity and Assurance Information |
| STM.01.07 | Access Material Uniqueness |
| STM.01.08 | Issuance Policies and Constraints |
| STM.01.09 | Access Representation Extensibility |

#### Evaluation Dimensions

- **Capability:** Supported access establishment scenarios, representation models, issuance policies, context information, and extension mechanisms.
- **Quality:** Issuance correctness, authenticity, integrity, subject association, context isolation, and resistance to unauthorized access establishment.
- **Experience:** Ease of establishing access, configuring issuance behavior, consuming access information, and extending representation mechanisms.

Access must be established only through an authorized issuance process or an appropriately validated authentication or delegation outcome.

Access representation must preserve the security properties and restrictions of the underlying authentication or authorization context.

A product must not receive additional capability credit solely for offering multiple representations of the same access outcome.

Support for standardized representations may be evaluated separately where interoperability constitutes a distinct capability.

### STM.02 — Access Validation & Enforcement

Evaluates how a product determines whether presented access material remains valid and suitable for its intended security context.

#### Evaluation Topics

| ID | Topic |
|---|---|
| STM.02.01 | Access Material Resolution |
| STM.02.02 | Authenticity and Integrity Validation |
| STM.02.03 | Issuer and Trust Validation |
| STM.02.04 | Intended Recipient and Purpose Validation |
| STM.02.05 | Temporal Validity Enforcement |
| STM.02.06 | Subject and Context Validation |
| STM.02.07 | Access State Validation |
| STM.02.08 | Validation Freshness and Consistency |
| STM.02.09 | Validation Policy Configuration |
| STM.02.10 | Validation Failure and Dependency Handling |
| STM.02.11 | Validation Performance and Efficiency |

#### Evaluation Dimensions

- **Capability:** Supported validation strategies, validity constraints, trust relationships, state verification mechanisms, and validation policies.
- **Quality:** Validation correctness, completeness, resistance to substitution and bypass, consistency, bounded staleness, and secure failure behavior.
- **Experience:** Ease of integrating validation, configuring trust and validity requirements, interpreting outcomes, and diagnosing failures.

Validation may be performed locally, remotely, through shared state, through cryptographic verification, or through a combination of mechanisms.

No validation strategy is inherently preferred.

Validation must establish the security properties required for the intended use of the access material.

The absence of a remote validation request must not automatically be interpreted as insufficient validation.

Conversely, successful cryptographic verification must not automatically be interpreted as proof that all applicable access state and validity requirements have been satisfied.

Access validity enforcement belongs to this domain. Decisions concerning permission to perform a particular operation belong to the Authorization domain.

### STM.03 — Access Continuity & Renewal

Evaluates how valid access is maintained over time without exceeding applicable lifetime, authentication freshness, or assurance requirements.

#### Evaluation Topics

| ID | Topic |
|---|---|
| STM.03.01 | Access Continuity |
| STM.03.02 | Absolute Lifetime Management |
| STM.03.03 | Inactivity Lifetime Management |
| STM.03.04 | Access Renewal |
| STM.03.05 | Access Material Replacement |
| STM.03.06 | Authentication Freshness Preservation |
| STM.03.07 | Persistent Access |
| STM.03.08 | Concurrent Renewal and State Transitions |
| STM.03.09 | Renewal Failure and Recovery |
| STM.03.10 | Access Lifetime and Renewal Policies |
| STM.03.11 | Automated Access Continuation |

#### Evaluation Dimensions

- **Capability:** Supported continuity models, lifetime controls, renewal mechanisms, persistence options, and automated continuation capabilities.
- **Quality:** Correct expiration enforcement, renewal integrity, preservation of applicable security constraints, consistency under concurrent operations, and prevention of unauthorized access extension.
- **Experience:** Ease of configuring lifetime policies, maintaining valid access, handling expiration, and recovering from renewal failures.

Access continuation may be implemented through session extension, token renewal, replacement of access material, reauthentication, or other suitable mechanisms.

A refresh token is one possible implementation mechanism and must not be treated as a universal requirement.

Access renewal must not increase authentication assurance or reset authentication freshness unless the required authentication event has occurred.

Renewal mechanisms must not permit terminated, expired, or otherwise invalid access to be extended contrary to applicable policies.

Where replacement or rotation is used, the validity and permitted reuse of previous access material must be explicitly defined and correctly enforced.

Concurrency handling must preserve applicable security invariants without requiring a particular locking, transaction, or synchronization mechanism.

### STM.04 — Access Termination & Invalidation

Evaluates the ability of a product to terminate access and prevent its subsequent unauthorized use.

#### Evaluation Topics

| ID | Topic |
|---|---|
| STM.04.01 | Explicit Access Termination |
| STM.04.02 | Automatic Access Termination |
| STM.04.03 | Administrative Access Invalidation |
| STM.04.04 | Security Event-Driven Invalidation |
| STM.04.05 | Targeted and Aggregate Invalidation |
| STM.04.06 | Invalidation Scope |
| STM.04.07 | Invalidation Effectiveness and Latency |
| STM.04.08 | Related Access Material Invalidation |
| STM.04.09 | Invalidation Propagation and Consistency |
| STM.04.10 | Termination and Renewal Interaction |
| STM.04.11 | Termination Failure and Recovery |

#### Evaluation Dimensions

- **Capability:** Supported termination scenarios, invalidation scopes, security event responses, and enforceable invalidation guarantees.
- **Quality:** Correctness, completeness, timeliness, consistency, and resistance to unauthorized continuation following termination.
- **Experience:** Ease of terminating access, managing invalidation policies, understanding termination outcomes, and recovering from operational failures.

Access termination may be implemented through state invalidation, expiration, cryptographic key changes, access versioning, remote verification, or other suitable mechanisms.

No specific revocation or invalidation mechanism is universally required.

The evaluation must distinguish between:

- Removal of access material from a client.
- Termination of a local authentication session.
- Invalidation of previously issued access material.
- Prevention of future access renewal.
- Termination of related sessions or delegated access.
- Propagation of invalidation across participating services.

These outcomes must not be assumed to occur together.

Expiration-based invalidation must not be represented as immediate invalidation unless the required outcome is actually achieved within the applicable time boundary.

Invalidation effectiveness must be evaluated against the required scope and maximum acceptable delay.

Where invalidation is distributed or asynchronous, the assessment must consider propagation delays, caching behavior, concurrent operations, and failure conditions.

An invalidated access context must not become valid again through an unauthorized renewal, replacement, or state transition.

### STM.05 — Session Context & Control

Evaluates the ability of a product to associate access with relevant security contexts and provide visibility and control over established access.

#### Evaluation Topics

| ID | Topic |
|---|---|
| STM.05.01 | Access Context Representation |
| STM.05.02 | Client and Application Association |
| STM.05.03 | Device Association |
| STM.05.04 | Context Binding and Verification |
| STM.05.05 | Concurrent Access Management |
| STM.05.06 | Access Limits and Admission Policies |
| STM.05.07 | Access Visibility and Inventory |
| STM.05.08 | Subject-Initiated Access Management |
| STM.05.09 | Administrative Access Management |
| STM.05.10 | Session Activity and Monitoring |
| STM.05.11 | Context Change Handling |

#### Evaluation Dimensions

- **Capability:** Supported access contexts, binding mechanisms, concurrent access controls, visibility, management operations, and contextual policies.
- **Quality:** Context integrity, binding correctness, isolation, policy enforcement, concurrency safety, and privacy protection.
- **Experience:** Ease of inspecting, configuring, managing, and understanding established access contexts.

The domain does not require a particular session hierarchy, device model, client registration model, or persistent session inventory.

Access context may be represented explicitly or established through other verifiable mechanisms.

Device association, device recognition, device trust, and cryptographic device binding must be distinguished from one another.

The existence of a client-supplied device identifier must not be interpreted as evidence of device authenticity or proof of possession.

Access limits must be evaluated according to their actual enforcement semantics and behavior under concurrent access establishment.

Session visibility must accurately represent the information available to the product and must not imply knowledge of access activity that the product cannot observe.

### STM.06 — Session & Token Protection

Evaluates mechanisms that protect access material and associated security information against unauthorized disclosure, modification, acquisition, and use.

#### Evaluation Topics

| ID | Topic |
|---|---|
| STM.06.01 | Access Material Generation |
| STM.06.02 | Access Material Confidentiality |
| STM.06.03 | Access Material Integrity Protection |
| STM.06.04 | Secure Access Material Transport |
| STM.06.05 | Client-Side Access Material Storage |
| STM.06.06 | Server-Side Access Material Storage |
| STM.06.07 | Access Material Exposure Prevention |
| STM.06.08 | Session Fixation Protection |
| STM.06.09 | Session Hijacking Protection |
| STM.06.10 | Replay and Unauthorized Reuse Protection |
| STM.06.11 | Sender-Constrained Access |
| STM.06.12 | Cross-Site Request Protection |
| STM.06.13 | Access Material Substitution Protection |
| STM.06.14 | Cryptographic Protection and Key Transition |
| STM.06.15 | Compromise Containment and Recovery |

#### Evaluation Dimensions

- **Capability:** Supported protection mechanisms, secure transport and storage options, binding capabilities, replay mitigation, and compromise containment controls.
- **Quality:** Effectiveness of applicable protections, cryptographic suitability, resistance to bypass, secure defaults, and preservation of security properties throughout the access lifecycle.
- **Experience:** Ease of securely configuring, integrating, maintaining, and troubleshooting protection mechanisms.

Access material may be transported through cookies, authorization headers, protocol messages, protected channels, or other suitable mechanisms.

No transport or storage mechanism is inherently preferred independently of its operating environment and applicable threat model.

The evaluation must consider the actual exposure characteristics of the selected mechanism.

Bearer-based access must be distinguished from access that requires cryptographic proof of possession.

Replay resistance must be evaluated according to the intended semantics of the access material. Repeated legitimate use of a bearer token must not automatically be classified as a replay vulnerability.

Cryptographic protections must be evaluated according to the security properties they provide rather than the number of supported algorithms.

Key transitions must preserve applicable validation, confidentiality, availability, and invalidation requirements.

Mechanism-specific security controls must be evaluated only where applicable, without excluding general security outcomes that remain required.

## 5. Domain Boundaries

| Responsibility | Primary Domain |
|---|---|
| Identity representation and lifecycle | Identity |
| Primary authentication material verification | Authentication |
| Authentication method and factor management | Authentication |
| Authentication assurance establishment | Authentication |
| Reauthentication execution | Authentication |
| Access establishment and representation | Session & Token Management |
| Access material issuance and protection | Session & Token Management |
| Access validity enforcement | Session & Token Management |
| Authentication freshness preservation during access continuation | Session & Token Management |
| Access lifetime and renewal | Session & Token Management |
| Access termination and invalidation | Session & Token Management |
| Session context and access management | Session & Token Management |
| Access material transport and storage security | Session & Token Management |
| Resource permission evaluation | Authorization |
| Access policy decisions | Authorization |
| Continuous authorization decisions | Authorization |
| Standardized authorization protocol processing | Protocols & Federation |
| Federated identity assertion processing | Protocols & Federation |
| Cross-system logout protocol coordination | Protocols & Federation |
| Cross-system security signal exchange | Protocols & Federation |
| General persistence and distributed infrastructure | Infrastructure |
| General cryptographic key infrastructure | Infrastructure |
| Product-wide monitoring and operational tooling | Product Assessment |

Cross-domain interactions must be evaluated according to the responsibility of each participating domain.

For example, an identity suspension event may require the termination of existing access.

The correctness of the identity state transition belongs to the Identity domain. The enforcement of access invalidation belongs to the Session & Token Management domain.

Similarly, an authorization policy may require additional authentication. The policy decision belongs to Authorization, the authentication operation belongs to Authentication, and the preservation of the resulting access context belongs to Session & Token Management.

The same atomic criterion must not be scored more than once.

## 6. Applicability

Products may differ in their access models, subject types, trust boundaries, validation responsibilities, and supported operating environments.

A product is not inherently required to support:

- Persistent server-side sessions.
- Stateless access validation.
- Reference tokens.
- Self-contained tokens.
- JWT.
- Refresh tokens.
- Token introspection.
- A specific session rotation mechanism.
- A specific access invalidation mechanism.
- Cookie-based transport.
- Header-based transport.
- Device identification or device binding.
- Concurrent session inventories.
- Distributed session state.
- Proof-of-possession access.

Applicability must be determined through predefined product profiles, criterion-specific conditions, and the actual responsibilities of the product.

A missing implementation mechanism must not be treated as a missing capability when an alternative mechanism demonstrably satisfies the same required outcome.

However, an unsupported outcome must not be classified as non-applicable solely because the selected architecture cannot provide it.

Requirements arising from implemented protocols, supported security profiles, or explicit product guarantees must remain applicable.

Where a product delegates access lifecycle responsibilities to an external component, the assessment must distinguish between:

- Responsibilities implemented directly by the product.
- Responsibilities delegated through a supported integration.
- Responsibilities required from the deploying application.
- Responsibilities outside the applicable product scope.

Delegation does not automatically demonstrate that the delegated responsibility is securely or correctly fulfilled.

## 7. Evaluation and Evidence Considerations

### 7.1. Observable Outcomes

Where feasible, evaluation evidence should demonstrate the actual behavior of access lifecycle mechanisms.

Relevant evidence may include:

- Implementation inspection.
- Configuration and policy inspection.
- Protocol traces.
- Functional and security testing.
- Concurrency testing.
- Failure condition testing.
- Invalidation latency measurements.
- Integration and interoperability testing.
- Documented security guarantees.
- Operational measurements.

Documentation describing a mechanism must not automatically be treated as proof that its security properties are correctly enforced.

### 7.2. Lifecycle Interaction

Access lifecycle operations must be evaluated individually and in combination where applicable.

Relevant interaction scenarios may include:

- Establishment followed by validation.
- Expiration during access renewal.
- Termination during concurrent renewal.
- Identity suspension during active access.
- Authentication material compromise during active access.
- Access context changes during ongoing activity.
- Cryptographic key transitions during validation.
- Dependency failures during access state transitions.

The assessment must consider whether applicable security invariants remain satisfied throughout these interactions.

### 7.3. Time-Bounded Guarantees

Time-dependent capabilities must be evaluated using explicit and measurable guarantees where applicable.

Examples include:

- Maximum access lifetime.
- Maximum inactivity period.
- Maximum authentication age.
- Maximum invalidation delay.
- Maximum validation staleness.
- Permitted clock tolerance.
- Maximum recovery or propagation delay.

The terms immediate, real-time, continuous, and eventual must not be treated as equivalent.

The absence of a universal timing threshold does not remove the requirement to evaluate timing guarantees against the applicable criterion.

### 7.4. Configuration and Deployment Variants

Where a product supports multiple access management strategies, each materially different strategy must be evaluated according to its applicable behavior.

A security property demonstrated in one configuration must not automatically be attributed to another configuration.

The assessment must distinguish between default behavior, supported secure configurations, optional capabilities, and custom implementations required from the adopting application.

## 8. Industry References

The following publications provide the initial reference foundation for Session & Token Management domain criteria.

References are grouped according to their primary purpose.

Their inclusion does not require a product to implement every referenced mechanism or protocol.

### 8.1. Digital Identity and Session Management

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-63-4 — Digital Identity Guidelines](https://doi.org/10.6028/NIST.SP.800-63-4) | Revision 4, 2025 | Digital identity and assurance framework |
| [NIST SP 800-63B-4 — Authentication and Authenticator Management](https://doi.org/10.6028/NIST.SP.800-63B-4) | Revision 4, 2025 | Session management, session binding, timeouts, and reauthentication |
| [NIST SP 800-63C-4 — Federation and Assertions](https://doi.org/10.6028/NIST.SP.800-63C-4) | Revision 4, 2025 | Federated session relationships and authentication context |

Primary reference areas in NIST SP 800-63B-4 include:

- Section 2 — Authentication Assurance Levels.
- Section 5 — Session Management.
- Section 5.1 — Session Bindings.
- Section 5.2 — Reauthentication.
- Section 5.3 — Session Monitoring.

The [Session Management section](https://pages.nist.gov/800-63-4/sp800-63b/session/) provides requirements and guidance concerning authenticated session continuity, session secrets, access tokens, and authentication freshness.

NIST human authentication assurance requirements must not automatically be applied to non-human access models.

### 8.2. Application Security Verification

| Reference | Version / Publication | Relevance |
|---|---|---|
| [OWASP Application Security Verification Standard](https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release) | 5.0.0, 2025 | Application security verification requirements |
| [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/v42/) | 4.2 | Session management security testing |

Relevant ASVS chapters include:

| Chapter | Subject |
|---|---|
| V3 | Web Frontend Security |
| V6 | Authentication |
| V7 | Session Management |
| V8 | Authorization |
| V9 | Self-contained Tokens |
| V10 | OAuth and OIDC |
| V11 | Cryptography |
| V12 | Secure Communication |

V7 provides the primary application session management reference.

V3, V9, and V10 provide additional mechanism-specific requirements where the evaluated product uses the corresponding technologies.

The primary WSTG reference area is [Session Management Testing (WSTG-SESS)](https://owasp.org/www-project-web-security-testing-guide/v42/4-Web_Application_Security_Testing/06-Session_Management_Testing/).

ASVS verification levels and WSTG testing procedures must not be directly equated with ARS scores.

### 8.3. Token Representation and Cryptographic Validation

| Reference | Publication | Relevance |
|---|---|---|
| [RFC 7515 — JSON Web Signature (JWS)](https://www.rfc-editor.org/info/rfc7515) | 2015 | Integrity protection and signature validation |
| [RFC 7516 — JSON Web Encryption (JWE)](https://www.rfc-editor.org/info/rfc7516) | 2015 | Encrypted token representations |
| [RFC 7517 — JSON Web Key (JWK)](https://www.rfc-editor.org/info/rfc7517) | 2015 | Cryptographic key representation |
| [RFC 7518 — JSON Web Algorithms (JWA)](https://www.rfc-editor.org/info/rfc7518) | 2015 | JOSE cryptographic algorithms |
| [RFC 7519 — JSON Web Token (JWT)](https://www.rfc-editor.org/info/rfc7519) | 2015 | JWT representation and claim semantics |
| [RFC 8725 — JSON Web Token Best Current Practices](https://www.rfc-editor.org/info/rfc8725) | BCP 225, 2020 | Secure JWT implementation and validation |
| [RFC 9068 — JSON Web Token (JWT) Profile for OAuth 2.0 Access Tokens](https://www.rfc-editor.org/info/rfc9068) | 2021 | Interoperable JWT access token profile |
| [RFC 8392 — CBOR Web Token (CWT)](https://www.rfc-editor.org/info/rfc8392) | 2018 | CBOR-based token representation |
| [RFC 9052 — CBOR Object Signing and Encryption (COSE): Structures and Process](https://www.rfc-editor.org/info/rfc9052) | 2022 | Cryptographic protection of CBOR objects |
| [RFC 9053 — CBOR Object Signing and Encryption (COSE): Initial Algorithms](https://www.rfc-editor.org/info/rfc9053) | 2022 | COSE algorithm definitions |

These references apply according to the token representations and cryptographic mechanisms implemented by the evaluated product.

Support for JWT, CWT, or any other standardized representation is not a universal Session & Token Management requirement.

RFC 8725 provides security guidance that supplements the base JWT specification.

### 8.4. Access Token Lifecycle and Validation

| Reference | Publication | Relevance |
|---|---|---|
| [RFC 6749 — The OAuth 2.0 Authorization Framework](https://www.rfc-editor.org/info/rfc6749) | 2012 | Access and refresh token semantics |
| [RFC 6750 — The OAuth 2.0 Authorization Framework: Bearer Token Usage](https://www.rfc-editor.org/info/rfc6750) | 2012 | Bearer token transport and protection |
| [RFC 7009 — OAuth 2.0 Token Revocation](https://www.rfc-editor.org/info/rfc7009) | 2013 | Standardized token revocation |
| [RFC 7662 — OAuth 2.0 Token Introspection](https://www.rfc-editor.org/info/rfc7662) | 2015 | Remote token state and metadata validation |
| [RFC 9700 — Best Current Practice for OAuth 2.0 Security](https://www.rfc-editor.org/info/rfc9700) | BCP 240, 2025 | Access token protection, refresh token security, replay prevention, and privilege restriction |

Relevant reference areas in RFC 9700 include:

- Section 2.2 — Token Replay Prevention.
- Section 2.3 — Access Token Privilege Restriction.
- Section 4.9 — Access Token Leakage at the Resource Server.
- Section 4.10 — Misuse of Stolen Access Tokens.
- Section 4.12 — Refresh Token Protection.

RFC 9700 updates the security guidance associated with RFC 6749, RFC 6750, and RFC 6819.

OAuth-specific requirements apply to products implementing the corresponding OAuth responsibilities.

Equivalent non-OAuth access management mechanisms may be evaluated against applicable outcome-based ARS criteria without being required to implement OAuth.

### 8.5. Sender-Constrained Access and Proof of Possession

| Reference | Publication | Relevance |
|---|---|---|
| [RFC 7800 — Proof-of-Possession Key Semantics for JSON Web Tokens (JWTs)](https://www.rfc-editor.org/info/rfc7800) | 2016 | Representation of proof-of-possession key information |
| [RFC 8705 — OAuth 2.0 Mutual-TLS Client Authentication and Certificate-Bound Access Tokens](https://www.rfc-editor.org/info/rfc8705) | 2020 | Certificate-bound access tokens |
| [RFC 9449 — OAuth 2.0 Demonstrating Proof of Possession (DPoP)](https://www.rfc-editor.org/info/rfc9449) | 2023 | Application-layer sender-constrained access tokens |

These specifications define particular mechanisms for associating access material with cryptographic possession.

They must not be treated as an exhaustive list of acceptable binding mechanisms.

An alternative mechanism may satisfy an outcome-based proof-of-possession criterion when its security properties are demonstrably equivalent under the applicable threat model.

### 8.6. Transport and Browser Security

| Reference | Publication | Relevance |
|---|---|---|
| [RFC 6265 — HTTP State Management Mechanism](https://www.rfc-editor.org/info/rfc6265) | 2011 | HTTP cookie semantics |
| [RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3](https://www.rfc-editor.org/info/rfc8446) | 2018 | Protected communication channels |
| [RFC 9325 — Recommendations for Secure Use of Transport Layer Security (TLS) and Datagram Transport Layer Security (DTLS)](https://www.rfc-editor.org/info/rfc9325) | BCP 195, 2022 | Secure TLS and DTLS configuration |
| [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/info/rfc9110) | 2022 | HTTP authentication, request, response, and status semantics |
| [WHATWG Fetch Standard](https://fetch.spec.whatwg.org/) | Living Standard | Browser request behavior, credentials, and CORS |

Browser security requirements must account for the applicable browser processing model and supported deployment environment.

RFC 6265 provides a foundational cookie specification. Its applicable updates and successor specifications must be considered when establishing current cookie security criteria.

Cookie security must not be evaluated solely against the original RFC 6265 publication.

Living standards must be referenced through dated snapshots or identifiable revisions where reproducibility requires a fixed reference.

### 8.7. Cryptographic Key Management

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-57 Part 1 Rev. 5 — Recommendation for Key Management: Part 1 — General](https://doi.org/10.6028/NIST.SP.800-57pt1r5) | Revision 5, 2020 | Cryptographic key lifecycle and protection principles |

Key management requirements apply to the cryptographic responsibilities of the evaluated product.

General key management infrastructure belongs to the Infrastructure domain.

The correct use of cryptographic keys during access issuance, validation, protection, and invalidation belongs to the Session & Token Management domain.

### 8.8. Implementation Guidance

The following OWASP Cheat Sheets provide supplementary implementation guidance.

| Reference | Relevance |
|---|---|
| [Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) | Session lifecycle and session material protection |
| [Cross-Site Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) | Protection of requests using automatically transmitted access material |
| [Transport Layer Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html) | Secure communication |
| [HTML5 Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html) | Browser-side storage and communication security |
| [JSON Web Token for Java Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html) | JWT implementation risks and mitigation examples |
| [REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) | API access validation and token protection |
| [OAuth2 Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html) | OAuth security considerations |
| [Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html) | Protection of stored sensitive information |
| [Key Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html) | Cryptographic key protection and lifecycle |

Technology-specific references such as the Java JWT guidance are illustrative. Evaluate the underlying security properties for the product's actual implementation.

OWASP Cheat Sheets are continuously maintained documents.

Criterion-level references should identify a specific revision, repository commit, or dated snapshot where reproducibility requires a fixed reference.

### 8.9. Reference Interpretation

Industry references may contain normative requirements, recommended practices, informational material, or implementation guidance.

Each reference must be interpreted according to its publication status, applicable protocol role, implementation scope, and security context.

Each atomic criterion must identify:

- Its applicable source references.
- The relevant publication or version.
- The applicable section or control identifier.
- The nature of the referenced requirement or recommendation.
- Its applicability conditions.
- The required security or functional outcome.
- Any ARS-specific interpretation or extension.

Protocol-specific requirements must not be generalized into universal implementation requirements without justification.

Where an applicable specification mandates a particular mechanism, architectural neutrality does not override that requirement.

Applicable updates, errata, successor publications, and security guidance must be considered during criterion development.

ARS does not provide formal certification against the referenced publications.

## 9. Specification Status

This document defines the initial Session & Token Management domain taxonomy, architecture-neutral evaluation principles, and industry reference foundation.

Atomic criteria, scoring anchors, applicability rules, evidence requirements, and criterion-level industry mappings remain to be defined.

The taxonomy and reference foundation may evolve as additional access models, industry requirements, and security mechanisms are incorporated into the standard.