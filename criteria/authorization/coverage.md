# Authorization Draft coverage

All 73 canonical topics have a direct coverage decision. Multiple entries under a topic distinguish outcomes that can be verified independently or evaluate a distinct dimension.

| Subdomain | Topics | Criteria | C / Q / E | Baseline / Established / Advanced / Emerging | Binary / Ternary / Ordinal | Security relevant | Critical |
|---|---:|---:|---|---|---|---:|---:|
| [AZN.01](access-control-models.yaml) | 12 | 13 | 6 / 6 / 1 | 8 / 4 / 1 / 0 | 13 / 0 / 0 | 6 | 3 |
| [AZN.02](policy-and-entitlement-management.yaml) | 13 | 18 | 5 / 10 / 3 | 3 / 14 / 1 / 0 | 17 / 1 / 0 | 7 | 3 |
| [AZN.03](access-decision-and-enforcement.yaml) | 16 | 23 | 3 / 18 / 2 | 10 / 11 / 2 / 0 | 22 / 0 / 1 | 15 | 14 |
| [AZN.04](delegation-and-privileged-access.yaml) | 11 | 13 | 1 / 11 / 1 | 1 / 11 / 1 / 0 | 13 / 0 / 0 | 10 | 10 |
| [AZN.05](contextual-authorization.yaml) | 10 | 12 | 2 / 9 / 1 | 1 / 10 / 1 / 0 | 12 / 0 / 0 | 8 | 4 |
| [AZN.06](continuous-access-evaluation.yaml) | 11 | 13 | 1 / 10 / 2 | 1 / 7 / 5 / 0 | 13 / 0 / 0 | 10 | 6 |
| **AZN** | 73 | 92 | 18 / 64 / 10 | 24 / 57 / 11 / 0 | 90 / 1 / 1 | 56 | 40 |

## AZN.01 Access Control Models

| Topic | Direct criteria | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|
| subject-and-principal-representation | AZN-01-Q-001 Decision principal association | AZN-01-Q-001 (critical) | GATE-AZN-DECISION, GATE-AZN-ENFORCEMENT | — |
| resource-and-action-representation | AZN-01-Q-002 Resource and action identity | AZN-01-Q-002 (critical) | GATE-AZN-DECISION, GATE-AZN-ENFORCEMENT | — |
| permission-and-entitlement-representation | AZN-01-C-001 Represent effective authority | — | — | — |
| reusable-permission-grouping | AZN-01-C-002 Reusable permission sets | — | — | — |
| attribute-based-access-requirements | AZN-01-C-003 Express attribute predicates | — | — | — |
| relationship-based-access-requirements | AZN-01-C-004 Express relationship restrictions | — | — | — |
| ownership-and-discretionary-access | AZN-01-Q-003 Ownership authority bounds | AZN-01-Q-003 | — | — |
| classification-and-mandatory-access | AZN-01-Q-004 Non-overridable classification | AZN-01-Q-004 (critical) | GATE-AZN-DECISION, GATE-AZN-ENFORCEMENT | — |
| hierarchical-and-inherited-access | AZN-01-Q-005 Bounded authority inheritance | AZN-01-Q-005 | — | — |
| resource-and-operation-granularity | AZN-01-C-005 Express scoped distinctions | — | — | — |
| access-rule-composition | AZN-01-Q-006 Rule combination semantics<br>AZN-01-E-001 Author a combined rule | AZN-01-Q-006 | — | — |
| access-model-extensibility | AZN-01-C-006 Supported rule extension | — | — | — |

## AZN.02 Policy & Entitlement Management

| Topic | Direct criteria | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|
| policy-definition-and-management | AZN-02-C-001 Policy operations<br>AZN-02-E-002 Confirm active policy | — | — | — |
| permission-and-entitlement-assignment | AZN-02-C-002 Entitlement assignment capability<br>AZN-02-Q-001 Grant authority enforcement | AZN-02-Q-001 (critical) | GATE-AZN-POLICY | — |
| permission-and-entitlement-removal | AZN-02-C-003 Entitlement removal capability<br>AZN-02-Q-002 Removal target integrity<br>AZN-02-E-003 Confirm entitlement changes | AZN-02-Q-002 | — | — |
| role-and-permission-group-management | AZN-02-Q-003 Permission group reference integrity | — | — | — |
| policy-composition-and-reuse | AZN-02-C-004 Policy unit reuse | — | — | — |
| policy-conflict-and-precedence-management | AZN-02-Q-004 Effective policy precedence | AZN-02-Q-004 | — | — |
| policy-validation-and-consistency | AZN-02-Q-005 Invalid policy admission | AZN-02-Q-005 | — | — |
| policy-change-and-version-management | AZN-02-Q-006 Effective policy version | AZN-02-Q-006 | — | — |
| effective-permission-inspection | AZN-02-Q-007 Inspection result accuracy<br>AZN-02-E-001 Trace effective permission origin | — | — | — |
| access-review-and-certification | AZN-02-C-005 Access review workflow | — | — | — |
| separation-of-duties | AZN-02-Q-008 Separation constraint enforcement | AZN-02-Q-008 (critical) | GATE-AZN-POLICY | — |
| policy-administration-and-governance | AZN-02-Q-009 Policy administration authority | AZN-02-Q-009 (critical) | GATE-AZN-POLICY | — |
| policy-and-entitlement-change-history | AZN-02-Q-010 Attributable authority changes | — | — | — |

## AZN.03 Access Decision & Enforcement

| Topic | Direct criteria | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|
| authorization-decision-evaluation | AZN-03-C-001 Decision production<br>AZN-03-Q-001 Permitted decision correctness<br>AZN-03-Q-002 Prohibited decision correctness | AZN-03-Q-002 (critical) | GATE-AZN-DECISION | — |
| authorization-decision-semantics | AZN-03-Q-003 Preserve decision semantics | AZN-03-Q-003 (critical) | GATE-AZN-DECISION, GATE-AZN-ENFORCEMENT | — |
| trusted-enforcement | AZN-03-C-002 Enforcement integration<br>AZN-03-C-003 Supported external decision consumption<br>AZN-03-Q-004 Decision-bound enforcement<br>AZN-03-Q-005 Trusted external decision binding<br>AZN-03-E-002 Interpret and integrate decision results | AZN-03-Q-004 (critical), AZN-03-Q-005 (critical) | GATE-AZN-ENFORCEMENT | — |
| enforcement-coverage | AZN-03-Q-006 Protected entry point coverage | AZN-03-Q-006 (critical) | GATE-AZN-ENFORCEMENT | — |
| function-and-operation-level-authorization | AZN-03-Q-007 Operation-specific restriction | AZN-03-Q-007 (critical) | GATE-AZN-DECISION, GATE-AZN-ENFORCEMENT | — |
| object-and-resource-level-authorization | AZN-03-Q-008 Object-specific restriction | AZN-03-Q-008 (critical) | GATE-AZN-DECISION, GATE-AZN-ENFORCEMENT | — |
| field-and-property-level-authorization | AZN-03-Q-009 Restricted property enforcement | AZN-03-Q-009 | — | — |
| collection-and-query-level-authorization | AZN-03-Q-010 Authorized result membership | AZN-03-Q-010 (critical) | GATE-AZN-ENFORCEMENT | — |
| subject-and-resource-isolation | AZN-03-Q-011 Cross-subject isolation | AZN-03-Q-011 (critical) | GATE-AZN-DECISION, GATE-AZN-ENFORCEMENT | — |
| tenant-boundary-enforcement | AZN-03-Q-012 Tenant authority isolation | AZN-03-Q-012 (critical) | GATE-AZN-DECISION, GATE-AZN-ENFORCEMENT | — |
| privilege-escalation-prevention | AZN-03-Q-013 Vertical authority boundaries | AZN-03-Q-013 (critical) | GATE-AZN-DECISION, GATE-AZN-ENFORCEMENT | — |
| authorization-bypass-prevention | AZN-03-Q-014 Indirect operation authority | AZN-03-Q-014 (critical) | GATE-AZN-ENFORCEMENT | — |
| decision-consistency-and-concurrency | AZN-03-Q-015 Check-to-effect consistency | AZN-03-Q-015 (critical) | GATE-AZN-ENFORCEMENT | — |
| authorization-failure-and-dependency-handling | AZN-03-Q-016 Unavailable authorization evidence | AZN-03-Q-016 (critical) | GATE-AZN-DECISION, GATE-AZN-ENFORCEMENT | — |
| decision-traceability-and-explainability | AZN-03-Q-017 Decision evidence association<br>AZN-03-E-001 Diagnose a denied operation | — | — | — |
| decision-performance-and-efficiency | AZN-03-Q-018 Authorization decision budget | — | — | — |

## AZN.04 Delegation & Privileged Access

| Topic | Direct criteria | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|
| delegated-access | AZN-04-C-001 Supported delegation<br>AZN-04-Q-001 Delegation authority | AZN-04-Q-001 (critical) | GATE-AZN-DELEGATION | — |
| delegation-scope-and-constraints | AZN-04-Q-002 Delegation scope preservation<br>AZN-04-E-001 Manage scoped delegation | AZN-04-Q-002 (critical) | GATE-AZN-DELEGATION | — |
| delegation-lifetime-and-termination | AZN-04-Q-003 End of delegated authority | AZN-04-Q-003 (critical) | GATE-AZN-DELEGATION | — |
| acting-on-behalf-of-another-subject | AZN-04-Q-004 Actor and represented subject distinction | AZN-04-Q-004 (critical) | GATE-AZN-DELEGATION | REF-IETF-RFC8693 §1.1 |
| impersonation-and-subject-substitution | AZN-04-Q-005 Authorized subject substitution | AZN-04-Q-005 (critical) | GATE-AZN-DELEGATION | — |
| privileged-access-management | AZN-04-Q-006 Privileged operation restrictions | AZN-04-Q-006 (critical) | GATE-AZN-ENFORCEMENT | — |
| temporary-and-just-in-time-privileges | AZN-04-Q-007 Temporary privilege deadline | AZN-04-Q-007 (critical) | GATE-AZN-DELEGATION | — |
| privilege-elevation-and-approval | AZN-04-Q-008 Elevation approval binding | AZN-04-Q-008 (critical) | GATE-AZN-DELEGATION | — |
| emergency-access | AZN-04-Q-009 Emergency authority bounds | AZN-04-Q-009 (critical) | GATE-AZN-DELEGATION | — |
| delegation-chain-and-authority-preservation | AZN-04-Q-010 Delegation chain constraints | AZN-04-Q-010 (critical) | GATE-AZN-DELEGATION | — |
| delegated-and-privileged-action-accountability | AZN-04-Q-011 Privileged action attribution | — | — | — |

## AZN.05 Contextual Authorization

| Topic | Direct criteria | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|
| subject-context | AZN-05-Q-001 Subject context association | AZN-05-Q-001 | — | — |
| resource-context | AZN-05-Q-002 Resource context association | — | — | — |
| action-and-transaction-context | AZN-05-Q-003 Transaction context integrity | AZN-05-Q-003 | — | — |
| environmental-and-temporal-conditions | AZN-05-Q-004 Environmental condition evaluation | AZN-05-Q-004 | — | — |
| device-and-client-security-context | AZN-05-Q-005 Device security evidence | AZN-05-Q-005 (critical) | GATE-AZN-DECISION | — |
| authentication-assurance-requirements | AZN-05-Q-006 Authorization assurance threshold | AZN-05-Q-006 (critical) | GATE-AZN-DECISION | — |
| risk-based-authorization | AZN-05-Q-007 Risk restriction evaluation | AZN-05-Q-007 | — | — |
| conditional-access-policies | AZN-05-C-001 Contextual rule capability | — | — | — |
| conditional-and-restricted-access-outcomes | AZN-05-Q-008 Conditional decision enforcement<br>AZN-05-E-001 Interpret conditional permission | AZN-05-Q-008 (critical) | GATE-AZN-ENFORCEMENT | — |
| context-signal-integrity-and-extensibility | AZN-05-Q-009 Context signal admissibility<br>AZN-05-C-002 Supported context integration | AZN-05-Q-009 (critical) | GATE-AZN-DECISION | — |

## AZN.06 Continuous Access Evaluation

| Topic | Direct criteria | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|
| authorization-reevaluation | AZN-06-C-001 Authorization reevaluation capability | — | — | — |
| policy-and-entitlement-change-detection | AZN-06-Q-001 Policy or grant state refresh<br>AZN-06-E-002 Inspect authority change status | AZN-06-Q-001 | — | — |
| subject-and-resource-state-change-handling | AZN-06-Q-002 Subject or resource change response | AZN-06-Q-002 | — | — |
| security-context-change-handling | AZN-06-Q-003 Context change reevaluation | AZN-06-Q-003 | — | — |
| security-event-driven-reevaluation | AZN-06-Q-004 Security event dispatch integrity | AZN-06-Q-004 | — | — |
| authorization-decision-freshness | AZN-06-Q-005 Decision age bound<br>AZN-06-E-001 Diagnose decision freshness | AZN-06-Q-005 (critical) | GATE-AZN-WITHDRAWAL | — |
| cached-decision-invalidation | AZN-06-Q-006 Affected cache invalidation | AZN-06-Q-006 (critical) | GATE-AZN-WITHDRAWAL | — |
| access-restriction-and-attenuation | AZN-06-Q-007 Effective permission reduction | AZN-06-Q-007 (critical) | GATE-AZN-WITHDRAWAL | — |
| ongoing-operation-and-connection-control | AZN-06-Q-008 Ongoing effect control | AZN-06-Q-008 (critical) | GATE-AZN-WITHDRAWAL | — |
| reevaluation-latency-and-propagation | AZN-06-Q-009 Bounded authority change propagation | AZN-06-Q-009 (critical) | GATE-AZN-WITHDRAWAL | — |
| reevaluation-failure-and-recovery | AZN-06-Q-010 Authority recovery integrity | AZN-06-Q-010 (critical) | GATE-AZN-WITHDRAWAL | — |


## Boundary and assessment decisions

| Boundary | Authorization outcome and evidence |
|---|---|
| Identity | Bind the authorization subject to its authoritative identity or explicit anonymous case. Identity owns representation, identity membership, and organizational identity boundaries. Authorization owns permission groups and whether the actual tenant-resource operation is permitted. |
| Authentication | Consume authoritative assurance and freshness as authorization inputs when independently required. Authentication owns production of those facts and authentication-time risk decisions. |
| Session & Token Management | Consume established access context and its validated associations. STM owns access material validity, renewal and invalidation. Authorization owns permission, conditional effects and withdrawal of specific authority while access can remain valid. |
| Protocols & Federation | Preserve effective delegated authority and actor/represented-subject semantics. Protocols & Federation owns standardized exchange, messages and conformance. |
| Infrastructure | Trace authorization-relevant records, inputs, caches and configuration to the authorization boundary. Infrastructure owns general security, cryptographic and operational services. |

Decision production, consumption and effect enforcement can be delivered by one component or by supported integrations. Evidence of an external decision provider cannot establish the product's local enforcement. A documented extension point demonstrates a supported integration boundary only for the extension outcomes it actually delivers. See the [delegated decision example](../../assessment/standard-assessment.md#delegated-authorization-decision-example).

Use required-capability facts for independently required features even when unavailable. Allocate responsibilities from supported contracts and independently scoped duties, and resolve scenario facts from the protected resources, operating obligations and actual models. Anonymous subjects and workloads are eligible subjects where policy permits. Evaluate independently required outcomes with code-defined, named-group, attribute, relationship, discretionary, mandatory, list, capability, claims and combined policies. Named mechanism counts confer no additional credit.

The five Draft gates distinguish administration changes, decisions, enforcement, delegated or elevated authority, and effective permission withdrawal. Existing Identity, Authentication and STM gates continue to cover their own security consequences. Evidence can support different conclusions along a causal chain. Score the represented scope, the authority decision, and the resulting protected effect only for their distinct properties.

Critical verification is assigned to 40 of 64 Quality criteria. Each critical criterion identifies the applicable security consequence. Other security-relevant requirements can contribute evidence where applicable. For example, a change dispatch path may provide evidence for the withdrawal gate, while independent enforcement evidence is still needed to establish that withdrawn authority is no longer exercised. Document a known aggregate even if critical verification or gate evidence remains incomplete.

Foundational decision and enforcement outcomes can often be determined by effective policy and source or integration inspection. Establish independent conditions first and trace only materially different configurations. Advanced criteria isolate the expensive outcomes. Examples include check-to-effect ordering (AZN-03-Q-015), performance (AZN-03-Q-018), chained authority (AZN-04-Q-010), cache invalidation (AZN-06-Q-006), distributed propagation (AZN-06-Q-009), and restoration from partial state (AZN-06-Q-010). Existing scoped records and sound implementation evidence may suffice. Target additional verification at material gaps. Experience criteria use structured actor walkthroughs from supported surfaces. Access administration uses a Ternary model for partial operation availability, and denial diagnostics uses an Ordinal model for four observable steps. Uncertainty remains unassigned.

All taxonomy topics receive direct coverage. No Emerging criterion is necessary to represent the current scope. Protocol conformance, general infrastructure and Product Assessment stay in their respective inventories.

### Semantic walkthroughs

| Hypothetical model | Evidence and boundary checked |
|---|---|
| Code-defined framework | Inspect deployed rules, defaults and entry points. A scoped code review or deployment path can implement required policy administration and change provenance without live editing. |
| Role-based identity platform | Trace effective permission group membership and actual protected operations. Evaluate identity group membership in Identity and grant constraints in Authorization. |
| Attribute-based engine | Trace authoritative attribute input through policy evaluation, including missing and conflicting context. Apply enforcement criteria only to retained effect duties. |
| Relationship-based service | Trace direction, resource scope and applicable traversal or cycle semantics. Relationship rules and equivalent tables are assessed under the same observable authority requirements. |
| Standalone decision provider | Evaluate decision semantics, prohibited decisions, scope and freshness. Resolve application enforcement as outside scope when the provider retains no enforcement role. |
| Application with delegated decisions | Verify the provider integration in scope, retained decision binding and final effect. The external provider's outcomes establish only the supported portion of the selected integration. |
| Multi-tenant authorization system | Trace tenant selection, resource association, scoped administration and filtering. Deployment isolation and logical enforcement can deliver equivalent affected-scope outcomes. |
| Privileged access platform | Trace the acting principal, permitted delegation and escalation limits separately. Review approval where independently required and verify effects of scoped expiry and withdrawal. |
| Distributed contextual platform | Verify effective signal trust, conditional effects, bounded freshness, propagation and recovery for the actual guarantees. Where per-request evaluation honors the same obligation, event orchestration is irrelevant. |

The review used synthetic cases and assigned no scores to a real product.

### Reference status

[RFC 8693 §1.1](https://www.rfc-editor.org/rfc/rfc8693.html#section-1.1) is a Candidate contextual mapping for the distinction between delegation and impersonation. Publication identity, version, status and the cited section were checked. Formal ARS mapping, errata, supersession and licensing review remain pending.

[NIST SP 800-162 §2.3, January 2014 with August 2019 updates](https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-162.pdf#page=18) provides contextual attribute-based access concepts. [NIST SP 800-207 §§2.1 and 3, August 2020](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf) provides background on contextual authorization and logical decision and enforcement roles. Both are final NIST publications reviewed for context. They are not formal criterion mappings. Scoped protocol provisions retain the applicability of their originating specifications.

### Four-domain pilot readiness

The four authored core domains contain 25 subdomains, 247 taxonomy topics and 331 Draft criteria. A Core Technical Assessment uses the existing scoped score and report requirements. Protocols & Federation, Infrastructure and Product Assessment are outside this scope. Report the scoped aggregate together with each domain and dimension score, qualification, counts, weighted, count-based and critical verification coverage, applicability resolution, bounds and independent gates. Use the normative hierarchy and effective weights for aggregate and component results.

Suggested calibration cases for independent pilots include source-based evidence equivalence for code-defined and externally managed policies, role and actor allocation across separately distributed components, sparse scorecard rows, gate passage versus critical verification coverage, and evidence proportionality for distributed withdrawal and races. At the AZN–STM boundary, verify that authoritative withdrawal of a permission, loss of access material validity and local effect enforcement are recorded as separate facts. At the Identity–AZN tenant boundary, share entity association evidence and record enforcement independently. External integration attestations and configuration coverage can limit independent verification in all four domains. A successful pilot establishes scoped results for its exact product and ARS revisions.
