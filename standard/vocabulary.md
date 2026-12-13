# Controlled Vocabulary

| Property | Value |
|---|---|
| Specification | Controlled Vocabulary |
| Status | Draft |

## 1. Purpose

This document defines the controlled vocabulary of the Auth Review Standard (ARS).

The vocabulary establishes consistent, product-independent concepts for:

- Product responsibility classification.
- Criterion definition.
- Applicability determination.
- Capability identification.
- Implementation mechanism classification.
- Security property evaluation.
- Threat identification.
- Evidence interpretation.
- Verification methodology.
- Cross-domain assessment.
- Machine-readable assessment processing.

The vocabulary enables human reviewers, AI-assisted reviewers, and automated tools to interpret authentication and identity products consistently without requiring those products to adopt ARS terminology.

## 2. Fundamental Principles

### 2.1. Semantic Independence

ARS concepts must be defined independently of product-specific terminology.

A product must not be required to use ARS terminology in its source code, documentation, interfaces, configuration, or architecture.

### 2.2. Behavior-Based Interpretation

Product concepts must be mapped to ARS concepts according to their actual:

- Responsibilities.
- Functional behavior.
- Security properties.
- Lifecycle behavior.
- Trust relationships.
- Operational guarantees.
- Interaction boundaries.

Terminological similarity alone must not establish semantic equivalence.

Terminological differences alone must not establish functional differences.

### 2.3. Technology Neutrality

Vocabulary definitions must not unnecessarily depend on particular:

- Programming languages.
- Application frameworks.
- Architectural patterns.
- Database technologies.
- Protocols.
- Token formats.
- Deployment platforms.
- Commercial products.

Mechanism-specific vocabulary entries may identify particular technologies where such identification is necessary.

The existence of a mechanism-specific entry does not establish an architectural preference.

### 2.4. Classification Independence

Vocabulary classification must remain distinguishable from requirement satisfaction.

Identifying a responsibility, capability, mechanism, or security property does not independently establish that the corresponding requirement is satisfied.

### 2.5. No Implicit Scoring

Vocabulary entries must not independently define:

- Criterion weights.
- Criterion scores.
- Security severity.
- Product rankings.
- Security Gate outcomes.
- Standards conformance.
- Production readiness.

Such conclusions must be established through the applicable ARS methodologies.

### 2.6. Single Source of Truth

Concepts already governed by another ARS specification must not be independently redefined in this document.

The controlled vocabulary may reference externally governed ARS concepts.

Conflicting definitions must be resolved through the standard's governance process.

## 3. Vocabulary Architecture

### 3.1. Vocabulary Categories

| Code | Category | Purpose |
|---|---|---|
| RSP | Responsibilities | Product and component responsibilities |
| CAP | Capabilities | Functional outcomes |
| MEC | Mechanisms | Implementation approaches |
| SEC | Security Properties | Required or demonstrated security properties |
| THR | Threat Categories | Relevant threats and adverse conditions |
| ACT | Actors | Human and non-human participants |
| LFC | Lifecycle Operations | State transitions and lifecycle activities |
| VFM | Verification Methods | Methods used to establish evidence |
| CFG | Configuration Conditions | Relevant configuration characteristics |
| SCN | Assessment Scenarios | Defined assessment situations |
| TAG | Classification Tags | Non-scoring classification metadata |

### 3.2. Governed External Vocabulary

The following concept families are governed by their respective ARS specifications.

| Concept Family | Governing Specification |
|---|---|
| Evaluation domains and subdomains | Domain specifications |
| Evaluation topics | Domain specifications |
| Evaluation dimensions | Evaluation Dimensions |
| Responsibility profiles | Product Profiles and Applicability |
| Product delivery models | Product Profiles and Applicability |
| Operational contexts | Product Profiles and Applicability |
| Capability delivery models | Evaluation Dimensions |
| Evidence types | Evidence Methodology |
| Evidence sufficiency | Evidence Methodology |
| Assessment confidence | Evidence Methodology |
| Verification execution outcomes | Evidence Methodology |
| Applicability outcomes | Product Profiles and Applicability |
| Requirement satisfaction outcomes | Evaluation Dimensions |
| Requirement maturity | Atomic Evaluation Criteria |
| Criterion lifecycle states | Atomic Evaluation Criteria |
| Reference roles | Industry Reference Catalog |
| Reference adoption states | Industry Reference Catalog |
| Scoring models | Scoring Methodology |
| Security Gate outcomes | Scoring Methodology |

Machine-readable vocabulary representations must preserve the definitions established by their governing specifications.

## 4. Vocabulary Identification

### 4.1. Canonical Keys

Every controlled vocabulary entry must have a canonical machine-readable key within its category.

Canonical keys use lowercase kebab-case.

Examples:

```text
identity-representation
authentication-attempt-processing
access-invalidation
password-based-authentication
replay-resistance
concurrency-testing
```

### 4.2. Qualified Identifiers

A qualified vocabulary identifier combines the category code and canonical key.

Examples:

```text
RSP:identity-representation
CAP:password-based-authentication
SEC:replay-resistance
VFM:concurrency-testing
```

The combination of category and canonical key must be unique.

Identical keys may exist in different categories where they represent distinct semantic concepts.

### 4.3. Contextual References

Where a field already identifies the vocabulary category, an unqualified canonical key may be used.

Example:

```yaml
type: responsibility
value: identity-representation
```

The corresponding qualified identifier is:

```text
RSP:identity-representation
```

Where the category cannot be determined from the surrounding structure, a qualified identifier must be used.

### 4.4. Identifier Stability

Canonical keys must remain stable after approval.

Display names, descriptions, and explanatory examples may evolve without changing the canonical key where the underlying meaning remains unchanged.

A materially different concept must receive a new canonical key.

Retired keys must not be reused for unrelated concepts.

### 4.5. Existing ARS Identifiers

Existing identifier formats remain unchanged.

Examples include:

```text
PRF.04
DLV.01
CTX.EXE.03
EVD.04
ATH.06
ATH-06-Q-001
REF-IETF-RFC9700
```

Such identifiers must not be replaced with vocabulary keys solely for naming consistency.

## 5. Responsibility Vocabulary

### 5.1. Responsibility Semantics

A responsibility identifies an outcome, operation, decision, or guarantee for which an evaluated product or component is accountable.

Responsibilities must remain distinguishable from:

- Implemented capabilities.
- Implementation mechanisms.
- Product claims.
- External dependencies.
- Requirement satisfaction.

A responsibility may exist even where the corresponding implementation is incomplete or defective.

### 5.2. Identity Responsibilities

| Canonical Key | Definition |
|---|---|
| identity-representation | Maintaining distinguishable representations of identities |
| identity-identification | Resolving or associating operations with intended identities |
| identity-lifecycle-management | Managing identity state transitions |
| identity-enrollment | Establishing identities within a system |
| identity-proofing | Establishing confidence in claimed real-world identities |
| identity-attribute-management | Maintaining identity attributes |
| identifier-management | Managing identifiers associated with identities |
| identifier-verification | Establishing control or validity of identifiers |
| identity-relationship-management | Maintaining relationships between identities |
| identity-organization | Organizing identities within groups or organizational structures |
| identity-provisioning | Establishing or updating identities in target systems |
| identity-deprovisioning | Removing or disabling provisioned identity access |
| identity-synchronization | Coordinating identity information across systems |
| identity-linking | Establishing relationships between identity representations |
| identity-data-protection | Protecting identity information within the evaluated responsibility |

### 5.3. Authentication Responsibilities

| Canonical Key | Definition |
|---|---|
| authentication-attempt-processing | Processing attempts to establish authenticated identity |
| authenticator-enrollment | Establishing authenticators for subsequent authentication |
| authenticator-management | Maintaining authenticator associations and state |
| authenticator-verification | Verifying evidence presented through authenticators |
| authenticator-invalidation | Preventing further accepted use of invalidated authenticators |
| authentication-flow-management | Coordinating authentication interactions and transitions |
| authentication-challenge-management | Establishing and processing authentication challenges |
| authentication-assurance-evaluation | Determining relevant authentication assurance properties |
| authentication-assurance-enforcement | Enforcing required authentication assurance |
| authentication-abuse-protection | Protecting authentication interfaces against automated or unauthorized attempts |
| password-verification-material-storage | Maintaining material used to verify password-based authentication |
| password-verification | Verifying password-based authentication evidence |
| authentication-recovery | Establishing authorized recovery of authentication access |
| authentication-risk-evaluation | Evaluating risk associated with authentication attempts |
| authentication-adaptation | Adjusting authentication requirements according to applicable conditions |
| reauthentication | Re-establishing authentication evidence when required |

### 5.4. Session and Token Responsibilities

| Canonical Key | Definition |
|---|---|
| access-establishment | Establishing authenticated or authorized access continuity |
| access-representation | Representing established access through security-relevant material |
| security-material-issuance | Issuing material used to establish, represent, or continue access |
| security-material-validation | Determining whether presented security material is acceptable |
| security-material-protection | Protecting security material against applicable threats |
| security-material-transport | Transferring security material across relevant boundaries |
| security-material-storage | Maintaining security material within an applicable storage boundary |
| access-validation | Determining whether established access remains acceptable |
| access-continuity | Maintaining established access across interactions |
| access-renewal | Extending or replacing established access under applicable conditions |
| access-expiration | Enforcing time-related limits on established access |
| access-termination | Ending established access |
| access-invalidation | Preventing subsequent acceptance of invalidated access |
| access-context-management | Maintaining context associated with established access |
| access-binding | Associating access with a required entity, key, context, or other binding property |
| access-inventory | Providing visibility into established access instances |
| concurrent-access-management | Managing simultaneous access instances |
| access-state-reconciliation | Reconciling access state across relevant components or transitions |

### 5.5. Authorization Responsibilities

| Canonical Key | Definition |
|---|---|
| authorization-policy-management | Maintaining rules governing permitted access |
| entitlement-management | Maintaining assigned or derived access entitlements |
| authorization-context-management | Maintaining information used in authorization decisions |
| authorization-decision | Determining whether a requested operation is permitted |
| authorization-enforcement | Enforcing an applicable authorization decision |
| resource-access-control | Restricting access to protected resources |
| administrative-access-control | Restricting privileged administrative operations |
| delegation-management | Establishing and maintaining delegated authority |
| authority-attenuation | Restricting delegated authority to an allowed subset |
| impersonation-management | Governing authorized actions performed under another identity context |
| privileged-access-management | Governing elevated or sensitive authority |
| contextual-access-evaluation | Evaluating access according to relevant contextual conditions |
| continuous-access-evaluation | Re-evaluating established access when relevant conditions change |
| authorization-state-invalidation | Preventing continued reliance on invalid authorization state |

### 5.6. Protocol and Federation Responsibilities

| Canonical Key | Definition |
|---|---|
| protocol-message-processing | Processing messages within an applicable security protocol |
| delegated-authorization-provider | Providing delegated authorization authority |
| delegated-authorization-consumer | Obtaining or using delegated authority |
| protected-resource-operation | Providing resources governed by applicable access authority |
| federation-identity-provider | Providing identity or authentication assertions across trust boundaries |
| federation-relying-party | Consuming and validating federated identity information |
| federation-brokering | Mediating identity federation interactions |
| federation-trust-management | Establishing and maintaining federation trust relationships |
| federation-account-linking | Associating local and federated identity representations |
| federation-session-coordination | Coordinating access continuity across federated participants |
| federation-logout-coordination | Coordinating logout-related operations across participants |
| security-material-exchange | Exchanging security material across applicable trust boundaries |
| protocol-metadata-management | Maintaining metadata required for protocol interactions |
| security-signal-transmission | Transmitting security-relevant signals |
| security-signal-reception | Receiving and processing security-relevant signals |
| security-signal-mediation | Relaying or transforming security-relevant signals |

### 5.7. Infrastructure Responsibilities

| Canonical Key | Definition |
|---|---|
| deployment-management | Providing or governing supported deployment behavior |
| persistent-state-management | Maintaining persistent security-relevant state |
| volatile-state-management | Maintaining non-persistent security-relevant state |
| distributed-state-management | Coordinating state across distributed components |
| state-consistency-management | Preserving required consistency properties |
| transaction-management | Coordinating operations requiring defined atomicity or consistency |
| concurrency-management | Governing concurrent operations and state changes |
| cryptographic-key-generation | Generating cryptographic keys |
| cryptographic-key-storage | Maintaining cryptographic keys |
| cryptographic-key-distribution | Distributing cryptographic keys across authorized boundaries |
| cryptographic-key-lifecycle-management | Governing cryptographic key lifecycle transitions |
| secret-management | Protecting and maintaining operational secrets |
| infrastructure-isolation | Maintaining applicable infrastructure isolation boundaries |
| service-availability-management | Maintaining defined service availability properties |
| recovery-management | Restoring service and security-relevant state |
| operational-diagnostics | Providing operational visibility and diagnostic information |

### 5.8. Product-Level Responsibilities

| Canonical Key | Definition |
|---|---|
| product-integration-support | Supporting integration into intended consumer environments |
| product-configuration-support | Providing understandable and effective configuration mechanisms |
| product-documentation | Providing information necessary to understand and use the product |
| product-maintenance | Maintaining supported product versions and behavior |
| compatibility-management | Governing compatibility across supported versions and environments |
| security-governance | Maintaining product-level security processes |
| vulnerability-response | Receiving, evaluating, and addressing security vulnerability reports |
| verification-governance | Maintaining product-level verification and assurance processes |
| dependency-management | Governing product development and distribution dependencies |
| release-integrity-management | Protecting the integrity of distributed product releases |
| security-monitoring | Providing applicable security event visibility and monitoring support |

### 5.9. Responsibility Assignment

Responsibility vocabulary entries must be assigned according to actual product boundaries and applicable declared responsibilities.

The absence of a successful implementation must not independently remove an applicable responsibility.

A delegated responsibility must identify the responsible external component and the evaluated product's remaining obligations.

### Canonical Identifier Validation and Resolution

Canonical identifier validation MUST distinguish syntactic validity from catalog membership.

A syntactically valid identifier MUST NOT be considered a resolved vocabulary reference unless the corresponding entry exists within the applicable versioned vocabulary catalog.

Canonical key validation MUST require a complete string match. Leading, trailing, or embedded characters outside the permitted canonical key grammar MUST cause validation failure.

Canonical identifiers MUST be case-sensitive.

Validators MUST NOT silently normalize, trim, lowercase, transliterate, or otherwise modify invalid canonical identifiers.

A validator MAY suggest a correction, provided that the original identifier remains invalid until explicitly corrected.

Unqualified vocabulary references MUST be used only where the governing field establishes an unambiguous vocabulary category.

The existence of an unqualified key in only one vocabulary category MUST NOT independently establish category context.

Identical canonical keys MAY exist in different vocabulary categories. Their qualified identifiers MUST remain distinct.

Canonical keys MUST remain unique within their category and applicable catalog version.

Different titles, definitions, revisions, aliases, or lifecycle states MUST NOT permit duplicate canonical keys within the same catalog version.

Aliases MAY support discovery, terminology interpretation, and human-readable mapping. Aliases MUST NOT independently resolve as canonical machine-readable references.

Vocabulary reference resolution MUST NOT imply semantic equivalence between distinct entries.

An unresolved or invalid vocabulary reference MUST result in validation failure rather than an applicability, satisfaction, or security assessment outcome.

### Vocabulary Entry Validation and Responsibility Boundaries

Vocabulary entries MUST conform to the governing version of the vocabulary schema.

Each entry MUST contain a canonical key, positive integer revision, nonempty title, lifecycle status, and nonempty definition.

Optional collections MUST satisfy their declared structural constraints when present.

An omitted optional collection MUST NOT be interpreted as an incomplete vocabulary entry solely because the collection is absent.

Canonical identifier restrictions MUST NOT unnecessarily restrict descriptive text, human-readable titles, examples, or terminology aliases.

Revision values MUST follow the integer semantics of the governing schema.

Vocabulary category ownership MUST be established by the containing vocabulary catalog.

Structural validation MUST remain distinct from catalog reference resolution, semantic validation, lifecycle compatibility review, and publication approval.

A structurally valid definition MUST NOT automatically be considered meaningful, accurate, category-compatible, or semantically approved.

Semantic review MUST consider whether a definition:

- Describes the intended concept.
- Belongs to its declared vocabulary category.
- Establishes meaningful boundaries.
- Avoids circular or misleading definitions.
- Preserves technology neutrality where applicable.
- Remains consistent with related vocabulary entries.

A declared Candidate or Active status MUST NOT independently establish that the required approval process has been completed.

Vocabulary entries MUST NOT independently define numerical weights, satisfaction scores, criterion applicability, mandatory assessment requirements, critical verification requirements, or Security Gate outcomes.

The presence of a vocabulary entry MUST NOT independently establish that the represented capability, mechanism, or security property is required for an assessed product.

Vocabulary metadata, including aliases, examples, limitations, tags, relationships, and external reference mappings, MUST NOT introduce implicit assessment behavior.

Structural validation, deterministic semantic checks, interpretive semantic review, and publication approval MUST remain independently traceable.

An unperformed validation or review activity MUST NOT be represented as successful.

Validation and approval claims MUST identify the governing catalog and schema versions.

## 6. Capability Vocabulary

### 6.1. Capability Semantics

A capability identifies a functional outcome that a product or evaluated system can provide.

Capability vocabulary entries describe outcomes rather than implementation quality.

A capability entry does not independently establish:

- Availability.
- Completeness.
- Security.
- Interoperability.
- Correctness.
- Requirement satisfaction.

### 6.2. Identity Capabilities

Apply the separate subject authority boundary defined by [CAP:external-identity-referencing](../vocabulary/capabilities.yaml) across IDN.01, its responsibilities, taxonomy, and relevant gates. A database or repository boundary is evidence of component separation. Authority follows who governs subject assignment and lifecycle. An adapter may preserve an application-owned identity under the same authority, or consume identifiers defined by another authority. Only the latter case establishes external referencing when the product actually uses the separately governed reference. A reference can exist without any identity association. Apply [RSP:identity-linking](../vocabulary/responsibilities.yaml) when the product acts on relationships between distinct identity representations.

| Canonical Key | Functional Outcome |
|---|---|
| stable-identity-identification | Consistent identification of an intended identity |
| human-identity-management | Management of human identity representations |
| non-human-identity-management | Management of non-human identity representations |
| identity-creation | Establishment of identity representations |
| identity-modification | Modification of identity information |
| identity-suspension | Temporary restriction of identity activity |
| identity-reactivation | Reactivation of eligible identities |
| identity-deletion | Removal of identities according to defined semantics |
| identity-restoration | Restoration of eligible identity representations |
| identity-proofing | Establishment of identity proofing outcomes |
| identifier-verification | Verification of identifier control or validity |
| multiple-identifier-support | Association of multiple identifiers with an identity |
| identity-attribute-management | Management of identity attributes |
| extensible-identity-attributes | Support for additional identity attributes |
| identity-grouping | Organization of identities into groups |
| identity-relationship-management | Management of relationships between identities |
| identity-provisioning | Provisioning of identities into target systems |
| identity-deprovisioning | Deprovisioning of identities from target systems |
| identity-synchronization | Synchronization of identity information |
| tenant-aware-identity-management | Identity management within defined tenant boundaries |

### 6.3. Authentication Capabilities

| Canonical Key | Functional Outcome |
|---|---|
| password-based-authentication | Authentication using password-based evidence |
| passwordless-authentication | Authentication without a user-entered password as the authentication factor |
| public-key-authentication | Authentication using public-key-based evidence |
| one-time-password-authentication | Authentication using one-time password evidence |
| out-of-band-authentication | Authentication using an applicable separate communication channel |
| multi-factor-authentication | Authentication requiring evidence from distinct factor categories |
| phishing-resistant-authentication | Authentication providing the required resistance to phishing |
| certificate-based-authentication | Authentication using certificate-associated evidence |
| external-authentication | Authentication through an external authentication authority |
| non-human-authentication | Authentication of non-human identities |
| authenticator-enrollment | Establishment of authenticators |
| authenticator-replacement | Replacement of existing authenticators |
| authenticator-revocation | Prevention of further accepted use of revoked authenticators |
| multiple-authenticator-support | Association of multiple authenticators with an identity |
| account-recovery | Authorized recovery of authentication access |
| step-up-authentication | Establishment of additional authentication evidence or assurance |
| reauthentication | Re-establishment of authentication evidence |
| adaptive-authentication | Adaptation of authentication requirements to relevant conditions |
| authentication-attempt-protection | Restriction of abusive authentication attempts |
| compromised-secret-detection | Detection of known or suspected compromised authentication secrets |

### 6.4. Session and Token Capabilities

| Canonical Key | Functional Outcome |
|---|---|
| authenticated-access-continuity | Continuation of authenticated access across interactions |
| security-material-issuance | Issuance of security-relevant access material |
| security-material-validation | Validation of presented security material |
| access-renewal | Renewal of established access |
| access-expiration | Enforcement of defined access lifetime limits |
| inactivity-expiration | Expiration based on applicable inactivity conditions |
| access-termination | Termination of established access |
| access-revocation | Invalidation of established access before its otherwise applicable end |
| selective-access-revocation | Invalidation of selected access instances |
| identity-wide-access-revocation | Invalidation of applicable access associated with an identity |
| access-inventory | Visibility into established access instances |
| access-context-management | Management of access-associated context |
| device-associated-access | Association of established access with a device context |
| sender-constrained-access | Restriction of access use to an authorized sender through demonstrated binding |
| concurrent-access-control | Control of simultaneous access instances |
| access-freshness-evaluation | Evaluation of relevant access freshness conditions |
| access-state-reconciliation | Reconciliation of access state across applicable boundaries |

### 6.5. Authorization Capabilities

| Canonical Key | Functional Outcome |
|---|---|
| role-based-authorization | Authorization based on assigned or derived roles |
| attribute-based-authorization | Authorization based on relevant attributes |
| relationship-based-authorization | Authorization based on defined relationships |
| resource-specific-authorization | Authorization of access to particular resources |
| operation-specific-authorization | Authorization of particular operations |
| policy-based-authorization | Authorization according to defined policies |
| entitlement-management | Management of access entitlements |
| hierarchical-authority | Representation of hierarchical authority relationships |
| delegated-authority | Authorized delegation of access authority |
| authority-attenuation | Restriction of delegated authority |
| controlled-impersonation | Authorized and governed impersonation |
| temporary-privilege | Authority subject to defined temporary conditions |
| contextual-authorization | Authorization based on relevant context |
| conditional-access | Access conditioned on defined requirements |
| continuous-access-evaluation | Re-evaluation of access following relevant changes |
| tenant-isolation | Enforcement of applicable tenant boundaries |
| authorization-decision-explanation | Explanation of relevant authorization decisions |
| authorization-policy-verification | Verification of authorization policy behavior |

### 6.6. Protocol and Federation Capabilities

| Canonical Key | Functional Outcome |
|---|---|
| cross-system-delegated-authorization | Delegated authorization across system boundaries |
| identity-federation | Establishment or consumption of federated identity information |
| single-sign-on | Reuse of established authentication across applicable systems |
| coordinated-logout | Coordination of logout-related operations across systems |
| identity-brokering | Mediation of identity interactions between participants |
| federated-account-linking | Association of local and federated identities |
| cross-system-trust-establishment | Establishment of applicable trust relationships |
| security-material-exchange | Exchange of security material across system boundaries |
| protocol-discovery | Discovery of applicable protocol metadata or participants |
| dynamic-participant-registration | Registration of protocol participants through defined interactions |
| security-signal-exchange | Exchange of security-relevant signals |
| standardized-protocol-interoperability | Interoperation according to an identified specification |
| digital-credential-issuance | Issuance of digital credentials |
| digital-credential-presentation | Presentation of digital credentials |
| digital-credential-verification | Verification of digital credentials |

### 6.7. Infrastructure Capabilities

| Canonical Key | Functional Outcome |
|---|---|
| embedded-deployment | Operation within a host application or process |
| standalone-deployment | Operation as a separately deployed service |
| persistent-state-storage | Maintenance of state across applicable process lifetimes |
| external-state-storage | Maintenance of state through external infrastructure |
| multi-instance-operation | Operation across multiple product instances |
| distributed-operation | Coordinated operation across distributed components |
| horizontal-scaling | Expansion of capacity through additional instances or nodes |
| operational-health-reporting | Reporting of operational health information |
| backup-support | Support for preservation of recoverable state |
| recovery-support | Support for restoration of service or state |
| cryptographic-key-rotation | Replacement of cryptographic keys under defined conditions |
| multiple-active-verification-keys | Verification using multiple eligible cryptographic keys |
| external-key-management-integration | Integration with external key management systems |
| hardware-backed-key-integration | Integration with hardware-backed key protection |
| cryptographic-agility | Adaptation to supported cryptographic algorithm or key changes |
| post-quantum-cryptographic-operation | Performance of applicable post-quantum cryptographic operations |
| infrastructure-isolation | Isolation of applicable infrastructure resources |

### 6.8. Capability Vocabulary Restrictions

Capability vocabulary must not become a universal product feature checklist.

Applicability must be established independently through product profiles, responsibilities, and scenario requirements.

Mechanism-specific capabilities may be evaluated where they represent distinct functional, interoperability, assurance, or operational outcomes.

Multiple mechanisms providing the same outcome must not automatically receive additional scoring credit.

## 7. Mechanism Vocabulary

### 7.1. Mechanism Semantics

A mechanism identifies an implementation approach used to provide a capability or satisfy a requirement.

Mechanism classification must not independently establish implementation quality.

### 7.2. Authentication Mechanisms

| Canonical Key | Mechanism |
|---|---|
| password | Password-based authentication evidence |
| personal-identification-number | PIN-based authentication evidence |
| hotp | HMAC-based one-time password |
| totp | Time-based one-time password |
| email-delivered-code | Code delivered through email |
| sms-delivered-code | Code delivered through SMS |
| email-delivered-link | Authentication link delivered through email |
| push-approval | Authentication interaction using push-based approval |
| public-key-challenge-response | Public-key-based challenge-response |
| webauthn | Web Authentication API mechanism |
| passkey | Passkey-based authentication mechanism |
| client-certificate | Client certificate authentication |
| local-biometric-verification | Biometric verification performed within a local authenticator or device boundary |
| remote-biometric-verification | Biometric verification performed through a remote processing boundary |
| recovery-code | Authentication recovery code |
| password-authenticated-key-exchange | Password-authenticated key exchange |
| authenticator-attestation | Evidence concerning authenticator properties or provenance |

### 7.3. Access Representation Mechanisms

| Canonical Key | Mechanism |
|---|---|
| opaque-reference | Opaque reference to associated information |
| self-contained-token | Token containing independently interpretable security information |
| jwt | JSON Web Token |
| cwt | CBOR Web Token |
| signed-security-material | Security material protected through digital signatures or message authentication |
| encrypted-security-material | Security material protected through encryption |
| server-maintained-access-state | Access state maintained by a server-side component |
| client-maintained-access-state | Access-related state maintained by a client-side component |
| bearer-credential | Security material usable by an eligible bearer without an additional sender proof requirement |
| proof-of-possession | Demonstration of possession of required cryptographic material |
| certificate-bound-access | Access bound to an applicable certificate-associated key |
| dpop | Demonstrating Proof of Possession mechanism |
| refresh-token | Security material used to obtain renewed access under defined conditions |
| token-introspection | Query-based determination of token-related state |
| security-material-rotation | Replacement of security material according to defined conditions |
| invalidation-list | Maintained information identifying invalidated material |
| version-based-invalidation | Invalidation based on applicable version or generation information |

### 7.4. Transport Mechanisms

| Canonical Key | Mechanism |
|---|---|
| http-cookie | HTTP cookie transport |
| http-authorization-header | HTTP Authorization header transport |
| custom-http-header | Application-defined HTTP header transport |
| request-body | Request body transport |
| uri-query-parameter | URI query parameter transport |
| mutual-tls | Mutually authenticated TLS |
| local-interprocess-communication | Communication through a local interprocess boundary |

Mechanism identification must not imply that a transport is appropriate for every type of security material.

### 7.5. Authorization Mechanisms

| Canonical Key | Mechanism |
|---|---|
| rbac | Role-based access control |
| abac | Attribute-based access control |
| rebac | Relationship-based access control |
| discretionary-access-control | Discretionary access control |
| mandatory-access-control | Mandatory access control |
| access-control-list | Access control list |
| capability-based-access-control | Access control based on possession of defined authority-bearing capabilities |
| rule-based-access-control | Access control based on defined rules |
| policy-engine | Policy evaluation mechanism |
| policy-decision-point | Logical authorization decision function |
| policy-enforcement-point | Logical authorization enforcement function |
| policy-information-point | Logical authorization information function |
| policy-administration-point | Logical authorization policy administration function |

Logical authorization functions do not require separately deployed components.

### 7.6. Protocol Mechanisms

| Canonical Key | Mechanism |
|---|---|
| oauth2 | OAuth 2.0 |
| openid-connect | OpenID Connect |
| saml2 | SAML 2.0 |
| scim2 | SCIM 2.0 |
| gnap | Grant Negotiation and Authorization Protocol |
| pkce | Proof Key for Code Exchange |
| pushed-authorization-request | Pushed Authorization Requests |
| jwt-secured-authorization-request | JWT-Secured Authorization Requests |
| security-event-token | Security Event Token |
| shared-signals-framework | OpenID Shared Signals Framework |
| caep | Continuous Access Evaluation Profile |
| risc | Risk Incident Sharing and Coordination |
| spiffe | Secure Production Identity Framework for Everyone |
| decentralized-identifier | Decentralized Identifier mechanism |
| verifiable-credential | Verifiable credential mechanism |

Protocol mechanism identification must remain distinguishable from verified protocol conformance.

### 7.7. Infrastructure Mechanisms

| Canonical Key | Mechanism |
|---|---|
| relational-database | Relational database storage |
| document-database | Document-oriented database storage |
| key-value-store | Key-value storage |
| in-memory-store | Memory-resident storage |
| distributed-cache | Distributed caching |
| replicated-storage | Replicated storage |
| database-transaction | Database-provided transaction mechanism |
| optimistic-concurrency | Optimistic concurrency control |
| pessimistic-concurrency | Pessimistic concurrency control |
| compare-and-swap | Conditional atomic replacement |
| distributed-lock | Distributed locking |
| atomic-server-side-operation | Atomic operation executed within a supporting service boundary |
| message-queue | Message queue communication |
| publish-subscribe | Publish-subscribe communication |
| event-driven-coordination | Coordination through event processing |
| transactional-outbox | Transactional outbox mechanism |
| external-key-management-service | External cryptographic key management service |
| hardware-security-module | Hardware security module |
| trusted-execution-environment | Trusted execution environment |

Mechanism entries must not be interpreted as approved or preferred implementation technologies.

### 7.8. Cryptographic Mechanisms

Cryptographic mechanisms may be represented through additional controlled entries identifying:

- Password hashing algorithms.
- Key derivation functions.
- Message authentication algorithms.
- Digital signature algorithms.
- Authenticated encryption algorithms.
- Randomness generation mechanisms.
- Key encapsulation mechanisms.
- Cryptographic key agreement mechanisms.

Algorithm-specific identifiers must preserve the relevant algorithm identity.

Algorithm classification must remain distinguishable from parameter selection, implementation security, current approval status, and appropriate use.

## 8. Security Property Vocabulary

### 8.1. Security Property Semantics

A security property identifies a required or demonstrated protection, guarantee, or security-relevant invariant.

Security properties must be interpreted within an applicable threat model and responsibility boundary.

### 8.2. Core Security Properties

| Canonical Key | Definition |
|---|---|
| confidentiality | Protection against unauthorized disclosure |
| integrity | Protection against unauthorized or unintended modification |
| availability | Availability within defined operating conditions |
| authenticity | Establishment of the claimed origin or identity |
| accountability | Association of relevant actions with responsible entities |
| non-repudiation | Support for defined evidence against repudiation under applicable assumptions |
| privacy | Protection of personal or otherwise sensitive information within defined requirements |
| unlinkability | Resistance to unauthorized correlation of distinct interactions or identities |

### 8.3. Authentication Security Properties

| Canonical Key | Definition |
|---|---|
| authentication-evidence-integrity | Protection of authentication evidence against unauthorized alteration |
| authenticator-binding | Correct association of authenticators with intended identities |
| factor-independence | Independence of required authentication factor categories |
| authentication-freshness | Satisfaction of applicable authentication recency requirements |
| phishing-resistance | Resistance to authentication compromise through fraudulent verifier interactions |
| verifier-impersonation-resistance | Resistance to attacks involving impersonation of an intended verifier |
| replay-resistance | Resistance to unauthorized reuse of previously accepted evidence |
| credential-guessing-resistance | Resistance to unauthorized credential guessing |
| offline-guessing-resistance | Resistance to offline guessing against obtained verification material |
| credential-disclosure-resistance | Protection against unauthorized credential disclosure |
| recovery-integrity | Preservation of authentication security during recovery |
| authentication-assurance-integrity | Preservation of claimed authentication assurance properties |
| authentication-transaction-binding | Binding of authentication evidence to its intended transaction |

### 8.4. Session and Token Security Properties

| Canonical Key | Definition |
|---|---|
| security-material-unpredictability | Resistance to unauthorized prediction of security material |
| security-material-integrity | Protection against unauthorized modification of security material |
| security-material-confidentiality | Protection against unauthorized disclosure of security material |
| issuer-binding | Association of security material with its intended issuing authority |
| audience-binding | Restriction of security material to its intended recipients or resources |
| sender-binding | Restriction of security material use to an authorized sender |
| purpose-binding | Restriction of security material to its intended purpose |
| context-binding | Association of security material with required contextual properties |
| expiration-enforcement | Rejection of access outside its applicable lifetime |
| invalidation-enforcement | Rejection of invalidated access under defined guarantees |
| session-fixation-resistance | Resistance to unauthorized establishment or reuse of predetermined access references |
| renewal-integrity | Preservation of applicable security properties during access renewal |
| access-state-consistency | Preservation of required consistency of access-related state |
| cross-context-use-resistance | Resistance to unauthorized use across security contexts |
| access-lifecycle-integrity | Preservation of security invariants across access lifecycle transitions |

### 8.5. Authorization Security Properties

| Canonical Key | Definition |
|---|---|
| least-privilege | Restriction of authority to applicable required permissions |
| complete-mediation | Enforcement of applicable authorization requirements across relevant access paths |
| default-denial | Denial of access where applicable authority has not been established |
| privilege-escalation-resistance | Resistance to unauthorized increases in authority |
| horizontal-access-isolation | Prevention of unauthorized access between equivalent authority contexts |
| vertical-access-isolation | Prevention of unauthorized access across privilege levels |
| tenant-isolation | Enforcement of applicable tenant security boundaries |
| delegation-integrity | Preservation of delegation constraints and trust relationships |
| authority-attenuation | Prevention of delegated authority exceeding permitted bounds |
| policy-integrity | Protection of authorization policies against unauthorized modification |
| decision-context-integrity | Protection of information used in authorization decisions |
| authorization-freshness | Satisfaction of applicable authorization state freshness requirements |
| enforcement-consistency | Consistent enforcement of applicable authorization decisions |
| separation-of-duties | Enforcement of required separation between sensitive responsibilities |
| confused-deputy-resistance | Resistance to misuse of a component's authority on behalf of an unauthorized requester |

### 8.6. Protocol and Trust Security Properties

| Canonical Key | Definition |
|---|---|
| trust-boundary-integrity | Preservation of applicable trust boundary requirements |
| participant-authenticity | Establishment of intended protocol participant authenticity |
| message-integrity | Protection of protocol messages against unauthorized modification |
| transaction-binding | Association of protocol messages with their intended transaction |
| endpoint-binding | Association of protocol interactions with intended endpoints |
| redirect-integrity | Restriction of redirection behavior to authorized destinations and conditions |
| assertion-integrity | Preservation of applicable assertion security properties |
| trust-establishment-integrity | Correct establishment of trust relationships |
| trust-revocation-enforcement | Enforcement of invalidated trust relationships |
| account-linking-integrity | Prevention of unauthorized identity association |
| security-signal-authenticity | Establishment of security signal origin authenticity |
| security-signal-freshness | Satisfaction of applicable security signal recency requirements |

### 8.7. Infrastructure Security Properties

| Canonical Key | Definition |
|---|---|
| atomicity | Preservation of required indivisible operation semantics |
| consistency | Preservation of defined state invariants |
| durability | Preservation of committed state under defined failure conditions |
| concurrency-safety | Preservation of required behavior during concurrent operations |
| failure-safety | Preservation of required security properties during failures |
| recovery-integrity | Preservation or re-establishment of security invariants during recovery |
| key-confidentiality | Protection of cryptographic keys against unauthorized disclosure |
| key-integrity | Protection of cryptographic keys against unauthorized modification |
| key-purpose-separation | Restriction of cryptographic keys to applicable purposes |
| cryptographic-strength | Satisfaction of applicable cryptographic security requirements |
| entropy-adequacy | Satisfaction of applicable randomness and entropy requirements |
| secret-isolation | Restriction of secret access to authorized boundaries |
| transport-confidentiality | Protection against unauthorized disclosure during communication |
| transport-integrity | Protection against unauthorized modification during communication |
| infrastructure-isolation | Enforcement of applicable infrastructure security boundaries |
| secure-defaults | Default behavior preserving applicable security requirements |
| resource-exhaustion-resistance | Resistance to applicable resource exhaustion conditions |

### 8.8. Security Property Interpretation

Security property entries must not be interpreted as universally absolute guarantees.

The relevant criterion must define:

- Protected assets.
- Applicable threat model.
- Trust assumptions.
- Required operating conditions.
- Relevant failure conditions.
- Required strength or scope of protection.

For example, invalidation enforcement does not independently establish that every architecture must provide immediate global revocation.

The required invalidation guarantee must be defined by the applicable criterion or assessment scenario.

## 9. Threat Vocabulary

### 9.1. Threat Semantics

A threat category identifies a class of adverse behavior or condition relevant to an assessment.

Threat classification does not independently establish the existence of a vulnerability.

### 9.2. Identity Threats

| Canonical Key | Threat Category |
|---|---|
| identity-spoofing | Unauthorized representation of an identity |
| identity-enumeration | Unauthorized discovery of identity existence or information |
| identity-correlation | Unauthorized association of identity information across contexts |
| identifier-collision | Conflicting identifier associations |
| identifier-reassignment-abuse | Unauthorized access resulting from identifier reassignment |
| unauthorized-account-linking | Unauthorized association of identity representations |
| unauthorized-provisioning | Unauthorized establishment of provisioned identities |
| stale-identity-access | Continued access based on invalid identity state |

### 9.3. Authentication Threats

| Canonical Key | Threat Category |
|---|---|
| brute-force-attack | Repeated attempts to guess authentication evidence |
| credential-stuffing | Automated use of previously obtained credential combinations |
| password-spraying | Use of selected passwords across multiple identities |
| offline-credential-cracking | Offline attempts to recover authentication secrets |
| phishing | Fraudulent interactions intended to obtain authentication evidence or authority |
| verifier-impersonation | Impersonation of an intended authentication verifier |
| authentication-replay | Unauthorized reuse of authentication evidence |
| authentication-bypass | Circumvention of required authentication |
| authenticator-substitution | Unauthorized replacement or association of authenticators |
| authentication-downgrade | Reduction of required authentication protection |
| recovery-abuse | Misuse of authentication recovery processes |
| authentication-fatigue | Exploitation of repeated authentication approval requests |
| account-takeover | Unauthorized acquisition of control over an identity account |

### 9.4. Session and Token Threats

| Canonical Key | Threat Category |
|---|---|
| session-hijacking | Unauthorized acquisition or use of established access |
| session-fixation | Unauthorized influence over an access reference before or during authentication |
| token-theft | Unauthorized acquisition of security tokens |
| token-forgery | Unauthorized creation of accepted security tokens |
| token-replay | Unauthorized reuse of security tokens |
| token-substitution | Replacement of intended security material with different material |
| token-confusion | Acceptance of security material in an unintended context |
| cross-site-request-forgery | Unauthorized actions induced through an authenticated client context |
| renewal-abuse | Unauthorized continuation or extension of access |
| invalidation-bypass | Continued acceptance of invalidated access |
| stale-access-state | Reliance on access state that no longer satisfies applicable requirements |
| access-state-resurrection | Restoration of previously invalidated access through lifecycle or recovery behavior |

### 9.5. Authorization Threats

| Canonical Key | Threat Category |
|---|---|
| horizontal-privilege-escalation | Unauthorized access across equivalent privilege contexts |
| vertical-privilege-escalation | Unauthorized acquisition or use of higher privileges |
| object-level-authorization-bypass | Unauthorized access to protected objects |
| function-level-authorization-bypass | Unauthorized execution of protected functions |
| property-level-authorization-bypass | Unauthorized access to protected object properties |
| tenant-boundary-bypass | Unauthorized access across tenant boundaries |
| confused-deputy | Misuse of a component's authority on behalf of an unauthorized requester |
| excessive-delegation | Delegation exceeding permitted authority |
| unauthorized-policy-modification | Unauthorized modification of authorization policies |
| stale-authorization-state | Reliance on invalid or outdated authorization state |
| context-manipulation | Unauthorized influence over authorization context |

### 9.6. Protocol and Federation Threats

| Canonical Key | Threat Category |
|---|---|
| authorization-code-interception | Unauthorized acquisition of authorization codes |
| authorization-code-injection | Unauthorized substitution of authorization codes |
| protocol-mix-up | Confusion between intended protocol participants or authorities |
| redirect-manipulation | Unauthorized influence over redirect destinations |
| assertion-replay | Unauthorized reuse of security assertions |
| assertion-substitution | Replacement of intended assertions |
| trust-confusion | Incorrect interpretation of applicable trust relationships |
| metadata-manipulation | Unauthorized influence over protocol metadata |
| protocol-downgrade | Reduction of required protocol protection |
| signature-wrapping | Manipulation of structured signed content to alter accepted meaning |
| security-signal-forgery | Unauthorized creation of accepted security signals |
| security-signal-replay | Unauthorized reuse of security signals |

### 9.7. Infrastructure and Product Threats

| Canonical Key | Threat Category |
|---|---|
| race-condition | Security or correctness failure resulting from operation ordering |
| time-of-check-time-of-use | Invalid reliance on a condition that changes between verification and use |
| partial-state-commit | Incomplete persistence of operations requiring coordinated state changes |
| state-rollback | Restoration of an earlier security-relevant state |
| state-inconsistency | Divergence from required state consistency properties |
| key-compromise | Unauthorized acquisition or control of cryptographic keys |
| secret-exposure | Unauthorized disclosure of operational secrets |
| cryptographic-downgrade | Reduction of applicable cryptographic protection |
| insufficient-randomness | Security failure resulting from inadequate randomness |
| resource-exhaustion | Exhaustion of resources required for intended operation |
| denial-of-service | Prevention or material degradation of intended service |
| insecure-configuration | Security exposure resulting from configuration behavior |
| dependency-compromise | Compromise through a product dependency |
| build-compromise | Unauthorized influence over build processes or outputs |
| artifact-tampering | Unauthorized modification of distributed artifacts |
| sensitive-data-logging | Unauthorized exposure of sensitive information through logs |

### 9.8. External Threat Classification

ARS threat categories may be mapped to external references including:

- CWE.
- CAPEC.
- MITRE ATT&CK.
- OWASP risk classifications.
- Applicable protocol threat models.

Such mappings must follow the Industry Reference Catalog.

An ARS threat category must not be assumed equivalent to an external classification solely because its name is similar.

## 10. Actor Vocabulary

### 10.1. Actor Semantics

An actor identifies a participant interacting with an evaluated product, system, or security boundary.

Actor classifications do not independently establish trust, authority, or identity assurance.

### 10.2. Human Actors

| Canonical Key | Definition |
|---|---|
| end-user | Human consumer of product-provided functionality |
| identity-subject | Human identity to which relevant identity information relates |
| developer | Human implementing or extending an integration |
| integrator | Human integrating product capabilities into a system |
| administrator | Human performing administrative operations |
| operator | Human responsible for operational behavior |
| security-practitioner | Human performing security-related activities |
| reviewer | Human conducting an assessment |
| auditor | Human performing an applicable assurance or audit activity |

### 10.3. Non-Human Actors

| Canonical Key | Definition |
|---|---|
| application | Software application participating in an interaction |
| service | Software service providing or consuming functionality |
| workload | Executing software workload |
| device | Physical or logical device participating in an interaction |
| autonomous-agent | Software agent capable of performing actions under defined authority |
| automated-client | Software performing programmatic interactions |
| external-system | System outside the evaluated product boundary |
| assessment-agent | Automated or AI-assisted assessment participant |

### 10.4. Functional Security Roles

| Canonical Key | Definition |
|---|---|
| claimant | Participant presenting evidence of an identity claim |
| verifier | Participant verifying applicable authentication evidence |
| issuer | Participant issuing security-relevant material |
| holder | Participant holding applicable security material |
| presenter | Participant presenting security material |
| consumer | Participant consuming applicable information or authority |
| delegator | Participant establishing delegated authority |
| delegate | Participant receiving delegated authority |
| relying-party | Participant relying on applicable identity or authentication information |
| trust-authority | Participant providing an applicable trust basis |
| protected-resource | Logical participant providing protected resources |
| policy-decision-function | Logical participant determining authorization decisions |
| policy-enforcement-function | Logical participant enforcing authorization decisions |
| signal-transmitter | Participant transmitting security signals |
| signal-receiver | Participant receiving security signals |
| intermediary | Participant mediating interactions between other participants |

### 10.5. Role Classification Boundaries

Generic actor roles must remain distinguishable from:

- ARS responsibility profile roles.
- Protocol-defined participant roles.
- Product authorization roles.
- Organizational job titles.

An actor may perform multiple functional roles.

Protocol-specific roles must retain their applicable specification semantics.

## 11. Lifecycle Operation Vocabulary

### 11.1. Lifecycle Semantics

Lifecycle operations describe intended state transitions or activities.

Operation names must not independently establish the resulting state, reversibility, or security consequences.

### 11.2. General Lifecycle Operations

| Canonical Key | Definition |
|---|---|
| create | Establish a new entity or state representation |
| enroll | Establish an entity or authenticator within an applicable system |
| activate | Make an eligible entity or capability active |
| verify | Establish a required property through verification |
| modify | Change existing information or state |
| suspend | Temporarily restrict applicable activity |
| deactivate | Make an entity or capability inactive |
| reactivate | Return an eligible entity or capability to active operation |
| expire | End eligibility according to defined expiration conditions |
| terminate | End an established activity or access relationship |
| revoke | Withdraw previously established authority or eligibility |
| invalidate | Cause previously acceptable material or state to become unacceptable |
| delete | Remove an entity according to defined deletion semantics |
| soft-delete | Logically remove an entity while retaining defined underlying information |
| purge | Permanently remove applicable retained information within defined storage boundaries |
| restore | Re-establish an eligible previously removed or inactive representation |
| recover | Re-establish access, operation, or state through an applicable recovery process |
| replace | Substitute an existing entity or material with another |
| rotate | Replace security material under defined lifecycle conditions |
| renew | Extend or re-establish eligibility or continuity |
| migrate | Transfer an entity, state, or capability between defined representations or environments |
| reconcile | Resolve state differences according to applicable invariants |
| synchronize | Coordinate corresponding information across boundaries |
| provision | Establish applicable entities or access in a target system |
| deprovision | Remove or disable applicable provisioned entities or access |
| link | Establish an association between entities |
| unlink | Remove an association between entities |
| delegate | Establish delegated authority |
| attenuate | Restrict authority to a permitted subset |

### 11.3. Lifecycle Interpretation

Lifecycle operations must be interpreted according to their actual effects.

The following distinctions are particularly important:

- Deletion does not necessarily establish physical removal.
- Restoration does not necessarily restore previous authority.
- Revocation does not necessarily delete retained information.
- Expiration does not necessarily establish explicit revocation.
- Logout does not necessarily establish server-side access invalidation.
- Renewal does not necessarily establish reauthentication.
- Rotation does not necessarily establish invalidation of replaced material.
- Recovery does not necessarily preserve historical security state.

The applicable criterion must define the required lifecycle guarantees.

### 11.4. Product-Specific Lifecycle Terminology

Products may use different terminology for equivalent lifecycle operations.

A product may also use a familiar lifecycle term for a materially different operation.

Reviewers must determine the actual state transition and its security consequences before mapping the operation.

## 12. Verification Method Vocabulary

### 12.1. Verification Method Definitions

| Canonical Key | Definition |
|---|---|
| documentation-inspection | Examination of relevant documentation |
| interface-inspection | Examination of public or internal interface contracts |
| implementation-analysis | Analysis of relevant implementation behavior and execution paths |
| configuration-analysis | Analysis of configuration and effective behavior |
| behavioral-verification | Observation of relevant product behavior |
| positive-functional-testing | Verification of expected successful operations |
| negative-functional-testing | Verification of expected rejection or failure behavior |
| security-testing | Verification of applicable security properties under authorized adverse conditions |
| lifecycle-analysis | Analysis of relevant lifecycle transitions and interactions |
| concurrency-testing | Verification under relevant concurrent execution conditions |
| failure-condition-testing | Verification under applicable dependency or operational failures |
| interoperability-testing | Verification of interaction with relevant independent implementations |
| performance-measurement | Measurement under defined workload and operating conditions |
| accessibility-assessment | Evaluation of applicable accessibility requirements |
| workflow-assessment | Evaluation of task completion and interaction effectiveness |
| independent-assurance-review | Examination of applicable independent assurance evidence |
| formal-analysis | Analysis using a defined formal model or reasoning method |

### 12.2. Verification Method Independence

Verification methods identify assessment activities.

They do not independently establish:

- Evidence sufficiency.
- Successful execution.
- Requirement satisfaction.
- Reviewer independence.
- Assessment confidence.

The Evidence Methodology governs the interpretation of verification results.

### 12.3. Multiple Verification Methods

A criterion may identify multiple relevant verification methods.

The listed methods must not automatically be interpreted as universally mandatory.

The criterion's minimum evidence requirements and defined verification paths determine acceptable evidence combinations.

## 13. Configuration Condition Vocabulary

### 13.1. Configuration Semantics

Configuration conditions describe relevant characteristics of an evaluated configuration.

A configuration may satisfy multiple conditions.

### 13.2. Initial Configuration Conditions

| Canonical Key | Definition |
|---|---|
| default-configuration | Configuration established without relevant consumer overrides |
| recommended-production-configuration | Configuration identified as recommended for applicable production use |
| supported-alternative-configuration | Alternative configuration within documented support boundaries |
| development-configuration | Configuration intended for development activities |
| test-configuration | Configuration intended for verification activities |
| experimental-configuration | Configuration identified as experimental |
| legacy-configuration | Configuration retained for compatibility or migration |
| explicitly-insecure-configuration | Configuration explicitly identified as violating applicable security expectations |
| custom-configuration | Configuration materially customized by the consumer |
| externally-managed-configuration | Configuration governed by an external component or service |

### 13.3. Configuration Interpretation

Configuration labels must not independently establish security or correctness.

A configuration described as production-ready may contain material security deficiencies.

A development configuration may provide strong security properties.

Actual behavior must be assessed.

### 13.4. Configuration-Specific Conditions

Criteria may require additional controlled configuration predicates.

Such predicates must identify the relevant behavior or condition rather than a product-specific configuration property name.

Examples include:

- Browser-automatically-attached-security-material.
- Cross-origin-client-interaction.
- Externally-terminated-transport-security.
- Shared-security-state.
- Multiple-active-issuance-keys.

These examples require canonical vocabulary registration before use in released applicability expressions.

## 14. Assessment Scenario Vocabulary

### 14.1. Scenario Semantics

An assessment scenario identifies a defined operational, functional, or assurance situation.

Scenario labels must not independently establish detailed requirements.

### 14.2. Initial Scenario Families

| Canonical Key | Scenario Family |
|---|---|
| interactive-human-authentication | Interactive authentication of human identities |
| administrative-authentication | Authentication for administrative access |
| non-human-authentication | Authentication of non-human identities |
| public-client-access | Access involving public clients |
| confidential-client-access | Access involving confidential clients |
| browser-based-access | Access involving browser environments |
| native-application-access | Access involving native applications |
| service-to-service-access | Access between software services |
| federated-identity-access | Access involving federated identity relationships |
| delegated-resource-access | Access involving delegated resource authority |
| multi-tenant-operation | Operation across multiple tenant boundaries |
| distributed-access-management | Access management across distributed components |
| high-assurance-authentication | Authentication subject to explicitly defined high-assurance requirements |
| security-sensitive-administration | Administration subject to explicitly defined security requirements |
| continuous-access-management | Access management involving relevant condition changes |
| disconnected-operation | Operation under defined disconnected or intermittent connectivity conditions |
| disaster-recovery | Restoration following defined operational failures |
| cryptographic-migration | Transition between defined cryptographic configurations |
| autonomous-agent-access | Access involving autonomous software agents |
| privacy-sensitive-identity-management | Identity management subject to defined privacy requirements |

### 14.3. Scenario Requirement Sets

Scenario families must be distinguished from versioned scenario requirement sets.

A scenario family provides classification.

A scenario requirement set defines the actual evaluation scope, applicable requirements, operating conditions, and required guarantees.

A scenario label alone must not activate unspecified requirements.

## 15. Classification Tags

### 15.1. Tag Purpose

Tags support catalog navigation, evidence discovery, and cross-domain assessment.

Tags do not independently establish applicability or scoring behavior.

### 15.2. Initial Tags

| Category | Canonical Keys |
|---|---|
| Security | authentication-security, authorization-security, session-security, protocol-security, cryptographic-security, infrastructure-security |
| Identity | identity-model, identity-identification, identity-lifecycle, identity-proofing, identity-provisioning |
| Access | access-continuity, access-invalidation, access-delegation, privileged-access, continuous-access |
| Privacy | data-minimization, data-retention, data-disclosure, identity-correlation, privacy-preservation |
| Reliability | concurrency, consistency, availability, failure-handling, recovery, durability |
| Integration | interoperability, extensibility, configuration, migration, compatibility |
| Experience | developer-experience, administrator-experience, operator-experience, end-user-experience, accessibility |
| Assurance | verification, security-governance, supply-chain, standards-alignment |
| Future Readiness | post-quantum-readiness, cryptographic-agility, workload-identity, agent-identity, digital-credentials |

### 15.3. Tag Relationships

Tags may be associated with vocabulary entries and criteria.

Tag relationships must not create additional scoring contributions.

A cross-domain assessment may select existing criteria through controlled tags, but must apply its separately defined assessment methodology.

## 16. Vocabulary Relationships

### 16.1. Supported Relationship Types

| Relationship | Meaning |
|---|---|
| broader-than | Identifies a broader semantic concept |
| narrower-than | Identifies a more specialized semantic concept |
| related-to | Identifies a relevant non-equivalent concept |
| supports | Identifies a concept that may contribute to another outcome |
| implemented-by | Identifies an illustrative implementation relationship |
| mitigates | Identifies a potential threat mitigation relationship |
| threatens | Identifies a potential adverse relationship |
| replaced-by | Identifies a vocabulary replacement relationship |

### 16.2. Relationship Restrictions

Vocabulary relationships must not independently establish:

- Criterion applicability.
- Requirement satisfaction.
- Security effectiveness.
- Score inheritance.
- Product capability availability.

For example, a mechanism associated with a security property through a supports relationship does not establish that the evaluated implementation satisfies that property.

### 16.3. Hierarchical Relationships

Broader and narrower relationships must preserve semantic consistency.

Circular broader-than or narrower-than relationships must not be permitted.

Hierarchical classification must not automatically transfer all properties of one concept to another.

### 16.4. Cross-Category Relationships

Relationships may connect concepts across categories.

Example:

```yaml
source: MEC:public-key-challenge-response
relationship: supports
target: SEC:replay-resistance
```

This relationship identifies a possible contribution.

It does not establish replay resistance without verification of the applicable implementation.

### 16.5. Relationship Identity and Uniqueness

A vocabulary relationship is identified by its source qualified identifier, relationship type, and target qualified identifier.

Different explanatory rationales MUST NOT create distinct relationships when the source, relationship type, and target are identical.

Duplicate relationship declarations within the same source entry MUST be rejected.

Distinct relationship types MAY connect the same vocabulary entries where each relationship has a meaningful and independently justified interpretation.

Structural relationship uniqueness MUST remain distinguishable from semantic relationship uniqueness.

### 16.6. Hierarchical Graph Normalization

Broader-than and narrower-than relationships MUST be interpreted within a common hierarchical graph.

For hierarchical graph validation:

- A broader-than relationship establishes an edge from the broader concept to the narrower concept.
- A narrower-than relationship establishes an edge from its target to its source.
- Equivalent reciprocal hierarchy declarations represent the same normalized hierarchical edge.
- Direct, indirect, and self-referencing hierarchical cycles MUST be rejected.

Hierarchical graph validation MUST consider relationships across the applicable vocabulary catalogs.

A vocabulary concept MAY have multiple broader concepts where the relationships remain semantically consistent.

The vocabulary hierarchy MUST NOT be restricted to a single-parent tree without an independently established semantic requirement.

Nonhierarchical relationships MUST NOT participate in hierarchical cycle detection.

Acyclic graph structure does not independently establish semantic correctness.

### 16.7. Nonhierarchical Relationships

Nonhierarchical relationship cycles MUST NOT be considered invalid solely because they form a cycle.

Reciprocal related-to relationships MAY be valid.

Relationships connecting capabilities, mechanisms, responsibilities, security properties, and threats MAY form meaningful nonhierarchical graphs.

Self-referencing or otherwise redundant relationships MUST be reviewed for meaningful semantic contribution.

A relationship MUST NOT be approved solely because its source and target exist.

### 16.8. Replacement Relationship Integrity

Replacement relationships MUST originate from Deprecated or Retired vocabulary entries.

Replacement targets MUST resolve within the applicable versioned vocabulary catalog.

Replacement graphs MUST NOT contain direct, indirect, or self-referencing cycles.

Historical replacement chains MAY be preserved.

Replacement target resolution MUST remain distinguishable from compatibility with current release requirements.

A replacement relationship MUST NOT independently establish semantic equivalence.

Validators and reviewers MUST NOT silently substitute a replacement identifier into a historical or current assessment definition.

Replacement guidance, semantic compatibility, and affected references MUST be reviewed before migration.

### 16.9. Relationship Semantics and Category Boundaries

Cross-category relationships MAY be established where their meaning is consistent with the source and target definitions.

Relationship validation MUST consider:

- The meaning of the source concept.
- The meaning of the target concept.
- The declared relationship type.
- The direction of the relationship.
- Relevant category boundaries.
- The relationship rationale where provided.

A relationship between distinct vocabulary categories MUST NOT erase the semantic distinction between those categories.

Category compatibility MUST NOT be inferred solely from structural validity.

A mechanism that supports a security property MUST NOT automatically be classified as that security property.

A responsibility associated with a capability MUST NOT automatically establish that the capability is implemented.

### 16.10. Relationship Inference Boundaries

Vocabulary relationships provide semantic context and interpretation guidance.

They MUST NOT independently establish:

- Product responsibility allocation.
- Capability availability.
- Implementation presence.
- Security property satisfaction.
- Threat mitigation effectiveness.
- Standards conformance.
- Criterion applicability.
- Numerical satisfaction scores.
- Security Gate outcomes.

An implemented-by relationship identifies an illustrative implementation approach rather than a mandatory implementation requirement.

A supports relationship identifies a potential contribution rather than a demonstrated guarantee.

A mitigates relationship identifies a potential reduction of a threat rather than proof of effective mitigation or threat elimination.

Hierarchical relationships MUST NOT automatically transfer criterion satisfaction, evidence sufficiency, applicability facts, or numerical scores between concepts.

Multiple relationships associated with the same evaluated outcome MUST NOT introduce additional scoring contributions.

All product-specific conclusions MUST be established through the applicable ARS assessment and evidence methodologies.

## 17. Product Terminology Mapping

### 17.1. Mapping Purpose

Product terminology mapping associates product-specific concepts with canonical ARS vocabulary.

Mappings must be based on evidence rather than name matching alone.

### 17.2. Mapping Relationships

| Relationship | Meaning |
|---|---|
| equivalent | The product concept represents the relevant ARS concept within the established scope |
| narrower | The product concept represents a subset of the ARS concept |
| broader | The product concept includes the ARS concept and additional behavior |
| overlapping | The concepts share some properties but are not equivalent |
| related | The concepts are relevant to each other without established equivalence |
| non-equivalent | The product concept does not represent the proposed ARS concept |
| undetermined | Available evidence does not establish the relationship |

### 17.3. Mapping Records

A product terminology mapping should identify:

- Product identifier and version.
- Product-specific term.
- Relevant component or interface.
- Proposed canonical vocabulary identifier.
- Mapping relationship.
- Applicable configuration and responsibility boundary.
- Supporting evidence.
- Interpretation rationale.
- Known limitations.

Product terminology mappings must remain separate from the canonical vocabulary.

### 17.4. Multiple Mappings

A product concept may map to multiple ARS concepts where it performs multiple distinct responsibilities.

Multiple product concepts may map to the same ARS concept where they collectively or alternatively provide the relevant outcome.

Such mappings must not independently produce additional scoring credit.

### 17.5. Illustrative Mapping

The following example is hypothetical.

```yaml
product_term: Authentication Ticket

mappings:
  - concept: MEC:self-contained-token
    relationship: equivalent
    rationale: >
      The ticket contains independently interpretable
      access information protected by cryptographic
      integrity mechanisms.

  - concept: RSP:access-representation
    relationship: related
    rationale: >
      The ticket participates in the representation
      of established access.
```

The actual mapping of an authentication ticket depends on the evaluated product implementation.

The term Authentication Ticket alone is insufficient to establish either relationship.

## 18. Vocabulary Interpretation Rules

### 18.1. Responsibility and Capability

Responsibility identifies what a product is accountable for.

Capability identifies an outcome the product can provide.

An applicable responsibility may remain present even when the corresponding capability is absent or incomplete.

### 18.2. Capability and Mechanism

A capability may be provided through multiple implementation mechanisms.

A mechanism may contribute to multiple capabilities.

The presence of a mechanism does not independently establish the availability of a capability.

### 18.3. Capability and Security Property

Some capabilities are defined by intrinsic security properties.

Such capabilities must not be considered established unless their defining properties are sufficiently demonstrated.

Examples include:

- Phishing-resistant authentication.
- Sender-constrained access.
- Tenant isolation.
- Controlled delegation.

### 18.4. Security Property and Threat

A security property may address multiple threats.

A threat may require multiple security properties to be adequately mitigated.

The existence of a related security property does not independently establish effective threat mitigation.

### 18.5. Mechanism and Conformance

Identification of a mechanism associated with a specification does not establish conformance to that specification.

Specification conformance requires verification of applicable normative requirements.

### 18.6. Terminology and Architecture

Reviewers must not infer architectural requirements from vocabulary terms.

For example:

- Access continuity does not require a server-side session object.
- Access invalidation does not require a revocation list.
- Identity identification does not require a particular identifier type.
- Authorization enforcement does not require a separately deployed policy enforcement component.
- Distributed consistency does not require a particular database technology.
- Authentication attempt protection does not require a particular rate limiting algorithm.

The relevant outcome and applicable guarantees determine requirement satisfaction.

### 18.7. Negative Classification

Failure to identify a vocabulary concept does not independently establish that the concept is absent.

Negative classification requires sufficient evidence.

Unresolved classification must remain distinguishable from confirmed absence.

## 19. Applicability Expression Integration

### 19.1. Vocabulary Binding

Applicability expression values must reference the appropriate controlled vocabulary or governed ARS identifier family.

| Condition Type | Value Source |
|---|---|
| profile | Responsibility profile identifiers |
| role | Profile-qualified functional role identifiers |
| responsibility | RSP canonical keys |
| delivery-model | Product delivery model identifiers |
| context | Operational context identifiers |
| required-capability | CAP canonical keys |
| implemented-capability | CAP canonical keys |
| mechanism | MEC canonical keys |
| conformance-claim | Versioned specification and conformance scope identifiers |
| configuration | CFG canonical keys |
| scenario | Versioned assessment scenario identifiers |

### 19.2. Profile-Qualified Roles

Role conditions must identify the relevant responsibility profile where role semantics depend on that profile.

Generic actor classifications must not silently substitute for profile-specific role definitions.

The exact role identifier representation must be defined by the Applicability Expression specification.

### 19.3. Required Capability Conditions

A required-capability condition identifies a capability required by the applicable assessment scope.

It must not be evaluated according to whether the product successfully implements the capability.

### 19.4. Implemented Capability Conditions

An implemented-capability condition identifies the presence of an implementation relevant to the criterion.

Implementation presence must remain distinguishable from successful requirement satisfaction.

A defective implementation may activate applicable implementation-specific Quality requirements.

### 19.5. Mechanism Conditions

A mechanism condition identifies an implementation approach relevant to the criterion.

A mechanism condition must not be used to exempt a product from an independently applicable outcome-based requirement.

### 19.6. Conformance Claim Conditions

Conformance claim conditions must preserve the relevant:

- Specification identity.
- Specification version.
- Participant role.
- Claimed conformance profile.
- Applicable extensions.

The exact claim identifier representation must be established before released criteria depend on such conditions.

### 19.7. Unresolved Vocabulary Values

An unregistered vocabulary value must not be silently interpreted as a valid applicability condition.

Catalog validation must identify unresolved or unsupported values.

A reviewer must not convert an invalid condition into a Not Applicable outcome.

## 20. Machine-Readable Vocabulary

### 20.1. Canonical Representation

ARS should maintain machine-readable vocabulary records independently of product assessment results.

The vocabulary catalog must preserve the semantics defined by this specification and other governing ARS specifications.

### 20.2. Vocabulary Record Structure

A vocabulary record should identify:

- Category.
- Canonical key.
- Display name.
- Definition.
- Revision.
- Lifecycle status.
- Relevant aliases.
- Interpretation limitations.
- Relationships.
- Governing specification where applicable.
- Replacement information where applicable.

### 20.3. Illustrative Vocabulary Record

```yaml
category: RSP
key: identity-representation
revision: 1
title: Identity representation
status: draft

definition: >
  Responsibility for maintaining distinguishable
  representations of identities within an
  applicable product or system boundary.

limitations:
  - Does not prescribe an identity data model.
  - Does not require persistent storage.
  - Does not establish implementation correctness.

relationships:
  - type: related-to
    target: RSP:identity-identification

  - type: supports
    target: CAP:stable-identity-identification
```

### 20.4. Alias Restrictions

Vocabulary aliases may support discovery and terminology interpretation.

Aliases must not independently establish semantic equivalence between product-specific concepts and canonical ARS concepts.

Ambiguous aliases must be interpreted using relevant context and evidence.

### 20.5. Catalog Organization

The initial machine-readable vocabulary may be organized by category.

Recommended organization:

```text
vocabulary/
  responsibilities.yaml
  capabilities.yaml
  mechanisms.yaml
  security-properties.yaml
  threats.yaml
  actors.yaml
  lifecycle-operations.yaml
  verification-methods.yaml
  configuration-conditions.yaml
  scenarios.yaml
  tags.yaml
```

The exact file structure and validation schema must be established before the first stable vocabulary release.

### 20.6. Canonical Source Governance

During initial development, this document defines the vocabulary semantics and candidate entries.

After the machine-readable vocabulary is established and approved, individual vocabulary records should become the canonical source of entry definitions.

This document must continue to govern vocabulary interpretation and maintenance.

Narrative and machine-readable definitions must not evolve independently.

## 21. Vocabulary Lifecycle

### 21.1. Lifecycle States

| Status | Description |
|---|---|
| Draft | Under development |
| Candidate | Available for structured review and validation |
| Active | Approved for released ARS use |
| Deprecated | Retained temporarily with replacement or limitation guidance |
| Retired | No longer used in new released definitions |

### 21.2. Vocabulary Introduction

A proposed vocabulary entry must identify:

- The required semantic distinction.
- Its intended category.
- Its definition.
- Its relationship to existing concepts.
- Its relevance to ARS criteria or assessment methodology.

New entries must not be introduced solely to reproduce a particular product's terminology.

### 21.3. Vocabulary Modification

Editorial clarification may preserve an existing canonical key.

A materially changed semantic concept must receive a new key where preserving the previous key would alter historical interpretation.

### 21.4. Vocabulary Deprecation

Deprecated entries must identify the reason for deprecation and any applicable replacement.

Replacement relationships must not imply exact semantic equivalence unless established.

### 21.5. Historical Reproducibility

Released assessments must retain the vocabulary version applicable to their criterion catalog.

Vocabulary updates must not silently modify historical applicability or scoring decisions.

### 21.6. Lifecycle Transition Rules

Vocabulary lifecycle transitions MUST follow the governing lifecycle model.

The normal lifecycle transitions are:

| Current Status | Permitted Next Status |
|---|---|
| Draft | Candidate |
| Candidate | Draft, Active |
| Active | Deprecated |
| Deprecated | Retired |
| Retired | None |

An entry MAY retain its existing lifecycle status while receiving an appropriate revision.

Candidate entries MAY return to Draft for further development.

Transition to Active MUST require completion of applicable mandatory validation, semantic review, and recorded approval.

An Active entry MUST NOT silently return to Draft or Candidate.

Deprecated and Retired entries MUST NOT be silently reactivated.

Where urgent withdrawal is necessary, deprecation and retirement MAY occur within the same catalog release, provided that both transitions are explicitly recorded and applicable reference compatibility requirements are satisfied.

### 21.7. Revision Integrity

Vocabulary entry revisions MUST be positive integers.

A changed entry MUST receive a revision greater than its previously published revision.

Changes to lifecycle status constitute entry changes.

Revision values MUST NOT regress.

Revision gaps between published catalog versions MAY occur.

An unchanged vocabulary entry MAY retain its revision across multiple catalog versions.

An increase in revision MUST NOT independently establish semantic compatibility, validation success, or publication approval.

### 21.8. Semantic Compatibility and Identifier Preservation

Approved canonical identifiers MUST remain stable.

Editorial clarification, display title improvements, additional examples, and other semantically compatible changes MAY preserve an existing identifier.

A materially different concept MUST receive a distinct canonical identifier.

Material expansion or restriction of a concept MUST NOT silently alter the historical meaning of an approved identifier.

A change of vocabulary category constitutes a change of qualified identifier.

Approved identifiers MUST NOT be silently renamed, relocated, removed, or reused.

Where semantic compatibility cannot be established, the proposed change MUST remain unresolved until reviewed.

Semantic compatibility MUST be determined from the meaning and interpretation of the affected concepts rather than textual similarity alone.

### 21.9. Deprecation and Migration

Deprecation MUST identify the reason for withdrawing a vocabulary entry from unrestricted current use.

Affected criterion definitions, applicability expressions, relationships, and other references MUST be reviewed.

A replacement entry SHOULD be identified where an appropriate replacement exists.

The absence of a suitable replacement MUST NOT prevent justified deprecation.

Replacement guidance MUST identify material semantic differences where applicable.

Existing Active criteria MAY temporarily retain Deprecated vocabulary references where:

- Compatibility has been explicitly reviewed.
- Continued use is permitted by the governing release policy.
- Relevant interpretation limitations are preserved.
- Appropriate migration guidance is available.

New Active criterion definitions MUST NOT introduce Deprecated vocabulary references.

Deprecated vocabulary references retained in current releases MUST remain identifiable.

### 21.10. Retirement and Historical Preservation

Retired vocabulary entries MUST NOT be used in new released criterion definitions.

Retirement MUST NOT leave incompatible Active references within the applicable release.

Retired identifiers MUST remain reserved and MUST NOT be reassigned to unrelated concepts.

Historical definitions, revisions, lifecycle information, and replacement relationships MUST remain recoverable through their applicable versioned catalogs.

Retirement MUST NOT independently invalidate a historical assessment that correctly used the entry under an earlier governing release.

Historical reference resolution MUST remain distinguishable from approval for current use.

### 21.11. Published Catalog Integrity

Published vocabulary catalog versions MUST remain immutable.

Changes to published canonical catalog content MUST be distributed through a distinct catalog version.

Previously published versions MUST remain independently identifiable.

Historical assessments MUST resolve vocabulary definitions using their originally recorded catalog versions.

A missing historical catalog version MUST NOT be silently replaced with a newer version.

Where the original governing catalog cannot be resolved, the resulting reproducibility limitation MUST be reported.

### 21.12. Assessment Evolution Boundaries

Vocabulary changes MUST NOT automatically modify historical applicability decisions, evidence interpretations, criterion satisfaction outcomes, numerical scores, or Security Gate conclusions.

A reassessment under a different vocabulary or standard version MUST remain distinguishable from the original assessment.

Numerical similarity between assessments MUST NOT independently establish methodological compatibility.

Cross-version comparisons MUST follow the applicable ARS scoring and comparison requirements.

Historical reproducibility MUST remain independent of current vocabulary approval.

## 22. Vocabulary Validation

### 22.1. Structural Validation

Structural validation must verify:

- Supported categories.
- Canonical key format.
- Required metadata.
- Valid lifecycle states.
- Supported relationship types.
- Valid relationship target formats.

### 22.2. Catalog Validation

Catalog validation must verify:

- Unique qualified identifiers.
- Existing relationship targets.
- Valid replacement references.
- Absence of prohibited relationship cycles.
- Valid criterion vocabulary references.
- Valid applicability condition values.
- Consistency with governed external vocabulary.

### 22.3. Semantic Validation

Semantic validation must verify:

- Product independence.
- Technology neutrality.
- Category correctness.
- Meaningful semantic distinctions.
- Absence of unnecessary duplication.
- Appropriate interpretation boundaries.
- Consistency with ARS methodology.

### 22.4. Criterion Compatibility

Vocabulary entries used by Active criteria must be approved for the applicable ARS release.

Draft, unresolved, or retired vocabulary entries must not silently enter released criterion definitions.

## 23. AI-Assisted Vocabulary Interpretation

AI-assisted reviewers must:

- Use canonical ARS concepts when classifying products.
- Preserve relevant product-specific terminology in evidence records.
- Establish semantic mappings from actual evidence.
- Distinguish responsibilities from implemented capabilities.
- Distinguish mechanisms from demonstrated security properties.
- Report ambiguous or unresolved classifications.
- Preserve applicable responsibility and configuration boundaries.
- Identify vocabulary limitations without silently modifying the standard.

AI-assisted reviewers must not:

- Infer capability availability from terminology alone.
- Infer security properties from mechanism names alone.
- Invent canonical vocabulary entries during an assessment.
- Treat missing terminology as evidence of missing functionality.
- Treat product terminology as authoritative ARS definitions.
- Introduce product-specific architectural requirements.
- Treat vocabulary relationships as automatic scoring rules.
- Interpret unresolved classifications as confirmed absence.

Where an existing vocabulary entry is insufficient, the reviewer may propose a vocabulary extension separately from the released assessment.

## 24. Relationship with Industry References

ARS vocabulary may be informed by established terminology from:

- OWASP.
- NIST.
- IETF.
- OpenID Foundation.
- W3C.
- FIDO Alliance.
- OASIS.
- ISO and IEC.
- Relevant security and engineering research.

ARS vocabulary definitions must remain distinguishable from formal definitions established by external specifications.

Where a criterion evaluates specification conformance, the applicable specification's normative terminology must govern that conformance assessment.

ARS must not redefine external normative terminology in a manner that changes the applicable specification requirements.

External mappings must follow the Industry Reference Catalog.

## Semantic Consistency and Product Terminology Mapping

### Definition Integrity

Vocabulary definitions MUST describe meaningful and identifiable concepts.

Definitions MUST NOT rely exclusively on circular descriptions, promotional language, product reputation, or unsupported claims of technical superiority.

Definitions, limitations, examples, and non-examples MUST remain semantically consistent.

A limitation MUST NOT contradict the defining meaning of its vocabulary entry.

Examples MUST illustrate the represented concept without silently introducing additional mandatory requirements.

### Category Integrity

Vocabulary entries MUST preserve the semantic boundaries of their declared categories.

Capabilities, mechanisms, responsibilities, security properties, threats, actors, lifecycle operations, verification methods, configuration conditions, assessment scenarios, and classification tags MUST NOT be treated as interchangeable concepts.

Similar terminology across categories MAY be retained where distinct category-specific meanings are established.

Category assignment MUST be evaluated according to the represented concept rather than its title alone.

### Semantic Uniqueness

Distinct canonical identifiers MUST represent independently meaningful concepts.

Different wording or identifiers MUST NOT independently establish semantic uniqueness.

Potentially duplicate concepts SHOULD be identified through semantic review.

Broader, narrower, overlapping, and related concepts MAY retain independent identifiers where their distinct purposes are justified.

Unresolved semantic overlap MUST NOT result in automatic consolidation.

Consolidation of previously published entries MUST follow the applicable lifecycle, identifier preservation, and migration requirements.

### Technology Neutrality

General vocabulary concepts MUST NOT prescribe particular technologies, implementation mechanisms, persistence models, programming languages, frameworks, or architectural approaches without a defining semantic requirement.

Technology-specific, mechanism-specific, and protocol-specific concepts MAY retain the characteristics necessary to define those concepts accurately.

Technology neutrality MUST NOT weaken applicable normative requirements.

Illustrative implementation examples MUST NOT be interpreted as exhaustive lists of permitted implementations unless the concept is explicitly defined by such a restriction.

Architectural classification, technology adoption, and implementation popularity MUST NOT independently establish security superiority.

### Product Independence

General ARS vocabulary definitions MUST remain independent of individual products and vendors.

Product-specific terminology MAY be recorded as contextual interpretation guidance where its scope and limitations are identified.

Product terminology MUST NOT silently redefine approved ARS concepts.

The absence of ARS terminology within a product MUST NOT independently establish the absence of a corresponding capability, mechanism, responsibility, or security property.

The presence of matching terminology MUST NOT independently establish implementation presence, semantic equivalence, or criterion satisfaction.

### Product Terminology Mapping

Product terminology mapping MUST identify the relationship between a product-specific concept and an applicable ARS vocabulary concept.

The mapping direction MUST be explicit.

Unless otherwise stated, the relationship describes the product concept relative to the ARS concept.

Supported mapping outcomes are:

| Outcome | Meaning |
|---|---|
| Equivalent | The concepts have equivalent meaning within the evaluated scope. |
| Narrower | The product concept represents a proper subset of the ARS concept. |
| Broader | The product concept includes the ARS concept and additional semantic scope. |
| Overlapping | The concepts share some semantic scope without complete containment. |
| Related | The concepts have a meaningful association without established equivalence or containment. |
| Non-Equivalent | The concepts have been determined not to be equivalent within the evaluated scope. |
| Undetermined | Available evidence is insufficient to establish the appropriate relationship. |

Non-Equivalent MUST NOT be used as a substitute for Undetermined.

Where a more specific semantic relationship can be established, that relationship SHOULD be recorded instead of a generic Non-Equivalent outcome.

Mapping outcomes MUST be established through interpretation of definitions, documented behavior, relevant implementation characteristics, and applicable evidence.

Identical names MUST NOT independently establish equivalent mapping.

Different names MUST NOT independently prevent equivalent mapping.

A product concept MAY map to multiple ARS concepts.

Multiple product concepts MAY collectively map to a single ARS concept.

Collective mappings MUST identify the relevant contributions, boundaries, and limitations.

### Mapping Traceability

A product terminology mapping SHOULD record:

- The product and applicable product version.
- The original product terminology.
- The applicable ARS qualified identifier.
- The governing vocabulary catalog version.
- The mapping direction and outcome.
- The evaluated semantic scope.
- Supporting evidence.
- Relevant limitations and unresolved differences.
- The review method.

A mapping established for one product version or assessment scope MUST NOT automatically be generalized to another.

### External Reference Interpretation

Vocabulary mappings to external references MUST preserve the meaning, version, scope, and limitations of the referenced concepts.

A resolved external reference MUST NOT independently establish semantic equivalence.

ARS-defined extensions of externally defined concepts MUST remain distinguishable from external normative requirements.

An ARS-defined concept MUST NOT be assigned an artificial normative reference solely to create the appearance of industry alignment.

Changes to external reference versions MUST be reviewed where they may affect vocabulary interpretation.

### Semantic Review and Validation Boundaries

Semantic review MUST remain distinguishable from structural validation, deterministic reference validation, lifecycle validation, and publication approval.

Interpretive semantic review MAY be performed by qualified human reviewers or AI agents.

The review method, rationale, supporting evidence, and relevant limitations MUST remain traceable.

An unperformed semantic review MUST NOT be represented as successful.

Semantic uncertainty MUST remain visible and MUST NOT be resolved through unsupported assumptions.

Semantic review success MUST NOT independently establish complete catalog validation.

### Assessment Inference Boundaries

Vocabulary definitions and terminology mappings provide interpretation context for assessment.

They MUST NOT independently establish:

- Capability availability.
- Implementation presence.
- Responsibility allocation.
- Criterion applicability.
- Evidence sufficiency.
- Security property satisfaction.
- Standards conformance.
- Numerical satisfaction scores.
- Security Gate outcomes.

Equivalent terminology mapping MUST NOT be interpreted as verified implementation equivalence.

Non-Equivalent terminology mapping MUST NOT independently establish that the corresponding ARS capability is absent.

Undetermined terminology mapping MUST NOT independently establish non-applicability.

Broader product terminology MUST NOT introduce automatic scoring bonuses.

Product-specific assessment outcomes MUST be established through the applicable ARS assessment methodologies.

## 25. Specification Status

This document establishes the initial ARS controlled vocabulary architecture and candidate concept catalog.

The vocabulary is intended to evolve through criterion development, implementation analysis, and product-independent calibration.

The initial vocabulary must not be interpreted as an exhaustive capability catalog or approved scoring checklist.

Before stable release, ARS must complete:

- Machine-readable vocabulary schema definition.
- Canonical vocabulary record creation.
- Vocabulary identifier validation.
- Responsibility profile role registration.
- Applicability expression integration.
- Evaluation topic identifier registration.
- Cross-category relationship validation.
- Duplicate concept review.
- External terminology mapping review.
- Criterion compatibility validation.
- Product-independent semantic calibration.

The controlled vocabulary must remain independent of individual product terminology and preserve the outcome-based evaluation principles of ARS.