# Standard Assessment

## Workflow

Use the [modular technical assessment procedure](modular-technical-assessment.md) to share
discovery, run domain work independently, resume investigation, and consolidate results.
It applies the workflow below and the same evidence and scoring requirements.

1. Identify the product, exact version or service release, edition, ARS revision, and result scope. A product, service, documentation, or repository URL can start discovery. Identify excluded editions and any deliberately selected scenarios or configurations.
2. Locate relevant repositories, packages, modules, integrations, and external services. Record component versions, compatibility, functional availability, prerequisites and maintenance or support evidence. Allocate product, component, developer, operator, and provider responsibilities and identify trust crossings. See [Product and Component Boundaries](../standard/profiles.md#42-product-and-component-boundaries).
3. Record profiles, supported and required scenarios, conformance claims, and applicability facts once per relevant scope and configuration, with evidence. Reference those facts from each applicable decision. Use the [domain scope and capability mapping](../standard/applicability.md#77-required-capability-conditions). Assess each declared expression against true, false, or unknown facts. Retain factual exclusions and unresolved facts in the record.
4. Identify the technical flows and their material variants. Map applicable criteria to them, inventory the evaluation instances for each property, and trace effective implementation paths. Capture reusable evidence once and record why it supports each property and scope.
5. Assign the evidenced anchor for each applicable instance. Record the criterion revision, relevant path or task, evidence sufficiency and confidence, deficiencies, and limitations. Use targeted investigation for material uncertainties that prevent adjudication or leave a required verification obligation open. Apply the declared aggregation. Preserve unassigned results and report verification obligations independently of any established scalar.
6. Calculate Observed Scores, coverage, uncertainty bounds, and qualification for the declared scope, evaluated domains and subdomains, dimensions, and evaluated Product Assessment areas under the [scoring methodology](../standard/scoring.md). Reconcile the counts to the candidate inventory. Evaluate [Security Gates](../standard/security-gates.md) independently, including retained integration guarantees and unresolved verification obligations.
7. Report the result for the declared scope using the structure below. Record enough evidence references, methods, scope facts, and calculation inputs for another reviewer to reproduce the assessment.

## Trace technical flows

A technical flow is a unit of investigation for an operation or interaction. Criteria remain the
scoring units. Map a criterion to every material flow it depends on. One flow may supply evidence
to multiple criteria, and one criterion may need several flows or evaluation instances.

1. Start from the scoped responsibility, supported entry points and intended actors. Identify the
   independently applicable requirements and material settings, provider or product variants.
2. Trace the selected implementation from entry to the evidence boundary for the property. Relevant
   stages may include configuration resolution, authority and prerequisites, orchestration, state
   changes, persistence, transaction or conflict handling, integrations, and returned results.
   Include the final consumer when the property concerns enforcement or actor-visible behavior.
3. Record versioned facts once, including how effects or adverse outcomes follow, implementation
   boundaries, assumptions, and evidence references. Group only evidenced equivalents. A setting
   that changes behavior for one property may be irrelevant to another.
4. Reference the facts from each criterion's own applicability, instance, case and anchor record.
   Identify the specific evidence that supports the conclusion and any contrasting evidence.
5. Once sufficient evidence fixes the anchor, direct further work to unresolved material anchors,
   required instance or gate verification, or additional assurance required by the review depth.
   Record those purposes separately from optional corroboration.

A reusable flow record includes the pinned product and component versions, entry and end boundaries,
actor and required outcome, effective settings and variants, evidence references, material adverse
cases, and a fact with its conditions. At each reuse site, record the criterion revision, property,
instance, within-instance cases and reason that the fact applies. This can be recorded in the existing
evidence register and criterion records. See the [worked examples](flow-based-assessment-examples.md).

## Select scope, instances and evidence

1. Name the property and the supported or required operation. Identify the product’s retained decision, enforcement or delivery duty, including the part performed by another component.
2. Record the shipped default, recommended-use settings and scoped supported alternatives. Note the effective configured path, who selects it and what the provider or host promises.
3. Identify differences that can change this property or an adverse outcome. Consider provider behavior, effective policy, actor, trust crossing, state age and operating conditions. Preserve distinct applicability decisions.
4. Group variants only where evidence shows the same property and relevant adverse behavior. Different front ends may share an equivalent normalized-input decision path. A separate verifier or provider cache with different failure behavior remains a distinct instance even if it implements the same interface. Independently show that stricter and looser policy settings select equivalent behavior before grouping them.
5. Trace representative cases for each material class, including the required-path cases within that class. Avoid a Cartesian product of unrelated settings. A known supported difference or adverse path remains in scope. Apply only the [declared aggregation rule](../standard/scoring.md#configuration-and-evaluation-instance-aggregation) to distinct instance outcomes.
6. Record class membership, the representative, the evidence for equivalence, and unresolved differences. Do not claim equivalence for an unexamined path just because the successful path passed.

### Allocate responsibility

For a reference service with a bundled verifier and a supported remote verifier, the shipped default and recommended deployment settings each have a documented security boundary. An unsafe shipped default remains a finding even if the recommended setting is safer. A supported fallback that changes the decision is an in-scope variant when applicable. A host-supplied hook may implement arbitrary policy; assess the documented hook contract, supplied implementations and product-owned validation or fallback. Attribute a bespoke consumer algorithm to the consumer. For a delegate, verify the product’s selection, trust checks, result interpretation and adverse response. Unavailable external assurance leaves the relevant delegated claim unverified unless other evidence establishes it. See [Profiles §§4.2 and 8.5](../standard/profiles.md#42-product-and-component-boundaries) and [Dimensions §5.9](../standard/dimensions.md#59-quality-and-configuration-variants).

### Choose proportionate verification

A static trace can establish a configured rejection if it identifies the entry and effective setting, follows all material paths into the decision and its consumer, and demonstrates that an unavailable response reaches rejection without a working alternative. A registered validator or an isolated guard cannot establish that result: the fallback can still reach acceptance. If inspection or version-aligned equivalent assurance cannot resolve the effective path, use proportionate targeted execution. Where the property or minimum requires observations, empirical measurements, independent corroboration or specific adverse cases, retain those requirements. A complete integrated source and configuration trace need not add a second method solely for confirmation.

An authored test establishes the scenario and expected assertion; cite the separate execution record to assert what ran and what happened. An inspected Experience walkthrough can establish the intended actor’s supported task, prerequisites, successful and unsuccessful feedback, and next actions if the interaction contract is sufficiently evidenced. It does not establish actual operator behavior. Establish absence through a bounded review of supported routes, configurations and delegates, and establish an adverse outcome through its cause and effect. Missing evidence alone establishes neither. See [Evidence §§2.6–2.8, 6, 8 and 13.3](../standard/evidence.md#133-standard-assessment) and [Dimensions §6.10](../standard/dimensions.md#610-experience-verification).

### Match the outcome to the evidence

Consider an assessed administrative disposition task and its required functional operation. A complete supported trace of the operation and its resulting state can support full Capability satisfaction. For an Experience anchor that permits a middle result, a walkthrough can establish selection and effects but show a missing required next action after rejection; assign the documented middle anchor only when the omission is demonstrated. If an independently required operation is demonstrably unavailable, retain applicability and assign zero when that is the defined anchor. An observed unauthorized disposition can support the matching failure anchor and a separate gate finding when the gate’s prohibited outcome is established.

If an unexamined required case leaves multiple anchor outcomes possible, record the instance as applicable and unscored. An independently supported decisive anchor can coexist with open verification cases. If the relevant predicate is confirmed false, record Not Applicable with the reason. If the expression is still undecidable, record Undetermined applicability. A verified applicable zero fixes a declared minimum across other unresolved instances, but does not complete their critical verification or establish gate passage. Preserve those gaps and qualification independently.

### Reuse evidence across domains

For an authoritative account restriction, record the pinned change event, affected identity and authority, propagation observations and effective state/decision at each inspected consumer. Refer to those same observations wherever they support the relevant property:

- **IDN** traces the identity’s status and effective eligibility.
- **ATH** traces whether the affected authentication operation can still complete.
- **STM** traces whether already issued access material remains accepted.
- **AZN** traces the decision and enforcement of the scoped operation.
- **PFD** traces any supported cross-authority withdrawal and retained relying decision.
- **INF** traces the applicable delivery or convergence guarantee, including relevant partitions or retry.

One persisted status change cannot establish every downstream effect. A bound at the replication layer cannot establish consumer enforcement. Preserve separate applicability, anchors, evidence sufficiency and gate conclusions. Reuse only version-aligned and scope-aligned observations.

## Effective policy evidence

Establish the independently applicable security obligation for the assessed property before evaluating the
effective policy. Use the applicable ARS requirement, scoped threat model or scenario, independently
specified operating or deployment requirements, and applicable standards obligations or verified
conformance scope. Record the source, applicability and allowed discretion in the fact worksheet.
A product document can establish what the product implements or undertakes. It cannot by itself
establish that its selected policy satisfies an independent requirement.

Evaluate the effective policy against that obligation, then trace enforcement of the policy in the
relevant paths and material configurations. A proven policy shortfall is a deficiency for the affected
criterion, even when enforcement follows the configured policy. When the obligation or effective behavior
cannot be established from available evidence, leave satisfaction unassigned unless an anchor can
otherwise be supported. Apply these checks within each criterion's existing outcome and anchors.
They do not establish a separate scored requirement.

For example, determine the appropriate bounds for an online guessing exposure from the scoped evidence
type and threat model. NIST SP 800-63B-4 section 3.2.2 specifies normative throttling requirements
where invoked by its authenticator types. Consider them within that publication's scope. ARS does not
prescribe one universal attempt threshold or require lockout in all products.

## Whole-product integration example

A resource server ships and supports a remote validation adapter. Its stated compatibility and integration evidence show that a particular provider returns decisions for the intended recipient. Trace the server's retained duties in the effective adapter configuration, including trust in the reply, binding to the submitted material and rejection when required evidence is missing. Credit the working supported path where evidence is sufficient. Assess the delegated provider guarantee only to the extent supported by evidence of the actual provider version and configuration. An extension point with no supported compatible implementation provides evidence for extensibility alone. Record the provider's boundary, gaps and gate implications.

## Delegated authorization decision example

An application calls a supported, versioned decision provider before a protected document update.
The provider evaluates a policy for a subject, target document, operation and applicable context.
Inspect its decision contract, supported configurations and version-specific integration evidence
before relying on its decision result. Record the provider's duty separately from the application's.

The application owns trusted decision origin, request association, decision age under the scoped
policy, and final enforcement. Trace an applicable permit with a write restriction to the actual
effect, and trace a prohibition or unavailable result to the documented behavior. A restriction
can be satisfied by writing only the permitted properties. A provider that produces decisions
without owning the effect is assessed for its decisions, not application-level enforcement.
A hypothetical adapter does not establish an effective supported integration.

## Report

### Assessment Scorecard

Every report MUST begin with an Assessment Scorecard before detailed findings or methodology. Use **Overall ARS Score: XX.X / 100** for a full assessment, **Technical Assessment Score: XX.X / 100** for a six-domain technical-only assessment, and **Scoped ARS Score: XX.X / 100** for other partial assessments. State the evaluated release, domains and scope exclusions with the headline. Use Unavailable when no mathematically valid score exists and Not Applicable only for a resolved empty applicable inventory. Display aggregate scores to one decimal place and retain full precision in calculation inputs and aggregation.

Show every valid Observed Score, including Provisional scores, with its qualification, conditional applicability, counts, weighted and count-based verification coverage, critical verification coverage, applicability resolution, uncertainty bounds and independent Security Gate status. Include available lower-level results when a parent result is Unavailable. Calculate each score using normative effective weights and weighted contributions. Do not average domain scores as equally weighted observations.

| Result scope | Observed Score and status | Scored / applicable, unassigned | Not Applicable / Undetermined | Applicable weight / count / critical verified | Applicability resolved | Bounds and their scope |
|---|---|---|---|---|---|---|
| Declared scope | Score and Complete, Qualified, or Provisional, or Unavailable | Counts | Counts | Percentages | Resolved / candidates and percentage | Lower to upper, with conditional or full scope |
| Each evaluated technical domain and subdomain | Same fields | | | | | |
| Capability, Quality, and Experience | One row per evaluated dimension | | | | | |
| Product Assessment total and evaluated areas, where included | Same fields | | | | | |

- **Qualification and evidence, by result row.** Give qualification and all unmet or unresolved requirements, evidence confidence, runtime and other material verification limitations, and wholly unassessed applicable dimensions or areas. A conditional row uses the confirmed applicable inventory for its numerical result and verification coverage and includes undetermined candidates in the applicability counts. For a resolved empty applicable inventory, show Not Applicable for the score, bounds, and verification percentages and retain the applicability counts.
- **Instance verification.** List unexamined or unresolved material instances, including those under an assigned aggregate score. Identify outstanding required verification, effects on critical coverage and qualification, and unassigned applicable criteria.
- **Security Gates.** Place each gate's outcome, scope, and relevant security conclusion restrictions with the summary. Keep Failed and Undetermined outcomes visible irrespective of score or qualification.
- **Material deficiencies and gaps.** Identify confirmed deficiencies with evidence, then list unresolved questions and missing evidence. Distinguish inspected behavior, inspected test artifacts, actual executions, and deployed observations.
- **Scope and reproducibility.** Record assessed version, ARS revision, criterion inventory, material instances, component versions and delivery models, exclusions, and responsibility and trust boundaries. Attach the shared fact worksheet, evidence references, criterion records, and calculation inputs.

### Core Technical Assessment scope

A Core Technical Assessment covers Identity, Authentication, Session & Token Management, and
Authorization for the declared product version and inventory. Its Assessment Scorecard uses
**Scoped ARS Score: XX.X / 100** and identifies Protocols & Federation, Infrastructure and Product
Assessment as outside this scope. Apply the existing hierarchical weighting within the scope.
Include each of the four evaluated domain rows and the three dimension rows, even where their
results are Unavailable or Not Applicable under the applicable scoring rules.

### Six-domain Technical Assessment scope

Report the aggregate of all six technical domains under the existing Technical Score rules. The
Assessment Scorecard leads with **Technical Assessment Score: XX.X / 100** and identifies Product
Assessment as outside scope. List Identity, Authentication, Session & Token Management,
Authorization, Protocols & Federation, and Infrastructure as individual domain rows. Include
Capability, Quality, and Experience, scored and applicable counts, weighted, count-based, and critical
verification coverage, qualification, applicability resolution, uncertainty bounds, and independent
Security Gate status. Preserve precision in calculation and display aggregate scores to one decimal
place. Use the effective weighted contributions under the normative hierarchy when verification is
incomplete. An established minimum contributes once at the criterion weight even if instance
verification is incomplete. Report unresolved applicability and unassigned results with the scope
and interpretation of the resulting score. Use the Overall ARS Score heading for the full assessment
that includes Product Assessment under its normative weighting.

For the synthetic six-domain numerical fixture, the headline is **Technical Assessment Score: 72.7 / 100**.
Its status is Provisional with conditional applicability. Six of seven confirmed applicable criteria
are scored, weighted verification coverage is 91.7%, and count-based verification coverage is
85.7%. Critical coverage is 0 of 1, and applicability is resolved for 7 of 8 candidates. Conditional bounds are 66.7–75.0, and the independent gate remains Failed.

### Worked scorecard

**Scoped ARS Score: 43.8 / 100** · **Provisional** · Confirmed applicability only

Hypothetical release A, STM access establishment only. Other subdomains, domains and Product Assessment are outside scope. Five candidates include one unresolved candidate. The confirmed inventory contains one Capability criterion at 4, one Quality criterion with an established minimum of 0 and incomplete instance verification, and two unassigned Experience criteria. Effective dimension weights are 35%, 45%, and 20%, respectively. Observed Score is 35 ÷ 0.80 = 43.75. The applicable unassigned weight is 20%, yielding conditional bounds of 35.0–55.0.

| Result scope | Observed Score | Qualification | Scored / applicable | Weight / count verified | Critical verified | Applicability resolved | Bounds |
|---|---:|---|---:|---:|---:|---:|---|
| Scoped result / STM / STM.01 | 43.8 | Provisional, conditional | 2 / 4 | 80% / 50% | 0 / 1 | 4 / 5 (80%) | 35.0–55.0, conditional |
| Capability | 100.0 | Complete | 1 / 1 | 100% / 100% | Not Applicable | 1 / 1 (100%) | 100.0–100.0 |
| Quality | 0.0 | Provisional | 1 / 1 | 100% / 100% | 0 / 1 | 1 / 1 (100%) | 0.0–0.0 |
| Experience | Unavailable | Unavailable | 0 / 2 | 0% / 0% | Not Applicable | 2 / 3 (66.7%) | 0.0–100.0, conditional |

Independent Security Gate status is Undetermined for establishment. The known Quality deficiency concerns a documented issuance constraint whose security consequence remains unresolved. One required Quality instance is unexamined. Two applicable Experience scores are unassigned. One Experience candidate has unresolved applicability.
