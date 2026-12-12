# Industry Reference Catalog

| Property | Value |
|---|---|
| Specification | Industry Reference Catalog |
| Status | Draft |

## 1. Purpose

This document establishes the central catalog of external standards, specifications, security guidance, quality frameworks, and industry practices used by the Auth Review Standard (ARS).

The catalog provides a consistent foundation for:

- Criterion development.
- Requirement traceability.
- Security verification.
- Standards alignment.
- Evidence interpretation.
- Functional and security equivalence assessment.
- Industry practice evaluation.
- Emerging technology assessment.
- Future standard revisions.

ARS is an independent evaluation standard informed by established external publications.

It does not automatically incorporate every requirement contained in a referenced publication.

## 2. Reference Principles

### 2.1. Independence

External references must be selected according to their relevance, technical substance, authority, and applicability.

Reference selection must not favor particular products, vendors, implementation architectures, programming languages, or commercial interests.

### 2.2. Outcome-Based Interpretation

ARS primarily evaluates required outcomes and demonstrated properties.

A referenced implementation mechanism must not automatically become a universal ARS requirement.

Alternative mechanisms may satisfy an outcome-based criterion where functional and security equivalence are sufficiently demonstrated.

### 2.3. Standards Conformance

Outcome equivalence must remain distinguishable from specification conformance.

A product implementing an alternative mechanism may satisfy an ARS functional or security requirement without conforming to the referenced specification.

A product claiming specification conformance must satisfy the applicable normative requirements of that specification.

### 2.4. No Presumption of Security

The use of an established standard, protocol, library, algorithm, or architectural approach does not independently establish implementation security.

Similarly, the absence of a particular standardized mechanism does not independently establish insecurity.

Security conclusions must be supported by evidence of the relevant design and implementation properties.

### 2.5. Reference Authority

Reference authority must be evaluated according to the subject being assessed.

No organization or publication family has universal precedence across all ARS evaluation areas.

Protocol specifications, security verification requirements, accessibility standards, operational guidance, and product quality frameworks serve different purposes.

### 2.6. Product and System Boundaries

External publications may define requirements for complete systems, organizations, service providers, operators, or regulated environments.

Such requirements must not automatically be attributed to an individual product.

ARS must identify the evaluated product's actual responsibility within the relevant requirement.

## 3. Reference Classification

### 3.1. Reference Roles

ARS defines the following reference roles.

| Code | Role | Description |
|---|---|---|
| NR | Normative Requirement | Establishes requirements within an applicable specification or conformance scope |
| VG | Verification Guidance | Supports verification methods, procedures, and evidence interpretation |
| RP | Recommended Practice | Describes established security, engineering, or operational practices |
| QF | Quality Framework | Supports product quality, usability, maturity, or assurance evaluation |
| RT | Risk and Threat Reference | Supports threat identification, weakness classification, and risk characterization |
| EP | Emerging Practice | Describes developing technologies, specifications, or practices |

A publication may serve multiple reference roles.

The role assigned to an individual criterion mapping must reflect the specific referenced provision.

### 3.2. Publication Status

Publication status must remain distinguishable from reference role.

Relevant publication statuses include:

- Final.
- Published standard.
- Recommendation.
- Proposed standard.
- Best current practice.
- Informational.
- Living publication.
- Draft.
- Experimental.
- Superseded.
- Withdrawn.

The original publisher's status terminology must be preserved where relevant.

A Proposed Standard published through an established standards process must not automatically be treated as an unpublished draft.

An Informational publication must not automatically be considered technically unreliable or irrelevant.

### 3.3. ARS Adoption Status

Each reference may have one of the following ARS adoption states.

| State | Meaning |
|---|---|
| Baseline | Approved for applicable baseline criterion mappings |
| Conditional | Approved for defined protocols, profiles, or operational scenarios |
| Supplementary | Provides additional guidance or supporting context |
| Emerging | Retained for emerging technology assessment |
| Historical | Retained for compatibility, historical interpretation, or migration assessment |
| Candidate | Identified for further review before formal adoption |
| Retired | No longer used for new criterion mappings |

ARS adoption status does not modify the publication's official status.

Catalog inclusion alone does not establish Baseline adoption.

Until the initial catalog review is completed, catalog entries must be treated as Candidate references unless explicitly approved.

### 3.4. Requirement Maturity

The maturity of an ARS requirement must be determined independently of the publication status of its references.

ARS distinguishes:

- Baseline requirements.
- Established requirements.
- Advanced requirements.
- Emerging requirements.

A recently published standard may formalize an established security practice.

An older publication may describe a mechanism that is no longer recommended.

Publication age must not independently determine requirement maturity.

## 4. Reference Identification

### 4.1. Stable Reference Identifiers

Every catalog entry must have a stable ARS reference identifier.

The recommended identifier format is:

```text
REF-{PUBLISHER}-{PUBLICATION}
```

Examples:

```text
REF-OWASP-ASVS
REF-NIST-800-63B-4
REF-IETF-RFC9700
REF-W3C-WEBAUTHN-L2
REF-FIRST-CVSS
```

Reference identifiers identify publications or publication families.

They must not independently establish the applicable publication version.

### 4.2. Reference Metadata

Each approved reference record must identify, where applicable:

- ARS reference identifier.
- Publishing organization.
- Official publication title.
- Publication identifier.
- Edition or version.
- Publication date.
- Official publication status.
- Canonical source URL.
- Version-specific source URL.
- Applicable errata.
- Updating publications.
- Superseding publications.
- Reference roles.
- ARS adoption status.
- Relevant evaluation domains.
- Applicable responsibility scopes.
- Known interpretation limitations.
- Last verification date.
- Applicable licensing or redistribution conditions.

Unavailable metadata must remain explicitly unresolved.

Metadata must not be invented to complete a reference record.

### 4.3. Version Binding

Every normative or verification-sensitive criterion mapping must identify the applicable publication version.

A reference to an unversioned publication family is insufficient where different editions contain materially different requirements.

### 4.4. Stable Identifiers and Version Changes

A publication update may retain the same ARS reference identifier where the publication family remains unchanged.

Historical criterion mappings must retain their original version bindings.

A reference update must not silently change the interpretation of an existing released ARS criterion.

## 5. Reference Selection and Adoption

### 5.1. Selection Requirements

Reference selection should consider:

- Relevance to authentication and identity products.
- Technical authority.
- Publication stability.
- Requirement clarity.
- Security relevance.
- Applicability to evaluated responsibilities.
- Availability of authoritative source material.
- Independent review and technical scrutiny.
- Compatibility with outcome-based evaluation.
- Current security guidance.
- Known limitations and supersession status.

### 5.2. Primary Sources

Official publisher sources must be preferred.

Acceptable primary sources include:

- Official standards repositories.
- Publisher-controlled specification websites.
- Official release repositories.
- Publisher-maintained errata.
- Official implementation and conformance resources.

Third-party summaries may assist discovery but must not replace authoritative requirements.

### 5.3. Vendor Documentation

Vendor documentation may provide:

- Product evidence.
- Implementation examples.
- Operational guidance.
- Integration patterns.
- Industry practice observations.

Vendor documentation must not automatically establish a universal ARS requirement.

A product-specific recommendation must not be generalized without independent technical justification.

### 5.4. Research Publications

Peer-reviewed research, independently published security analyses, and technically credible research reports may support criterion development.

Research conclusions must be interpreted within their demonstrated assumptions and limitations.

A research proposal must not automatically become a baseline requirement.

### 5.5. Reference Accessibility

The availability of a publication's complete authoritative text must be considered before adopting requirement-specific mappings.

Public abstracts, summaries, and publication descriptions must not be treated as substitutes for inaccessible normative provisions.

Where the required text cannot be inspected, the corresponding mapping must remain unverified.

## 6. OWASP References

### 6.1. Security Verification and Assurance

| Reference ID | Publication | Selected Version | Primary Roles |
|---|---|---|---|
| REF-OWASP-ASVS | [Application Security Verification Standard](https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release) | 5.0.0 | VG, RP |
| REF-OWASP-WSTG | [Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/v42/) | 4.2 | VG |
| REF-OWASP-MASVS | [Mobile Application Security Verification Standard](https://mas.owasp.org/MASVS/) | 2.x family; exact release pending | VG, RP |
| REF-OWASP-MASTG | [Mobile Application Security Testing Guide](https://mas.owasp.org/MASTG/) | Living publication; snapshot pending | VG |
| REF-OWASP-SAMM | [Software Assurance Maturity Model](https://owaspsamm.org/) | 2.x family; exact release pending | QF, RP |

### 6.2. ASVS Coverage

OWASP ASVS provides a primary source of application security verification requirements.

Relevant ASVS 5.0.0 chapters include:

| Chapter | Subject |
|---|---|
| V1 | Encoding and Sanitization |
| V2 | Validation and Business Logic |
| V3 | Web Frontend Security |
| V4 | API and Web Service |
| V5 | File Handling |
| V6 | Authentication |
| V7 | Session Management |
| V8 | Authorization |
| V9 | Self-contained Tokens |
| V10 | OAuth and OIDC |
| V11 | Cryptography |
| V12 | Secure Communication |
| V13 | Configuration |
| V14 | Data Protection |
| V15 | Secure Coding and Architecture |
| V16 | Security Logging and Error Handling |
| V17 | WebRTC |

Individual requirements must be mapped according to their applicability.

ASVS verification levels must not be directly converted into ARS scores.

An ARS score must not establish ASVS conformance without a separate assessment of the applicable ASVS requirements.

### 6.3. Risk Awareness

| Reference ID | Publication | Version | Primary Roles |
|---|---|---|---|
| REF-OWASP-TOP10 | [OWASP Top 10](https://owasp.org/www-project-top-ten/) | Edition pending catalog review | RT |
| REF-OWASP-API-TOP10 | [OWASP API Security Top 10](https://owasp.org/API-Security/editions/2023/en/0x11-t10/) | 2023 | RT |
| REF-OWASP-MOBILE-TOP10 | [OWASP Mobile Top 10](https://owasp.org/www-project-mobile-top-10/) | 2024 | RT |

Risk awareness publications support threat identification and assessment prioritization.

They must not be treated as exhaustive verification catalogs.

### 6.4. Cheat Sheet Series

The [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) provides supplementary security engineering guidance.

Reference identifier: `REF-OWASP-CHEATSHEETS`.

The publication is continuously maintained.

Individual mappings must identify the relevant cheat sheet and a versioned source snapshot or repository commit where practical.

Relevant cheat sheets include:

| Area | Publications |
|---|---|
| Authentication | Authentication, Multifactor Authentication, Password Storage, Credential Stuffing Prevention, Forgot Password |
| Session Management | Session Management, Cross-Site Request Forgery Prevention, HTML5 Security |
| Authorization | Authorization, Insecure Direct Object Reference Prevention, Transaction Authorization, Multi Tenant Security |
| Protocols | OAuth2, SAML Security, Unvalidated Redirects and Forwards |
| Cryptography | Cryptographic Storage, Key Management, Secrets Management |
| Communication | Transport Layer Security, REST Security |
| Infrastructure | Database Security, Docker Security, Kubernetes Security, Microservices Security |
| Data Protection | Input Validation, User Privacy Protection |
| Operations | Logging, Error Handling, Denial of Service |
| Assurance | Threat Modeling, Software Supply Chain Security |

Technology-specific cheat sheets may provide useful implementation examples.

Their technology-specific recommendations must not automatically become technology-independent requirements.

## 7. NIST References

### 7.1. Digital Identity Guidelines

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-NIST-800-63-4 | [Digital Identity Guidelines](https://doi.org/10.6028/NIST.SP.800-63-4) | July 2025 | NR, RP |
| REF-NIST-800-63A-4 | [Identity Proofing and Enrollment](https://doi.org/10.6028/NIST.SP.800-63A-4) | July 2025 | NR, RP |
| REF-NIST-800-63B-4 | [Authentication and Authenticator Management](https://doi.org/10.6028/NIST.SP.800-63B-4) | July 2025 | NR, RP |
| REF-NIST-800-63C-4 | [Federation and Assertions](https://doi.org/10.6028/NIST.SP.800-63C-4) | July 2025 | NR, RP |

Official online publication family:

https://pages.nist.gov/800-63-4/

The Revision 4 publication family is selected as the initial digital identity reference baseline.

Previous revisions may remain relevant for historical assessments, compatibility requirements, and migration scenarios.

### 7.2. Assurance Level Interpretation

NIST digital identity assurance levels include:

- Identity Assurance Level (IAL).
- Authentication Assurance Level (AAL).
- Federation Assurance Level (FAL).

These assurance levels must remain distinguishable from ARS scores.

ARS must not infer an assurance level from:

- Aggregate product scores.
- The existence of multi-factor authentication.
- The existence of identity verification.
- Support for a particular federation protocol.
- Product marketing claims.

An assurance level assessment requires verification of the applicable requirements and evaluated system responsibilities.

Human digital identity assurance requirements must not automatically be applied to non-human identities.

### 7.3. Security Controls and Assessment

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-NIST-800-53 | [Security and Privacy Controls for Information Systems and Organizations](https://doi.org/10.6028/NIST.SP.800-53r5) | Revision 5 | NR, RP |
| REF-NIST-800-53A | [Assessing Security and Privacy Controls in Information Systems and Organizations](https://doi.org/10.6028/NIST.SP.800-53Ar5) | Revision 5 | VG |
| REF-NIST-800-30 | [Guide for Conducting Risk Assessments](https://doi.org/10.6028/NIST.SP.800-30r1) | Revision 1 | RT, RP |
| REF-NIST-CSF | [Cybersecurity Framework](https://www.nist.gov/cyberframework) | 2.0 | QF, RP |
| REF-NIST-800-218 | [Secure Software Development Framework](https://doi.org/10.6028/NIST.SP.800-218) | Version 1.1 | RP, QF |

Relevant NIST SP 800-53 control families include:

- Access Control (AC).
- Audit and Accountability (AU).
- Configuration Management (CM).
- Contingency Planning (CP).
- Identification and Authentication (IA).
- Incident Response (IR).
- Media Protection (MP).
- Personally Identifiable Information Processing and Transparency (PT).
- Risk Assessment (RA).
- System and Services Acquisition (SA).
- System and Communications Protection (SC).
- System and Information Integrity (SI).
- Supply Chain Risk Management (SR).

Mappings must distinguish product responsibilities from organizational and system-level responsibilities.

### 7.4. Authorization and Access Control

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-NIST-800-162 | [Guide to Attribute Based Access Control Definition and Considerations](https://csrc.nist.gov/pubs/sp/800/162/upd2/final) | Updated 2019 edition | RP |
| REF-NIST-800-192 | [Verification and Test Methods for Access Control Policies/Models](https://doi.org/10.6028/NIST.SP.800-192) | 2017 | VG |
| REF-NIST-800-205 | [Attribute Considerations for Access Control Systems](https://doi.org/10.6028/NIST.SP.800-205) | 2019 | RP |
| REF-NIST-RBAC | [Role Based Access Control Research](https://csrc.nist.gov/projects/role-based-access-control) | Research collection | RP |
| REF-NIST-800-207 | [Zero Trust Architecture](https://doi.org/10.6028/NIST.SP.800-207) | 2020 | RP |
| REF-NIST-800-207A | [A Zero Trust Architecture Model for Access Control in Cloud-Native Applications in Multi-Cloud Environments](https://doi.org/10.6028/NIST.SP.800-207A) | 2023 | RP |

These references support access control properties and verification.

They do not establish that every evaluated product must implement RBAC, ABAC, or a particular zero trust architecture.

### 7.5. Cryptographic Key Management

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-NIST-800-57-P1 | [Recommendation for Key Management: Part 1 — General](https://doi.org/10.6028/NIST.SP.800-57pt1r5) | Revision 5 | RP |
| REF-NIST-800-57-P2 | [Recommendation for Key Management: Part 2](https://doi.org/10.6028/NIST.SP.800-57pt2r1) | Revision 1 | RP |
| REF-NIST-800-57-P3 | [Recommendation for Key Management: Part 3](https://doi.org/10.6028/NIST.SP.800-57pt3r1) | Revision 1 | RP |
| REF-NIST-800-130 | [A Framework for Designing Cryptographic Key Management Systems](https://doi.org/10.6028/NIST.SP.800-130) | 2013 | RP |
| REF-NIST-800-133 | [Recommendation for Cryptographic Key Generation](https://doi.org/10.6028/NIST.SP.800-133r2) | Revision 2 | NR, RP |
| REF-NIST-800-131A | [Transitioning the Use of Cryptographic Algorithms and Key Lengths](https://doi.org/10.6028/NIST.SP.800-131Ar2) | Revision 2 | NR, RP |

Algorithm and key management requirements must be evaluated against the applicable security context.

Selected editions must be reviewed for subsequent transitions, revisions, and superseding guidance before normative mappings are approved.

### 7.6. Randomness and Cryptographic Modules

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-NIST-800-90A | [Recommendation for Random Number Generation Using Deterministic Random Bit Generators](https://doi.org/10.6028/NIST.SP.800-90Ar1) | Revision 1 | NR, RP |
| REF-NIST-800-90B | [Recommendation for the Entropy Sources Used for Random Bit Generation](https://doi.org/10.6028/NIST.SP.800-90B) | 2018 | NR, RP |
| REF-NIST-FIPS140-3 | [Security Requirements for Cryptographic Modules](https://doi.org/10.6028/NIST.FIPS.140-3) | FIPS 140-3 | NR |

Cryptographic module validation must remain distinguishable from product security assessment.

The use of a validated cryptographic module does not independently establish secure product-level cryptographic behavior.

### 7.7. Post-Quantum Cryptography

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-NIST-FIPS203 | [Module-Lattice-Based Key-Encapsulation Mechanism Standard](https://doi.org/10.6028/NIST.FIPS.203) | 2024 | NR |
| REF-NIST-FIPS204 | [Module-Lattice-Based Digital Signature Standard](https://doi.org/10.6028/NIST.FIPS.204) | 2024 | NR |
| REF-NIST-FIPS205 | [Stateless Hash-Based Digital Signature Standard](https://doi.org/10.6028/NIST.FIPS.205) | 2024 | NR |

These publications support post-quantum cryptographic capability and migration assessment.

Their finalized publication status must not be confused with universal deployment requirements.

Post-quantum readiness must consider applicable cryptographic dependencies, migration requirements, key management, protocol compatibility, and operational constraints.

Support for a single post-quantum algorithm does not independently establish complete post-quantum readiness.

### 7.8. Infrastructure and Resilience

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-NIST-800-160-V1 | [Engineering Trustworthy Secure Systems](https://doi.org/10.6028/NIST.SP.800-160v1r1) | Volume 1, Revision 1 | RP |
| REF-NIST-800-160-V2 | [Developing Cyber-Resilient Systems](https://doi.org/10.6028/NIST.SP.800-160v2r1) | Volume 2, Revision 1 | RP |
| REF-NIST-800-190 | [Application Container Security Guide](https://doi.org/10.6028/NIST.SP.800-190) | 2017 | RP |
| REF-NIST-800-204 | [Security Strategies for Microservices-based Application Systems](https://doi.org/10.6028/NIST.SP.800-204) | 2019 | RP |
| REF-NIST-800-204A | [Building Secure Microservices-based Applications Using Service-Mesh Architecture](https://doi.org/10.6028/NIST.SP.800-204A) | 2020 | RP |
| REF-NIST-800-209 | [Security Guidelines for Storage Infrastructure](https://doi.org/10.6028/NIST.SP.800-209) | 2020 | RP |
| REF-NIST-800-34 | [Contingency Planning Guide for Federal Information Systems](https://doi.org/10.6028/NIST.SP.800-34r1) | Revision 1 | RP |
| REF-NIST-800-88 | [Guidelines for Media Sanitization](https://doi.org/10.6028/NIST.SP.800-88r2) | Revision 2 | RP |
| REF-NIST-800-52 | [Guidelines for the Selection, Configuration, and Use of Transport Layer Security Implementations](https://doi.org/10.6028/NIST.SP.800-52r2) | Revision 2 | NR, RP |

Architecture-specific guidance must apply only where the corresponding architecture or responsibility is relevant.

Container, microservice, service mesh, and distributed infrastructure guidance must not independently establish architectural preferences.

## 8. IETF and RFC Series References

### 8.1. RFC Interpretation

RFC publications have different publication streams and statuses.

ARS must distinguish Standards Track, Best Current Practice, Informational, Experimental, Historic, and other applicable publication classifications.

The existence of an RFC number does not independently establish a normative requirement.

Each mapping must consider:

- Publication status.
- Publication stream.
- Applicable protocol roles.
- Normative language.
- Updating RFCs.
- Obsoleting RFCs.
- Applicable errata.
- Current security recommendations.

The official RFC Editor information page must be consulted when approving a version-specific mapping.

### 8.2. OAuth Foundations and Security

| Reference ID | Publication | Primary Roles |
|---|---|---|
| REF-IETF-RFC6749 | [RFC 6749 — The OAuth 2.0 Authorization Framework](https://www.rfc-editor.org/info/rfc6749) | NR |
| REF-IETF-RFC6750 | [RFC 6750 — Bearer Token Usage](https://www.rfc-editor.org/info/rfc6750) | NR |
| REF-IETF-RFC9700 | [RFC 9700 — Best Current Practice for OAuth 2.0 Security](https://www.rfc-editor.org/info/rfc9700) | NR, RP |
| REF-IETF-RFC7636 | [RFC 7636 — Proof Key for Code Exchange](https://www.rfc-editor.org/info/rfc7636) | NR |
| REF-IETF-RFC8252 | [RFC 8252 — OAuth 2.0 for Native Apps](https://www.rfc-editor.org/info/rfc8252) | NR, RP |
| REF-IETF-RFC8628 | [RFC 8628 — OAuth 2.0 Device Authorization Grant](https://www.rfc-editor.org/info/rfc8628) | NR |
| REF-IETF-RFC9207 | [RFC 9207 — OAuth 2.0 Authorization Server Issuer Identification](https://www.rfc-editor.org/info/rfc9207) | NR |

RFC 9700, published in January 2025 as BCP 240, provides a primary security reference for OAuth 2.0 implementations.

It updates the security guidance associated with RFCs 6749, 6750, and 6819.

OAuth specifications must not be evaluated in isolation from applicable security updates.

### 8.3. OAuth Discovery, Registration, and Request Processing

| Reference ID | Publication | Primary Roles |
|---|---|---|
| REF-IETF-RFC7591 | [RFC 7591 — Dynamic Client Registration Protocol](https://www.rfc-editor.org/info/rfc7591) | NR |
| REF-IETF-RFC7592 | [RFC 7592 — Dynamic Client Registration Management Protocol](https://www.rfc-editor.org/info/rfc7592) | NR |
| REF-IETF-RFC8414 | [RFC 8414 — Authorization Server Metadata](https://www.rfc-editor.org/info/rfc8414) | NR |
| REF-IETF-RFC9728 | [RFC 9728 — Protected Resource Metadata](https://www.rfc-editor.org/info/rfc9728) | NR |
| REF-IETF-RFC8707 | [RFC 8707 — Resource Indicators for OAuth 2.0](https://www.rfc-editor.org/info/rfc8707) | NR |
| REF-IETF-RFC9101 | [RFC 9101 — JWT-Secured Authorization Request](https://www.rfc-editor.org/info/rfc9101) | NR |
| REF-IETF-RFC9126 | [RFC 9126 — Pushed Authorization Requests](https://www.rfc-editor.org/info/rfc9126) | NR |
| REF-IETF-RFC9396 | [RFC 9396 — Rich Authorization Requests](https://www.rfc-editor.org/info/rfc9396) | NR |
| REF-IETF-RFC9470 | [RFC 9470 — Step Up Authentication Challenge Protocol](https://www.rfc-editor.org/info/rfc9470) | NR |

### 8.4. Token Management and Delegation

| Reference ID | Publication | Primary Roles |
|---|---|---|
| REF-IETF-RFC7009 | [RFC 7009 — Token Revocation](https://www.rfc-editor.org/info/rfc7009) | NR |
| REF-IETF-RFC7662 | [RFC 7662 — Token Introspection](https://www.rfc-editor.org/info/rfc7662) | NR |
| REF-IETF-RFC8693 | [RFC 8693 — Token Exchange](https://www.rfc-editor.org/info/rfc8693) | NR |
| REF-IETF-RFC8705 | [RFC 8705 — Mutual-TLS Client Authentication and Certificate-Bound Access Tokens](https://www.rfc-editor.org/info/rfc8705) | NR |
| REF-IETF-RFC9068 | [RFC 9068 — JWT Profile for OAuth 2.0 Access Tokens](https://www.rfc-editor.org/info/rfc9068) | NR |
| REF-IETF-RFC9449 | [RFC 9449 — Demonstrating Proof of Possession](https://www.rfc-editor.org/info/rfc9449) | NR |
| REF-IETF-RFC7521 | [RFC 7521 — Assertion Framework for OAuth 2.0](https://www.rfc-editor.org/info/rfc7521) | NR |
| REF-IETF-RFC7522 | [RFC 7522 — SAML 2.0 Bearer Assertion Profiles](https://www.rfc-editor.org/info/rfc7522) | NR |
| REF-IETF-RFC7523 | [RFC 7523 — JWT Bearer Token Profiles](https://www.rfc-editor.org/info/rfc7523) | NR |

Token revocation, introspection, sender constraints, and token exchange specifications must not be interpreted as universally mandatory implementation mechanisms.

Their underlying security and functional outcomes may support technology-independent criteria.

### 8.5. Token Formats and Cryptographic Representation

| Reference ID | Publication | Primary Roles |
|---|---|---|
| REF-IETF-RFC7515 | [RFC 7515 — JSON Web Signature](https://www.rfc-editor.org/info/rfc7515) | NR |
| REF-IETF-RFC7516 | [RFC 7516 — JSON Web Encryption](https://www.rfc-editor.org/info/rfc7516) | NR |
| REF-IETF-RFC7517 | [RFC 7517 — JSON Web Key](https://www.rfc-editor.org/info/rfc7517) | NR |
| REF-IETF-RFC7518 | [RFC 7518 — JSON Web Algorithms](https://www.rfc-editor.org/info/rfc7518) | NR |
| REF-IETF-RFC7519 | [RFC 7519 — JSON Web Token](https://www.rfc-editor.org/info/rfc7519) | NR |
| REF-IETF-RFC8725 | [RFC 8725 — JSON Web Token Best Current Practices](https://www.rfc-editor.org/info/rfc8725) | NR, RP |
| REF-IETF-RFC7800 | [RFC 7800 — Proof-of-Possession Key Semantics for JWTs](https://www.rfc-editor.org/info/rfc7800) | NR |
| REF-IETF-RFC8392 | [RFC 8392 — CBOR Web Token](https://www.rfc-editor.org/info/rfc8392) | NR |
| REF-IETF-RFC9052 | [RFC 9052 — COSE Structures and Process](https://www.rfc-editor.org/info/rfc9052) | NR |
| REF-IETF-RFC9053 | [RFC 9053 — COSE Initial Algorithms](https://www.rfc-editor.org/info/rfc9053) | NR |

The use of JWT, CWT, or another standardized token format must not independently increase a product's security assessment.

Format-specific requirements apply where the corresponding format is implemented.

### 8.6. Authentication and Password-Based Cryptography

| Reference ID | Publication | Primary Roles |
|---|---|---|
| REF-IETF-RFC4226 | [RFC 4226 — HOTP](https://www.rfc-editor.org/info/rfc4226) | NR, RP |
| REF-IETF-RFC6238 | [RFC 6238 — TOTP](https://www.rfc-editor.org/info/rfc6238) | NR, RP |
| REF-IETF-RFC9106 | [RFC 9106 — Argon2](https://www.rfc-editor.org/info/rfc9106) | RP |
| REF-IETF-RFC7914 | [RFC 7914 — scrypt](https://www.rfc-editor.org/info/rfc7914) | RP |
| REF-IETF-RFC8018 | [RFC 8018 — PKCS #5 v2.1](https://www.rfc-editor.org/info/rfc8018) | NR, RP |
| REF-IETF-RFC9807 | [RFC 9807 — OPAQUE](https://www.rfc-editor.org/info/rfc9807) | NR, RP |

Password storage and authentication protocol criteria must consider the applicable threat model, algorithm parameters, implementation properties, and current security guidance.

The existence of a referenced algorithm does not establish appropriate configuration or secure use.

### 8.7. Identity Provisioning

| Reference ID | Publication | Primary Roles |
|---|---|---|
| REF-IETF-RFC7642 | [RFC 7642 — SCIM Definitions, Overview, Concepts, and Requirements](https://www.rfc-editor.org/info/rfc7642) | RP |
| REF-IETF-RFC7643 | [RFC 7643 — SCIM Core Schema](https://www.rfc-editor.org/info/rfc7643) | NR |
| REF-IETF-RFC7644 | [RFC 7644 — SCIM Protocol](https://www.rfc-editor.org/info/rfc7644) | NR |

SCIM references support identity provisioning and interoperability assessment.

Equivalent provisioning outcomes may be achieved through other mechanisms.

SCIM conformance and standardized interoperability must be assessed separately.

### 8.8. Security Event Exchange

| Reference ID | Publication | Primary Roles |
|---|---|---|
| REF-IETF-RFC8417 | [RFC 8417 — Security Event Token](https://www.rfc-editor.org/info/rfc8417) | NR |
| REF-IETF-RFC8935 | [RFC 8935 — Push-Based SET Delivery](https://www.rfc-editor.org/info/rfc8935) | NR |
| REF-IETF-RFC8936 | [RFC 8936 — Poll-Based SET Delivery](https://www.rfc-editor.org/info/rfc8936) | NR |
| REF-IETF-RFC9493 | [RFC 9493 — Subject Identifiers for Security Event Tokens](https://www.rfc-editor.org/info/rfc9493) | NR |

Security event transmission must remain distinguishable from effective event processing, authorization reevaluation, and access invalidation.

### 8.9. Transport, Certificates, and HTTP

| Reference ID | Publication | Primary Roles |
|---|---|---|
| REF-IETF-RFC8446 | [RFC 8446 — TLS 1.3](https://www.rfc-editor.org/info/rfc8446) | NR |
| REF-IETF-RFC9325 | [RFC 9325 — Recommendations for Secure Use of TLS and DTLS](https://www.rfc-editor.org/info/rfc9325) | NR, RP |
| REF-IETF-RFC8996 | [RFC 8996 — Deprecating TLS 1.0 and TLS 1.1](https://www.rfc-editor.org/info/rfc8996) | NR, RP |
| REF-IETF-RFC5280 | [RFC 5280 — Internet X.509 PKI Certificate and CRL Profile](https://www.rfc-editor.org/info/rfc5280) | NR |
| REF-IETF-RFC9110 | [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/info/rfc9110) | NR |
| REF-IETF-RFC6265 | [RFC 6265 — HTTP State Management Mechanism](https://www.rfc-editor.org/info/rfc6265) | NR, Historical context |

Cookie-related mappings must consider subsequent specifications, browser behavior, security attributes, and applicable updates.

RFC 6265 must not be assumed to represent the complete current browser cookie security model.

### 8.10. Alternative Authorization Protocols

| Reference ID | Publication | Primary Roles |
|---|---|---|
| REF-IETF-RFC9635 | [RFC 9635 — Grant Negotiation and Authorization Protocol](https://www.rfc-editor.org/info/rfc9635) | NR |
| REF-IETF-RFC9767 | [RFC 9767 — GNAP Resource Server Connections](https://www.rfc-editor.org/info/rfc9767) | NR |

Alternative standardized protocols must be evaluated according to their actual capabilities, security properties, interoperability, and applicable requirements.

OAuth must not be treated as the exclusive valid approach to delegated authorization.

### 8.11. Developing Specifications

Developing OAuth, browser-based application, cross-device authentication, token security, and workload identity specifications must be monitored through the official IETF publication process.

Official discovery sources:

- [IETF OAuth Working Group](https://datatracker.ietf.org/wg/oauth/documents/)
- [RFC Editor](https://www.rfc-editor.org/)

An exact document identifier, revision, and publication status must be established before an individual developing specification is adopted.

Draft requirements must not silently become mandatory baseline requirements.

## 9. OpenID Foundation References

### 9.1. OpenID Connect

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-OIDF-OIDC-CORE | [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html) | 1.0 incorporating Errata Set 2 | NR |
| REF-OIDF-OIDC-DISCOVERY | [OpenID Connect Discovery](https://openid.net/specs/openid-connect-discovery-1_0.html) | 1.0 incorporating Errata Set 2 | NR |
| REF-OIDF-OIDC-REGISTRATION | [OpenID Connect Dynamic Client Registration](https://openid.net/specs/openid-connect-registration-1_0.html) | 1.0 incorporating Errata Set 2 | NR |
| REF-OIDF-OIDC-SESSION | [OpenID Connect Session Management](https://openid.net/specs/openid-connect-session-1_0.html) | 1.0 | NR |
| REF-OIDF-OIDC-RP-LOGOUT | [OpenID Connect RP-Initiated Logout](https://openid.net/specs/openid-connect-rpinitiated-1_0.html) | 1.0 | NR |
| REF-OIDF-OIDC-FRONTCHANNEL | [OpenID Connect Front-Channel Logout](https://openid.net/specs/openid-connect-frontchannel-1_0.html) | 1.0 | NR |
| REF-OIDF-OIDC-BACKCHANNEL | [OpenID Connect Back-Channel Logout](https://openid.net/specs/openid-connect-backchannel-1_0.html) | 1.0 incorporating Errata Set 1 | NR |
| REF-OIDF-CIBA | [Client-Initiated Backchannel Authentication](https://openid.net/specs/openid-client-initiated-backchannel-authentication-core-1_0.html) | Core 1.0 | NR |

OpenID Connect conformance must remain distinguishable from general authentication and federation capability.

### 9.2. Financial-Grade API Security

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-OIDF-FAPI2-SECURITY | [FAPI 2.0 Security Profile](https://openid.net/specs/fapi-security-profile-2_0-final.html) | 2.0 Final | NR, RP |

FAPI requirements support applicable high-security API authorization scenarios.

They must not automatically become universal requirements for all authentication and identity products.

### 9.3. Shared Security Signals

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-OIDF-SSF | [OpenID Shared Signals Framework](https://openid.net/specs/openid-sharedsignals-framework-1_0-final.html) | 1.0 Final | NR |
| REF-OIDF-CAEP | [Continuous Access Evaluation Profile](https://openid.net/specs/openid-caep-1_0-final.html) | 1.0 Final | NR |
| REF-OIDF-RISC | [Risk Incident Sharing and Coordination](https://openid.net/specs/openid-risc-1_0-final.html) | 1.0 Final | NR |

These specifications support standardized security signal interoperability.

Continuous access evaluation outcomes may be achieved through other sufficiently demonstrated mechanisms.

### 9.4. Federation and Digital Credentials

The following specification families are retained for further catalog review:

| Specification Family | Potential Evaluation Areas |
|---|---|
| OpenID Federation | Trust establishment, metadata, trust chains |
| OpenID for Verifiable Presentations | Digital credential presentation |
| OpenID for Verifiable Credential Issuance | Digital credential issuance |
| Self-Issued OpenID Provider | Subscriber-controlled identity interactions |

Official specification catalog:

https://openid.net/developers/specs/

Exact specification editions, final publication status, dependencies, and normative requirements must be established before approval.

## 10. W3C and Web Platform References

### 10.1. Web Authentication

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-W3C-WEBAUTHN-L2 | [Web Authentication: An API for Accessing Public Key Credentials](https://www.w3.org/TR/webauthn-2/) | Level 2 | NR |
| REF-W3C-WEBAUTHN-L3 | [Web Authentication: An API for Accessing Public Key Credentials](https://www.w3.org/TR/webauthn-3/) | Level 3; publication snapshot pending | NR |

WebAuthn requirements apply to relevant WebAuthn implementations and interoperability claims.

Public-key authentication outcomes may also be evaluated independently of WebAuthn support.

### 10.2. Accessibility

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-W3C-WCAG | [Web Content Accessibility Guidelines](https://www.w3.org/TR/WCAG22/) | 2.2 | NR, QF |
| REF-W3C-WAI-ARIA | [Accessible Rich Internet Applications](https://www.w3.org/TR/wai-aria-1.2/) | 1.2 | NR, RP |

Accessibility requirements support Experience assessment where the product provides relevant user interfaces.

WCAG 2.2 Accessible Authentication criteria are particularly relevant to authentication experiences.

A product without a directly provided user interface must be assessed according to its actual interface and integration responsibilities.

An ARS Experience score must not establish WCAG conformance.

### 10.3. Decentralized Identity and Verifiable Credentials

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-W3C-DID | [Decentralized Identifiers](https://www.w3.org/TR/did-core/) | 1.0 | NR |
| REF-W3C-VC | [Verifiable Credentials Data Model](https://www.w3.org/TR/vc-data-model-2.0/) | 2.0 | NR |

These publications support relevant decentralized identity and digital credential scenarios.

Their applicability must be determined independently of product architecture preferences.

### 10.4. XML Security

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-W3C-XMLDSIG | [XML Signature Syntax and Processing](https://www.w3.org/TR/xmldsig-core1/) | 1.1 | NR |
| REF-W3C-XMLENC | [XML Encryption Syntax and Processing](https://www.w3.org/TR/xmlenc-core1/) | 1.1 | NR |

XML security requirements apply where relevant XML-based security mechanisms are implemented.

### 10.5. Living Web Standards

| Reference ID | Publication | Version | Primary Roles |
|---|---|---|---|
| REF-WHATWG-FETCH | [Fetch Standard](https://fetch.spec.whatwg.org/) | Living Standard | NR |
| REF-WHATWG-HTML | [HTML Standard](https://html.spec.whatwg.org/) | Living Standard | NR |

Living web standards support browser integration, request handling, origin boundaries, credential transport, and interface behavior assessment.

Mappings must identify an appropriate source snapshot and relevant section.

Browser-specific behavior must be verified where it materially affects the evaluated outcome.

## 11. FIDO Alliance References

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-FIDO-CTAP | [Client to Authenticator Protocol](https://fidoalliance.org/specifications/) | 2.2 candidate baseline; exact publication snapshot pending | NR |
| REF-FIDO-METADATA | [FIDO Metadata Service](https://fidoalliance.org/metadata/) | Version and snapshot pending | NR, RP |
| REF-FIDO-PASSKEYS | [Passkey Resources](https://fidoalliance.org/passkeys/) | Maintained resource collection | RP |

FIDO references support:

- Public-key authentication.
- Authenticator communication.
- Authenticator attestation.
- Authenticator metadata.
- Phishing-resistant authentication.
- Passkey lifecycle and integration.
- Authentication usability.

Passkey support must not automatically establish every phishing-resistance, authenticator assurance, or account recovery requirement.

FIDO certification claims must be independently verified against their actual certification scope.

## 12. OASIS References

### 12.1. SAML

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-OASIS-SAML-CORE | [Assertions and Protocols for SAML](https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf) | 2.0 | NR |
| REF-OASIS-SAML-BINDINGS | [Bindings for SAML](https://docs.oasis-open.org/security/saml/v2.0/saml-bindings-2.0-os.pdf) | 2.0 | NR |
| REF-OASIS-SAML-PROFILES | [Profiles for SAML](https://docs.oasis-open.org/security/saml/v2.0/saml-profiles-2.0-os.pdf) | 2.0 | NR |
| REF-OASIS-SAML-METADATA | [Metadata for SAML](https://docs.oasis-open.org/security/saml/v2.0/saml-metadata-2.0-os.pdf) | 2.0 | NR |
| REF-OASIS-SAML-SECURITY | [Security and Privacy Considerations for SAML](https://docs.oasis-open.org/security/saml/v2.0/saml-sec-consider-2.0-os.pdf) | 2.0 | RP, RT |

SAML mappings must account for applicable profiles, bindings, errata, security guidance, and participant roles.

### 12.2. Authorization Policy

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-OASIS-XACML | [eXtensible Access Control Markup Language](https://docs.oasis-open.org/xacml/3.0/xacml-3.0-core-spec-os-en.html) | 3.0 | NR, RP |

XACML provides a reference for policy representation, evaluation, and authorization responsibilities.

ARS must not require XACML or its component architecture where equivalent authorization outcomes are demonstrated through other mechanisms.

## 13. ISO and IEC References

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-ISO-25010 | [ISO/IEC 25010 — Product Quality Model](https://www.iso.org/standard/78176.html) | 2023 | QF |
| REF-ISO-27001 | [ISO/IEC 27001 — Information Security Management Systems](https://www.iso.org/standard/27001) | 2022 | QF, RP |
| REF-ISO-27002 | [ISO/IEC 27002 — Information Security Controls](https://www.iso.org/standard/75652.html) | 2022 | RP |
| REF-ISO-22301 | [ISO 22301 — Business Continuity Management Systems](https://www.iso.org/standard/75106.html) | 2019 | QF, RP |

These publications provide relevant product quality, security management, and operational resilience perspectives.

ISO management system requirements must not automatically become individual product requirements.

Where complete authoritative publication text is unavailable, ARS must limit its use to independently established concepts and publicly verifiable publication information.

Requirement-specific mappings must not be approved solely from publication abstracts.

## 14. Vulnerability, Weakness, and Threat References

### 14.1. Vulnerability Severity

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-FIRST-CVSS | [Common Vulnerability Scoring System](https://www.first.org/cvss/v4.0/specification-document) | 4.0 | RT |
| REF-FIRST-EPSS | [Exploit Prediction Scoring System](https://www.first.org/epss/) | Model version must be recorded | RT |

CVSS may support vulnerability severity characterization.

EPSS may provide supplementary exploit likelihood information for applicable published vulnerabilities.

Neither system must be directly converted into an ARS product score.

### 14.2. Weakness and Threat Classification

| Reference ID | Publication | Version | Primary Roles |
|---|---|---|---|
| REF-MITRE-CWE | [Common Weakness Enumeration](https://cwe.mitre.org/) | Catalog release must be recorded | RT |
| REF-MITRE-CAPEC | [Common Attack Pattern Enumeration and Classification](https://capec.mitre.org/) | Catalog release must be recorded | RT |
| REF-MITRE-ATTACK | [MITRE ATT&CK](https://attack.mitre.org/) | Catalog release must be recorded | RT |
| REF-CVE | [Common Vulnerabilities and Exposures](https://www.cve.org/) | Record-specific | RT |
| REF-CISA-KEV | [Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) | Snapshot must be recorded | RT |

These references support weakness classification, threat modeling, vulnerability investigation, and security finding interpretation.

The number of published vulnerabilities, weakness identifiers, or attack patterns associated with a product must not independently determine product quality.

The absence of published vulnerabilities must not establish product security.

Historical findings must be interpreted according to affected versions, remediation status, and current applicability.

## 15. Secure Development and Software Supply Chain

| Reference ID | Publication | Selected Edition | Primary Roles |
|---|---|---|---|
| REF-CISA-SECURE-BY-DESIGN | [Secure by Design](https://www.cisa.gov/securebydesign) | Maintained guidance | RP |
| REF-OPENSSF-SCORECARD | [OpenSSF Scorecard](https://github.com/ossf/scorecard) | Tool and check versions must be recorded | VG, RP |
| REF-SLSA | [Supply-chain Levels for Software Artifacts](https://slsa.dev/spec/) | Exact specification version pending | NR, RP |
| REF-SPDX | [SPDX Specifications](https://spdx.dev/specifications/) | Exact specification version pending | NR |
| REF-CYCLONEDX | [CycloneDX Specification](https://cyclonedx.org/specification/overview/) | Exact specification version pending | NR |
| REF-OPENSSF-OSV | [Open Source Vulnerability Schema](https://ossf.github.io/osv-schema/) | Exact schema version pending | NR, RP |

These references support Product Assessment requirements concerning:

- Secure development practices.
- Dependency management.
- Build integrity.
- Artifact provenance.
- Vulnerability management.
- Software component transparency.
- Release security.
- Supply chain assurance.

External maturity or automated assessment scores must not be directly imported as ARS product scores.

Individual observations may support independently defined ARS criteria.

The use of a particular repository hosting service, CI platform, SBOM format, or build system must not independently determine product quality.

## 16. Non-Human and Workload Identity References

### 16.1. Workload Identity

| Reference ID | Publication | Version | Primary Roles |
|---|---|---|---|
| REF-SPIFFE | [SPIFFE Specifications](https://github.com/spiffe/spiffe/tree/main/standards) | Versioned snapshot pending | NR, RP |
| REF-NIST-800-207A | [Zero Trust Architecture for Cloud-Native Applications](https://doi.org/10.6028/NIST.SP.800-207A) | 2023 | RP |
| REF-IETF-RFC8705 | [OAuth Mutual-TLS Authentication](https://www.rfc-editor.org/info/rfc8705) | RFC 8705 | NR |
| REF-IETF-RFC8693 | [OAuth Token Exchange](https://www.rfc-editor.org/info/rfc8693) | RFC 8693 | NR |

Repeated reference identifiers in thematic sections identify existing catalog entries.

They must not create duplicate reference records.

Workload identity assessment must distinguish:

- Workload identification.
- Workload authentication.
- Credential issuance.
- Credential lifetime.
- Workload trust establishment.
- Delegated authority.
- Credential isolation.
- Workload identity lifecycle.

A particular workload identity framework must not be required where equivalent outcomes are demonstrated.

### 16.2. Agent Identity

Agent identity and delegated autonomous operation remain active areas of industry development.

Relevant assessment concerns include:

- Distinguishable agent identities.
- Agent authentication.
- Delegated authority.
- Authority attenuation.
- Human and agent accountability.
- Credential isolation.
- Delegation lifecycle.
- Trust boundary enforcement.
- Revocation and termination.
- Autonomous operation constraints.

Existing authentication, authorization, workload identity, and delegation references may support these requirements.

Agent-specific publications must be individually reviewed before formal adoption.

The use of an AI-specific identity protocol must not independently establish secure agent identity management.

## 17. Privacy References

| Reference ID | Publication | Version | Primary Roles |
|---|---|---|---|
| REF-NIST-PRIVACY | [NIST Privacy Framework](https://www.nist.gov/privacy-framework) | Edition pending catalog review | QF, RP |
| REF-NIST-800-63-4 | [Digital Identity Guidelines](https://doi.org/10.6028/NIST.SP.800-63-4) | July 2025 | NR, RP |
| REF-OWASP-ASVS | [Application Security Verification Standard](https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release) | 5.0.0 | VG, RP |
| REF-IETF-RFC6973 | [RFC 6973 — Privacy Considerations for Internet Protocols](https://www.rfc-editor.org/info/rfc6973) | RFC 6973 | RP |

Privacy references support assessment of:

- Data minimization.
- Purpose limitation mechanisms.
- Identity data exposure.
- Identifier correlation.
- Attribute disclosure.
- Data retention.
- Privacy-preserving federation.
- Administrative access to identity information.
- Transparency and user control.

Technical privacy capabilities must remain distinguishable from organizational privacy practices and legal compliance.

## 18. Legal and Regulatory References

### 18.1. Regulatory Independence

ARS is primarily a technical product evaluation standard.

Legal and regulatory requirements may inform scenario-specific assessment where relevant.

They must not automatically become universal product requirements.

### 18.2. Candidate Regulatory References

| Reference ID | Publication | Primary Relevance |
|---|---|---|
| REF-EU-GDPR | [Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj) | Personal data protection |
| REF-EU-NIS2 | [Directive (EU) 2022/2555](https://eur-lex.europa.eu/eli/dir/2022/2555/oj) | Cybersecurity obligations |
| REF-EU-CRA | [Regulation (EU) 2024/2847](https://eur-lex.europa.eu/eli/reg/2024/2847/oj) | Cybersecurity requirements for products with digital elements |
| REF-EU-EIDAS | [Regulation (EU) No 910/2014](https://eur-lex.europa.eu/eli/reg/2014/910/oj) | Electronic identification and trust services |
| REF-EU-EIDAS-AMENDMENT | [Regulation (EU) 2024/1183](https://eur-lex.europa.eu/eli/reg/2024/1183/oj) | European Digital Identity Framework |

These publications are candidate references for separately defined regulatory scenarios.

Applicable consolidated texts, amendments, effective dates, jurisdictional scope, and legal interpretation must be independently established.

### 18.3. Compliance Restrictions

An ARS score must not independently establish:

- GDPR compliance.
- NIS2 compliance.
- Cyber Resilience Act compliance.
- eIDAS compliance.
- Compliance with other legal or regulatory obligations.

Product capabilities may support an organization's compliance activities without establishing that the organization is compliant.

Legal conclusions require an independently appropriate legal assessment.

## 19. Domain Reference Mapping

The following table identifies primary reference families for each evaluation domain.

| Evaluation Area | Primary Reference Families |
|---|---|
| Identity | NIST SP 800-63A-4, SCIM, privacy references, decentralized identity specifications |
| Authentication | NIST SP 800-63B-4, OWASP ASVS, WebAuthn, FIDO, authentication-related RFCs |
| Session & Token Management | NIST SP 800-63B-4, OWASP ASVS, token and OAuth security RFCs, web platform standards |
| Authorization | NIST access control guidance, OWASP ASVS, XACML, zero trust references |
| Protocols & Federation | NIST SP 800-63C-4, IETF protocols, OpenID specifications, SAML |
| Infrastructure | NIST infrastructure and cryptographic guidance, transport security RFCs, OWASP security guidance |
| Product Assessment | ISO/IEC quality models, NIST SSDF, OWASP SAMM, CISA, OpenSSF, supply chain specifications |

This table provides reference discovery guidance.

It does not establish exclusive reference ownership.

A publication may support criteria in multiple evaluation domains.

## 20. Criterion Reference Mapping

### 20.1. Mapping Requirements

Every criterion derived from or materially informed by an external reference must identify:

- Reference identifier.
- Publication version.
- Relevant section or requirement identifier.
- Reference role.
- Applicable responsibility.
- Relationship to the ARS criterion.
- Relevant interpretation limitations.

### 20.2. Mapping Relationships

ARS defines the following mapping relationships.

| Relationship | Meaning |
|---|---|
| Direct | The criterion evaluates a substantially corresponding external requirement |
| Partial | The criterion evaluates a defined portion of an external requirement |
| Composite | The criterion combines relevant properties from multiple references |
| Derived | The criterion is independently formulated from external guidance |
| Verification | The reference supports the criterion's verification methodology |
| Contextual | The reference provides relevant background or risk context |

A mapping relationship must not imply formal equivalence unless equivalence has been established.

### 20.3. Illustrative Mapping

The following example demonstrates the intended mapping structure.

It is not an approved atomic criterion.

```yaml
criterion_id: EXAMPLE-PFD-001

references:
  - reference_id: REF-IETF-RFC9700
    version: RFC 9700
    section: "2.1.1"
    role: RP
    relationship: Derived
    applicability: Authorization code-based OAuth flows
    interpretation: >
      Supports transaction integrity and protection
      against authorization code misuse.

  - reference_id: REF-IETF-RFC7636
    version: RFC 7636
    section: "4"
    role: NR
    relationship: Direct
    applicability: Implementations claiming PKCE support
    interpretation: >
      Establishes protocol-specific requirements
      for PKCE processing.
```

The outcome-based requirement and the protocol-specific conformance requirement must remain distinguishable.

### 20.4. ARS-Defined Requirements

Not every ARS criterion requires an external reference.

ARS may independently define requirements addressing:

- Evaluation consistency.
- Product usability.
- Lifecycle interactions.
- Architectural correctness.
- Integration behavior.
- Evidence integrity.
- Product-wide quality.
- Unaddressed security properties.

Such criteria must identify their technical rationale.

Reviewers must not fabricate an external reference to justify an independently defined ARS requirement.

### 20.5. Reference Count

The number of references associated with a criterion must not independently increase its scoring weight.

Multiple publications describing the same requirement must not produce duplicate scoring credit.

## 21. Normative Interpretation

### 21.1. Requirement Language

Normative language must be interpreted according to the referenced publication's own terminology and conventions.

Where applicable, the following publications support interpretation of IETF-style requirement language:

- [RFC 2119 — Key words for use in RFCs to Indicate Requirement Levels](https://www.rfc-editor.org/info/rfc2119).
- [RFC 8174 — Ambiguity of Uppercase vs Lowercase in RFC 2119 Key Words](https://www.rfc-editor.org/info/rfc8174).

Normative terms must not be interpreted outside their applicable scope.

### 21.2. Conditional Requirements

Requirements applying to optional features, protocol extensions, deployment roles, or configuration conditions must retain those conditions.

An optional feature must not become universally mandatory solely because its implementation has mandatory internal requirements.

### 21.3. Alternative Mechanisms

An outcome-based ARS criterion may accept alternative mechanisms where the required properties are demonstrated.

An alternative mechanism must not be accepted solely because it has a similar purpose.

The assessment must consider:

- Functional equivalence.
- Security equivalence.
- Threat model equivalence.
- Relevant trust assumptions.
- Failure behavior.
- Lifecycle behavior.
- Operational limitations.
- Interoperability requirements.

### 21.4. Specification-Specific Requirements

Where a criterion evaluates specification conformance, the applicable normative requirements must be assessed directly.

An alternative mechanism must not receive conformance credit merely because it achieves a similar outcome.

### 21.5. Recommendations and Exceptions

A recommendation must be interpreted according to its purpose and permitted exceptions.

A documented deviation must not automatically establish acceptable security.

The assessment must establish whether the deviation preserves the applicable required properties.

## 22. Reference Conflicts and Updates

### 22.1. Conflicting Guidance

External publications may contain different requirements or recommendations.

Potential differences may arise from:

- Different threat models.
- Different deployment environments.
- Different assurance objectives.
- Different publication dates.
- Different protocol roles.
- Different operational constraints.

ARS must not resolve such differences by automatically selecting the most restrictive or least restrictive requirement.

The applicable scope and technical rationale must be established.

### 22.2. Explicit Resolution

Where materially conflicting guidance affects an ARS criterion, the criterion definition must document:

- Relevant references.
- Nature of the conflict.
- Applicable conditions.
- Selected interpretation.
- Technical justification.
- Remaining limitations.

### 22.3. Updates and Supersession

Reference updates must be reviewed for their effect on existing criteria.

The review must consider:

- New security requirements.
- Deprecated mechanisms.
- Changed normative language.
- Updated algorithm guidance.
- Modified verification procedures.
- New exceptions.
- Changed applicability.
- Newly identified threats.

### 22.4. Historical Reproducibility

A released ARS assessment must retain the reference versions applicable to its standard version.

A later external publication must not silently modify a historical assessment result.

Reassessment under updated requirements must produce a separately identified result.

### 22.5. Urgent Security Guidance

New security guidance may reveal material risks not yet represented by the released criterion catalog.

Reviewers must report such findings independently.

The standard's maintainers may introduce an expedited reference or criterion update through a documented revision process.

Reviewers must not conceal a material finding because the released standard has not yet incorporated the relevant guidance.

## 23. Emerging Technology Reference Policy

### 23.1. Emerging Areas

ARS may maintain emerging reference collections for:

- Post-quantum cryptographic migration.
- Advanced workload identity.
- Autonomous agent identity.
- Digital identity wallets.
- Decentralized identity.
- Verifiable credentials.
- Privacy-preserving identity mechanisms.
- Advanced sender-constrained access.
- Device-bound access continuity.
- Continuous security signal exchange.
- Advanced delegation and authority attenuation.

### 23.2. Adoption Criteria

Emerging references must be reviewed for:

- Specification maturity.
- Independent security analysis.
- Interoperability.
- Implementation feasibility.
- Operational limitations.
- Relevant threat models.
- Evidence of established industry need.

### 23.3. Scoring Independence

Emerging reference adoption must not automatically introduce baseline scoring requirements.

Emerging requirements may contribute to Future Readiness or explicitly defined scenario assessments.

### 23.4. Transition to Baseline

An emerging requirement may transition into the baseline catalog through a documented ARS revision.

The transition must be justified independently of individual product adoption.

## 24. Reference Licensing and Attribution

### 24.1. Source Ownership

Referenced publications remain subject to their respective ownership and licensing conditions.

ARS must not imply ownership of external standards or specifications.

### 24.2. Requirement Reproduction

External requirement text must not be reproduced beyond applicable permissions.

Where practical, ARS should use independently formulated criteria with precise reference mappings.

The use of paraphrased criteria must not be used to misrepresent external requirements.

### 24.3. Attribution

Required attribution, copyright notices, and applicable license conditions must be preserved when incorporating external material.

### 24.4. License Compatibility

The licensing conditions of incorporated material must be reviewed independently of the ARS repository license.

Reference links do not automatically incorporate the referenced publication into the ARS license.

### 24.5. Certification and Endorsement

Reference inclusion must not imply endorsement, partnership, accreditation, or certification by the publishing organization.

## 25. Reference Catalog Maintenance

### 25.1. Verification Process

Before approving a reference for criterion mappings, maintainers must verify:

1. Official publication identity.
2. Authoritative source availability.
3. Exact edition or version.
4. Official publication status.
5. Applicable updates and errata.
6. Supersession status.
7. Relevant normative provisions.
8. Appropriate reference roles.
9. Licensing and redistribution conditions.
10. Proposed ARS adoption status.

### 25.2. Living Publication Snapshots

Continuously maintained publications must be pinned to an appropriate snapshot where reproducibility requires it.

Acceptable snapshot identifiers may include:

- Official release version.
- Repository commit identifier.
- Publisher-defined edition.
- Dated publication snapshot.
- Archived authoritative version.

An access date alone may be insufficient where the underlying content changes materially.

### 25.3. Catalog Review

The reference catalog should be reviewed:

- Before each stable ARS release.
- When a material reference is updated.
- When relevant security guidance changes.
- When a criterion mapping is disputed.
- When an authoritative publication is superseded.
- When emerging requirements are proposed for baseline adoption.

### 25.4. Reference Changes

Reference changes must identify:

- Affected reference identifiers.
- Previous and replacement versions.
- Reason for the change.
- Affected criterion mappings.
- Expected evaluation consequences.
- Required reassessment considerations.

### 25.5. AI-Assisted Reference Verification

AI-assisted reviewers must not:

- Invent publication identifiers.
- Invent section or control numbers.
- Invent normative requirements.
- Infer publication status from document titles.
- Treat unofficial summaries as authoritative specifications.
- Assume a referenced edition is the latest edition.
- Claim to have inspected unavailable source material.
- Silently replace version-bound references with newer editions.

Where authoritative verification cannot be completed, the reference or mapping must remain unresolved.

## 26. Machine-Readable Reference Records

A future machine-readable catalog should preserve the reference metadata and adoption rules defined in this document.

The following example is illustrative.

```yaml
id: REF-IETF-RFC9700

publisher: IETF
publication_id: RFC 9700
title: Best Current Practice for OAuth 2.0 Security
version: RFC 9700
published: 2025-01
publication_status: Best Current Practice
series:
  - BCP 240

canonical_url: https://www.rfc-editor.org/info/rfc9700

updates:
  - RFC 6749
  - RFC 6750
  - RFC 6819

reference_roles:
  - NR
  - RP

ars_adoption_status: Candidate

domains:
  - ATH
  - STM
  - AZN
  - PFD

limitations:
  - Protocol-specific requirements apply within
    the relevant OAuth implementation scope.
  - General security outcomes may support
    independently defined ARS criteria.

verification:
  identity_verified: true
  publication_status_verified: true
  version_verified: true
  errata_review_completed: false
  criterion_mapping_review_completed: false
  license_review_completed: false
```

A machine-readable record must not establish verification claims beyond the completed verification activities.

## 27. Specification Status

This document establishes the initial ARS industry reference catalog and reference governance methodology.

The catalog identifies selected publication editions and candidate reference families.

Selected editions are not necessarily the latest available editions.

Catalog inclusion does not establish that every publication, section, update, erratum, or licensing condition has been fully reviewed.

Before stable release, ARS must complete:

- Reference identity verification.
- Version and publication status verification.
- Supersession and errata review.
- Reference adoption decisions.
- Criterion-specific reference mappings.
- Living publication snapshot selection.
- Licensing and attribution review.
- Machine-readable reference catalog validation.

The reference catalog must remain independent of evaluated products and evolve through documented standard revisions.