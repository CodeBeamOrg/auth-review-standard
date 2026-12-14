# Session & Token Management Draft coverage

All 68 canonical topics have direct coverage. An entry with multiple criteria evaluates independently observable outcomes or distinct dimensions. All results are Draft.

| Subdomain | Topics | Criteria | C / Q / E | Baseline / Established / Advanced / Emerging | Binary / Ternary / Ordinal | Security relevant | Critical |
|---|---:|---:|---|---|---|---:|---:|
| [STM.01](access-establishment-and-representation.yaml) | 9 | 13 | 4 / 8 / 1 | 5 / 7 / 1 / 0 | 13 / 0 / 0 | 8 | 8 |
| [STM.02](access-validation-and-enforcement.yaml) | 11 | 12 | 1 / 10 / 1 | 3 / 7 / 2 / 0 | 12 / 0 / 0 | 9 | 9 |
| [STM.03](access-continuity-and-renewal.yaml) | 11 | 14 | 3 / 9 / 2 | 3 / 9 / 2 / 0 | 14 / 0 / 0 | 9 | 9 |
| [STM.04](access-termination-and-invalidation.yaml) | 11 | 13 | 2 / 9 / 2 | 2 / 8 / 3 / 0 | 12 / 1 / 0 | 9 | 9 |
| [STM.05](session-context-and-control.yaml) | 11 | 11 | 2 / 8 / 1 | 2 / 7 / 2 / 0 | 11 / 0 / 0 | 7 | 3 |
| [STM.06](session-and-token-protection.yaml) | 15 | 17 | 1 / 15 / 1 | 2 / 11 / 4 / 0 | 16 / 0 / 1 | 15 | 14 |
| **STM** | 68 | 80 | 13 / 59 / 8 | 17 / 49 / 14 / 0 | 78 / 1 / 1 | 57 | 52 |

## STM.01 Access Establishment & Representation

| Topic | Direct criteria | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|
| access-establishment | STM-01-C-001 Establish access<br>STM-01-Q-001 Establishment prerequisites | STM-01-Q-001 (critical) | GATE-STM-ISSUE | — |
| access-material-issuance | STM-01-C-002 Supported material issuance<br>STM-01-Q-002 Issuance authority<br>STM-01-E-001 Issued material integration | STM-01-Q-002 (critical) | GATE-STM-ISSUE | — |
| access-representation-models | STM-01-C-003 Usable access representation | — | — | — |
| subject-and-principal-association | STM-01-Q-003 Established subject binding | STM-01-Q-003 (critical) | GATE-STM-ISSUE | — |
| access-purpose-and-context | STM-01-Q-004 Purpose preservation at establishment | STM-01-Q-004 (critical) | GATE-STM-ISSUE | — |
| identity-and-assurance-information | STM-01-Q-005 Faithful assurance representation | STM-01-Q-005 (critical) | GATE-STM-ISSUE | — |
| access-material-uniqueness | STM-01-Q-006 Access material distinction | STM-01-Q-006 (critical) | GATE-STM-ISSUE | — |
| issuance-policies-and-constraints | STM-01-Q-007 Issuance constraints | STM-01-Q-007 (critical) | GATE-STM-ISSUE | — |
| access-representation-extensibility | STM-01-C-004 Supported representation extension<br>STM-01-Q-008 Extension boundary integrity | STM-01-Q-008 (critical) | GATE-STM-ISSUE | — |

## STM.02 Access Validation & Enforcement

| Topic | Direct criteria | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|
| access-material-resolution | STM-02-C-001 Supported validity decision<br>STM-02-Q-001 Unambiguous access resolution | STM-02-Q-001 (critical) | GATE-STM-VALIDITY | — |
| authenticity-and-integrity-validation | STM-02-Q-002 Authentic access validation | STM-02-Q-002 (critical) | GATE-STM-VALIDITY | — |
| issuer-and-trust-validation | STM-02-Q-003 Issuer trust enforcement | STM-02-Q-003 (critical) | GATE-STM-VALIDITY | — |
| intended-recipient-and-purpose-validation | STM-02-Q-004 Intended use enforcement | STM-02-Q-004 (critical) | GATE-STM-VALIDITY | — |
| temporal-validity-enforcement | STM-02-Q-005 Temporal validity enforcement | STM-02-Q-005 (critical) | GATE-STM-VALIDITY | — |
| subject-and-context-validation | STM-02-Q-006 Expected subject and context | STM-02-Q-006 (critical) | GATE-STM-VALIDITY | — |
| access-state-validation | STM-02-Q-007 Current access state enforcement | STM-02-Q-007 (critical) | GATE-STM-VALIDITY | — |
| validation-freshness-and-consistency | STM-02-Q-008 Fresh validation results | STM-02-Q-008 (critical) | GATE-STM-VALIDITY | — |
| validation-policy-configuration | STM-02-E-001 Inspect effective validation configuration | — | — | — |
| validation-failure-and-dependency-handling | STM-02-Q-009 Validation dependency failure | STM-02-Q-009 (critical) | GATE-STM-VALIDITY | — |
| validation-performance-and-efficiency | STM-02-Q-010 Validation service budget | — | — | — |

## STM.03 Access Continuity & Renewal

| Topic | Direct criteria | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|
| access-continuity | STM-03-C-001 Continuing access | — | — | — |
| absolute-lifetime-management | STM-03-Q-001 Absolute lifetime origin | STM-03-Q-001 (critical) | GATE-STM-CONTINUATION | — |
| inactivity-lifetime-management | STM-03-Q-002 Qualifying activity clock | STM-03-Q-002 (critical) | GATE-STM-CONTINUATION | — |
| access-renewal | STM-03-C-002 Renewal availability<br>STM-03-Q-003 Renewal eligibility<br>STM-03-Q-004 Renewed lineage binding | STM-03-Q-003 (critical), STM-03-Q-004 (critical) | GATE-STM-CONTINUATION | — |
| access-material-replacement | STM-03-Q-005 Predecessor validity | STM-03-Q-005 (critical) | GATE-STM-CONTINUATION | — |
| authentication-freshness-preservation | STM-03-Q-006 Authentication freshness during renewal | STM-03-Q-006 (critical) | GATE-STM-CONTINUATION | — |
| persistent-access | STM-03-C-003 Persistent continuity | — | — | — |
| concurrent-renewal-and-state-transitions | STM-03-Q-007 Concurrent renewal consistency | STM-03-Q-007 (critical) | GATE-STM-CONTINUATION | — |
| renewal-failure-and-recovery | STM-03-Q-008 Renewal recovery consistency<br>STM-03-E-001 Client renewal recovery | STM-03-Q-008 (critical) | GATE-STM-CONTINUATION | — |
| access-lifetime-and-renewal-policies | STM-03-E-002 Inspect effective lifetime policy | — | — | — |
| automated-access-continuation | STM-03-Q-009 Automatic continuation boundaries | STM-03-Q-009 (critical) | GATE-STM-CONTINUATION | — |

## STM.04 Access Termination & Invalidation

| Topic | Direct criteria | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|
| explicit-access-termination | STM-04-C-001 Explicit termination operation | — | — | — |
| automatic-access-termination | STM-04-Q-001 Automatic termination trigger | STM-04-Q-001 (critical) | GATE-STM-TERMINATION | — |
| administrative-access-invalidation | STM-04-Q-002 Administrative invalidation authority<br>STM-04-E-001 Administrative invalidation confirmation | STM-04-Q-002 (critical) | GATE-STM-TERMINATION | — |
| security-event-driven-invalidation | STM-04-Q-003 Security event dispatch | STM-04-Q-003 (critical) | GATE-STM-TERMINATION | — |
| targeted-and-aggregate-invalidation | STM-04-C-002 Invalidation target selection | — | — | — |
| invalidation-scope | STM-04-Q-004 Invalidation target accuracy | STM-04-Q-004 (critical) | GATE-STM-TERMINATION | — |
| invalidation-effectiveness-and-latency | STM-04-Q-005 Invalidation deadline<br>STM-04-E-002 Interpret termination effect | STM-04-Q-005 (critical) | GATE-STM-TERMINATION | — |
| related-access-material-invalidation | STM-04-Q-006 Related material invalidation | STM-04-Q-006 (critical) | GATE-STM-TERMINATION | REF-IETF-RFC7009 §2.1–2.2 |
| invalidation-propagation-and-consistency | STM-04-Q-007 Distributed invalidation convergence | STM-04-Q-007 (critical) | GATE-STM-TERMINATION | — |
| termination-and-renewal-interaction | STM-04-Q-008 Termination precedence | STM-04-Q-008 (critical) | GATE-STM-TERMINATION | — |
| termination-failure-and-recovery | STM-04-Q-009 Durable invalidation recovery | STM-04-Q-009 (critical) | GATE-STM-TERMINATION | — |

## STM.05 Session Context & Control

| Topic | Direct criteria | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|
| access-context-representation | STM-05-C-001 Consumer access context | — | — | — |
| client-and-application-association | STM-05-Q-001 Client association accuracy | STM-05-Q-001 (critical) | GATE-STM-ISSUE | — |
| device-association | STM-05-Q-002 Device association semantics | STM-05-Q-002 | — | — |
| context-binding-and-verification | STM-05-Q-003 Access context binding | STM-05-Q-003 (critical) | GATE-STM-VALIDITY | — |
| concurrent-access-management | STM-05-C-002 Concurrent access control operation | — | — | — |
| access-limits-and-admission-policies | STM-05-Q-004 Admission limit enforcement | STM-05-Q-004 | — | — |
| access-visibility-and-inventory | STM-05-Q-005 Access inventory accuracy | STM-05-Q-005 | — | — |
| subject-initiated-access-management | STM-05-E-001 Subject access management task | — | — | — |
| administrative-access-management | STM-05-Q-006 Administrative context authority | STM-05-Q-006 | — | — |
| session-activity-and-monitoring | STM-05-Q-007 Session activity semantics | — | — | — |
| context-change-handling | STM-05-Q-008 Required context change response | STM-05-Q-008 (critical) | GATE-STM-VALIDITY | — |

## STM.06 Session & Token Protection

| Topic | Direct criteria | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|
| access-material-generation | STM-06-Q-001 Unpredictable access references | STM-06-Q-001 (critical) | GATE-STM-VALIDITY | — |
| access-material-confidentiality | STM-06-Q-002 Confidential access representation | STM-06-Q-002 (critical) | GATE-STM-DISCLOSURE | — |
| access-material-integrity-protection | STM-06-Q-003 Integrity at material creation | STM-06-Q-003 (critical) | GATE-STM-VALIDITY | — |
| secure-access-material-transport | STM-06-Q-004 Transport protection of access material | STM-06-Q-004 (critical) | GATE-STM-DISCLOSURE | — |
| client-side-access-material-storage | STM-06-Q-005 Protection in client storage | STM-06-Q-005 (critical) | GATE-STM-DISCLOSURE | — |
| server-side-access-material-storage | STM-06-Q-006 Protection in server storage | STM-06-Q-006 (critical) | GATE-STM-DISCLOSURE | — |
| access-material-exposure-prevention | STM-06-Q-007 Material exposure at product outputs<br>STM-06-E-001 Safe access troubleshooting | STM-06-Q-007 (critical) | GATE-STM-DISCLOSURE | — |
| session-fixation-protection | STM-06-Q-008 Fixation resistance | STM-06-Q-008 (critical) | GATE-STM-ISSUE | — |
| session-hijacking-protection | STM-06-Q-009 Hijacked access detection | STM-06-Q-009 | — | — |
| replay-and-unauthorized-reuse-protection | STM-06-Q-010 Prohibited access material reuse | STM-06-Q-010 (critical) | GATE-STM-BOUNDARY | — |
| sender-constrained-access | STM-06-C-001 Sender constraint capability<br>STM-06-Q-011 Sender proof enforcement | STM-06-Q-011 (critical) | GATE-STM-BOUNDARY | REF-IETF-RFC9449 §4.3 and 7 |
| cross-site-request-protection | STM-06-Q-012 Cross-site access boundary | STM-06-Q-012 (critical) | GATE-STM-BOUNDARY | — |
| access-material-substitution-protection | STM-06-Q-013 Access material type separation | STM-06-Q-013 (critical) | GATE-STM-VALIDITY | REF-IETF-RFC8725 §3.12 |
| cryptographic-protection-and-key-transition | STM-06-Q-014 Access protection key transition | STM-06-Q-014 (critical) | GATE-STM-VALIDITY | — |
| compromise-containment-and-recovery | STM-06-Q-015 Compromised authority isolation | STM-06-Q-015 (critical) | GATE-STM-TERMINATION | — |

## Boundary and assessment decisions

| Boundary | Retained STM outcome |
|---|---|
| Identity | Bind access to the authoritative identity and principal. Identity owns identifier semantics, identity relationships and identity lifecycle. An identity state transition can supply input to STM invalidation. |
| Authentication | Consume authenticated outcomes and preserve their established subject, assurance and freshness. Authentication owns the evidence and fresh authentication decision, including step-up and reauthentication. |
| Authorization | Establish and validate the access context. Authorization owns resource permission and the decision to allow the particular action. |
| Protocols & Federation | Assess material and trust contracts retained in the access interface. Federation protocol message processing and protocol conformance remain in Protocols & Federation. |
| Infrastructure | Assess the lifecycle use of retained protection and key eligibility for access material. General randomness, cryptographic infrastructure and key operations remain in Infrastructure. |

The Identity gates cover prohibited identity lifecycle and attribution behavior at the Identity boundary. Authentication gates cover primary evidence, secrets and authentication assurance. The STM gates cover the distinct acts of establishing or accepting access, continuing access, terminating access, disclosing usable access material, and exercising access across a prohibited sender, reuse or ambient request boundary. A causal chain can inform multiple gate decisions. Record each gate's retained responsibility and prohibited consequence. Reuse the evidence for the same incident without duplicating a scored outcome.

Capability tests delivery of a required outcome. Quality tests the independently scoped guarantee. Experience tests an actor's ability to determine and act on the outcome through supported interfaces. Where a feature offers several equivalent representations, one representation can satisfy a required outcome. Established maturity covers routine correctness. Advanced maturity is used for independently scoped interleavings, distributed consistency, bounded performance, integration security or complex recovery. No distinct Emerging outcome was necessary to cover the current taxonomy. All taxonomy topics have a direct decision and none are deferred. Protocol-specific conformance and general infrastructure criteria remain in their respective future catalogs.

Apply effective obligations to real configurations, including defaults and supported overrides. Scope individual criteria to the property that can vary. Share evidence across configurations when equivalent for that property. A known minimum can be scored before further paths are verified. Record every remaining instance obligation and assess gate passage independently. A working delegated path requires evidence of the retained decision and actual integration; a hypothetical custom extension establishes no capability for a required deployment.

### Walkthrough across hypothetical products

| Model | Evidence and boundaries reviewed |
|---|---|
| Server-side session framework | Authoritative lookup and trusted state can establish the same authenticity outcome as protected self-contained material. Trace absolute and idle deadlines, the effective reference transition at establishment and ambient request handling where the client attaches authority. |
| Stateless signed-token library | A trusted validation decision can satisfy authenticity and temporal validity without a lookup or renewal feature. A consumer that needs claim confidentiality needs separate evidence of concealment. Local discard and expiry provide distinct guarantees from server-side withdrawal. |
| Opaque-token authentication service | Trace issuance and subject mapping to trusted state, then acceptance of the authoritative validation result. A contract with a finite validity period applies independently of refresh support. Observe whether cache lifetime meets a separately applicable commitment. |
| Hybrid access architecture | Assess retained material classes and validity paths as separate material instances when they differ for the outcome. Use the same criterion for both, including intended use and type separation. Trace replacement only where its semantics apply. |
| Managed identity platform | Version-pinned contracts, effective tenant settings, behavior records and scoped independent assurance can establish an anchor. Tenant boundaries and provider obligations must be confirmed. Inventory and administrative workflows are assessed at their supported interfaces. |
| Resource server with delegated validation | Responsibility for the final local validity decision remains when the provider supplies status. Trace trust and result association, whether an unavailable or stale result can be used, and any separately retained sender proof decision. |
| Distributed session management system | Required invalidation propagation and non-resurrection are independently assessable. Review validator placement, cache visibility, ordering and recovery. A successful single-node path establishes no cross-node guarantee. |

Source and contract traces ordinarily suffice for deterministic decisions with known effective selection and material adverse paths. Operational evidence may be expensive for the validation service budget (STM-02-Q-010), concurrent renewal (STM-03-Q-007), partial renewal (STM-03-Q-008), distributed invalidation (STM-04-Q-007), key transition (STM-06-Q-014) and compromise recovery (STM-06-Q-015). Prefer existing measurements, scoped assurance, lifecycle invariants or supported failure records, and investigate only gaps material to the conclusion. Independent reviewer calibration and live pilots remain open. These walkthroughs assign no real-product scores.

### Reference status

The IETF registry adds Candidate records for [RFC 8725 §3.12](https://www.rfc-editor.org/rfc/rfc8725#section-3.12), [RFC 9449 §§4.3 and 7](https://www.rfc-editor.org/rfc/rfc9449#section-4.3), and [RFC 7009 §§2.1–2.2](https://www.rfc-editor.org/rfc/rfc7009#section-2.1). Publication identity, status, version and cited sections were checked. ARS criterion mappings remain unverified pending formal review, along with errata, supersession and licensing. The final July 2025 [NIST SP 800-63B-4 §5](https://pages.nist.gov/800-63-4/sp800-63b/session/) provides contextual session binding and reauthentication guidance within its scope. ARS uses neither a universal NIST timeout nor protocol-specific token requirements. No external reference is adopted as a universal ARS obligation in these catalogs.
