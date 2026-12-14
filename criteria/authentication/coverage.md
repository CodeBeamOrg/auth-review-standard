# Authentication coverage inventory

Authoring base `16db1dec381bb42b2e55d53ca9363e7b5c0f2f5c18621f5d2fab2c0b97aded07`. All seven Authentication subdomain catalogs are Draft.

## Distribution

| Subdomain | Topics | Criteria | C / Q / E | Baseline / Established / Advanced / Emerging | Binary / Ternary / Ordinal | Security-relevant | Critical |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [ATH.01 Authentication Methods](authentication-methods.yaml) | 10 | 19 | 9 / 9 / 1 | 6 / 13 / 0 / 0 | 18 / 1 / 0 | 9 | 9 |
| [ATH.02 Authenticator Lifecycle](authenticator-lifecycle.yaml) | 9 | 13 | 2 / 8 / 3 | 6 / 5 / 2 / 0 | 10 / 3 / 0 | 8 | 7 |
| [ATH.03 Authentication Flows](authentication-flows.yaml) | 10 | 11 | 2 / 7 / 2 | 4 / 5 / 2 / 0 | 9 / 2 / 0 | 7 | 7 |
| [ATH.04 Authentication Assurance](authentication-assurance.yaml) | 9 | 10 | 2 / 8 / 0 | 1 / 5 / 4 / 0 | 10 / 0 / 0 | 8 | 8 |
| [ATH.05 Account Recovery](account-recovery.yaml) | 8 | 10 | 2 / 7 / 1 | 2 / 7 / 1 / 0 | 9 / 1 / 0 | 6 | 6 |
| [ATH.06 Authentication Protection](authentication-protection.yaml) | 12 | 14 | 0 / 13 / 1 | 2 / 8 / 4 / 0 | 13 / 1 / 0 | 12 | 5 |
| [ATH.07 Adaptive Authentication](adaptive-authentication.yaml) | 8 | 9 | 1 / 7 / 1 | 0 / 5 / 4 / 0 | 8 / 1 / 0 | 7 | 6 |
| **Authentication** | **66** | 86 | 18 / 59 / 9 | 21 / 48 / 17 / 0 | 77 / 9 / 0 | 57 | 48 |

## Topic coverage

All 66 taxonomy topics have direct coverage. Relationships identify boundary decisions and shared evidence. No topic is deferred.

### ATH.01 Authentication Methods

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `password-based-authentication` | `ATH-01-C-001`, `ATH-01-Q-001` | `ATH-01-Q-001` | `ATH-01-Q-001` |
| `one-time-password-authentication` | `ATH-01-C-002`, `ATH-01-Q-002` | `ATH-01-Q-002` | `ATH-01-Q-002` |
| `out-of-band-authentication` | `ATH-01-Q-003`, `ATH-01-C-006` | `ATH-01-Q-003` | `ATH-01-Q-003` |
| `link-based-authentication` | `ATH-01-Q-004`, `ATH-01-C-007` | `ATH-01-Q-004` | `ATH-01-Q-004` |
| `public-key-authentication` | `ATH-01-C-003`, `ATH-01-Q-005` | `ATH-01-Q-005` | `ATH-01-Q-005` |
| `passkeys-and-webauthn` | `ATH-01-C-004`, `ATH-01-Q-006` | `ATH-01-Q-006` | `ATH-01-Q-006` |
| `certificate-based-authentication` | `ATH-01-Q-007`, `ATH-01-C-008` | `ATH-01-Q-007` | `ATH-01-Q-007` |
| `biometric-authentication-integration` | `ATH-01-Q-008`, `ATH-01-C-009` | `ATH-01-Q-008` | `ATH-01-Q-008` |
| `non-human-authentication` | `ATH-01-C-005` | — | — |
| `authentication-method-extensibility` | `ATH-01-E-001`, `ATH-01-Q-009` | `ATH-01-Q-009` | `ATH-01-Q-009` |

### ATH.02 Authenticator Lifecycle

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `authenticator-enrollment` | `ATH-02-C-001`, `ATH-02-Q-001`, `ATH-02-E-003` | `ATH-02-Q-001` | `ATH-02-Q-001` |
| `authenticator-binding` | `ATH-02-Q-002` | `ATH-02-Q-002` | `ATH-02-Q-002` |
| `authenticator-inventory-and-management` | `ATH-02-E-001` | — | — |
| `authentication-material-storage-and-protection` | `ATH-02-Q-003`, `ATH-02-Q-004` | `ATH-02-Q-003`, `ATH-02-Q-004` | `ATH-02-Q-004` |
| `authenticator-update-and-replacement` | `ATH-02-Q-005` | `ATH-02-Q-005` | `ATH-02-Q-005` |
| `authenticator-expiration-and-renewal` | `ATH-02-Q-006` | `ATH-02-Q-006` | `ATH-02-Q-006` |
| `authenticator-suspension-and-revocation` | `ATH-02-C-002`, `ATH-02-Q-007` | `ATH-02-Q-007` | `ATH-02-Q-007` |
| `authenticator-attestation-and-trust` | `ATH-02-Q-008` | `ATH-02-Q-008` | `ATH-02-Q-008` |
| `authenticator-lifecycle-policies` | `ATH-02-E-002` | — | — |

### ATH.03 Authentication Flows

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `authentication-initiation-and-completion` | `ATH-03-Q-001` | `ATH-03-Q-001` | `ATH-03-Q-001` |
| `single-factor-authentication` | `ATH-03-C-001` | — | — |
| `multi-factor-authentication` | `ATH-03-C-002`, `ATH-03-E-002` | — | — |
| `factor-selection-and-composition` | `ATH-03-Q-002` | `ATH-03-Q-002` | `ATH-03-Q-002` |
| `challenge-response-coordination` | `ATH-03-Q-003` | `ATH-03-Q-003` | `ATH-03-Q-003` |
| `authentication-state-and-transaction-management` | `ATH-03-Q-004` | `ATH-03-Q-004` | `ATH-03-Q-004` |
| `alternative-and-fallback-authentication-paths` | `ATH-03-Q-005` | `ATH-03-Q-005` | `ATH-03-Q-005` |
| `authentication-cancellation-and-expiration` | `ATH-03-Q-006` | `ATH-03-Q-006` | `ATH-03-Q-006` |
| `cross-device-authentication` | `ATH-03-Q-007` | `ATH-03-Q-007` | `ATH-03-Q-007` |
| `authentication-flow-customization` | `ATH-03-E-001` | — | — |

### ATH.04 Authentication Assurance

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `authentication-assurance-models` | `ATH-04-C-001` | — | — |
| `authentication-strength-policies` | `ATH-04-Q-001` | `ATH-04-Q-001` | `ATH-04-Q-001` |
| `authentication-method-and-assurance-context` | `ATH-04-Q-002` | `ATH-04-Q-002` | `ATH-04-Q-002` |
| `phishing-resistant-authentication` | `ATH-04-Q-003` | `ATH-04-Q-003` | `ATH-04-Q-003` |
| `authentication-intent` | `ATH-04-Q-004` | `ATH-04-Q-004` | `ATH-04-Q-004` |
| `hardware-backed-authentication` | `ATH-04-Q-005` | `ATH-04-Q-005` | `ATH-04-Q-005` |
| `reauthentication` | `ATH-04-Q-006` | `ATH-04-Q-006` | `ATH-04-Q-006` |
| `step-up-authentication` | `ATH-04-C-002`, `ATH-04-Q-008` | `ATH-04-Q-008` | `ATH-04-Q-008` |
| `sensitive-operation-authentication` | `ATH-04-Q-007` | `ATH-04-Q-007` | `ATH-04-Q-007` |

### ATH.05 Account Recovery

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `password-recovery-and-reset` | `ATH-05-C-001` | — | — |
| `recovery-codes-and-recovery-credentials` | `ATH-05-Q-001` | `ATH-05-Q-001` | `ATH-05-Q-001` |
| `lost-authenticator-recovery` | `ATH-05-C-002` | — | — |
| `multi-factor-authentication-recovery` | `ATH-05-Q-002` | `ATH-05-Q-002` | `ATH-05-Q-002` |
| `recovery-contact-and-channel-management` | `ATH-05-Q-003` | `ATH-05-Q-003` | `ATH-05-Q-003` |
| `assisted-and-administrative-recovery` | `ATH-05-Q-004` | `ATH-05-Q-004` | `ATH-05-Q-004` |
| `recovery-verification-and-assurance` | `ATH-05-Q-005`, `ATH-05-E-001` | `ATH-05-Q-005` | `ATH-05-Q-005` |
| `recovery-notifications-and-post-recovery-controls` | `ATH-05-Q-006`, `ATH-05-Q-007` | `ATH-05-Q-007` | `ATH-05-Q-007` |

### ATH.06 Authentication Protection

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `brute-force-protection` | `ATH-06-Q-001` | `ATH-06-Q-001` | — |
| `credential-stuffing-protection` | `ATH-06-Q-002` | `ATH-06-Q-002` | — |
| `password-spraying-protection` | `ATH-06-Q-003` | `ATH-06-Q-003` | — |
| `authentication-rate-limiting` | `ATH-06-Q-004` | `ATH-06-Q-004` | — |
| `authentication-lockout-and-unlock` | `ATH-06-E-001`, `ATH-06-Q-012`, `ATH-06-Q-013` | `ATH-06-Q-012`, `ATH-06-Q-013` | `ATH-06-Q-012`, `ATH-06-Q-013` |
| `account-enumeration-protection` | `ATH-06-Q-005` | `ATH-06-Q-005` | — |
| `compromised-credential-detection` | `ATH-06-Q-006` | `ATH-06-Q-006` | — |
| `automated-abuse-and-bot-protection` | `ATH-06-Q-007` | `ATH-06-Q-007` | — |
| `authentication-replay-protection` | `ATH-06-Q-008` | `ATH-06-Q-008` | `ATH-06-Q-008` |
| `authentication-request-and-channel-integrity` | `ATH-06-Q-009` | `ATH-06-Q-009` | `ATH-06-Q-009` |
| `authentication-secret-exposure-prevention` | `ATH-06-Q-010` | `ATH-06-Q-010` | `ATH-06-Q-010` |
| `authentication-security-notifications` | `ATH-06-Q-011` | — | — |

### ATH.07 Adaptive Authentication

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `authentication-context-signals` | `ATH-07-Q-001` | `ATH-07-Q-001` | `ATH-07-Q-001` |
| `device-and-client-trust-signals` | `ATH-07-Q-002` | `ATH-07-Q-002` | `ATH-07-Q-002` |
| `network-and-location-risk-signals` | `ATH-07-Q-003` | `ATH-07-Q-003` | `ATH-07-Q-003` |
| `behavioral-and-anomaly-signals` | `ATH-07-Q-004` | `ATH-07-Q-004` | — |
| `authentication-risk-evaluation` | `ATH-07-Q-005` | `ATH-07-Q-005` | `ATH-07-Q-005` |
| `risk-based-authentication-policies` | `ATH-07-E-001` | — | — |
| `adaptive-authentication-responses` | `ATH-07-C-001`, `ATH-07-Q-006` | `ATH-07-Q-006` | `ATH-07-Q-006` |
| `risk-signal-integration-and-extensibility` | `ATH-07-Q-007` | `ATH-07-Q-007` | `ATH-07-Q-007` |

## Security Gate relationships

| Draft gate | Related criteria |
| --- | --- |
| `GATE-AUTHENTICATION-EVIDENCE` | `ATH-01-Q-001`, `ATH-01-Q-002`, `ATH-01-Q-003`, `ATH-01-Q-004`, `ATH-01-Q-005`, `ATH-01-Q-006`, `ATH-01-Q-007`, `ATH-01-Q-008`, `ATH-03-Q-001`, `ATH-03-Q-002`, `ATH-03-Q-003`, `ATH-03-Q-004`, `ATH-03-Q-006`, `ATH-03-Q-007`, `ATH-06-Q-008`, `ATH-06-Q-009`, `ATH-01-Q-009`, `ATH-06-Q-012` |
| `GATE-AUTHENTICATION-LIFECYCLE` | `ATH-02-Q-001`, `ATH-02-Q-002`, `ATH-02-Q-005`, `ATH-02-Q-006`, `ATH-02-Q-007`, `ATH-02-Q-008` |
| `GATE-AUTHENTICATION-ASSURANCE` | `ATH-03-Q-005`, `ATH-04-Q-001`, `ATH-04-Q-002`, `ATH-04-Q-003`, `ATH-04-Q-004`, `ATH-04-Q-005`, `ATH-04-Q-006`, `ATH-04-Q-007`, `ATH-04-Q-008` |
| `GATE-AUTHENTICATION-RECOVERY` | `ATH-05-Q-001`, `ATH-05-Q-002`, `ATH-05-Q-003`, `ATH-05-Q-004`, `ATH-05-Q-005`, `ATH-05-Q-007` |
| `GATE-AUTHENTICATION-DISCLOSURE` | `ATH-02-Q-004`, `ATH-06-Q-010` |
| `GATE-AUTHENTICATION-ADAPTIVE` | `ATH-07-Q-001`, `ATH-07-Q-002`, `ATH-07-Q-003`, `ATH-07-Q-005`, `ATH-07-Q-006`, `ATH-07-Q-007` |

Gate applicability follows retained responsibilities and does not depend on advanced scenario activation, implementation success or satisfaction. Flow completion covers acceptance of insufficient transaction evidence. Assurance covers relied-upon strength or freshness that the evidence fails to establish. Lifecycle and recovery gates trace authority changes in their own paths. Disclosure covers a secret crossing a prohibited boundary regardless of whether an authentication result has been issued. Adaptive enforcement covers an unmet required response after a risk decision. Each gate requires its own boundary and verified prohibited outcome. An integrated finding can inform multiple gates when each definition is independently established. Established Identity gates retain their existing outcomes.

## Focused applicability and anchor review

- Expiration enforcement applies to finite-lifetime authenticators within retained verification responsibility.
  Renewal is a distinct optional operation. The lifecycle gate also covers continued acceptance after expiry.
- Per-subject guessing protection applies to exposed verification evidence, including OTPs and online-verifiable
  PINs. Proof-of-possession paths without relevant guessing exposure are outside that scenario. Credential
  stuffing, password spraying and concurrent attempt-budget enforcement retain distinct outcomes.
- Lockout enforcement and authorized restoration are separate Quality outcomes. They apply where lockout is
  required or implemented. Active-state enforcement covers alternative routes within the lockout boundary.
  Restoration tests applicable operator, claimant and time-based transitions. The existing Experience criterion
  covers task guidance. An actual prohibited success during required lockout falls within the evidence gate.
- Assurance, fallback, recovery, password storage and adaptive controls establish the independent obligation
  before comparing policy adequacy and effective enforcement. Scorers record the two findings against the
  same criterion outcome. Missing evidence remains unassigned; proven policy shortfalls can establish failure.
- The consistency review also corrected applicability for implemented revocation, concurrent attempt
  restrictions and adaptive response enforcement. The review targeted demonstrable anchor gaps and did not
  add intermediate score levels. Gate applicability is independent of renewal and advanced
  operating scenarios.

## Scoring boundaries and shared evidence

| Areas | Boundary |
| --- | --- |
| Specific methods and general flows | Method criteria establish verification and method-specific properties. Flow criteria establish correct association, ordering, prerequisites and completion across interfaces. Repeat acceptance of single-use evidence belongs to ATH.06. |
| Public key, WebAuthn, and phishing resistance | Generic proof of possession, WebAuthn relying-party scope, and a phishing-resistance obligation have separate outcomes. WebAuthn verification and a passkey product description supply evidence only for the requirements they establish. |
| Authenticator and identity lifecycle | IDN.02 owns identity state and eligibility decisions. ATH.02 owns authenticator enrollment and validity. ATH.03 owns whether it honors the supplied applicable eligibility at authentication completion. Trace a shared decision through these boundaries. |
| Authenticator binding and canonical references | IDN.01 owns reference integrity and resolution. ATH.02 owns enforcing the authorized subject and authenticator binding after resolving the relevant reference. |
| Authenticator enrollment, proofing and recovery | IDN.03 owns real-world proofing. ATH.02 owns routine authenticator operations. ATH.05 owns obtaining account or authenticator control through a recovery path. Identifier verification in IDN.04 and recovery destination eligibility in ATH.05 evaluate separate outcomes. |
| Material protection and secret disclosure | ATH.02 evaluates protection of retained authentication material at rest and in lifecycle storage. ATH.06 evaluates output exposure during authentication. General key and transport infrastructure has its own domain. |
| MFA, assurance and fallback | ATH.03 evaluates distinct factors and completion, including the applicable fallback route. ATH.04 evaluates reported strength, freshness and evidence for elevation. A step-up interaction may establish multiple facts while each scored criterion retains its own outcome. |
| Session and resource authorization | Authentication establishes evidence and required assurance at the authentication boundary. Session & Token Management governs established access, including invalidation and continuing session assurance. Authorization decides access to a resource. |
| Attempt protection | ATH.06 separately evaluates per-subject guessing limits, reuse of compromised pairs, cross-subject low-volume patterns, concurrent budget enforcement, and automated interaction load. Outcome evidence can be shared when it establishes each distinct property. |
| Adaptation, authorization and federation | ATH.07 covers authentication-time signal reliance, risk decisions and responses. Contextual resource access, continuous access and standardized signal exchange remain in their owning domains. A federated consumer is assessed for the authentication decisions it retains. |
| Identity and Authentication gates | IDN addresses unintended identity association, lifecycle participation, identity linking, proofing, organization and provisioning authority. ATH addresses authentication evidence, assurance, credentials and recovery. Attribute or identity association evidence may be reused; the evidence must establish the separately scoped security consequence for each gate. |

## External reference traceability

- NIST SP 800-63B-4 is a Final July 2025 publication. Section 3.1.1.2 contains scoped normative password-verifier requirements. Its Candidate mapping informs ATH-02-Q-003's storage outcome within the applicable human authentication scope. [NIST publication](https://pages.nist.gov/800-63-4/sp800-63b.html)
- Web Authentication Level 2 is a W3C Recommendation dated 8 April 2021. Section 7.2 specifies assertion verification, including origin and relying-party scope. Its Candidate mapping informs ATH-01-Q-006. The Draft claim record resolves formal Level 2 relying-party claims and identifies the external conformance surface. The criterion itself covers part of that surface. [W3C Recommendation](https://www.w3.org/TR/2021/REC-webauthn-2-20210408/)
- NIST SP 800-63B-4 section 3.2.2 informs ATH-06-Q-001 within the applicable verifier and authenticator-type scope, and section 4.5 informs ATH-02-Q-006 for expiring authenticators. The mappings retain the publication’s scoped requirements without adopting universal thresholds. [NIST publication](https://pages.nist.gov/800-63-4/sp800-63b.html)
- All four mappings are unverified pending formal ARS mapping review. Publication identity, version, status and sections were checked against publisher sources. Errata, supersession and licensing reviews remain open. Additional external publications may be evaluated when a scoped claim requires them.

## Semantic walkthroughs

| Product model | Representative outcome and evidence |
| --- | --- |
| Narrow password library | A bounded product inventory may establish password verification and verifier storage responsibilities while excluding MFA, passkeys and recovery. A wrapper that records completion can add independently identifiable flow obligations. An inspected verifier and effective selected storage configuration support distinct outcomes. |
| Modular framework | A supported external method component can satisfy a required method criterion when the contract establishes the effective path. Inspect the framework's dispatch and retained completion separately. An extension point alone supplies no proof of implemented methods. |
| Passkey-oriented product | Password support can be outside the supported or selected scope. Verify the implemented WebAuthn relying-party boundary and map any explicit version claims. Credit hardware or phishing resistance when evidence establishes the corresponding property. |
| MFA-capable identity platform | Trace enrollment, ordinary completion, fallback, stronger assurance and lost-factor recovery. A system may have correct factor collection and still overstate assurance or grant recovery control outside policy. |
| Managed authentication service | Use scoped public interfaces and configuration evidence, supported integration evidence and relevant independent assurance. Undisclosed credential migration, concurrent state and failure controls may leave applicable outcomes unassigned. Inspect the operator and claimant task surfaces for Experience. |
| Non-human workload authentication | Map the actual workload principal and evidence to the intended machine-oriented contract. A certificate can support the interaction when trust and key possession are established. Human factor, intent and recovery requirements depend on an actual scope obligation. |
| Delegated authentication or risk provider | Separate externally established evidence from retained result binding, policy choice and completion. Inspect unavailable-provider behavior and uncertain signals. A provider report scoped to verification or signal production does not establish retained decisions. |

## Calibration and maintainer decisions

- Binary anchors dominate where an effective path must preserve an indivisible security boundary. Ternary Experience anchors distinguish usable primary tasks from actionable handling of exceptions. Insufficient evidence leaves the score unassigned. No ordinal or Emerging assignment was necessary for this draft.
- Advanced discrimination comes from defined transaction concurrency, expiry or replacement behavior, targeted protective outcomes, assurance provenance, recovery assurance and adaptive failure behavior. Reviewers may differ on material path selection, feasible threat-model verification, configuration equivalence and whether the scope requires a formally specified outcome.
- Experience covers claimant, integrator, administrator and operator tasks with inspectable interfaces, including scoped accessibility for enrollment. Independent pilots should calibrate wider accessibility coverage and the transferability of workflow evidence across delivery models.
- Confirm the Draft scenario definitions, conformance claim record, and gate boundaries. Prioritize review of the distinction between evidence acceptance and assurance misrepresentation, including delegated scenarios where the fulfillment responsibility is split.
- Combined catalog validation and cross-domain dependency checks preserve the hierarchical scoring model. Identity criteria are unchanged. Identity catalog and gate metadata pins reflect the additive shared CAP vocabulary and NIST registry changes. Independent two-domain assessments should calibrate shared fact worksheets and evidence reuse before promotion.

## Verification

The existing validator checks the six Identity catalogs and seven Authentication catalogs in one pass. It validates strict YAML, schemas, catalog and criterion identity, taxonomy and topic coverage, evidence method keys, versions and dependency closure, claim and scenario references, criterion relationships, prerequisite cycles and gate reciprocity. Existing numerical reporting fixtures execute. Standard Assessment semantic evidence vectors are checked structurally and reviewed separately from the representative walkthroughs above.
