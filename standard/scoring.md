# Scoring and Aggregation Methodology

| Property | Value |
|---|---|
| Specification | Scoring and Aggregation Methodology |
| Status | Draft |

## 1. Purpose

This document defines the scoring, weighting, aggregation, uncertainty, comparison, and result publication methodology used by the Auth Review Standard (ARS).

The methodology converts evidence-supported criterion evaluations into interpretable numerical results while preserving assessment scope, evidence limitations, security findings, and product characteristics.

ARS scoring must remain independent of product ownership, implementation preferences, reviewer familiarity, commercial interests, and assessment execution methods.

Numerical results must support informed product evaluation rather than replace technical judgment, security analysis, or use-case-specific suitability assessment.

## 2. Fundamental Principles

### 2.1. Evidence-Based Scoring

Every assigned criterion score must be supported by sufficient evidence according to the applicable criterion definition and evidence methodology.

A numerical score must not be assigned solely on the basis of reviewer opinion, product reputation, documented claims, or unsupported assumptions.

### 2.2. Outcome-Based Scoring

Scoring must primarily evaluate demonstrated outcomes and required properties.

Different implementation mechanisms must receive equivalent scores where they demonstrably satisfy the same criterion to the same extent under equivalent requirements and operating conditions.

Implementation popularity, architectural complexity, novelty, and mechanism count must not independently establish higher or lower scores.

### 2.3. Dimension Independence

Capability, Quality, and Experience must remain independently interpretable.

The absence of an applicable capability must affect the corresponding Capability result.

It must not automatically reduce Quality or Experience scores unless independently applicable requirements are not satisfied.

The existence of a capability must not establish its implementation quality or usability.

A missing security control must affect the applicable Quality result regardless of whether the product exposes that control as a separately identifiable feature.

### 2.4. Applicability Independence

Criterion applicability must be determined according to predefined applicability rules.

Applicability must not depend on the score that the evaluated product would receive.

Unsupported applicable capabilities must not be excluded from scoring.

### 2.5. Evidence and Score Independence

Evidence sufficiency, verification coverage, and assessment confidence describe the reliability and completeness of the assessment.

They must not be treated as direct measurements of product quality.

Insufficient evidence must not automatically produce a zero score or a maximum score.

### 2.6. Security Non-Compensation

A favorable numerical result must not conceal a demonstrated violation of a critical security requirement.

Security gates and material security findings must remain independently visible.

A high score in one evaluation area must not establish that a security deficiency in another area is acceptable.

### 2.7. Reproducible Aggregation

Numerical aggregation must be deterministic given the same:

- Criterion definitions.
- Criterion evaluation records.
- Applicability outcomes.
- Criterion scores.
- Weighting configuration.
- Assessment scope.
- Standard version.
- Aggregation rules.

The aggregation process must not depend on additional subjective reviewer adjustments.

### 2.8. Scope Transparency

Every numerical result must identify the scope to which it applies.

A result must not imply broader capability, quality, experience, security, or operational suitability than the evaluated scope establishes.

## 3. Scoring Model

ARS produces multiple complementary assessment results.

| Result | Purpose |
|---|---|
| Capability Score | Measures satisfaction of applicable capability requirements |
| Quality Score | Measures satisfaction of applicable quality requirements |
| Experience Score | Measures satisfaction of applicable experience requirements |
| Domain Score | Aggregates applicable dimensions within a technical domain |
| Technical Score | Aggregates the technical domain assessment |
| Product Assessment Score | Measures applicable product-wide assessment requirements |
| Overall Score | Combines Technical and Product Assessment results |
| Profile Capability Score | Measures capability satisfaction within a defined responsibility scope |
| Broad Capability Coverage | Measures capability breadth against a predefined reference catalog |
| Verification Coverage | Measures the extent of sufficiently verified requirements |
| Score Uncertainty Range | Represents unresolved numerical outcomes |
| Security Gate Status | Identifies satisfaction of applicable critical security requirements |

These results must remain distinguishable.

An Overall Score must not replace the underlying dimension, domain, coverage, uncertainty, and security results.

## 4. Atomic Criterion Scoring

### 4.1. Scoring Scale

ARS uses an initial discrete scoring scale from 0 to 4.

| Score | Level | General Interpretation |
|---:|---|---|
| 0 | Not Satisfied | The applicable requirement is not satisfied |
| 1 | Limited | A limited portion of the requirement is satisfied |
| 2 | Partial | The requirement is partially satisfied with material deficiencies |
| 3 | Substantial | The requirement is substantially satisfied with limited deficiencies |
| 4 | Fully Satisfied | The defined requirement is fully satisfied |

These descriptions establish the general meaning of the scale.

They must not replace criterion-specific scoring anchors.

### 4.2. Criterion-Specific Scoring Anchors

Every atomic criterion must define the conditions associated with its permitted scores.

Scoring anchors must identify observable outcomes, required properties, material limitations, and relevant evidence requirements.

Scoring anchors must be defined independently of evaluated products.

A reviewer must not assign a score based solely on a general impression of implementation maturity.

### 4.3. Permitted Score Sets

An atomic criterion may define a subset of the general scoring scale.

Examples include:

- Binary scoring: 0 or 4.
- Three-level scoring: 0, 2, or 4.
- Full ordinal scoring: 0, 1, 2, 3, or 4.

The permitted score set must reflect the nature of the evaluated requirement.

Intermediate scores must not be introduced where partial satisfaction has no meaningful interpretation.

Security requirements that represent indivisible security invariants may require binary scoring.

### 4.4. Maximum Score Interpretation

A score of 4 establishes full satisfaction of the defined criterion.

It does not establish:

- Absolute product security.
- Absence of vulnerabilities.
- Unlimited scalability.
- Universal suitability.
- Complete standards conformance.
- Theoretical implementation perfection.

Maximum scores remain bounded by the criterion definition and evaluated conditions.

### 4.5. Minimum Score Interpretation

A score of 0 establishes a demonstrated failure to satisfy an applicable criterion.

A zero score must be supported by sufficient evidence.

Unexamined criteria, unavailable evidence, and unresolved applicability must not automatically receive zero scores.

### 4.6. Partial Satisfaction

Partial satisfaction must describe demonstrated limitations in the evaluated product.

Incomplete evidence must not automatically produce a partial score.

Where evidence establishes some properties but cannot determine whether the remaining properties are satisfied, the criterion must remain unresolved unless its scoring anchors and evidence requirements permit a sufficiently supported score.

### 4.7. Normalized Criterion Scores

Atomic criterion scores are normalized to a scale from 0 to 100.

The normalized criterion score is calculated as:

```text
NormalizedScore = 100 × CriterionScore / 4
```

| Atomic Score | Normalized Score |
|---:|---:|
| 0 | 0 |
| 1 | 25 |
| 2 | 50 |
| 3 | 75 |
| 4 | 100 |

Normalization does not change the meaning of the underlying scoring anchors.

### 4.8. Ordinal Scale Interpretation

The atomic scoring scale represents defined evaluation levels.

It must not be interpreted as a scientifically calibrated measurement of security, reliability, or product value.

Weighted aggregation represents an ARS-defined evaluation convention.

A score of 80 must not be interpreted as establishing twice the security or product quality of a score of 40.

## 5. Criterion Evaluation States

### 5.1. Applicability States

Each criterion must have one of the following applicability states.

| State | Meaning |
|---|---|
| Applicable | The criterion applies within the assessment scope |
| Not Applicable | The criterion does not apply within the assessment scope |
| Undetermined | Applicability cannot be established from available evidence |

### 5.2. Satisfaction States

Applicable criteria must have an appropriate satisfaction state.

| State | Meaning |
|---|---|
| Satisfied | Full satisfaction is demonstrated |
| Partially Satisfied | Partial satisfaction is demonstrated |
| Not Satisfied | Failure to satisfy the requirement is demonstrated |
| Unknown | Satisfaction cannot be sufficiently established |

Non-applicable criteria must not receive satisfaction scores.

Criteria with undetermined applicability must remain unresolved.

### 5.3. Score Assignment

The following relationships apply.

| Applicability | Satisfaction | Score |
|---|---|---|
| Applicable | Satisfied | 4 |
| Applicable | Partially Satisfied | Permitted intermediate score |
| Applicable | Not Satisfied | 0 |
| Applicable | Unknown | Unassigned |
| Not Applicable | Not Evaluated | Unassigned |
| Undetermined | Not Determined | Unassigned |

The criterion-specific scoring anchors determine the permitted intermediate score.

### 5.4. Evaluation and Execution States

Verification execution states must remain distinguishable from criterion satisfaction states.

A failed test does not automatically establish a zero criterion score.

A passed test does not automatically establish a maximum criterion score.

Blocked or unperformed verification does not automatically establish a product deficiency.

### 5.5. Score Record Integrity

Each assigned score must reference:

- Criterion identifier and version.
- Applicability outcome.
- Satisfaction outcome.
- Applicable scoring anchor.
- Supporting evidence.
- Material limitations.
- Evidence sufficiency.
- Assessment confidence.

A score without a traceable evaluation record must not be included in a valid published ARS result.

## 6. Weighting Model

### 6.1. General Principles

Weights express the relative importance assigned to independently defined assessment requirements.

Weights must be:

- Defined independently of evaluated products.
- Versioned.
- Transparent.
- Reproducible.
- Consistent across comparable assessments.
- Justified according to the applicable evaluation objectives.

Weights must not be modified to obtain a preferred result for an individual product.

### 6.1.1. Valid Relative Weights

Every relative weight assigned to an element participating in a numerical scoring hierarchy MUST be a finite, strictly positive number.

Zero, negative, non-finite, and non-numerical relative weights MUST NOT be accepted as valid weighting configurations.

Where a relative weight is not explicitly assigned, the governing default weighting rule MUST be applied.

An invalid explicitly assigned weight MUST NOT be replaced with a default weight.

Weighting configuration validity MUST be established before applicability filtering and numerical aggregation.

An invalid weighting configuration MUST NOT be made valid by excluding the affected element through applicability filtering.

### 6.1.2. Numerical Participation Boundaries

Requirements intended exclusively for separate reporting, maturity-specific assessment, or other non-contributing purposes MUST be represented through explicitly defined assessment boundaries rather than zero-valued relative weights.

Exclusion from a numerical scoring hierarchy MUST NOT independently establish:

- Non-applicability.
- Requirement satisfaction.
- Sufficient verification.
- Security Gate passage.
- Absence of security deficiencies.

Applicable security verification and reporting obligations MUST remain effective independently of numerical contribution.

Numerical participation boundaries MUST be defined independently of evaluated products and observed assessment outcomes.

### 6.1.3. Weight and Score Independence

Relative weights MUST remain distinguishable from criterion scores, effective weighted contributions, and verified weight.

A confirmed criterion score of zero remains a valid numerical satisfaction result.

A verified weighted contribution of zero remains valid where established by the applicable scoring rules.

Zero verified weight may result from the absence of assigned criterion scores.

These conditions MUST NOT be interpreted as permitting zero-valued relative weights.

### 6.2. Hierarchical Weighting

ARS uses hierarchical weighting to prevent criterion quantity from automatically determining assessment importance.

The technical scoring hierarchy consists of:

1. Technical Assessment.
2. Technical Domain.
3. Evaluation Dimension.
4. Subdomain.
5. Evaluation Topic.
6. Atomic Criterion.

The evaluation dimension acts as a scoring partition within each technical domain.

The underlying domain taxonomy remains unchanged.

Weights are normalized among applicable sibling elements at each hierarchy level.

### 6.3. Default Relative Weights

Unless explicitly defined otherwise by a versioned weighting specification, sibling elements receive equal relative weights.

Equal relative weights apply initially to:

- Technical domains.
- Subdomains within a domain and dimension.
- Evaluation topics within a subdomain and dimension.
- Atomic criteria within an evaluation topic and dimension.

The number of descendant criteria must not independently increase the weight of a parent element.

### 6.4. Effective Criterion Weight

The effective weight of a criterion is derived from its normalized weights along the applicable aggregation hierarchy.

For a criterion within a technical domain, the effective weight is calculated as:

```text
EffectiveCriterionWeight =
    NormalizedDomainWeight
    × NormalizedDimensionWeight
    × NormalizedSubdomainWeight
    × NormalizedTopicWeight
    × NormalizedCriterionWeight
```

For a technical assessment with resolved applicability and a non-empty applicable scoring inventory, effective criterion weights MUST sum to 1.

Where the applicable scoring inventory is empty, no effective criterion weight distribution exists.

An empty effective weight distribution MUST NOT be interpreted as a normalized distribution.

Different result views may use different predefined aggregation roots.

Effective weights must therefore be calculated relative to the result being produced.

### 6.5. Non-Applicable Elements

Confirmed non-applicable criteria MUST be excluded from the applicable scoring denominator.

A parent element containing no applicable descendants and no unresolved potentially applicable descendants MUST be excluded from the corresponding resolved aggregation scope.

An element MUST NOT be excluded merely because its applicable descendants remain unverified.

#### 6.5.1. Applicable Sibling Normalization

For a valid weighting configuration and a non-empty set of applicable sibling elements, normalized weights MUST be calculated as:

```text
NormalizedWeight(i) =
    RelativeWeight(i)
    / Sum(RelativeWeight(j), for j in ApplicableSiblings)
```

All participating relative weights MUST satisfy Section 6.1.1.

Consequently, the total relative weight of a non-empty applicable sibling set MUST be strictly positive.

The resulting normalized sibling weights MUST sum to 1.

A single remaining applicable sibling MUST receive a normalized weight of 1.

#### 6.5.2. Empty Applicable Sibling Sets

Where applicability has been fully resolved and no applicable sibling elements remain, the corresponding aggregation scope MUST be treated as Not Applicable.

No weight normalization MUST be attempted for an empty applicable sibling set.

An empty applicable sibling set MUST NOT produce:

- A zero score.
- A maximum score.
- An artificial equal-weight distribution.
- An artificial verified weight distribution.

The corresponding numerical result and applicable coverage measurements MUST follow Section 11.6.

#### 6.5.3. Invalid Weighting Configurations

A weighting configuration containing an invalid relative weight MUST be rejected for the affected numerical result.

A zero total relative weight for a non-empty applicable sibling set MUST be treated as an invalid weighting configuration or an aggregation integrity failure.

An implementation MUST NOT resolve such a condition by:

- Assigning equal weights.
- Replacing invalid weights with default weights.
- Removing applicable elements.
- Treating the affected elements as Not Applicable.
- Assigning a zero or maximum numerical score.

Invalid weighting configurations MUST remain distinguishable from valid empty applicable scopes and insufficient verification.

#### 6.5.4. Hierarchy and Result Scope Consistency

The applicable normalization rules MUST be applied consistently at every relevant aggregation level.

These rules apply to Technical Assessment, domain results, dimension results, Product Assessment, Overall Assessment, and other defined numerical assessment views.

A numerical assessment view MUST NOT introduce a different zero-weight interpretation unless explicitly defined by a separate versioned methodology that does not modify primary scoring contributions.

Applicability filtering and weight normalization MUST NOT modify independently established security findings or Security Gate outcomes.

### 6.6. Undetermined Applicability

Criteria with undetermined applicability must not be silently excluded from final aggregation.

Where unresolved applicability affects the aggregation hierarchy, effective weights may remain provisional.

The assessment must distinguish between:

- Confirmed applicable weight.
- Confirmed non-applicable scope.
- Potentially applicable unresolved scope.

Final score eligibility must be determined according to the unresolved applicability rules.

### 6.7. Weight Changes

Changes to weighting definitions must be versioned.

Historical assessment results must retain their original weighting configuration.

Recalculation under a different weighting configuration must produce a separately identified result.

## 7. Technical Domain Weighting

### 7.1. Default Domain Weights

The initial ARS weighting configuration assigns equal relative weights to the six technical domains.

| Domain | Relative Weight |
|---|---:|
| Identity | 1 |
| Authentication | 1 |
| Session & Token Management | 1 |
| Authorization | 1 |
| Protocols & Federation | 1 |
| Infrastructure | 1 |

The distinction between Core and Extended domains is organizational.

It must not independently establish scoring priority.

### 7.2. Applicable Domain Normalization

Domain weights must be normalized among domains containing applicable requirements.

For a fully resolved assessment scope:

```text
NormalizedDomainWeight =
    DomainRelativeWeight
    / SumOfApplicableDomainRelativeWeights
```

A domain containing applicable but unverified requirements must retain its applicable weight.

### 7.3. Domain Scope Differences

Products may have different applicable domain scopes.

Equal numerical scores derived from different domain scopes must not automatically be interpreted as equivalent product results.

The report must identify the applicable domains and their effective weights.

### 7.4. Domain Weight Calibration

The initial equal-weight configuration is an ARS methodological baseline.

It must not be represented as an empirically established distribution of authentication and identity risks.

Alternative domain weighting configurations may be introduced through documented calibration and standard revisions.

## 8. Evaluation Dimension Weighting

### 8.1. Default Dimension Weights

The initial ARS weighting configuration assigns the following relative weights.

| Dimension | Relative Weight |
|---|---:|
| Capability | 35 |
| Quality | 45 |
| Experience | 20 |

Quality receives the largest initial weight because security, correctness, and reliability are central properties of authentication and identity products.

The selected weights are methodological defaults rather than externally mandated industry values.

### 8.2. Applicable Dimension Normalization

Within a domain, dimension weights must be normalized among dimensions containing applicable requirements.

```text
NormalizedDimensionWeight =
    DimensionRelativeWeight
    / SumOfApplicableDimensionRelativeWeights
```

A dimension must not be excluded solely because its applicable requirements have insufficient evidence.

### 8.3. Independent Dimension Results

Capability, Quality, and Experience results must be calculated independently of their contribution to the Technical Score.

A standalone dimension result aggregates the applicable criteria belonging to that dimension across the relevant domain scope.

The dimension's overall contribution weight must not reduce its standalone normalized result.

### 8.4. Dimension Weighting and Comparability

Where products have different applicable dimension scopes, the assessment must disclose the resulting effective weights.

A missing dimension result must not be represented as a zero score or a maximum score.

### 8.5. Dimension Weight Calibration

The initial dimension weights must remain subject to independent validation.

Calibration must examine whether the weighting configuration produces interpretable results across different responsibility profiles, delivery models, and operational contexts.

## 9. Criterion Importance

### 9.1. Importance and Requirement Maturity

Criterion importance describes the relative significance of satisfying a requirement.

Requirement maturity describes the establishment and adoption of the corresponding requirement or practice.

These properties must remain independent.

An emerging requirement may be highly important within a specific scenario.

An established requirement may have limited relevance to a particular assessment scope.

### 9.2. Importance and Security Severity

Criterion importance must remain distinguishable from the severity of an observed deficiency.

Importance is defined before evaluating the product.

Finding severity is determined from the actual observed deficiency, its prerequisites, consequences, and affected scope.

A criterion with an ordinary aggregation weight may expose a critical security vulnerability.

### 9.3. Initial Importance Model

The initial scoring configuration uses equal relative weights among applicable sibling criteria unless a criterion-specific weighting rule is explicitly defined.

Additional importance classes and numerical multipliers may be introduced through calibration.

Reviewers must not assign discretionary importance multipliers during an individual assessment.

### 9.4. Security-Critical Requirements

Security-critical requirements may be associated with security gates.

Security gate participation must not depend exclusively on numerical criterion weight.

Critical security requirements must remain visible even where their contribution to an aggregate numerical score is small.

## 10. Observed Score

For modular assessments, consolidate the complete declared candidate manifest before
calculation. Keep omitted criterion and domain outcomes as unassessed with unresolved
applicability until explicit records resolve them. Apply the existing conditional calculation
to confirmed applicable criteria, including known applicable criteria with no assigned score.
See [consolidation](../assessment/modular-technical-assessment.md#5-consolidate-and-report).

### 10.1. Definition

The Observed Score represents the weighted result of applicable criteria for which a score has been sufficiently established.

It does not independently represent the complete applicable assessment scope.

### 10.2. Calculation

For a result with resolved applicability, let:

- A represent the set of applicable criteria.
- V represent the subset of applicable criteria with assigned scores.
- w(i) represent the effective weight of criterion i.
- s(i) represent its normalized score from 0 to 100.

The Observed Score is calculated as:

```text
ObservedScore =
    Sum(w(i) × s(i), for i in V)
    / Sum(w(i), for i in V)
```

Calculate and report the Observed Score whenever the validated scope has positive effective weight represented by assigned scores. When assigned-score weight is zero, the Observed Score is Unavailable. A valid assigned satisfaction of zero contributes assigned-score weight and may yield an Observed Score of zero. Reject invalid weighting or denominator inputs under Section 6. An empty resolved applicable scope follows Section 11.6.

### 10.3. Interpretation

The Observed Score must always be interpreted together with:

- Verification Coverage.
- Score Uncertainty Range.
- Applicable assessment scope.
- Material evidence limitations.
- Security Gate Status.

Report applicable unassigned criteria as limitations. Retain them in the applicable coverage and uncertainty denominators, and report unresolved applicability separately. Keep unassigned satisfaction distinct from zero, maximum satisfaction, and Not Applicable.

A high Observed Score with low verification coverage must not be represented as a comprehensive favorable result.

### 10.4. Aggregation Across Incomplete Results

Aggregation must preserve verified weighted contributions and unresolved weight.

Observed child scores must not be averaged as though every child result had complete verification coverage.

Parent results must be calculated using effective criterion weights or mathematically equivalent contribution records.

## 11. Coverage Calculations

### 11.1. Count-Based Assessment Coverage

Count-Based Assessment Coverage measures the proportion of applicable criteria that have been examined.

```text
AssessmentCoverage =
    100 × ExaminedApplicableCriterionCount
    / ApplicableCriterionCount
```

A criterion may be examined without receiving a score.

### 11.2. Count-Based Verification Coverage

Count-Based Verification Coverage measures the proportion of applicable criteria with sufficiently established evaluation outcomes.

```text
CountBasedVerificationCoverage =
    100 × VerifiedApplicableCriterionCount
    / ApplicableCriterionCount
```

Both demonstrated satisfaction and demonstrated deficiencies may contribute to verification coverage. For this metric, verification means the applicable criterion satisfaction outcome is established. Report required instance verification completeness separately, including for criteria with assigned scores.

### 11.3. Weighted Verification Coverage

Weighted Verification Coverage measures the proportion of applicable assessment weight represented by assigned criterion scores.

```text
WeightedVerificationCoverage =
    100 × VerifiedApplicableWeight
    / TotalApplicableWeight
```

Where applicable effective weights sum to 1:

```text
WeightedVerificationCoverage =
    100 × Sum(w(i), for i in V)
```

Weighted Verification Coverage is the primary coverage measurement associated with numerical score uncertainty. Assigned weight represents known satisfaction under Section 30. It does not establish completion of required instance verification.

Count-based coverage must remain available for assessment transparency.

### 11.4. Weighted Assessment Coverage

Weighted Assessment Coverage measures the proportion of applicable assessment weight represented by examined criteria.

```text
WeightedAssessmentCoverage =
    100 × ExaminedApplicableWeight
    / TotalApplicableWeight
```

Weighted Assessment Coverage must not be represented as Weighted Verification Coverage.

### 11.5. Coverage Distribution

Coverage must be reported at material aggregation levels, including:

- Technical domain.
- Evaluation dimension.
- Product Assessment area.
- Responsibility profile.
- Security-critical requirement set.
- Material configuration or operational scenario.
- Overall assessment.

High aggregate coverage must not conceal material coverage gaps within an individual assessment area.

Critical Verification Coverage is the count of confirmed applicable security-critical criteria with both an assigned satisfaction and complete required critical verification divided by the confirmed applicable security-critical criterion count. Report the counts and percentage together. Use Not Applicable only for a resolved empty critical inventory. Where critical applicability remains unresolved, report the unresolved candidates alongside any conditional coverage. Keep the independent Security Gate result visible. Critical Verification Coverage does not substitute for gate passage.

### 11.6. Empty Assessment Scope

Where applicability has been fully resolved and no criteria are applicable within an aggregation scope, the corresponding numerical score, uncertainty range, and applicable assessment and verification coverage measurements MUST be Not Applicable.

An empty applicable inventory MUST NOT produce a numerical score or coverage percentage of zero or 100.

Where applicable criteria exist but none have assigned scores:

- The Observed Score MUST remain unavailable.
- Weighted Verification Coverage MUST be zero.
- Applicable effective weights MUST remain preserved.
- Score uncertainty MUST follow Section 12.

Count-based verification coverage MUST remain governed by the applicable evidence and verification requirements.

Assessment Coverage MUST remain independently determined from actual examination outcomes.

An empty applicable inventory MUST remain distinguishable from:

- An inventory containing applicable but unverified criteria.
- An inventory containing unresolved applicability decisions.
- An invalid weighting configuration.
- An unavailable numerical result caused by incomplete evidence.

Applicability Resolution Coverage MUST be calculated independently according to Section 11.7.

The absence of a numerical scoring result MUST NOT establish successful security verification or Security Gate passage.

### 11.7. Applicability Coverage

The assessment must separately report the resolution of applicability decisions.

```text
ApplicabilityResolutionCoverage =
    100 × ResolvedApplicabilityCriterionCount
    / CandidateCriterionCount
```

Resolved applicability includes confirmed Applicable and confirmed Not Applicable decisions.

The candidate criterion set must be established from the predefined assessment scope.

It must not be artificially expanded or narrowed to manipulate the coverage result.

#### 11.7.1. Empty Candidate Inventory

Where the candidate criterion inventory is empty, Applicability Resolution Coverage MUST be Not Applicable.

No numerical percentage MUST be calculated when the candidate criterion count is zero.

An empty candidate inventory MUST NOT be represented as having zero or 100 percent applicability resolution coverage.

#### 11.7.2. Resolved Non-Applicable Inventory

Where the candidate criterion inventory is non-empty and every candidate has been confirmed as Not Applicable, Applicability Resolution Coverage MUST be 100 percent.

The corresponding applicable numerical scoring inventory remains empty.

Applicability Resolution Coverage MUST NOT be interpreted as criterion satisfaction, verification coverage, or numerical score availability.

#### 11.7.3. Unresolved Candidate Inventory

Where the candidate criterion inventory is non-empty and every applicability decision remains undetermined, Applicability Resolution Coverage MUST be zero.

An inventory containing unresolved applicability decisions MUST NOT be treated as a confirmed empty applicable inventory.

#### 11.7.4. Machine-Readable Representation

A Not Applicable coverage measurement MUST NOT be encoded as a numerical percentage.

Where a machine-readable representation uses nullable numerical fields, the corresponding value MUST be null.

The governing result record MUST preserve the reason for the absence of a numerical value.

A null numerical value MUST NOT independently establish whether the corresponding result is Not Applicable, unavailable, unresolved, or invalid.

## 12. Score Uncertainty Range

### 12.1. Definition

The Score Uncertainty Range represents the minimum and maximum aggregate scores consistent with the established criterion scores and unresolved scoring possibilities.

It is a deterministic numerical range.

It is not a statistical confidence interval, probability distribution, or prediction of the product's actual score.

### 12.2. Resolved Applicability Model

For an assessment scope with resolved applicability, let:

- V represent applicable criteria with assigned scores.
- U represent applicable criteria without assigned scores.
- w(i) represent normalized effective criterion weight.
- s(i) represent an assigned normalized criterion score.

The lower bound is calculated as:

```text
LowerBound =
    Sum(w(i) × s(i), for i in V)
```

The upper bound is calculated as:

```text
UpperBound =
    LowerBound + Sum(w(i) × 100, for i in U)
```

These formulas assume that unresolved criteria may receive any permitted score between 0 and 100.

### 12.3. Equivalent Coverage Formula

Where weighted verification coverage is expressed as a fraction C between 0 and 1:

```text
LowerBound = ObservedScore × C

UpperBound = ObservedScore × C + 100 × (1 - C)
```

This equivalent calculation applies where an Observed Score exists and the effective weights are fixed.

### 12.4. Range Width

Under the default unresolved-score assumptions:

```text
RangeWidth = UpperBound - LowerBound

RangeWidth = 100 × (1 - C)
```

The uncertainty range becomes narrower as additional applicable weight receives sufficiently established scores.

### 12.5. Complete Verification

Where all applicable criteria have assigned scores:

```text
WeightedVerificationCoverage = 100%

LowerBound = ObservedScore = UpperBound
```

Complete criterion verification does not establish absolute security or eliminate limitations outside the evaluated requirements.

### 12.6. No Verified Criteria

Where applicable criteria exist but no scores have been assigned:

```text
ObservedScore = Unavailable

LowerBound = 0

UpperBound = 100
```

The assessment must not substitute the midpoint of the range for an established product score.

### 12.7. Criterion-Specific Score Bounds

A criterion may define evidence-supported restrictions on its remaining possible scores.

For an unresolved criterion, let:

- l(i) represent its lowest remaining possible normalized score.
- u(i) represent its highest remaining possible normalized score.

The uncertainty bounds may be calculated as:

```text
LowerBound =
    Sum(w(i) × s(i), for i in V)
    + Sum(w(i) × l(i), for i in U)

UpperBound =
    Sum(w(i) × s(i), for i in V)
    + Sum(w(i) × u(i), for i in U)
```

Restricted bounds must be supported by sufficient evidence and criterion-specific scoring rules.

Reviewers must not narrow uncertainty ranges through unsupported expectations.

A bounded but unresolved criterion must not automatically count as fully verified.

### Criterion-Specific Uncertainty Bounds

Unassigned satisfaction MUST NOT automatically imply that every value within the normalized scoring scale remains possible.

When sufficiently evidenced constraints establish narrower satisfaction bounds for an applicable criterion, those bounds MAY be propagated into parent assessments.

For each applicable criterion:

- A verified satisfaction score establishes identical lower and upper satisfaction bounds.
- An unverified criterion without established constraints retains the full normalized satisfaction range.
- An unverified criterion with sufficiently evidenced constraints MAY retain narrower satisfaction bounds.

For a fixed and resolved applicability set, aggregate uncertainty bounds are calculated as:

- Lower Bound = sum of each effective criterion weight multiplied by its lower satisfaction bound.
- Upper Bound = sum of each effective criterion weight multiplied by its upper satisfaction bound.

Criterion-specific bounds MUST be traceable to evidence and applicable aggregation rules.

Unsupported assumptions, reviewer confidence, product declarations, and anticipated implementation behavior MUST NOT independently narrow uncertainty bounds.

Narrower uncertainty bounds MUST NOT independently increase verification coverage or establish score assignment eligibility.

A zero-width uncertainty interval MUST NOT independently establish verification completeness.

Conditional applicability assumptions MUST remain distinguishable from confirmed applicability decisions.

Qualification MUST be evaluated using unrounded internal values. Display rounding MUST NOT establish threshold satisfaction, complete coverage, or verification completeness.

When an exact result is known, any displayed difference caused solely by outward rounding MUST NOT be interpreted as underlying uncertainty.

### 12.8. Undetermined Applicability

Where criterion applicability remains unresolved, calculate the Observed Score and bounds for the confirmed applicable inventory when those calculations are valid. Apply hierarchical normalization to that inventory and include its unassigned criteria in the bounds denominator. Identify the Observed Score, coverage denominators, and uncertainty bounds as conditional on confirmed applicability. Report undetermined candidates separately. Availability of this result is independent of whether alternative scenarios can be enumerated.

Where practical, alternative admissible applicability scenarios may be evaluated.

Each scenario must apply the corresponding hierarchical weight normalization.

A combined applicability-sensitive range may be established from the minimum lower bound and maximum upper bound across all admissible scenarios.

Label a combined range as covering the complete applicability uncertainty only when all materially admissible scenarios are accounted for. When enumeration is incomplete, retain the confirmed-scope bounds with their conditional label. Any partial scenario envelope must identify the scenarios included and cannot stand for the complete applicability range.

### 12.9. Interpretation Restrictions

The lower bound must not be presented as a demonstrated product deficiency score.

The upper bound must not be presented as demonstrated product capability or quality.

The midpoint must not be presented as the expected product score without an independently justified statistical methodology.

The uncertainty range must remain distinguishable from assessment confidence.

## 13. Technical Score

### 13.1. Definition

The Technical Score aggregates applicable technical requirements across the six technical domains and three evaluation dimensions.

### 13.2. Complete Domain Calculation

For a domain with all applicable dimensions fully scored:

```text
DomainScore =
    Sum(
        NormalizedDimensionWeight
        × DimensionScore
    )
```

Where all three dimensions are applicable under the default weighting configuration:

```text
DomainScore =
    0.35 × CapabilityScore
    + 0.45 × QualityScore
    + 0.20 × ExperienceScore
```

### 13.3. Complete Technical Calculation

For a fully verified technical assessment:

```text
TechnicalScore =
    Sum(
        NormalizedDomainWeight
        × DomainScore
    )
```

### 13.4. Incomplete Technical Calculation

For an incomplete technical assessment, the Technical Observed Score and Technical Score Uncertainty Range must be calculated using the effective criterion weights.

Unresolved criteria must retain their applicable weight.

A partially verified domain must not be treated as fully verified merely because it has an Observed Score.

### 13.5. Technical Result Matrix

The assessment must report the applicable domain and dimension results through a technical result matrix.

| Domain | Capability | Quality | Experience |
|---|---|---|---|
| Identity | Result | Result | Result |
| Authentication | Result | Result | Result |
| Session & Token Management | Result | Result | Result |
| Authorization | Result | Result | Result |
| Protocols & Federation | Result | Result | Result |
| Infrastructure | Result | Result | Result |

Each result must retain its associated coverage, uncertainty, and publication status.

Non-applicable and unavailable results must remain distinguishable.

Report each calculable result for the declared scope, evaluated technical domains and subdomains, each evaluated dimension, and evaluated Product Assessment areas. Derive a subdomain view from the applicable criteria within that subdomain, using the governing hierarchy and the same relative dimension weights normalized within the view. Preserve independently calculable lower-level views when a higher-level calculation is unavailable. Keep the scope and limitations of each view attached to its result.

## 14. Product Assessment Score

### 14.1. Independent Assessment Structure

Product Assessment evaluates applicable product-wide requirements outside the technical domain scoring structure.

It must not be treated as an additional technical domain.

### 14.2. Product Assessment Weighting

The initial weighting configuration assigns equal relative weights to applicable Product Assessment areas unless explicitly defined otherwise.

Subordinate evaluation topics and atomic criteria must be weighted hierarchically.

### 14.3. Product Assessment Calculation

For a fully verified Product Assessment:

```text
ProductAssessmentScore =
    Sum(
        NormalizedAssessmentAreaWeight
        × AssessmentAreaScore
    )
```

For an incomplete assessment, the Observed Score, Verification Coverage, and Score Uncertainty Range must be calculated according to the general aggregation methodology.

### 14.4. Product Assessment and Technical Independence

Product Assessment must not duplicate technical criterion scoring.

Product-wide documentation, maintenance, governance, architecture, assurance, and adoption requirements must remain distinguishable from domain-specific requirements.

The same evidence may support multiple independently defined requirements.

The same evaluation property must not receive duplicate scoring weight.

### 14.5. Product Assessment Scope

Product Assessment applicability must account for the evaluated assessment unit, delivery models, responsibilities, and operational contexts.

A product must not receive negative scores for product-wide responsibilities that are genuinely outside its applicable scope.

Missing applicable product-wide requirements must remain visible.

## 15. Overall Score

### 15.1. Default Overall Weighting

The initial ARS weighting configuration assigns the following relative weights.

| Assessment Component | Relative Weight |
|---|---:|
| Technical Assessment | 85 |
| Product Assessment | 15 |

The Technical Assessment remains the primary component of the Overall Score.

### 15.2. Complete Overall Calculation

Where both assessment components are applicable and fully verified:

```text
OverallScore =
    0.85 × TechnicalScore
    + 0.15 × ProductAssessmentScore
```

### 15.3. Overall Effective Weights

For a combined assessment, the effective weight of each atomic criterion must include the applicable assessment component weight.

```text
OverallCriterionWeight =
    NormalizedAssessmentComponentWeight
    × ComponentCriterionWeight
```

### 15.4. Incomplete Overall Calculation

The Overall Observed Score must be calculated using verified weighted contributions.

It must not be calculated by directly combining incomplete component Observed Scores using the complete-assessment formula.

The Overall Score Uncertainty Range must preserve unresolved weight from both assessment components.

### 15.5. Missing Assessment Components

An applicable but unexamined assessment component must retain its weight.

A technical-only assessment must be reported as a Technical Assessment.

It must not be represented as a complete Overall Assessment.

Where an assessment component is confirmed entirely non-applicable, the report must identify the reduced assessment scope and corresponding weight normalization.

### Hierarchical Assessment Result Propagation

Hierarchical assessment aggregation MUST preserve the effective weights, verified satisfaction contributions, and uncertainty bounds of its underlying assessment components.

An observed component score MUST NOT be treated as a fully verified component score when its verification coverage is incomplete.

For each applicable child assessment component:

- Effective Weight represents its normalized contribution to the parent assessment.
- Verification Fraction represents the proportion of its effective assessment weight supported by sufficient evidence.
- Observed Score represents satisfaction calculated over its verified assessment weight.
- Lower and Upper Bounds represent its established satisfaction constraints.

Parent weighted verification coverage is calculated as the sum of each child component's effective weight multiplied by its verification fraction.

The parent observed score is calculated by dividing the sum of verified satisfaction contributions by the total verified assessment weight.

A verified satisfaction contribution is the product of the child component's effective weight, verification fraction, and observed score.

Components with zero verified weight contribute no verified satisfaction and MUST retain their applicable assessment weight.

When the total verified assessment weight is zero, the parent observed score remains unassigned.

Parent uncertainty bounds MUST preserve established child component bounds through effective-weight aggregation.

Count-based assessment and verification coverage MUST be calculated from the underlying eligible atomic criterion counts rather than by averaging child component coverage percentages.

Repeated evaluation instances MUST NOT independently increase atomic criterion counts or criterion weights.

Intermediate assessment results MUST remain unrounded throughout hierarchical aggregation.

### Overall Assessment Boundaries

The Overall Assessment combines the Technical Assessment and Product Assessment using the weights declared by the governing standard version.

An assessment containing no applicable technical criteria MUST NOT receive an Overall Assessment score solely from Product Assessment results.

An incomplete or unavailable Product Assessment MUST NOT be silently replaced by a Technical Assessment-only result.

Broad Capability Coverage, Future Readiness, Cross-Domain Assessments, and Standards Alignment MUST remain independently reported and MUST NOT introduce additional overall scoring weight.

Emerging criteria MUST NOT contribute to the baseline Overall Assessment unless explicitly reclassified by a subsequent governing standard version.

Security gate outcomes MUST remain independently visible and MUST NOT introduce arbitrary numerical score caps or additional numerical penalties.

Numerical satisfaction MUST NOT override security gate restrictions, critical security findings, qualification requirements, or assessment scope limitations. A Failed or Undetermined gate does not affect numerical availability or qualification.

### 15.6. Overall Score Interpretation

The Overall Score provides a summarized evaluation result for the defined assessment scope.

It must not independently establish:

- Security certification.
- Production readiness.
- Regulatory compliance.
- Universal product suitability.
- Superiority across unrelated responsibility profiles.
- Absence of material deficiencies.

## 16. Profile Capability and Broad Capability Coverage

### 16.1. Profile Capability

Profile Capability measures satisfaction of applicable Capability criteria within a predefined responsibility profile or combination of profiles.

The result must use the corresponding profile applicability rules and hierarchical weights.

Unsupported applicable capabilities must receive the score established by their criterion anchors and evidence.

### 16.2. Broad Capability Coverage

Broad Capability Coverage measures demonstrated functional breadth against a predefined reference capability catalog.

The reference catalog must be established independently of the evaluated product.

Broad Capability Coverage must not be limited to capabilities the product already supports.

### 16.3. Reference Catalog

A reference capability catalog must define:

- Catalog identifier and version.
- Included capability criteria.
- Reference operational contexts.
- Relevant responsibility profiles.
- Reference weights.
- Treatment of alternative mechanisms.
- Treatment of mutually exclusive capability paths.
- Applicable maturity requirements.
- Excluded or separately reported emerging requirements.

The catalog must not reward duplicate implementations of equivalent outcomes unless distinct interoperability or consumer requirements are evaluated.

### 16.4. Broad Capability Calculation

For a reference catalog with normalized weights:

```text
BroadCapabilityCoverage =
    Sum(
        ReferenceCriterionWeight
        × NormalizedCapabilityScore
    )
```

This complete calculation applies where the relevant reference capability outcomes have been established.

Unresolved capability outcomes must retain uncertainty.

### 16.5. Scope and Unsupported Capabilities

A capability outside a product's responsibility profile may remain part of the broader reference catalog.

A confirmed absent capability may contribute zero to Broad Capability Coverage without constituting a product defect.

A capability whose availability cannot be established must remain unresolved.

Broad Capability Coverage must not be interpreted as profile-specific Capability satisfaction.

### 16.6. Relationship with Overall Score

Broad Capability Coverage must remain an independently reported metric.

It must not automatically contribute additional weight to the Overall Score.

This prevents broad product scope from being rewarded twice and avoids penalizing specialized products solely for their specialization.

### 16.7. Emerging Capabilities

Emerging capabilities may be evaluated through a separately defined Future Readiness catalog.

Emerging requirements must not automatically reduce baseline Capability or Overall Scores.

An emerging requirement may contribute to a scenario-specific result where it is explicitly required by that scenario.

## 17. Security Gates

### 17.1. Purpose

Security gates identify critical security requirements that must not be concealed through numerical aggregation.

Security gates operate independently of aggregate numerical scores.

### 17.2. Gate Definition

Every security gate must define:

- Gate identifier and version.
- Applicable responsibilities and conditions.
- Required security properties.
- Associated criteria.
- Failure conditions.
- Evidence requirements.
- Material exceptions or permitted conditions.
- Result interpretation.
- Publication consequences.

Gate definitions must be established independently of evaluated products.

### 17.3. Gate States

| State | Meaning |
|---|---|
| Passed | All applicable gate requirements are sufficiently demonstrated to be satisfied |
| Failed | At least one applicable gate failure condition is sufficiently demonstrated |
| Undetermined | Available evidence cannot establish a definitive gate result |
| Not Applicable | No gate requirements apply within the evaluated scope |

A gate must not be marked Passed merely because no failure has been identified.

### 17.4. Aggregate Gate Status

Aggregate Security Gate Status must follow these rules:

1. Failed if any applicable gate has failed.
2. Undetermined if no gate has failed and any potentially applicable gate remains unresolved.
3. Passed if at least one gate applies and every applicable gate has passed.
4. Not Applicable if all gate applicability decisions are resolved and no gate applies.

A demonstrated gate failure must remain visible even where other gates remain unresolved.

### 17.5. Candidate Gate Areas

Initial candidate gate areas include:

- Authentication integrity.
- Authorization enforcement.
- Security material validation.
- Protection of authentication secrets.
- Cryptographic trust and integrity.
- Identity and tenant isolation.
- Security-sensitive lifecycle invariants.
- Security-sensitive failure behavior.

These areas identify potential gate families.

They do not establish final universal gate requirements.

Atomic gate conditions must be defined through the applicable technical criteria and threat models.

### 17.6. Gate Failure and Numerical Scores

A gate failure must not automatically replace the calculated numerical score with an arbitrary reduced score.

The numerical assessment must retain its defined meaning.

The underlying deficiency must affect applicable criterion scores according to their scoring anchors.

The gate failure must additionally prevent an unqualified favorable security conclusion.

### 17.7. Gate Uncertainty

An unresolved gate must prevent a claim that all applicable critical security obligations have been verified. Report criterion critical verification coverage and the independent gate obligations with their respective scopes.

An unresolved gate must not automatically establish that the product is insecure.

### 17.8. Security Findings Outside Defined Gates

A material security deficiency may be discovered that is not adequately represented by existing gate definitions.

The assessment must report the deficiency independently of the gate catalog.

Such a finding must not be concealed because no corresponding gate exists.

A confirmed critical security finding must prevent an unqualified favorable security conclusion.

The reviewer must not introduce an undocumented product-specific numerical penalty or silently modify the gate catalog.

Potential gaps in the standard must be recorded for subsequent standard revision.

### 17.9. Security Gate and Production Suitability

A Passed Security Gate Status is not equivalent to production readiness or security certification.

Production suitability depends on the intended use case, operational requirements, threat model, configuration, dependencies, and applicable obligations.

A Failed or Undetermined Security Gate Status must remain visible in any suitability assessment.

## 18. Findings and Severity

### 18.1. Finding Independence

Finding severity must remain distinguishable from criterion score, criterion weight, evidence confidence, and gate status.

### 18.2. Finding Assessment

Material security findings should be assessed according to their demonstrated:

- Security impact.
- Affected scope.
- Exploit prerequisites.
- Exposure.
- Trust boundary consequences.
- Required privileges.
- Relevant operating conditions.
- Available mitigations.

The assessment must not infer severity solely from the name of the affected feature.

### 18.3. External Severity Frameworks

Established severity frameworks may be used where appropriate.

CVSS may support vulnerability severity characterization.

CVSS scores must not be directly interpreted as product Quality scores.

CVSS severity must not automatically establish security gate failure unless the applicable gate definition specifies the relevant relationship.

### 18.4. Duplicate Penalty Prevention

A finding may affect multiple independently defined requirements.

The same underlying evaluation property must not be penalized repeatedly through overlapping criteria.

Distinct demonstrated consequences may affect distinct criteria where their requirements are independently meaningful.

### 18.5. Historical Findings

Previously remediated vulnerabilities must not automatically reduce current technical scores.

Historical vulnerability handling may support independently applicable Product Assessment requirements.

A product must not be penalized merely for transparently publishing security advisories.

## 19. Result Status and Qualification

### 19.1. Result States

ARS reports the following numerical result states. Qualification describes evidence and coverage at the result scope. It is evaluated independently of whether an Observed Score is calculable.

| State | Meaning |
|---|---|
| Unavailable | No valid Observed Score can be calculated for the scope. Bounds may still be calculable |
| Provisional | A valid Observed Score exists and one or more qualification requirements are unmet or unresolved |
| Qualified | A valid Observed Score meets the applicable qualification requirements and assessment remains incomplete |
| Complete | All applicable criteria have established scores and all required verification and qualification obligations are met |

Complete refers to assessment completeness within the defined scope.

It does not establish absolute product correctness or security.

### 19.2. Initial Qualification Thresholds

The following thresholds constitute the initial experimental ARS qualification configuration.

| Requirement | Qualified Result Threshold |
|---|---:|
| Weighted Verification Coverage | At least 90% |
| Count-Based Verification Coverage | At least 80% |
| Weighted Verification Coverage within each applicable material aggregation area | At least 75% |
| Applicability Resolution Coverage | 100% |
| Security-critical requirement verification | 100%, including required instance verification |
| Material required verification obligations outstanding | None |
| Material unresolved contradictory evidence affecting assigned scores | None |

Material aggregation areas include applicable technical domains, domain-dimension cells, Product Assessment areas, and predefined material assessment scenarios.

Thresholds must be evaluated relative to the scope of the published result.

### 19.3. Threshold Interpretation

Qualification thresholds establish whether a numerical result has the coverage and evidence needed for Qualified status.

They do not establish whether the product is good, secure, or suitable.

A sufficiently verified low score may qualify for publication.

A sufficiently verified high score may qualify for publication while having a Failed Security Gate Status.

### 19.4. Provisional Results

Report every valid Observed Score prominently. If qualification requirements are unmet or unresolved, label the result Provisional. Weighted or count-based coverage at or below half, unassessed applicable dimensions or material areas, unresolved applicability, incomplete scenario enumeration, unexecuted runtime tests, and Failed or Undetermined Security Gates do not independently suppress a valid Observed Score. Report which of these limitations apply and how they affect interpretation, uncertainty, qualification, or security conclusions.

An Observed Score describes the evidenced subset of the identified scope. A sparse result must carry its counts, coverage, bounds, and missing areas alongside the number. If applicability is unresolved, report the conditional Observed Score and label the bounds according to Section 12.8. Use the [Standard Assessment report structure](../assessment/standard-assessment.md#report).

### 19.5. Qualified Results

Assign Qualified status to an incomplete numerical result meeting all applicable qualification requirements.

The result must retain its Observed Score designation where applicable criteria remain unresolved.

The Score Uncertainty Range and verification coverage must remain visible.

A Qualified result must not be represented as a fully established exact score for the complete applicable scope.

### 19.6. Complete Results

A result may be classified as Complete where:

- All applicability decisions are resolved.
- All applicable criteria have sufficiently established scores.
- All required instance verification and qualification obligations are met.
- Material evidence conflicts affecting those scores are resolved.
- Required assessment records are available.

A Complete numerical result may have a Failed Security Gate Status.

Assessment completeness and product security must remain independent.

### 19.7. Publication Integrity

A result must not be published as a valid ARS assessment where material evidence fabrication, unsupported score assignment, undisclosed scope manipulation, or other assessment integrity violations have been established.

### 19.8. Threshold Calibration

The initial publication thresholds are experimental methodological defaults.

They must be independently evaluated against assessment feasibility, uncertainty, reproducibility, and security-sensitive coverage requirements.

Threshold changes must be versioned and justified.

## 20. Assessment Confidence

### 20.1. Independent Confidence Reporting

Assessment confidence must be reported independently of numerical scores.

Confidence must not be used as an undisclosed score multiplier.

A high-confidence deficiency remains a deficiency.

A low-confidence favorable interpretation must not receive verified scoring credit without satisfying the applicable evidence requirements.

### 20.2. Confidence Aggregation

Aggregate confidence must consider the distribution of criterion confidence, material evidence limitations, and unresolved uncertainties.

A simple arithmetic average of ordinal confidence labels must not automatically establish aggregate confidence.

The initial ARS scoring configuration does not assign numerical multipliers to confidence levels.

### 20.3. Security-Critical Confidence

Material uncertainty concerning security-critical requirements must remain independently visible.

High aggregate confidence must not conceal uncertainty concerning a critical security property.

## 21. Configuration and Variant Scoring

### 21.1. Configuration-Specific Results

Materially different product configurations may require separate evaluation instances.

Configuration-specific scores must identify the evaluated configuration and relevant assumptions.

### 21.2. Default Configuration

Where a product provides default configuration behavior, the assessment must identify its relevant security, correctness, and experience characteristics.

The existence of a more secure optional configuration must not conceal insecure default behavior.

### 21.3. Supported Configuration Variants

A product-wide assessment must consider materially relevant supported configuration variants.

The assessment must distinguish:

- Default behavior.
- Documented recommended behavior.
- Supported optional behavior.
- Explicitly restricted behavior.
- Unsupported configuration behavior.
- Consumer-developed custom behavior.

### 21.4. Variant Aggregation

Multiple implementations of the same requirement must not independently increase the requirement's scoring weight.

Where a criterion applies across multiple configurations, its definition must specify how configuration-specific outcomes contribute to criterion satisfaction.

Reviewers must not select the best-performing configuration as the product-wide result without justification.

Reviewers must not automatically apply the worst configuration result to unrelated supported configurations.

### 21.5. Unverified Variants

Unverified material configuration variants must remain visible as assessment limitations.

The assessment must not claim product-wide satisfaction where the criterion requires verification across variants that remain unresolved.

### 21.6. Variant Security Findings

A demonstrated security deficiency in a supported configuration must remain visible with its affected configuration scope.

A favorable result in another configuration must not invalidate the finding.

## 22. Product Comparison

### 22.1. Comparison Preconditions

Direct numerical comparisons require sufficiently compatible assessment conditions.

Relevant conditions include:

- ARS version.
- Criterion catalog version.
- Weighting configuration.
- Responsibility scope.
- Assessment unit.
- Applicable operational scenarios.
- Relevant configuration scope.
- Evidence requirements.
- Result publication status.

Material differences must be disclosed.

### 22.2. Shared-Scope Comparison

Products may be compared using a predefined common requirement set.

The common scope must be established independently of the capabilities successfully implemented by the compared products.

Unsupported applicable capabilities must remain visible.

### 22.3. Cross-Profile Comparison

Products with different responsibility profiles may receive independently meaningful scores.

Those scores must not automatically establish a direct ranking across unrelated product scopes.

Profile Capability, Broad Capability Coverage, and shared-scope results must remain distinguishable.

### 22.4. Uncertainty-Aware Comparison

Where two comparable assessments have uncertainty ranges, the assessment must consider whether unresolved outcomes could change their numerical ordering.

A higher Observed Score must not automatically establish a higher complete-scope score.

### 22.5. Overlapping Ranges

Where comparable uncertainty ranges overlap, the numerical ordering may remain unresolved.

Overlapping ranges must not automatically establish equal product quality.

Additional evidence may resolve the ordering.

### 22.6. Non-Overlapping Ranges

Where the lower bound of one comparable result exceeds the upper bound of another, the numerical ordering is established under the defined scoring model and evaluated scope.

This does not establish universal product superiority or statistical significance.

### 22.7. Security-Aware Comparison

Security Gate Status and material security findings must remain visible in product comparisons.

A product with a higher Overall Score and a Failed Security Gate Status must not be presented as unconditionally preferable to a product with a lower score and no demonstrated gate failures.

### 22.8. Downstream Use

Consumers may set their own policies for comparison, ranking, procurement, confidence, coverage, security acceptance, certification eligibility, publication, and engineering priorities. A publication may restrict display to Qualified or Complete results, or include Provisional results with their scope and limitations. Such policies leave ARS result availability, scores, and qualification intact. Disclose the policy and preserve the interpretation restrictions in Sections 19 and 22. An exploratory comparison of sparse subsets cannot justify a definitive ordering of complete product results.

### 22.9. Score Precision

Minor numerical differences must not automatically be interpreted as meaningful product differences.

The assessment must consider scoring granularity, uncertainty, calibration limitations, and material differences in the underlying requirements.

## 23. Scenario-Specific Scoring

### 23.1. Scenario Definition

A scenario-specific assessment evaluates products against predefined requirements associated with a particular use case or operational environment.

Scenario definitions may establish:

- Required responsibilities.
- Required capabilities.
- Required security properties.
- Operational conditions.
- Minimum acceptable outcomes.
- Scenario-specific weights.
- Security gates.
- Mandatory suitability conditions.

### 23.2. Scenario Weighting

Scenario-specific weighting configurations must be defined independently of evaluated products.

They must be separately identified and versioned.

Scenario weights must not silently replace the default ARS weighting configuration.

### 23.3. Mandatory Requirements

A scenario may define requirements whose absence prevents suitability regardless of aggregate numerical results.

Mandatory scenario requirements must remain independently visible.

Failure to satisfy a mandatory scenario requirement must not be concealed through averaging.

### 23.4. Scenario Suitability

Scenario suitability must remain distinguishable from general product quality.

A high-quality specialized product may be unsuitable for a scenario requiring capabilities outside its scope.

A broad product may satisfy more scenario requirements while having lower implementation quality in particular areas.

## 24. Cross-Domain Assessments

### 24.1. Derived Assessment Views

Cross-Domain Assessments provide alternative views of existing criterion results.

Relevant views may include:

- Security.
- Privacy.
- Standards alignment.
- Reliability.
- Zero trust readiness.
- Enterprise readiness.
- Future readiness.

### 24.2. Independent View Definitions

Each cross-domain view must define its included criteria, applicability conditions, weights, and interpretation.

Cross-domain views must not be assembled solely from favorable product characteristics.

### 24.3. No Additional Overall Weight

A criterion may contribute to multiple cross-domain views.

These views must not independently add the same criterion's weight to the Overall Score.

Cross-domain assessments are derived evaluation perspectives rather than additional technical domains.

### 24.4. Standards Alignment

Standards alignment results must distinguish:

- General outcome satisfaction.
- Functional equivalence.
- Security equivalence.
- Interoperability.
- Demonstrated specification conformance.

A high standards alignment score must not automatically establish formal certification.

## 25. Numerical Precision and Presentation

### 25.1. Calculation Precision

Intermediate aggregation calculations must preserve sufficient numerical precision.

Intermediate scores must not be repeatedly rounded at each hierarchy level.

### 25.2. Display Precision

The initial display configuration reports aggregate scores and coverage percentages to one decimal place.

Atomic criterion scores remain integers.

Uncertainty lower bounds must be rounded downward and upper bounds upward at the selected display precision.

Displayed uncertainty ranges must not exclude possible results through rounding.

### 25.3. Deterministic Rounding

The rounding methodology must be documented and consistently implemented.

The initial display configuration uses round-half-up for ordinary non-negative numerical results.

### 25.4. Missing Values

Missing, unresolved, and non-applicable values must not be displayed as numerical zero.

The following representations are recommended:

| Representation | Meaning |
|---|---|
| 0.0 | Demonstrated numerical zero |
| N/A | Confirmed non-applicable scope |
| Unknown | Applicable outcome remains unresolved |
| Undetermined | Applicability remains unresolved |
| Unavailable | No numerical result can be established |

### 25.5. Numerical Labels

The initial ARS scoring configuration does not assign universal product grades such as Excellent, Secure, Enterprise-Ready, or Production-Ready based solely on score ranges.

Such labels require independently defined interpretation rules and validation.

## 26. Illustrative Calculations

The following examples use hypothetical products and simplified assessment scopes.

They do not establish actual product ratings.

### 26.1. Complete Technical Assessment

Assume a technical domain has the following fully verified dimension results.

| Dimension | Score | Weight |
|---|---:|---:|
| Capability | 80 | 35% |
| Quality | 92 | 45% |
| Experience | 75 | 20% |

```text
DomainScore =
    80 × 0.35
    + 92 × 0.45
    + 75 × 0.20

DomainScore = 84.4
```

### 26.2. Complete Overall Assessment

Assume the following complete assessment results.

```text
TechnicalScore = 84.4

ProductAssessmentScore = 90
```

The Overall Score is:

```text
OverallScore =
    84.4 × 0.85
    + 90 × 0.15

OverallScore = 85.24

DisplayedOverallScore = 85.2
```

### 26.3. Incomplete Criterion Assessment

Assume five equally weighted applicable criteria.

| Criterion | Atomic Score | Normalized Score |
|---|---:|---:|
| A | 4 | 100 |
| B | 3 | 75 |
| C | 4 | 100 |
| D | 2 | 50 |
| E | Unknown | Unassigned |

```text
ObservedScore =
    (100 + 75 + 100 + 50) / 4

ObservedScore = 81.25

WeightedVerificationCoverage = 80%

LowerBound = 65

UpperBound = 85
```

Report an Observed Score of 81.25 with Provisional status, 4 of 5 scored criteria, 80% weighted and count-based verification coverage, and bounds of 65 to 85. Disclose any wholly unassessed material areas.

Criterion E must not be assigned a zero score.

### 26.4. Incomplete Component Aggregation

Assume:

```text
TechnicalObservedScore = 90

TechnicalVerificationCoverage = 80%

ProductAssessmentObservedScore = 80

ProductAssessmentVerificationCoverage = 100%
```

The complete-assessment component weights remain 85% and 15%.

```text
VerifiedOverallWeight =
    0.85 × 0.80
    + 0.15 × 1.00

VerifiedOverallWeight = 0.83

VerifiedWeightedContribution =
    0.85 × 0.80 × 90
    + 0.15 × 1.00 × 80

VerifiedWeightedContribution = 73.2

OverallObservedScore =
    73.2 / 0.83

OverallObservedScore ≈ 88.1928

OverallVerificationCoverage = 83%

OverallLowerBound = 73.2

OverallUpperBound = 90.2
```

Directly averaging the component Observed Scores using their complete-assessment weights would produce an incorrect incomplete-assessment aggregation.

### 26.5. Comparable Uncertainty Ranges

Assume two products are evaluated against the same applicable requirements and weights.

| Product | Observed Score | Weighted Coverage | Uncertainty Range |
|---|---:|---:|---|
| Product A | 90 | 80% | 72–92 |
| Product B | 85 | 100% | 85–85 |

Product A has a higher Observed Score.

The available evidence does not establish that Product A has a higher complete-scope score.

### 26.6. Security Gate Failure

Assume a product has:

```text
OverallScore = 94

VerificationCoverage = 100%

SecurityGateStatus = Failed
```

The numerical result remains 94.

The assessment must explicitly identify the failed security requirement and its consequences.

The result must not be represented as an unqualified favorable security assessment.

### 26.7. Specialized Product

Assume a specialized product satisfies all applicable Capability requirements within its responsibility profile.

```text
ProfileCapabilityScore = 100

BroadCapabilityCoverage = 18
```

These results are not contradictory.

The product fully satisfies the evaluated capability requirements within its specialized scope while covering a limited portion of the broader reference catalog.

## 27. Assessment Reporting

Every published numerical assessment must identify:

- ARS version.
- Criterion catalog version.
- Weighting configuration.
- Evaluated assessment unit.
- Product version.
- Applicable responsibility profiles.
- Evaluated operational contexts.
- Assessment depth.
- Applicable criterion counts.
- Non-applicable criterion counts.
- Unresolved applicability counts.
- Verified criterion counts.
- Assigned criterion scores.
- Effective criterion weights.
- Capability results.
- Quality results.
- Experience results.
- Technical domain results.
- Technical Score.
- Product Assessment Score, where applicable.
- Overall Score, where applicable.
- Profile Capability results.
- Broad Capability Coverage, where evaluated.
- Assessment Coverage.
- Verification Coverage.
- Score Uncertainty Ranges.
- Assessment confidence.
- Result publication states.
- Security Gate Status.
- Material findings.
- Comparison limitations.
- Material evidence limitations.

The report must preserve sufficient information to reproduce the numerical aggregation.

## 28. Scoring Integrity and Anti-Gaming

### 28.1. Prohibited Score Manipulation

Reviewers must not:

- Exclude unsupported applicable requirements.
- Assign scores without sufficient evidence.
- Treat Unknown as successful satisfaction.
- Treat unavailable evidence as a demonstrated deficiency.
- Modify weights to favor an evaluated product.
- Duplicate scoring credit for equivalent outcomes.
- Conceal unfavorable configuration variants.
- Attribute unrelated external functionality to the evaluated product.
- Introduce undocumented numerical penalties.
- Suppress material security findings.
- Represent provisional results as complete.

### 28.2. Product Independence

The same criterion definitions, scoring anchors, applicability rules, evidence requirements, and weighting configurations must apply to comparable products.

Product ownership, commercial relationships, reviewer preferences, and implementation familiarity must not influence score assignment.

### 28.3. AI-Assisted Scoring

AI-assisted reviewers must produce traceable criterion evaluation records before numerical aggregation.

AI-generated numerical results must follow the same deterministic formulas as human-generated results.

An AI reviewer must not invent scores to complete an assessment report.

Where a deterministic scoring implementation is available, calculated results should be independently validated against the underlying criterion records.

### 28.4. Resource Consumption

Assessment duration, token consumption, number of agents, number of verification activities, and computational effort must not independently increase product scores.

These properties may describe assessment execution but do not establish criterion satisfaction.

### 28.5. Score Overrides

Manual overrides of calculated aggregate scores are prohibited.

Corrections must be made to the underlying criterion records, applicability decisions, or versioned weighting configuration.

The aggregate results must then be recalculated.

## 29. Calibration and Validation

### 29.1. Calibration Objectives

The scoring methodology must be validated against representative products, responsibility profiles, delivery models, and operational contexts.

Calibration must examine:

- Criterion interpretation consistency.
- Scoring anchor clarity.
- Reviewer agreement.
- Applicability consistency.
- Weight sensitivity.
- Evidence sufficiency consistency.
- Uncertainty interpretation.
- Security gate effectiveness.
- Comparison fairness.
- Duplicate scoring risks.
- Assessment feasibility.

### 29.2. Representative Assessment Set

Calibration should include products with materially different:

- Functional breadth.
- Implementation architectures.
- Security models.
- Delivery models.
- Evidence accessibility.
- Operational requirements.
- Product maturity.
- Integration approaches.

The calibration set must not be limited to products maintained by contributors to the standard.

### 29.3. Reviewer Agreement

Independent reviewers should evaluate common assessment material using the same criterion definitions.

Relevant disagreements must be examined to identify ambiguous requirements, insufficient scoring anchors, inconsistent evidence interpretation, or unclear applicability conditions.

Agreement must not be achieved by requiring reviewers to adopt a preferred product score.

### 29.4. Weight Sensitivity

Calibration must examine how reasonable weighting changes affect aggregate results and product comparisons.

Material ranking changes caused by small weighting adjustments must be disclosed.

Weight sensitivity analysis must not be used to select weights solely because they produce a preferred ranking.

### 29.5. Scoring Model Revisions

Changes to scoring scales, weights, aggregation formulas, publication thresholds, or gate rules must be versioned.

Revisions must include their rationale and expected methodological consequences.

Historical assessments must remain associated with their original scoring model.

### 29.6. Deterministic Implementation Validation

A future scoring implementation should include verification cases for:

- Complete assessments.
- Incomplete assessments.
- Empty applicable scopes.
- Zero verified weight.
- Non-applicable criteria.
- Undetermined applicability.
- Hierarchical normalization.
- Unequal criterion weights.
- Duplicate criterion references.
- Restricted score bounds.
- Configuration-specific results.
- Security gate aggregation.
- Publication thresholds.
- Rounding behavior.

Equivalent implementations must produce equivalent numerical results from equivalent assessment records.

## 30. Industry References

The ARS scoring methodology is an independently defined evaluation model informed by established product quality, security assessment, and vulnerability characterization practices.

The numerical weights, atomic scoring scale, uncertainty formulas, publication thresholds, and security gate model are ARS methodological definitions.

They must not be attributed to external standards without an explicit and accurate mapping.

### 30.1. Product Quality and Assessment

| Reference | Version / Publication | Relevance |
|---|---|---|
| [ISO/IEC 25010 — Product quality model](https://www.iso.org/standard/78176.html) | 2023 | Product quality characteristics and evaluation structure |
| [NIST SP 800-53A Rev. 5 — Assessing Security and Privacy Controls in Information Systems and Organizations](https://doi.org/10.6028/NIST.SP.800-53Ar5) | Revision 5, 2022 | Assessment procedures, evidence, depth, and coverage |
| [OWASP Application Security Verification Standard](https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release) | 5.0.0, 2025 | Application security verification requirements |
| [OWASP Software Assurance Maturity Model](https://owaspsamm.org/) | Version 2 model family | Structured software assurance and maturity assessment |

### 30.2. Vulnerability Characterization

| Reference | Version / Publication | Relevance |
|---|---|---|
| [Common Vulnerability Scoring System](https://www.first.org/cvss/v4.0/specification-document) | CVSS 4.0 | Vulnerability severity characterization |
| [Common Weakness Enumeration](https://cwe.mitre.org/) | Maintained catalog | Classification of software and hardware weaknesses |

CVSS characterizes vulnerability severity.

It must not be used as a direct substitute for ARS product scoring.

CWE identifiers may support finding classification.

The number of associated weaknesses must not independently determine product quality.

### 30.3. Reference Interpretation

External reference versions, applicable sections, revisions, and publication status must be maintained through the ARS reference catalog.

ARS does not establish formal certification against these publications.

### Publication Status Determination

Publication status MUST describe the completeness and evidential qualification of an assessment rather than the quality, security, or suitability of the evaluated product.

Publication status MUST be derived from validated assessment results using the following precedence:

A fully resolved empty applicable inventory is Not Applicable under Section 11.6. For other valid assessment records:

1. **Unavailable:** No Observed Score can be calculated.
2. **Complete:** An Observed Score exists, all applicable criteria have supported scores, all required instance verification is complete, and all applicability and qualification requirements are satisfied.
3. **Qualified:** An Observed Score exists and all minimum qualification requirements are satisfied, with some applicable scores still unassigned.
4. **Provisional:** An Observed Score exists and one or more qualification requirements remain unsatisfied or unresolved.

Invalid assessment records MUST be rejected or corrected before publication status is assigned.

Qualification requirements MUST be evaluated using unrounded internal values.

All unsatisfied or unresolved qualification requirements MUST remain independently identifiable. A failed requirement MUST NOT conceal other failed requirements.

Material assessment areas MUST be determined by the governing standard, applicable assessment scope, and established materiality rules rather than observed satisfaction results.

An unresolved material assessment area MUST NOT be silently excluded to establish qualification.

When no security-critical criteria are applicable, the security-critical verification requirement is satisfied only when the absence of applicable security-critical criteria has been established. An empty denominator MUST NOT be represented as a verified coverage percentage of 100%.

Security gate outcomes and confirmed critical security findings MUST remain independent from numerical publication status.

A Complete or Qualified assessment MAY contain confirmed security failures, including critical security findings. Such publication status MUST NOT override applicable security conclusion restrictions.

Review depth, reviewer type, model capability, reasoning effort, agent count, and reviewer confidence MUST NOT independently establish mathematical availability or qualification or modify qualification thresholds.

Publication status applies only to the assessment scope for which it was calculated. Complete baseline assessment publication MUST NOT imply complete verification of independent assessment views, emerging criteria, or broad capability coverage.

Publication status MUST be recalculated when applicable evidence, satisfaction results, applicability decisions, assessment scope, or governing standard requirements change.

Publication status MUST NOT be represented as security certification, regulatory compliance, or an unconditional production-readiness determination.

### Criterion adjudication order

1. Resolve applicability from the criterion expression and versioned scope facts. Record true, false or undetermined before using any satisfaction evidence.
2. Identify independently applicable material instances and their required within-instance cases. Fix the selection and any equivalence basis independently of their results.
3. Evaluate evidence sufficiency for the conclusion sought under the criterion revision. Apply [the evidence method](evidence.md#210-sufficient-static-evidence-and-proportional-investigation) and the [anchor-specific minimum](criteria.md#103-minimum-evidence). Authored tests do not establish an executed result.
4. Assign an instance anchor only when the evidence establishes its conditions and distinguishes it from alternatives. A demonstrated required-case failure may support a decisive anchor while other cases remain open. Missing evidence alone establishes no anchor. Record any justified bounds and remaining required verification independently of the scalar.
5. Apply the declared instance aggregation model. Assign a scalar only when the model and evidence establish one permitted anchor. Preserve unassigned results, bounds and outstanding instance obligations.
6. Calculate scores through the declared hierarchy using assigned contributions and the applicable denominators. Preserve unresolved applicability and report conditional results where required.
7. Calculate verification coverage and qualification. A fixed scalar can coexist with incomplete required instance verification.
8. Evaluate each applicable Security Gate from its independent scope, prohibited outcome and evidence requirements. Report its status alongside the numerical result.

A referenced criterion identifies a boundary, prerequisite, or reusable evidence as declared by that relationship. It cannot make an unrelated satisfaction score a precondition for an otherwise supported anchor. If an applicable property depends on a prerequisite fact, establish that fact at the relevant boundary and preserve uncertainty where the fact remains open.

### Configuration and Evaluation Instance Aggregation

A criterion may require independent assessment across multiple evaluation instances.

A required path, case, or interaction within an instance is part of the criterion’s evidence and anchor. It is not an independent score merely because it can be traced separately. For an anchor that requires every applicable path to succeed, establish the required path set before scoring and apply the anchor over that set. An independently applicable instance is a materially distinct configuration, component, role, or context evaluated against the criterion with its own applicability decision. Group variants only when evidence establishes equivalence for the assessed property, including relevant limits and adverse behavior. Record the class, representative and basis for equivalence. See [Applicability §14](applicability.md#14-configuration-and-evaluation-instances).

New or revised technical criteria MUST explicitly declare an instance aggregation model and its intended scope. A single-instance declaration MUST identify the assessment task or class independently of observed behavior. Where a criterion intentionally retains separate results, document the effect on scalar coverage.

The aggregation model for distinct instance outcomes MUST be declared by the criterion specification and MUST NOT be selected according to observed satisfaction results. If the criterion omits a declaration, one independently established material instance or one proven property-equivalent class can supply its own result without cross-instance aggregation. If multiple materially distinct instances remain and no rule governs their combination, retain the instance outcomes and leave the scalar criterion satisfaction unassigned. Keep confirmed applicability and the applicable coverage denominator. Do not infer a model from catalog defaults, equal observed scores, schema validity or the outcome of the investigated subset.

Retain the criterion and assessment revision in reported results. A new aggregation declaration can change which scalar outcomes are defensible and therefore affect coverage and comparisons, even when anchors and weights are unchanged. Compare like revisions and scope, or disclose the difference and recalculate from compatible evidence where possible.

#### Single Instance

The `single-instance` aggregation model uses the satisfaction result of exactly one declared evaluation instance.

The selected instance MUST be established independently of its satisfaction result.

#### Minimum Satisfaction

The `minimum-satisfaction` aggregation model uses the lowest satisfaction score among applicable evaluation instances.

Confirmed Not Applicable instances MUST be excluded.

Applicable instances with unassigned satisfaction MUST NOT be silently excluded.

Assign the aggregate satisfaction score when sufficient evidence fixes the minimum across every admissible completion of the evaluation instance record. At least one confirmed applicable instance must exist. Establish the instance scope independently of the result and account for all material configurations, including unknown and potentially applicable instances.

For a confirmed applicable instance with a supported score of zero, the minimum is zero. Additional instances can neither lower it below the scale floor nor raise it. This rule requires evidence sufficient to establish that instance's applicability and zero anchor under the effective scope. A material unresolved conflict about either fact prevents using that instance to fix the minimum.

In other cases, establish a sound lower and upper bound for the minimum across the admissible outcomes. The default bounds for an unexamined, potentially applicable instance are zero and the model maximum. A confirmed applicable instance with a supported score supplies an upper bound. Narrow instance bounds only when evidence establishes them. Assign a score only if the aggregate bounds coincide at a permitted anchor. Otherwise leave satisfaction unassigned and report the observed instance minimum separately where available.

For example, a confirmed applicable instance at 2 and a second applicable instance with possible scores of 0, 2 or 4 leave the minimum bounded by 0 and 2. If evidence rules out 0 for the second instance, the minimum is 2 even if that instance remains unassigned. A successful representative instance never establishes a maximum by itself. Reuse positive evidence across instances only upon demonstrating material equivalence for the scored property.

Keep each instance's applicability and verification status. Report unexamined instances, unresolved configurations, missing verification obligations and their effect on qualification and gates. Use the established minimum in Observed Score, score coverage and uncertainty calculations once at the criterion's effective weight. Critical verification coverage counts a criterion only when its required verification is complete. Gate passage requires independently sufficient evidence under the gate specification.

#### Separate Results

The `separate-results` aggregation model preserves independent evaluation instance results.

It MUST NOT implicitly calculate an average, minimum, maximum, or other scalar aggregate score.

A scalar contribution to a parent assessment requires an independently declared aggregation or assessment-scope policy.

Until such a policy is established, separate results MUST remain independently reported and MUST NOT be silently excluded from an applicable parent assessment.

#### Applicability and Empty Results

Unresolved applicability MUST NOT be interpreted as confirmed inapplicability.

An empty candidate instance set MUST NOT independently establish criterion satisfaction or inapplicability.

When all declared candidate instances are confirmed Not Applicable, the criterion produces no satisfaction score.

#### Weight Preservation

Evaluation instance count MUST NOT independently modify the effective weight of an atomic criterion.

Multiple deficient instances MUST remain traceable without multiplying the criterion's numerical weight.

Configuration-specific security findings MUST remain visible independently of numerical aggregation.

Instance-level verification completeness MUST remain distinguishable from criterion-level score availability and assessment-wide verification coverage.

## 31. Specification Status

This document defines the initial ARS scoring and aggregation methodology.

The following elements constitute experimental baseline definitions:

- Atomic scoring scale from 0 to 4.
- Criterion-specific permitted score sets.
- Hierarchical weighting.
- Equal default technical domain weights.
- Capability, Quality, and Experience weights of 35%, 45%, and 20%.
- Technical and Product Assessment weights of 85% and 15%.
- Observed Score calculation.
- Weighted and count-based coverage.
- Score Uncertainty Range.
- Independent Security Gate Status.
- Initial numerical publication thresholds.
- Scope-aware comparison rules.

Final criterion-specific scoring anchors, reference capability catalogs, scenario definitions, security gate conditions, and calibrated weighting configurations remain to be established.

The methodology must be validated through independent assessment experience before being represented as a stable scoring standard.
