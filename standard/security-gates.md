# Security Gates

## 1. Purpose

Security Gates establish independent security assessment outcomes for explicitly defined security conditions whose violation may materially affect the security suitability of an authentication or identity product.

Security Gates prevent numerical satisfaction results from concealing confirmed security failures or unresolved security-critical conditions.

Security Gates do not constitute an additional numerical assessment dimension.

## 2. Relationship to Numerical Assessment

Security Gates operate independently from numerical satisfaction aggregation.

A failed Security Gate MUST NOT introduce an arbitrary numerical score cap, multiplier, or additional numerical penalty.

A passed Security Gate MUST NOT introduce an additional numerical reward.

Security deficiencies MUST be reflected in applicable atomic criterion satisfaction results according to their defined assessment anchors.

Security Gate outcomes MUST NOT automatically assign or modify atomic criterion satisfaction scores.

Any apparent contradiction between Security Gate outcomes and related criterion satisfaction results MUST be investigated and resolved through the applicable evidence and criterion assessment requirements.

## 3. Gate Definitions

Each Security Gate MUST have a stable identifier and an explicitly defined security condition.

Gate definitions MUST identify:

- The security property or boundary being evaluated.
- The prohibited failure condition.
- Applicable responsibilities and assessment scope.
- Applicability requirements.
- Minimum evidence requirements.
- Relevant verification approaches.
- Related atomic criteria, where applicable.
- Security conclusion implications.

Gate definitions MUST be versioned and governed by the applicable standard version.

A reviewer MUST NOT arbitrarily introduce, remove, disable, or redefine a standard Security Gate.

Confirmed critical security findings outside the predefined gate catalog MUST remain independently reportable.

## 4. Gate Evaluation States

An individual Security Gate has one of the following states:

### Passed

The gate is applicable, and sufficient evidence establishes that its defined failure condition does not exist within the evaluated scope.

### Failed

The gate is applicable, and sufficient evidence establishes that its defined failure condition exists within the evaluated scope.

### Undetermined

Gate applicability or the defined failure condition cannot be sufficiently resolved.

### Not Applicable

The gate has been established as inapplicable to the evaluated scope.

Not Applicable MUST NOT be used as a substitute for unavailable evidence, insufficient verification, unsupported functionality, or unresolved responsibility.

## 5. Failure Condition Evaluation

A gate failure condition is evaluated using three logical states:

- True: The prohibited condition exists.
- False: The prohibited condition does not exist within the applicable evaluated scope.
- Unknown: The condition cannot be sufficiently resolved.

A True or False determination MUST be supported by sufficient evidence before it establishes a Failed or Passed gate outcome.

An applicable gate with an unresolved failure condition MUST remain Undetermined.

The absence of a reported security finding MUST NOT independently establish that a failure condition is False.

A related atomic criterion score MUST NOT independently establish a gate failure condition.

Gate evaluation MUST preserve the distinction between suspected security deficiencies, confirmed security deficiencies, and insufficient evidence.

## 6. Outcome-Based Evaluation

Security Gates MUST evaluate defined security properties and failure conditions rather than preferred implementation mechanisms.

Different implementation approaches MAY satisfy the same Security Gate when sufficient evidence demonstrates the required security outcome under the applicable threat model and operating conditions.

The use of a standardized, established, proprietary, alternative, or emerging mechanism MUST NOT independently determine gate status.

Technology neutrality MUST NOT exempt an implementation from applicable security requirements.

Security Gate evaluation MUST preserve applicable normative requirements when protocol or standards conformance is claimed.

## 7. Reviewer Independence

Security Gate evaluation requirements MUST remain consistent across review depths and reviewer types.

Reviewer confidence, model capability, reasoning effort, agent count, product reputation, and external certification MUST NOT independently establish gate passage or failure.

Independent assessments MAY provide relevant evidence when their scope, version, findings, and limitations are applicable to the evaluated product.

## 8. Gate Status Changes

Security Gate outcomes MUST be recalculated when relevant evidence, applicability decisions, product behavior, evaluated configurations, or governing gate definitions change.

A remediation claim MUST NOT independently establish that a previously failed Security Gate has passed.

Verified remediation MAY establish a new Passed outcome when the applicable failure condition has been sufficiently resolved.

Invalidated evidence MUST NOT be interpreted as verified remediation.

Historical gate outcomes and their associated evidence MUST remain traceable.

## 9. Security Conclusion Boundaries

A confirmed failed Security Gate MUST prevent an unqualified favorable security conclusion within the affected assessment scope.

An unresolved applicable or potentially applicable Security Gate MUST prevent an unqualified favorable security conclusion until its relevant uncertainty has been resolved.

A Passed Security Gate MUST NOT independently establish complete product security, regulatory compliance, security certification, or unconditional production readiness.

Numerical publication status and Security Gate status MUST remain independently reportable.

## 10. Gate Applicability

Security Gate applicability MUST be determined using the governing ARS applicability model.

Security Gates MUST NOT introduce an independent applicability expression language or alternative logical evaluation rules.

Gate applicability MUST be established independently from satisfaction scores, anticipated security findings, and desired assessment outcomes.

Applicability decisions MUST consider the applicable responsibilities, implemented mechanisms, conformance requirements, assessment scope, operational contexts, and configuration conditions defined by the gate.

The absence of a required security control MUST NOT establish gate inapplicability when the corresponding security responsibility remains applicable.

An applicable gate MAY remain Undetermined when a required control is absent but the defined failure condition has not been sufficiently established.

Missing optional functionality MAY establish inapplicability for implementation-specific gates when the absence of the functionality and its associated responsibility has been sufficiently established.

Unresolved applicability MUST NOT be interpreted as Not Applicable.

## 11. Security Responsibility Allocation

Security responsibility MUST be distinguished from implementation location and enforcement location.

A product MAY implement security operations natively, through integrated components, through extensions, or through delegated services.

The use of an external component MUST NOT independently establish the absence of security responsibility.

Gate applicability MUST reflect the actual allocation of responsibilities within the evaluated scope.

A product that delegates a security operation MUST remain subject to applicable retained responsibilities, including:

- Establishing appropriate trust relationships.
- Securely configuring delegated operations.
- Protecting relevant requests and responses.
- Correctly interpreting security decisions.
- Enforcing applicable security outcomes.
- Handling unavailable, invalid, or conflicting external results.
- Maintaining applicable security boundaries during failure conditions.

These responsibilities apply only where relevant to the evaluated product and gate definition.

An external component MUST NOT receive independent implementation credit within a component-level assessment solely because the evaluated product depends on it.

Delegated responsibilities MAY be evaluated within an integrated system assessment when the responsible components and their interactions are included in the established scope.

## 12. Component and System Assessment Boundaries

Gate applicability and gate outcomes MUST be determined for identifiable evaluation instances.

Component-level and integrated system-level responsibilities MUST be established independently.

A gate that is Not Applicable to an individual component MAY remain applicable to the integrated system.

A Passed component-level gate MUST NOT automatically establish a Passed integrated system-level gate.

Integrated system assessment MUST consider relevant interactions, trust boundaries, responsibility transitions, enforcement behavior, and failure conditions.

A security failure observed at an integrated system boundary MUST remain independently reportable even when individual components satisfy their respective local requirements.

Findings MUST be attributed to the responsible component, interaction, configuration, or system boundary to the extent supported by available evidence.

## 13. Mechanism and Conformance Applicability

Outcome-based Security Gates MUST remain independent from preferred implementation mechanisms.

Mechanism-specific Security Gates MUST apply when their defined mechanism applicability conditions are satisfied.

The verified absence of a mechanism MAY establish inapplicability for a mechanism-specific gate.

Such inapplicability MUST NOT automatically extend to outcome-based gates evaluating the corresponding security property.

Protocol-specific gates MUST apply when their defined protocol role, implementation, or conformance claim conditions are satisfied.

Applicable mandatory protocol security requirements MUST NOT be excluded solely because the evaluated product does not explicitly claim conformance.

An alternative mechanism MUST NOT be subjected to unrelated protocol-specific requirements solely because it provides a similar functional outcome.

A claimed protocol conformance role MUST remain subject to its applicable conformance requirements.

## 14. Configuration-Specific Gate Applicability

Gate applicability MUST be evaluated against the effective configuration of the relevant evaluation instance.

Configuration labels MUST NOT independently establish gate applicability or inapplicability.

Default, recommended production, supported alternative, development, test, experimental, legacy, explicitly insecure, custom, and externally managed configurations MUST be evaluated according to their established scope and applicable responsibilities.

An explicitly insecure configuration MUST NOT automatically receive an exemption from an otherwise applicable Security Gate.

A configuration MAY be excluded when its exclusion is independently justified by the governing assessment scope and applicability requirements.

Configuration exclusions MUST be traceable and MUST NOT conceal security deficiencies within the included scope.

Evidence and gate outcomes from one configuration MUST NOT automatically establish equivalent outcomes in another configuration.

## 15. Applicability Decisions and Traceability

Each gate applicability decision MUST remain traceable to:

- The gate identifier and definition version.
- The evaluation instance and assessment scope.
- The governing applicability expression.
- Relevant responsibility and applicability facts.
- Supporting evidence.
- The resolved applicability outcome.
- Unresolved conditions and limitations.
- The rationale for any exclusion.

The absence of source access, verification access, or sufficient evidence MUST NOT independently establish gate inapplicability.

A reviewer MUST NOT exclude a gate because its evaluation is difficult, because its failure is anticipated, or because its inclusion would affect a favorable security conclusion.

Changes to gate applicability MUST remain traceable.

A change in assessment scope MUST NOT be represented as remediation of a previously confirmed security failure.

Historical security findings and gate outcomes MUST retain their original product version, configuration, scope, and evidence context.

## 16. Security Gate Evidence

Security Gate evidence MUST follow the governing ARS evidence specification.

Gate definitions MUST establish minimum evidence requirements appropriate to their security properties, failure conditions, applicable threat models, and assessment scopes.

Evidence sufficiency MUST be evaluated against the specific determination being made.

Evidence sufficient to establish the existence of a prohibited security condition MUST NOT automatically be considered sufficient to establish its absence.

A Security Gate MUST NOT require a particular verification technique when an alternative permitted evidence path sufficiently establishes the same security property.

Implementation analysis, behavioral verification, formal analysis, configuration analysis, independent assessments, and other applicable verification approaches MAY establish gate outcomes when their evidence is sufficient.

A static trace MAY establish passage or failure when it meets the applicable gate requirements.
For passage, cover the material retained paths in the effective scope. For failure, establish the
defined condition and any required consequence in an applicable path, as specified by the gate.
Record the gate-specific conclusion and obligations when reusing a criterion's flow evidence.
Passing tests and high criterion scores do not establish passage by themselves. Missing tests and
unassigned unrelated criterion scores do not establish failure. Keep the outcome Undetermined when
applicable gate evidence does not establish either determination.

The execution of a working exploit MUST NOT be universally required to establish a security failure.

The existence of source code, documentation, test artifacts, certifications, or verification tools MUST NOT independently establish evidence sufficiency.

Apply the same product, authority, and responsibility boundaries as the criterion assessment. With delegated functionality, verify retained trust establishment, validation, enforcement, and failure behavior under the relevant configuration. Where an effective runtime condition is material and inspection or equivalent evidence cannot establish it, keep the gate Undetermined unless a failure is independently established. A provisional, qualified, or complete numerical result may coexist with a Failed or Undetermined gate and must report that outcome independently.

## 17. Asymmetric Verification Requirements

A sufficiently verified counterexample MAY establish a Failed Security Gate when it demonstrates the gate's defined failure condition within the applicable evaluated scope.

A confirmed counterexample MUST NOT be dismissed solely because other observations demonstrate successful or secure behavior.

Incomplete verification of the broader applicable scope MUST NOT invalidate an independently established security failure.

A Passed Security Gate requires sufficient evidence that the defined failure condition is absent within the applicable verification scope.

The absence of reported vulnerabilities, unsuccessful attempts to identify vulnerabilities, or successful execution of unrelated tests MUST NOT independently establish gate passage.

The required verification scope MUST be proportionate to the gate definition, applicable threat model, relevant implementation paths, and operating conditions.

Security Gate passage represents an evidence-based determination within the evaluated scope rather than proof of absolute security.

## 18. Evidence Compatibility and Reuse

Evidence MUST be associated with its applicable product version, implementation, configuration, component, assessment scope, and relevant operating conditions.

Evidence from another product version, configuration, or assessment scope MUST NOT automatically establish a current gate outcome.

Evidence MAY be reused when its continued relevance and compatibility have been sufficiently established.

Evidence reuse MUST consider changes to relevant implementation paths, dependencies, configuration, trust relationships, operational assumptions, and governing security requirements.

Version similarity or the absence of an explicitly documented security change MUST NOT independently establish evidence compatibility.

Historical security findings MUST remain traceable even when they no longer establish the current gate outcome.

Evidence exclusions and reuse decisions MUST be justified and recorded.

## 19. Conflicting and Complementary Evidence

Evidence conflicts MUST be evaluated according to their relevance, scope, directness, integrity, compatibility, and effect on the security determination.

Observations of different behavior under different operating conditions MUST NOT automatically be classified as contradictory evidence.

Successful behavior under normal conditions MUST NOT invalidate a verified security violation under exceptional, lifecycle, concurrent, or failure conditions.

An unresolved material contradiction that prevents sufficient determination of the failure condition MUST result in an Undetermined gate outcome.

An independently established counterexample MUST remain sufficient to establish failure when other observations do not invalidate its applicability or validity.

Evidence conflicts MUST NOT be resolved solely through source count, reviewer count, majority agreement, publication date, or reviewer confidence.

Complementary evidence MAY jointly establish sufficiency when the combined evidence satisfies the applicable verification requirements.

Duplicated evidence MUST NOT be treated as independent corroboration.

Repeated verification passes by the same reviewer MUST NOT be represented as independent reviewer verification.

Independent verification MAY strengthen evidence but MUST NOT independently establish sufficiency or introduce numerical assessment bonuses.

## 20. Lifecycle, Concurrency, and Failure Conditions

Security Gate verification MUST consider applicable lifecycle transitions, concurrent operations, exceptional conditions, and dependency failures when they may affect the defined security property.

Successful steady-state behavior MUST NOT independently establish lifecycle integrity.

Successful sequential behavior MUST NOT independently establish concurrency safety when concurrent operations are relevant to the gate.

Verification of normal operation MUST NOT independently establish secure failure handling.

Relevant security properties MAY be established through sufficient implementation analysis, formal analysis, behavioral verification, or other permitted evidence paths.

A specific concurrency control, persistence mechanism, transaction model, or deployment architecture MUST NOT be universally required unless established by an applicable normative requirement.

Availability failures and security boundary violations MUST remain distinguishable.

A failure that preserves the applicable security boundary MUST NOT independently establish failure of a gate concerned exclusively with that boundary.

Related availability or reliability deficiencies MUST remain independently reportable.

## 21. Remediation Verification

A remediation claim MUST NOT independently invalidate applicable evidence of a confirmed security failure.

A previously established Failed outcome MUST remain Failed while sufficient evidence of the prohibited condition remains applicable.

When previous failure evidence is no longer compatible with the current evaluated scope, the current gate outcome MUST be determined using applicable current evidence.

The absence of compatible current evidence MUST NOT be represented as verified remediation.

Verification that a specific counterexample has been corrected MAY establish remediation of the corresponding finding.

Remediation of an individual finding MUST NOT automatically establish passage of the associated Security Gate.

A Passed outcome following remediation requires sufficient evidence satisfying the applicable gate verification requirements.

Remediation records MUST preserve the relationship between the original finding, affected versions and configurations, corrective changes, verification evidence, and resulting gate outcomes.

## 22. Security Gate Aggregation

Security Gate aggregation MUST operate independently from numerical satisfaction aggregation.

Security Gate outcomes MUST NOT be averaged, weighted, or converted into numerical satisfaction values for aggregation purposes.

Aggregate Security Gate status MUST be determined using the following precedence:

1. **Failed:** At least one valid included gate instance has a Failed outcome.
2. **Undetermined:** No included gate instance has a Failed outcome, but at least one included gate instance remains Undetermined, a required evaluation result is missing, or the candidate gate scope remains unresolved.
3. **Passed:** The candidate gate scope is resolved, at least one included gate instance has a Passed outcome, and all other included gate instances are Passed or Not Applicable.
4. **Not Applicable:** The candidate gate scope is resolved and no applicable gate instances remain.

A confirmed gate failure MUST NOT be compensated for by successful outcomes of other gates.

An unresolved gate MUST NOT be compensated for by successful outcomes of other gates.

Not Applicable outcomes MUST NOT be treated as successful security verification.

An empty candidate gate inventory MUST NOT establish aggregate passage.

## 23. Candidate Gate Inventory

The candidate gate inventory MUST be established using the governing gate catalog, applicable assessment scope, and ARS applicability requirements.

Candidate selection MUST remain independent from observed gate outcomes.

The candidate inventory MUST include applicable and potentially applicable gate instances until their applicability has been sufficiently resolved.

A missing gate evaluation result MUST remain identifiable as an unresolved evaluation requirement.

Missing evaluation results MUST NOT be silently excluded from aggregation.

Aggregate passage and aggregate inapplicability require sufficient resolution of the candidate gate inventory.

Incomplete candidate inventory resolution MUST NOT invalidate an independently established gate failure.

An observed security failure outside the established candidate inventory MUST remain reportable and MUST trigger appropriate scope reconciliation or independent finding evaluation.

## 24. Gate Evaluation Instance Identity

Each Security Gate evaluation instance MUST have a stable identity within the assessment.

Evaluation instance identity MUST distinguish:

- The gate definition identifier.
- The applicable gate definition revision.
- The evaluation scope.
- The relevant component, configuration, or operational context represented by that scope.

The same gate definition MAY be evaluated independently across multiple distinct scopes.

Multiple verification activities for the same gate evaluation instance MUST NOT create duplicate gate evaluation instances.

Multiple configuration labels associated with the same effective evaluation scope MUST NOT create duplicate gate evaluation instances.

Duplicate instance identities and conflicting duplicate result records MUST be rejected or reconciled before aggregation.

## 25. Configuration and Mode Aggregation

Security Gate outcomes MUST remain independently identifiable for each applicable configuration, authentication mode, deployment model, and operational context included in the assessment.

Aggregate Security Gate status MUST include all relevant gate evaluation instances within the established aggregate scope.

A Passed outcome in one configuration MUST NOT compensate for a Failed or Undetermined outcome in another included configuration.

A Failed outcome in one configuration MUST NOT automatically modify independently established outcomes in other configurations.

Default configurations, recommended production configurations, supported alternatives, and other included configurations MUST retain their respective gate outcomes.

A secure recommended production configuration MUST NOT conceal a confirmed security failure in an included default configuration.

Configuration exclusions MUST be independently justified and traceable.

An excluded configuration MUST NOT be represented as having passed its Security Gates.

A configuration-specific Passed outcome MUST NOT be represented as an unrestricted product-wide security determination.

## 26. Component and System Aggregation

Component-level and integrated system-level gate outcomes MUST remain independently traceable.

Component-level passage MUST NOT replace required integrated system verification.

An integrated system-level failure MUST remain reportable even when individual component-level gates have passed.

An included component-level failure MUST remain visible when aggregating a scope that includes the affected component-level responsibility.

A component-level finding outside the established integrated system scope MUST NOT automatically determine the integrated system gate outcome.

However, an external or excluded component finding MUST be considered when determining whether it affects the security properties, assumptions, or dependencies of the included system.

Hierarchical aggregation MAY be used to organize results across components, configurations, modes, domains, or other established assessment scopes.

Hierarchical and flat aggregation MUST produce equivalent aggregate outcomes when they represent equivalent gate instances, scope completeness, and applicability decisions.

## 27. Preservation of Individual Results

Aggregate Security Gate status MUST NOT replace individual gate outcomes.

Failed, Passed, Undetermined, and Not Applicable outcomes MUST remain independently identifiable.

The existence of a Failed gate MUST NOT terminate required evaluation of other gate instances.

All confirmed failures and unresolved gate conditions MUST remain traceable.

Multiple gate failures associated with the same underlying security finding MUST retain their individual gate outcomes without duplicating the underlying finding record.

Multiple distinct findings associated with the same gate MUST remain independently traceable.

Aggregate failure MUST NOT imply that every included gate or configuration has failed.

Aggregate passage MUST NOT imply that excluded configurations or unevaluated external components have passed.

## 28. Aggregation Validation

All included gate result records MUST be validated before an aggregate outcome is assigned.

Aggregation MUST NOT conceal invalid records through short-circuit evaluation.

Unsupported status values, duplicate evaluation instances, unresolved result references, unauthorized scope exclusions, and inconsistent declared aggregate outcomes MUST be rejected or corrected.

Validation failures MUST NOT erase independently observed security findings.

Aggregate outcomes MUST be reproducible from the validated candidate inventory, individual gate results, scope definitions, and governing aggregation rules.

Aggregate Security Gate status MUST NOT automatically modify numerical satisfaction scores, numerical publication status, or individual gate outcomes.

## 29. Security Conclusions

A Security Conclusion represents an evidence-based determination of security within an established assessment scope.

Security Conclusions MUST remain distinct from:

- Numerical satisfaction scores.
- Numerical publication status.
- Aggregate Security Gate status.
- Standards conformance determinations.
- Scenario suitability determinations.
- External certification status.

ARS defines four Security Conclusion outcomes:

| Outcome | Definition |
|---|---|
| Favorable | Sufficient evidence supports a favorable security determination within the evaluated scope. |
| Adverse | An applicable Security Gate has failed or a critical security violation has been sufficiently established. |
| Undetermined | Available evidence does not support a sufficient favorable or adverse determination. |
| Not Assessed | Security assessment has not been performed for the relevant scope. |

An Adverse conclusion MUST take precedence over unresolved security conditions when a relevant security failure has been sufficiently established.

A Favorable conclusion requires sufficient verification of the applicable security requirements and the absence of unresolved material security conditions.

Aggregate Security Gate passage MUST NOT independently establish a Favorable conclusion.

Aggregate Security Gate inapplicability MUST NOT independently establish a Favorable conclusion.

A Favorable conclusion MAY be established when no Security Gates apply, provided that sufficient independent verification of the applicable security properties has been performed.

An Undetermined conclusion MUST NOT be represented as a confirmed security failure.

A Not Assessed conclusion MUST NOT be represented as favorable or adverse.

## 30. Critical Findings Outside the Gate Catalog

The Security Gate catalog MUST NOT be interpreted as an exhaustive enumeration of possible critical security violations.

A sufficiently established critical security violation MUST prevent a Favorable conclusion even when no existing Security Gate explicitly captures the violation.

Such findings MUST include:

- The affected security property.
- The violated security boundary or invariant.
- The affected product version and evaluation scope.
- Relevant threat assumptions and operating conditions.
- Supporting evidence.
- The rationale supporting the criticality determination.
- Known limitations and unresolved conditions.

Criticality MUST NOT be established solely through a low satisfaction score, reviewer preference, unsupported severity assertion, or the absence of a preferred implementation mechanism.

A finding outside the gate catalog MUST NOT cause a reviewer to invent a gate identifier or modify an existing gate definition.

The original aggregate Security Gate status MUST remain independently reportable.

Potential gaps in the gate catalog MAY be recorded as proposals for future standard development.

## 31. Numerical Assessment Independence

Security Conclusions MUST NOT automatically modify numerical satisfaction scores.

An Adverse conclusion MUST NOT introduce an arbitrary numerical score cap, multiplier, deduction, or replacement score.

A Favorable conclusion MUST NOT introduce a numerical bonus.

Security deficiencies MUST affect numerical scores only through applicable atomic criteria and their established scoring anchors.

Numerical publication status MUST continue to reflect the governing numerical assessment and evidence requirements.

A Qualified or Complete numerical assessment MAY coexist with an Adverse Security Conclusion.

A Provisional numerical assessment MAY contain sufficiently established security findings or scoped Security Conclusions.

Numerical assessment unavailability MUST NOT prevent reporting an independently established security violation.

Reports MUST present numerical assessment results and Security Conclusions without allowing either to conceal the other.

## 32. Production and Scenario Suitability

Security Conclusions MUST NOT independently establish production suitability.

Production suitability MUST be evaluated against an explicitly defined scenario, operational context, applicable requirements, and assessment scope.

A Favorable Security Conclusion is not sufficient to establish that a product satisfies the functional, operational, regulatory, performance, reliability, or other requirements of a particular production environment.

A confirmed security violation that affects a mandatory security requirement of a scenario MUST prevent a Suitable determination for that scenario.

Unresolved mandatory security requirements MUST prevent an unqualified Suitable determination.

A remediation promise, roadmap commitment, or unverified configuration change MUST NOT establish current suitability.

A scenario-specific suitability determination MUST NOT be generalized to unrelated scenarios.

Detailed scenario suitability rules are governed by the ARS scenario assessment specification.

## 33. Scope-Specific Security Reporting

Security Conclusions MUST identify their evaluated scope.

Relevant scope information includes:

- Product and product version.
- Evaluated components and integrated systems.
- Authentication modes and supported configurations.
- Deployment models and operational contexts.
- Applicable responsibilities.
- Verification limitations and exclusions.

A Favorable conclusion for one scope MUST NOT automatically establish a Favorable conclusion for another scope.

An Adverse conclusion for one scope MUST NOT automatically establish an Adverse conclusion for another scope.

Findings outside the immediate scope MUST be considered when they may affect the security assumptions, dependencies, or guarantees of the evaluated scope.

Known material security deficiencies in default or otherwise relevant configurations MUST NOT be concealed by presenting only a favorable alternative configuration.

A scope-specific conclusion MUST NOT be presented as an unrestricted product-wide conclusion.

## 34. Security Claims and Interpretation

ARS Security Conclusions MUST remain proportionate to their supporting evidence.

A Favorable conclusion MUST NOT be represented as:

- Proof of absolute security.
- Proof that no vulnerabilities exist.
- A guarantee of future security.
- Universal production readiness.
- Universal standards conformance.
- Regulatory compliance certification.
- Independent security certification.

A reviewer MAY state that sufficient evidence supports a favorable security determination within the explicitly evaluated scope.

Such statements MUST preserve relevant limitations, assumptions, exclusions, and material findings.

External certifications and independent assurance results MUST retain their original scope, issuing authority, applicable version, and validity conditions.

ARS assessment MUST NOT be represented as an external certification or assurance process that was not performed.

The absence of reported vulnerabilities MUST NOT independently establish a Favorable conclusion.

## 35. Historical Findings and Remediation

Historical security findings MUST remain distinguishable from current security deficiencies.

A previously confirmed security violation MUST NOT automatically establish an Adverse conclusion for a different product version or evaluation scope.

Current Security Conclusions MUST reflect compatible and sufficiently established evidence.

Verified remediation MAY support a revised Security Conclusion when the applicable verification requirements have been satisfied.

Remediation of an individual finding MUST NOT automatically establish a Favorable conclusion for the entire assessment scope.

Changes in assessment scope MUST NOT be represented as remediation.

Responsible vulnerability disclosure and transparent remediation history MUST NOT independently reduce a current Security Conclusion.

Historical findings, corrective changes, verification evidence, and resulting conclusions MUST remain traceable.

## 36. Security Conclusion Validation

Security Conclusions MUST be reproducible from valid assessment records and the governing conclusion rules.

Validation MUST identify:

- Unsupported Security Conclusion values.
- Inconsistent gate aggregation results.
- Unsupported favorable or adverse declarations.
- Incompatible assessment scopes.
- Contradictory assessment execution states.
- Unsupported production suitability claims.
- Unsupported certification or conformance claims.
- Concealed material findings or limitations.

A declared Security Conclusion MUST NOT override the conclusion established by the governing assessment rules.

Invalid reporting records MUST NOT erase independently established security findings.

Where reporting validation fails, the invalid report MUST be corrected before it is represented as a conforming ARS assessment.

## 37. Specification Status

This document defines the foundational ARS Security Gate methodology, including:

- Gate definitions and evaluation outcomes.
- Applicability and responsibility allocation.
- Evidence sufficiency and asymmetric verification requirements.
- Configuration and evaluation instance boundaries.
- Gate aggregation and candidate inventory completeness.
- Security Conclusions.
- Numerical assessment independence.
- Scope-specific security reporting.
- Production suitability boundaries.
- Remediation and historical finding preservation.

The Security Gate catalog, machine-readable schemas, assessment record formats, and executable validation implementations are defined separately.

This specification remains a draft until its normative requirements, reference test vectors, catalog dependencies, and validation requirements have been reviewed and approved.