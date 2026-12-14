# Protocols & Federation Draft coverage

All canonical topics below have a direct coverage decision.

| Subdomain | Topics | Criteria | C / Q / E | Baseline / Established / Advanced / Emerging | Binary / Ternary / Ordinal | Security relevant | Critical |
|---|---:|---:|---|---|---|---:|---:|
| [PFD.01](delegated-authorization-protocols.yaml) | 13 | 14 | 2 / 11 / 1 | 0 / 13 / 1 / 0 | 14 / 0 / 0 | 10 | 10 |
| [PFD.02](identity-federation.yaml) | 13 | 13 | 3 / 10 / 0 | 1 / 11 / 1 / 0 | 13 / 0 / 0 | 8 | 8 |
| [PFD.03](single-sign-on-and-logout.yaml) | 11 | 11 | 2 / 8 / 1 | 0 / 11 / 0 / 0 | 11 / 0 / 0 | 7 | 7 |
| [PFD.04](identity-brokering-and-account-linking.yaml) | 11 | 11 | 2 / 8 / 1 | 0 / 11 / 0 / 0 | 10 / 1 / 0 | 7 | 7 |
| [PFD.05](cross-system-trust-and-token-exchange.yaml) | 13 | 13 | 1 / 12 / 0 | 0 / 10 / 3 / 0 | 13 / 0 / 0 | 11 | 11 |
| [PFD.06](security-signal-exchange.yaml) | 12 | 12 | 2 / 9 / 1 | 0 / 10 / 2 / 0 | 12 / 0 / 0 | 6 | 6 |
| [PFD.07](protocol-interoperability-and-conformance.yaml) | 13 | 13 | 3 / 8 / 2 | 0 / 11 / 2 / 0 | 12 / 1 / 0 | 4 | 4 |
| **PFD** | 86 | 87 | 15 / 66 / 6 | 1 / 77 / 9 / 0 | 85 / 2 / 0 | 53 | 53 |

## PFD.01 Delegated Authorization Protocols

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| cross-system-authorization-initiation | PFD-01-C-001 Authorization flow entry<br>PFD-01-E-001 Integrate authorization exchange | required-capability delegated-authorization-consumption, scenario cross-system-authorization-initiation-actor-task | — | — | — |
| participant-identification-and-authentication | PFD-01-Q-001 Protocol participant authenticity | scenario participant-identification-and-authentication | PFD-01-Q-001 (critical) | GATE-PFD-TRANSACTION | — |
| authorization-request-representation | PFD-01-Q-002 Authorization request semantics | scenario authorization-request-representation | — | — | — |
| authorization-approval-and-consent | PFD-01-Q-003 Approval binding | scenario authorization-approval-and-consent | PFD-01-Q-003 (critical) | GATE-PFD-TRANSACTION | — |
| authorization-response-processing | PFD-01-Q-004 Response interpretation | scenario authorization-response-processing | PFD-01-Q-004 (critical) | GATE-PFD-TRANSACTION | — |
| delegated-access-establishment | PFD-01-Q-005 Delegated result handoff | scenario delegated-access-establishment | PFD-01-Q-005 (critical) | GATE-PFD-TRANSACTION | — |
| authority-scope-and-resource-restriction | PFD-01-Q-006 Protocol scope preservation | scenario authority-scope-and-resource-restriction | PFD-01-Q-006 (critical) | GATE-PFD-TRANSACTION | — |
| authorization-transaction-binding | PFD-01-Q-007 Transaction association | scenario authorization-transaction-binding | PFD-01-Q-007 (critical) | GATE-PFD-TRANSACTION | — |
| redirect-and-callback-security | PFD-01-Q-008 Return destination control | scenario redirect-and-callback-security | PFD-01-Q-008 (critical) | GATE-PFD-TRANSACTION | — |
| public-and-confidential-participant-models | PFD-01-Q-009 Participant class restrictions | scenario public-and-confidential-participant-models | PFD-01-Q-009 (critical) | GATE-PFD-TRANSACTION | — |
| cross-device-and-decoupled-authorization | PFD-01-Q-010 Cross-device completion | scenario cross-device-and-decoupled-authorization | PFD-01-Q-010 (critical) | GATE-PFD-TRANSACTION | — |
| non-human-delegated-authorization | PFD-01-C-002 Non-human authorization exchange | scenario non-human-delegated-authorization | — | — | — |
| protocol-error-and-failure-handling | PFD-01-Q-011 Protocol failure outcome | scenario protocol-error-and-failure-handling | PFD-01-Q-011 (critical) | GATE-PFD-TRANSACTION | — |

## PFD.02 Identity Federation

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| federated-identity-establishment | PFD-02-C-001 Federated establishment capability | scenario federated-identity-establishment | — | — | — |
| identity-provider-responsibilities | PFD-02-C-002 Identity provider delivery | required-capability federated-identity-issuance | — | — | — |
| relying-party-responsibilities | PFD-02-C-003 Relying party delivery | required-capability federated-identity-consumption | — | — | — |
| identity-assertion-issuance | PFD-02-Q-001 Assertion issuance authority | scenario identity-assertion-issuance | PFD-02-Q-001 (critical) | GATE-PFD-ASSERTION | — |
| identity-assertion-validation | PFD-02-Q-002 Assertion validity | scenario identity-assertion-validation | PFD-02-Q-002 (critical) | GATE-PFD-ASSERTION | — |
| federated-subject-identification | PFD-02-Q-003 Federated subject namespace | scenario federated-subject-identification | PFD-02-Q-003 (critical) | GATE-PFD-ASSERTION | — |
| identity-attribute-exchange | PFD-02-Q-004 Attribute exchange semantics | scenario identity-attribute-exchange | — | — | — |
| authentication-context-and-assurance-exchange | PFD-02-Q-005 Assurance exchange fidelity | scenario authentication-context-and-assurance-exchange | PFD-02-Q-005 (critical) | GATE-PFD-ASSERTION | — |
| federation-transaction-binding | PFD-02-Q-006 Federation transaction binding | scenario federation-transaction-binding | PFD-02-Q-006 (critical) | GATE-PFD-ASSERTION | — |
| assertion-replay-and-injection-protection | PFD-02-Q-007 Permitted assertion reuse | scenario assertion-replay-and-injection-protection | PFD-02-Q-007 (critical) | GATE-PFD-ASSERTION | — |
| federation-privacy-and-selective-disclosure | PFD-02-Q-008 Required disclosure limits | scenario federation-privacy-and-selective-disclosure | PFD-02-Q-008 (critical) | GATE-PFD-ASSERTION | — |
| federated-identity-lifecycle-coordination | PFD-02-Q-009 Federation lifecycle handoff | scenario federated-identity-lifecycle-coordination | — | — | — |
| subscriber-controlled-identity-presentation | PFD-02-Q-010 Subscriber presentation association | scenario subscriber-controlled-identity-presentation | PFD-02-Q-010 (critical) | GATE-PFD-ASSERTION | — |

## PFD.03 Single Sign-On & Logout

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| cross-system-single-sign-on | PFD-03-C-001 Cross-system sign-on capability | required-capability single-sign-on | — | — | — |
| authentication-context-reuse | PFD-03-Q-001 Context reuse provenance | scenario authentication-context-reuse | PFD-03-Q-001 (critical) | GATE-PFD-ASSERTION | — |
| participant-initiated-sign-on | PFD-03-Q-002 Sign-on initiation association | scenario participant-initiated-sign-on | PFD-03-Q-002 (critical) | GATE-PFD-ASSERTION | — |
| authentication-freshness-coordination | PFD-03-Q-003 Cross-system freshness | scenario authentication-freshness-coordination | PFD-03-Q-003 (critical) | GATE-PFD-ASSERTION | — |
| cross-system-logout-initiation | PFD-03-C-002 Coordinated logout initiation | required-capability coordinated-logout | — | — | — |
| logout-request-authentication | PFD-03-Q-004 Logout request authenticity | scenario logout-request-authentication | PFD-03-Q-004 (critical) | GATE-PFD-LOGOUT | — |
| logout-scope-and-participant-coordination | PFD-03-Q-005 Logout target scope | scenario logout-scope-and-participant-coordination | PFD-03-Q-005 (critical) | GATE-PFD-LOGOUT | — |
| logout-propagation-and-confirmation | PFD-03-Q-006 Coordination completion | scenario logout-propagation-and-confirmation | PFD-03-Q-006 (critical) | GATE-PFD-LOGOUT | — |
| partial-logout-and-failure-handling | PFD-03-Q-007 Partial logout reporting | scenario partial-logout-and-failure-handling | — | — | — |
| cross-system-session-association | PFD-03-Q-008 Cross-system session association | scenario cross-system-session-association | PFD-03-Q-008 (critical) | GATE-PFD-LOGOUT | — |
| sign-on-and-logout-experience | PFD-03-E-001 Understand sign-on or logout result | scenario sign-on-and-logout-experience | — | — | — |

## PFD.04 Identity Brokering & Account Linking

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| identity-brokering | PFD-04-C-001 Brokered federation path | required-capability identity-brokering | — | — | — |
| multiple-identity-provider-integration | PFD-04-C-002 Multiple provider delivery | scenario multiple-identity-provider-integration | — | — | — |
| identity-provider-selection-and-routing | PFD-04-Q-001 Provider routing authority | scenario identity-provider-selection-and-routing | PFD-04-Q-001 (critical) | GATE-PFD-BROKER | — |
| external-identity-resolution | PFD-04-Q-002 External identity resolution | scenario external-identity-resolution | PFD-04-Q-002 (critical) | GATE-PFD-BROKER | — |
| federated-account-linking | PFD-04-Q-003 Federation link authorization | scenario federated-account-linking | PFD-04-Q-003 (critical) | GATE-PFD-BROKER | — |
| federated-account-unlinking | PFD-04-Q-004 Federation unlink authorization | scenario federated-account-unlinking | PFD-04-Q-004 (critical) | GATE-PFD-BROKER | — |
| identity-and-attribute-transformation | PFD-04-Q-005 Attribute transformation fidelity | scenario identity-and-attribute-transformation | — | — | — |
| authentication-context-transformation | PFD-04-Q-006 Assurance transformation fidelity | scenario authentication-context-transformation | PFD-04-Q-006 (critical) | GATE-PFD-BROKER | — |
| identity-collision-and-conflict-handling | PFD-04-Q-007 External collision handling | scenario identity-collision-and-conflict-handling | PFD-04-Q-007 (critical) | GATE-PFD-BROKER | — |
| broker-trust-and-authority-preservation | PFD-04-Q-008 Broker retained trust | scenario broker-trust-and-authority-preservation | PFD-04-Q-008 (critical) | GATE-PFD-BROKER | — |
| account-linking-recovery-and-management | PFD-04-E-001 Manage federation link recovery | scenario account-linking-recovery-and-management | — | — | — |

## PFD.05 Cross-System Trust & Token Exchange

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| trust-relationship-establishment | PFD-05-Q-001 Authorized trust establishment | scenario trust-relationship-establishment | PFD-05-Q-001 (critical) | GATE-PFD-TRUST | — |
| participant-registration-and-onboarding | PFD-05-Q-002 Scoped participant registration | scenario participant-registration-and-onboarding | PFD-05-Q-002 (critical) | GATE-PFD-TRUST | — |
| participant-discovery-and-metadata | PFD-05-Q-003 Authentic participant metadata | scenario participant-discovery-and-metadata | PFD-05-Q-003 (critical) | GATE-PFD-TRUST | — |
| trust-anchor-and-verification-material-exchange | PFD-05-Q-004 Verification material provenance | scenario trust-anchor-and-verification-material-exchange | PFD-05-Q-004 (critical) | GATE-PFD-TRUST | — |
| trust-relationship-lifecycle | PFD-05-Q-005 Trust lifecycle transition | scenario trust-relationship-lifecycle | — | — | — |
| dynamic-and-federated-trust | PFD-05-Q-006 Dynamic trust acceptance | scenario dynamic-and-federated-trust | PFD-05-Q-006 (critical) | GATE-PFD-TRUST | — |
| security-material-exchange | PFD-05-C-001 Supported material exchange | required-capability security-material-exchange | — | — | — |
| security-context-transformation | PFD-05-Q-007 Security context transformation | scenario security-context-transformation | PFD-05-Q-007 (critical) | GATE-PFD-TRUST | — |
| cross-system-delegation-and-actor-context | PFD-05-Q-008 Actor association during exchange | scenario cross-system-delegation-and-actor-context | PFD-05-Q-008 (critical) | GATE-PFD-TRUST | — |
| authority-and-assurance-preservation | PFD-05-Q-009 Exchange restriction preservation | scenario authority-and-assurance-preservation | PFD-05-Q-009 (critical) | GATE-PFD-TRUST | — |
| trust-chain-validation | PFD-05-Q-010 Trust chain validation | scenario trust-chain-validation | PFD-05-Q-010 (critical) | GATE-PFD-TRUST | — |
| trust-revocation-and-compromise-handling | PFD-05-Q-011 Compromised relationship withdrawal | scenario trust-revocation-and-compromise-handling | PFD-05-Q-011 (critical) | GATE-PFD-TRUST | — |
| cross-system-trust-isolation | PFD-05-Q-012 Trust relationship separation | scenario cross-system-trust-isolation | PFD-05-Q-012 (critical) | GATE-PFD-TRUST | — |

## PFD.06 Security Signal Exchange

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| security-event-representation | PFD-06-Q-001 Security event semantics | scenario security-event-representation | — | — | — |
| security-signal-publication | PFD-06-C-001 Supported signal publication | required-capability security-signal-transmission | — | — | — |
| security-signal-reception | PFD-06-C-002 Supported signal reception | required-capability security-signal-consumption | — | — | — |
| signal-source-authentication | PFD-06-Q-002 Signal source authenticity | scenario signal-source-authentication | PFD-06-Q-002 (critical) | GATE-PFD-SIGNAL | — |
| signal-integrity-and-confidentiality | PFD-06-Q-003 Signal protection | scenario signal-integrity-and-confidentiality | PFD-06-Q-003 (critical) | GATE-PFD-SIGNAL | — |
| subject-and-resource-correlation | PFD-06-Q-004 Signal subject and resource correlation | scenario subject-and-resource-correlation | PFD-06-Q-004 (critical) | GATE-PFD-SIGNAL | — |
| signal-subscription-and-distribution | PFD-06-Q-005 Subscription authority | scenario signal-subscription-and-distribution | PFD-06-Q-005 (critical) | GATE-PFD-SIGNAL | — |
| delivery-reliability-and-retry-handling | PFD-06-Q-006 Delivery and retry guarantee | scenario delivery-reliability-and-retry-handling | — | — | — |
| signal-ordering-and-duplicate-handling | PFD-06-Q-007 Ordering and duplicate semantics | scenario signal-ordering-and-duplicate-handling | — | — | — |
| signal-freshness-and-replay-protection | PFD-06-Q-008 Signal freshness limits | scenario signal-freshness-and-replay-protection | PFD-06-Q-008 (critical) | GATE-PFD-SIGNAL | — |
| signal-privacy-and-disclosure-control | PFD-06-Q-009 Signal disclosure control | scenario signal-privacy-and-disclosure-control | PFD-06-Q-009 (critical) | GATE-PFD-SIGNAL | — |
| signal-exchange-monitoring-and-recovery | PFD-06-E-001 Recover a signal exchange | scenario signal-exchange-monitoring-and-recovery | — | — | — |

## PFD.07 Protocol Interoperability & Conformance

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| protocol-specification-availability | PFD-07-E-001 Protocol specification access | scenario protocol-specification-availability | — | — | — |
| protocol-role-and-profile-support | PFD-07-C-001 Scoped role and profile delivery | scenario protocol-role-and-profile-support | — | — | — |
| standardized-protocol-interoperability | PFD-07-C-002 Standardized peer compatibility | scenario standardized-protocol-interoperability | — | — | — |
| independently-implementable-interfaces | PFD-07-C-003 Independently implementable interface | required-capability independent-protocol-interoperability | — | — | — |
| message-and-data-format-compatibility | PFD-07-Q-001 Message format compatibility | scenario message-and-data-format-compatibility | — | — | — |
| protocol-discovery-and-negotiation | PFD-07-Q-002 Discovery and negotiation constraints | scenario protocol-discovery-and-negotiation | PFD-07-Q-002 (critical) | GATE-PFD-PROFILE | — |
| protocol-version-compatibility | PFD-07-Q-003 Protocol version compatibility | scenario protocol-version-compatibility | — | — | — |
| protocol-extension-compatibility | PFD-07-Q-004 Extension compatibility | scenario protocol-extension-compatibility | — | — | — |
| specification-requirement-conformance | PFD-07-Q-005 OIDC code-flow issuer comparison | scenario specification-requirement-conformance, conformance-claim oidc-core-errata2-code-flow-rp | PFD-07-Q-005 (critical) | GATE-PFD-PROFILE | REF-OIDF-OIDC-CORE §3.1.3.7 |
| security-profile-conformance | PFD-07-Q-006 Security profile adherence | scenario security-profile-conformance | PFD-07-Q-006 (critical) | GATE-PFD-PROFILE | — |
| interoperability-and-conformance-testing | PFD-07-E-002 Interpret interoperability evidence | scenario interoperability-and-conformance-testing | — | — | — |
| protocol-adaptation-and-translation | PFD-07-Q-007 Protocol translation correctness | scenario protocol-adaptation-and-translation | PFD-07-Q-007 (critical) | GATE-PFD-PROFILE | — |
| protocol-evolution-and-migration | PFD-07-Q-008 Protocol migration compatibility | scenario protocol-evolution-and-migration | — | — | — |


## Boundaries and evidence

| Path | Assess at the retained federation boundary |
|---|---|
| Identity and Authentication | Verify issuer-scoped external association, broker proof exchange, and carried assurance. Identity owns local identifiers and mutations. Authentication owns evidence verification and establishment of assurance. |
| STM | Verify cross-system protocol result validity, sign-on context association and logout instructions. STM owns subsequent access validity, renewal and local termination. |
| Authorization | Verify exchange scope, participant and actor preservation, and signal handoff. Authorization owns the actual downstream permission decision and reevaluation. |
| Infrastructure | Assess trusted metadata and verification material acceptance, plus signal delivery semantics at the protocol boundary. Infrastructure owns general key lifecycle, transport, event delivery substrate and execution. |

Scope the seven Draft gates to retained duties and actual prohibited effects. Use the criterion result independently of gate passage. The evidence ledger can reuse a single inspected trace for independently defined outcomes. Investigate only material gaps that could change the anchor or gate conclusion. Protocol interoperation in a supported architecture, specific provision verification, profile-wide conformance, and third-party certification are separate evidence claims.

The Final OpenID Connect Core 1.0 Errata Set 2 publication and §3.1.3.7 were verified against the primary specification. Its exact issuer identifier check applies to the scoped relying-party code flow, through actual role/flow or an applicable conformance claim. The ARS mapping remains Candidate and unverified for formal adoption. Assess that exact profile check in PFD.07 and the architectural assertion trust and validation outcome in PFD.02. PFD.07 profile assessment maps uncovered mandatory provisions without scoring the same profile property again. [OpenID Connect Core §3.1.3.7](https://openid.net/specs/openid-connect-core-1_0-errata2.html#IDTokenValidation)

OAuth redirect guidance and federal federation assurance are contextual references. Review requirements where independently invoked. Publication scope was checked for BCP 240 and NIST SP 800-63C-4. Wider formal mapping, errata, supersession and licensing review remain open. [RFC 9700 §§2.1 and 4.1](https://www.rfc-editor.org/rfc/rfc9700.html#section-4.1), [NIST SP 800-63C-4 §§2–3](https://pages.nist.gov/800-63-4/sp800-63c.html).

| Hypothetical product | Review result |
|---|---|
| Standardized OAuth and OIDC | Participant class, redirect and result association follow the applicable profile. Conformance is limited to verified role-specific provisions. |
| Proprietary federation | Apply the same participant trust, assertion provenance and transaction checks. Apply declared proprietary contracts to compatibility. |
| Provider-only | Apply issuance, registration or metadata responsibilities. Relying acceptance is outside scope unless the product also consumes assertions. |
| Relying-party-only | Assess retained verification, exact scoped OIDC issuer comparison if applicable, replay obligations and local handoff. Provider controls require version-aligned integration evidence. |
| Brokered identity | Trace authoritative routing, namespace, link approval and assurance transformation. Shared attribute values alone establish no link proof. |
| Delegated exchange and signal service | Trace actor, scope and trust changes across exchanges. Delivery, acknowledging a logout request, and downstream enforcement are independently observable. |

All 86 topics have direct coverage. Higher-effort evidence includes subscriber presentation binding, trust-chain constraints and withdrawal, asynchronous logout confirmation, signal ordering and version migration. Source or contract analysis remains enough where it resolves the effective claim. Partial support across required peer contexts uses a Ternary anchor when there is an independently meaningful subset. Broad protocol-family mappings and independent conformance evidence are follow-up work. No real product was assessed.
