# Authentication

| Property | Value |
|---|---|
| Domain ID | ATH |
| Domain Group | Core |
| Status | Draft |

See the [Draft catalog coverage inventory](../criteria/authentication/coverage.md) for criteria, boundaries and calibration findings.

## 1. Purpose

The Authentication domain evaluates a product's capabilities, implementation quality, and experience related to establishing confidence in the claimed identity of a subject.

Authentication may involve human or non-human subjects, including individuals, services, machines, workloads, devices, and software agents.

The domain does not prescribe a particular authentication method, credential representation, interaction model, or implementation architecture.

Authentication methods must be evaluated according to their intended purpose, security properties, assurance characteristics, and applicable threat models.

## 2. Scope

The Authentication domain covers:

- Authentication methods and mechanisms.
- Authenticator and credential lifecycle management.
- Authentication flows and factor orchestration.
- Authentication assurance and reauthentication.
- Account and authenticator recovery.
- Protection against authentication-related attacks.
- Adaptive and risk-based authentication.

The domain distinguishes authentication from identity proofing, authorization, session management, and cross-system federation.

## 3. Subdomains

### ATH.01 — Authentication Methods

Evaluates the mechanisms through which a subject demonstrates control of authentication material or satisfies an authentication requirement.

#### Evaluation Topics

| ID | Topic |
|---|---|
| ATH.01.01 | Password-Based Authentication |
| ATH.01.02 | One-Time Password Authentication |
| ATH.01.03 | Out-of-Band Authentication |
| ATH.01.04 | Link-Based Authentication |
| ATH.01.05 | Public-Key Authentication |
| ATH.01.06 | Passkeys and WebAuthn |
| ATH.01.07 | Certificate-Based Authentication |
| ATH.01.08 | Biometric Authentication Integration |
| ATH.01.09 | Non-Human Authentication |
| ATH.01.10 | Authentication Method Extensibility |

#### Evaluation Dimensions

- **Capability:** Supported authentication methods, credential types, subject types, and extension mechanisms.
- **Quality:** Verification correctness, cryptographic suitability, credential protection, resistance to method-specific attacks, and secure handling of authentication material.
- **Experience:** Ease of implementing, configuring, selecting, and using authentication methods.

Authentication methods must not be considered equivalent solely because they provide a successful authentication outcome.

Passwordless authentication does not inherently imply multi-factor authentication, phishing resistance, or a particular assurance level.

Biometric verification performed locally by an authenticator must be distinguished from biometric data collection and verification performed directly by the evaluated product.

Non-human authentication mechanisms must be assessed according to their applicable trust models rather than human authentication assurance requirements.

### ATH.02 — Authenticator Lifecycle

Evaluates the management of authenticators and associated authentication material throughout their operational lifetime.

#### Evaluation Topics

| ID | Topic |
|---|---|
| ATH.02.01 | Authenticator Enrollment |
| ATH.02.02 | Authenticator Binding |
| ATH.02.03 | Authenticator Inventory and Management |
| ATH.02.04 | Authentication Material Storage and Protection |
| ATH.02.05 | Authenticator Update and Replacement |
| ATH.02.06 | Authenticator Expiration and Renewal |
| ATH.02.07 | Authenticator Suspension and Revocation |
| ATH.02.08 | Authenticator Attestation and Trust |
| ATH.02.09 | Authenticator Lifecycle Policies |

#### Evaluation Dimensions

- **Capability:** Supported enrollment, binding, management, replacement, renewal, revocation, and lifecycle policy mechanisms.
- **Quality:** Binding integrity, secure storage, valid lifecycle transitions, resistance to unauthorized authenticator enrollment, and effective invalidation of compromised authentication material.
- **Experience:** Ease of enrolling, inspecting, replacing, and managing authenticators and their associated policies.

Authenticator lifecycle management must be distinguished from identity lifecycle management.

The deletion or suspension of an identity and the invalidation of its authenticators are related but distinct responsibilities.

The security of authentication material must be evaluated according to its type. Password verifiers, shared secrets, private keys, and public-key credential records have different protection requirements.

### ATH.03 — Authentication Flows

Evaluates how authentication operations, factors, challenges, and intermediate states are coordinated to establish an authentication outcome.

#### Evaluation Topics

| ID | Topic |
|---|---|
| ATH.03.01 | Authentication Initiation and Completion |
| ATH.03.02 | Single-Factor Authentication |
| ATH.03.03 | Multi-Factor Authentication |
| ATH.03.04 | Factor Selection and Composition |
| ATH.03.05 | Challenge-Response Coordination |
| ATH.03.06 | Authentication State and Transaction Management |
| ATH.03.07 | Alternative and Fallback Authentication Paths |
| ATH.03.08 | Authentication Cancellation and Expiration |
| ATH.03.09 | Cross-Device Authentication |
| ATH.03.10 | Authentication Flow Customization |

#### Evaluation Dimensions

- **Capability:** Supported authentication flows, factor combinations, challenge mechanisms, alternative paths, and orchestration capabilities.
- **Quality:** Authentication state integrity, challenge binding, factor independence, consistent enforcement, replay resistance, and prevention of incomplete or unauthorized authentication outcomes.
- **Experience:** Ease of integrating, customizing, completing, and troubleshooting authentication flows.

Multiple authentication steps must not automatically be classified as multi-factor authentication.

Authentication flows must be evaluated across all supported paths, including fallback, cancellation, expiration, and failure conditions.

The standard does not require a particular flow engine, state machine, orchestration framework, or transaction representation.

### ATH.04 — Authentication Assurance

Evaluates the ability of a product to establish, communicate, and enforce authentication strength and assurance requirements.

#### Evaluation Topics

| ID | Topic |
|---|---|
| ATH.04.01 | Authentication Assurance Models |
| ATH.04.02 | Authentication Strength Policies |
| ATH.04.03 | Authentication Method and Assurance Context |
| ATH.04.04 | Phishing-Resistant Authentication |
| ATH.04.05 | Authentication Intent |
| ATH.04.06 | Hardware-Backed Authentication |
| ATH.04.07 | Reauthentication |
| ATH.04.08 | Step-Up Authentication |
| ATH.04.09 | Sensitive Operation Authentication |

#### Evaluation Dimensions

- **Capability:** Supported assurance models, authentication strength policies, phishing-resistant mechanisms, reauthentication, and step-up authentication.
- **Quality:** Accurate representation of achieved assurance, reliable enforcement of authentication requirements, resistance to assurance downgrade, and prevention of authentication bypass.
- **Experience:** Ease of defining, requesting, interpreting, and satisfying authentication assurance requirements.

Authentication assurance must be distinguished from identity proofing assurance and federation assurance.

A product must not be assigned a NIST Authenticator Assurance Level solely because it supports a particular authentication method or combination of factors.

Claims of alignment with a defined assurance level require evidence addressing the applicable requirements of that assurance framework.

The decision that a protected operation requires additional authentication belongs to the Authorization domain. The execution and verification of the additional authentication belong to this domain.

### ATH.05 — Account Recovery

Evaluates mechanisms through which legitimate subjects regain access after losing access to authentication material or becoming unable to satisfy existing authentication requirements.

#### Evaluation Topics

| ID | Topic |
|---|---|
| ATH.05.01 | Password Recovery and Reset |
| ATH.05.02 | Recovery Codes and Recovery Credentials |
| ATH.05.03 | Lost Authenticator Recovery |
| ATH.05.04 | Multi-Factor Authentication Recovery |
| ATH.05.05 | Recovery Contact and Channel Management |
| ATH.05.06 | Assisted and Administrative Recovery |
| ATH.05.07 | Recovery Verification and Assurance |
| ATH.05.08 | Recovery Notifications and Post-Recovery Controls |

#### Evaluation Dimensions

- **Capability:** Supported recovery mechanisms, recovery channels, administrative procedures, and post-recovery controls.
- **Quality:** Recovery authorization, verification integrity, recovery material protection, expiration and replay resistance, and prevention of account takeover or authentication policy bypass.
- **Experience:** Accessibility, clarity, availability, and usability of recovery procedures for legitimate subjects.

Recovery mechanisms must be evaluated as authentication security boundaries.

The availability of a strong primary authentication method does not compensate for an insecure recovery mechanism.

Account recovery must be distinguished from restoration of a deleted identity, which belongs to the Identity domain.

Session and token invalidation resulting from a recovery event belongs to the Session & Token Management domain.

### ATH.06 — Authentication Protection

Evaluates safeguards against attacks targeting authentication methods, authentication flows, authenticators, and recovery mechanisms.

#### Evaluation Topics

| ID | Topic |
|---|---|
| ATH.06.01 | Brute-Force Protection |
| ATH.06.02 | Credential Stuffing Protection |
| ATH.06.03 | Password Spraying Protection |
| ATH.06.04 | Authentication Rate Limiting |
| ATH.06.05 | Authentication Lockout and Unlock |
| ATH.06.06 | Account Enumeration Protection |
| ATH.06.07 | Compromised Credential Detection |
| ATH.06.08 | Automated Abuse and Bot Protection |
| ATH.06.09 | Authentication Replay Protection |
| ATH.06.10 | Authentication Request and Channel Integrity |
| ATH.06.11 | Authentication Secret Exposure Prevention |
| ATH.06.12 | Authentication Security Notifications |

#### Evaluation Dimensions

- **Capability:** Supported attack prevention, abuse mitigation, credential compromise detection, throttling, lockout, and notification mechanisms.
- **Quality:** Effectiveness of protective controls, resistance to bypass, secure failure behavior, consistent enforcement, and mitigation of unintended denial-of-service conditions.
- **Experience:** Ease of configuring protective controls, investigating authentication failures, managing lockouts, and recovering from legitimate access restrictions.

Authentication protection must be evaluated across all applicable authentication entry points, including alternative authentication and recovery paths.

A protective mechanism must not receive a high quality assessment solely because it exists or is enabled by default.

Protective controls must be assessed for their effectiveness, limitations, and interaction with legitimate authentication activity.

Method-specific security requirements and general authentication protection requirements must have distinct criterion ownership to prevent duplicate scoring.

### ATH.07 — Adaptive Authentication

Evaluates the ability of a product to adapt authentication requirements and outcomes according to contextual information, risk signals, and changing conditions.

#### Evaluation Topics

| ID | Topic |
|---|---|
| ATH.07.01 | Authentication Context Signals |
| ATH.07.02 | Device and Client Trust Signals |
| ATH.07.03 | Network and Location Risk Signals |
| ATH.07.04 | Behavioral and Anomaly Signals |
| ATH.07.05 | Authentication Risk Evaluation |
| ATH.07.06 | Risk-Based Authentication Policies |
| ATH.07.07 | Adaptive Authentication Responses |
| ATH.07.08 | Risk Signal Integration and Extensibility |

#### Evaluation Dimensions

- **Capability:** Supported contextual signals, risk evaluation mechanisms, adaptive policies, and risk-based authentication responses.
- **Quality:** Signal integrity, policy correctness, resistance to signal manipulation, reliable handling of unavailable signals, and privacy-conscious risk processing.
- **Experience:** Ease of defining adaptive policies, interpreting risk outcomes, investigating decisions, and minimizing unnecessary authentication friction.

Adaptive authentication must be distinguished from contextual authorization and continuous access evaluation.

A contextual signal must not automatically be treated as an independent authentication factor.

Risk-based decisions must be evaluated according to their intended security properties, available evidence, and handling of uncertainty.

The use of artificial intelligence, machine learning, or proprietary risk scoring does not inherently demonstrate effective adaptive authentication.

## 4. Domain Boundaries

| Responsibility | Primary Domain |
|---|---|
| Identity creation and representation | Identity |
| Real-world identity proofing | Identity |
| Identifier and attribute verification | Identity |
| Authentication method implementation | Authentication |
| Authenticator enrollment and binding | Authentication |
| Authentication material verification | Authentication |
| Authentication flow coordination | Authentication |
| Authentication assurance | Authentication |
| Account and authenticator recovery | Authentication |
| Authentication-specific attack prevention | Authentication |
| Authentication risk evaluation | Authentication |
| Session establishment and continuation | Session & Token Management |
| Session and token revocation | Session & Token Management |
| Persistent session device binding | Session & Token Management |
| Access policy decisions and enforcement | Authorization |
| Contextual authorization | Authorization |
| Continuous access evaluation | Authorization |
| Federated identity trust | Protocols & Federation |
| Federated authentication protocol processing | Protocols & Federation |
| Cross-system security signal exchange | Protocols & Federation |
| General cryptographic key infrastructure | Infrastructure |
| General operational monitoring | Product Assessment |

Cross-domain interactions must be evaluated according to the responsibility of each participating domain.

For example, a recovery operation may invalidate an authenticator, update an identity, revoke existing sessions, and generate a security event.

Each responsibility must be assessed within its primary domain without duplicating the same atomic criterion.

## 5. Applicability

Authentication products may differ in their supported subjects, authentication methods, assurance requirements, interaction models, and operational responsibilities.

A product is not inherently required to support:

- Password-based authentication.
- Every authentication factor or credential type.
- Human and non-human authentication simultaneously.
- Multi-factor authentication in every scenario.
- Biometric authentication.
- Hardware-backed authentication.
- Cross-device authentication.
- Account recovery mechanisms for externally managed identities.
- Adaptive authentication and behavioral risk evaluation.

Applicability must be determined through predefined product profiles and criterion-specific rules.

The absence of an authentication capability must not automatically be interpreted as poor implementation quality.

However, the absence of a security control required by an implemented authentication mechanism must not be treated as non-applicable merely because the product does not implement that control.

A product delegating authentication to an external provider must be evaluated according to its actual responsibilities, including the secure initiation, acceptance, and enforcement of authentication outcomes where applicable.

## 6. Industry References

The following publications provide the initial reference foundation for Authentication domain criteria.

References are grouped according to their primary purpose. Their inclusion does not establish universal applicability or require support for every referenced mechanism.

### 6.1. Authentication and Assurance

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-63-4 — Digital Identity Guidelines](https://doi.org/10.6028/NIST.SP.800-63-4) | Revision 4, 2025 | Digital identity and assurance framework |
| [NIST SP 800-63B-4 — Authentication and Authenticator Management](https://doi.org/10.6028/NIST.SP.800-63B-4) | Revision 4, 2025 | Authentication assurance, authenticator requirements, lifecycle, recovery, and reauthentication |

NIST assurance requirements must be applied according to the applicable subject type, service context, and assurance objectives.

NIST SP 800-63B-4 primarily addresses human subscriber authentication. Its assurance levels must not be automatically applied to workload, machine, or software agent authentication.

### 6.2. Application Security Verification

| Reference | Version / Publication | Relevance |
|---|---|---|
| [OWASP Application Security Verification Standard](https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release) | 5.0.0, 2025 | Application security verification requirements |
| [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/v42/) | 4.2 | Authentication security testing methodology |

The primary ASVS chapter for this domain is V6 — Authentication.

Relevant ASVS sections include:

| Section | Subject |
|---|---|
| V6.1 | Authentication Documentation |
| V6.2 | Password Security |
| V6.3 | General Authentication Security |
| V6.4 | Authentication Factor Lifecycle and Recovery |
| V6.5 | General Multi-factor authentication requirements |
| V6.6 | Out-of-Band authentication mechanisms |
| V6.7 | Cryptographic authentication mechanism |
| V6.8 | Authentication with an Identity Provider |

Additional requirements from V11 — Cryptography and other ASVS chapters may apply where they directly relate to authentication responsibilities.

The primary WSTG reference area is Authentication Testing (WSTG-ATHN).

ASVS verification levels and WSTG testing procedures must not be directly equated with ARS scores.

### 6.3. Authentication Protocols and Mechanisms

| Reference | Publication | Relevance |
|---|---|---|
| [RFC 4226 — HOTP: An HMAC-Based One-Time Password Algorithm](https://www.rfc-editor.org/rfc/rfc4226) | 2005 | Counter-based one-time passwords |
| [RFC 6238 — TOTP: Time-Based One-Time Password Algorithm](https://www.rfc-editor.org/rfc/rfc6238) | 2011 | Time-based one-time passwords |
| [RFC 5280 — Internet X.509 Public Key Infrastructure Certificate and Certificate Revocation List (CRL) Profile](https://www.rfc-editor.org/rfc/rfc5280) | 2008 | Certificate and certification path validation |
| [RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3](https://www.rfc-editor.org/rfc/rfc8446) | 2018 | Secure authentication channels and TLS-based authentication |
| [RFC 9807 — The OPAQUE Augmented Password-Authenticated Key Exchange (aPAKE) Protocol](https://www.rfc-editor.org/rfc/rfc9807) | 2025 | Password-authenticated key exchange |

RFC 9807 is an Informational IRTF publication rather than an Internet Standards Track specification.

Protocol references must be interpreted together with applicable updates, security considerations, errata, and implementation requirements.

### 6.4. Password Protection and Key Derivation

| Reference | Publication | Relevance |
|---|---|---|
| [RFC 9106 — Argon2 Memory-Hard Function for Password Hashing and Proof-of-Work Applications](https://www.rfc-editor.org/rfc/rfc9106) | 2021 | Argon2 password hashing |
| [RFC 7914 — The scrypt Password-Based Key Derivation Function](https://www.rfc-editor.org/rfc/rfc7914) | 2016 | Memory-hard password-based key derivation |
| [RFC 8018 — PKCS #5: Password-Based Cryptography Specification Version 2.1](https://www.rfc-editor.org/rfc/rfc8018) | 2017 | Password-based cryptography and PBKDF2 |

These publications define mechanisms rather than a universal list of mandatory password storage algorithms.

Algorithm selection, parameter suitability, salt generation, upgrade mechanisms, and resistance to offline attacks must be evaluated using applicable security guidance and current threat models.

### 6.5. Public-Key Authentication and FIDO

| Reference | Version / Publication | Relevance |
|---|---|---|
| [W3C Web Authentication: An API for accessing Public Key Credentials — Level 3](https://www.w3.org/TR/webauthn-3/) | W3C Recommendation, 25 August 2026 | Public-key credential registration and authentication |
| [W3C Web Authentication: An API for accessing Public Key Credentials — Level 2](https://www.w3.org/TR/webauthn-2/) | W3C Recommendation, 8 April 2021 | Earlier WebAuthn implementations and compatibility |
| [FIDO Client to Authenticator Protocol (CTAP)](https://fidoalliance.org/specs/fido-v2.2-ps-20250714/fido-client-to-authenticator-protocol-v2.2-ps-20250714.html) | Version 2.2, Proposed Standard, 14 July 2025 | Client-to-authenticator communication |

WebAuthn relying party responsibilities must be distinguished from client platform and authenticator responsibilities.

CTAP requirements apply only where the evaluated product implements or is responsible for the relevant protocol operations.

Support for WebAuthn or passkeys does not, by itself, establish FIDO certification or compliance with a particular authentication assurance level.

### 6.6. Authentication Accessibility

| Reference | Version | Relevance |
|---|---|---|
| [W3C Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/TR/WCAG22/) | 2.2 | Accessible authentication interfaces and interactions |

Relevant success criteria include:

| Criterion | Level | Subject |
|---|---|---|
| 1.3.5 | AA | Identify Input Purpose |
| 2.1.1 | A | Keyboard |
| 2.2.1 | A | Timing Adjustable |
| 3.3.1 | A | Error Identification |
| 3.3.2 | A | Labels or Instructions |
| 3.3.3 | AA | Error Suggestion |
| 3.3.7 | A | Redundant Entry |
| 3.3.8 | AA | Accessible Authentication (Minimum) |
| 3.3.9 | AAA | Accessible Authentication (Enhanced) |
| 4.1.2 | A | Name, Role, Value |

Accessibility requirements must be applied according to the interfaces and interactions provided or controlled by the evaluated product.

### 6.7. Implementation Guidance

The following OWASP Cheat Sheets provide supplementary implementation guidance.

| Reference | Relevance |
|---|---|
| [Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) | Authentication implementation and attack prevention |
| [Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) | Password hashing, storage, and migration |
| [Multifactor Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html) | Factor selection, MFA implementation, and recovery |
| [Forgot Password Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html) | Secure password recovery |
| [Credential Stuffing Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html) | Credential stuffing and automated authentication abuse |
| [Transport Layer Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html) | Protection of authentication communication |
| [Cross-Site Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) | Applicable authentication request integrity controls |

OWASP Cheat Sheets are continuously maintained guidance documents.

Criterion-level references should identify a specific revision, repository commit, or dated snapshot where reproducibility requires a fixed reference.

### 6.8. Reference Interpretation

Industry references may contain normative requirements, recommended practices, informational material, or implementation guidance.

These categories must not be treated as interchangeable.

Each atomic criterion must identify:

- Its applicable source references.
- The relevant source version or publication.
- The applicable section or control identifier.
- The nature of the referenced requirement or recommendation.
- Its applicability conditions.
- Any ARS-specific interpretation or extension.

Emerging authentication mechanisms may be evaluated without being treated as universally required capabilities.

The inclusion of an industry reference does not constitute a claim that ARS provides formal certification against that reference.

## 7. Specification Status

This document defines the initial Authentication domain taxonomy and its reference foundation.

Atomic criteria, scoring anchors, applicability rules, evidence requirements, and criterion-level industry mappings remain to be defined.

The reference foundation may be expanded as additional authentication mechanisms, product profiles, and industry requirements are incorporated into the standard.