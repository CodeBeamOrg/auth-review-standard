# Standard Assessment

## Workflow

1. Identify the product, exact version or service release, edition, ARS revision, and result scope. A product, service, documentation, or repository URL can start discovery. Identify excluded editions and any deliberately selected scenarios or configurations.
2. Locate relevant repositories, packages, modules, integrations, and external services. Record component versions, compatibility, functional availability, prerequisites and maintenance or support evidence. Allocate product, component, developer, operator, and provider responsibilities and identify trust crossings. See [Product and Component Boundaries](../standard/profiles.md#42-product-and-component-boundaries).
3. Record profiles, supported and required scenarios, conformance claims, and applicability facts once per relevant scope and configuration, with evidence. Reference those facts from each applicable decision. Use the [Identity and Authentication scope and capability mapping](../standard/applicability.md#77-required-capability-conditions). Assess each declared expression against true, false, or unknown facts. Retain factual exclusions and unresolved facts in the record.
4. Inventory the material evaluation instances for each applicable criterion. Use shared evidence where it demonstrates equivalence for the evaluated property. Inspect public contracts, effective configuration, implementation and execution flows, documentation, and test artifacts. Use targeted execution for material uncertainties that require it.
5. Assign the evidenced anchor for each applicable instance. Record the criterion revision, relevant path or task, evidence sufficiency and confidence, deficiencies, and limitations. Record each test artifact and execution according to the evidence available. Keep scores unassigned when the anchor cannot be established. Apply the criterion's declared aggregation.
6. Calculate Observed Scores, coverage, uncertainty bounds, and qualification for the declared scope, evaluated domains and subdomains, dimensions, and evaluated Product Assessment areas under the [scoring methodology](../standard/scoring.md). Reconcile the counts to the candidate inventory. Evaluate [Security Gates](../standard/security-gates.md) independently, including retained integration guarantees and unresolved verification obligations.
7. Report the result for the declared scope using the structure below. Record enough evidence references, methods, scope facts, and calculation inputs for another reviewer to reproduce the assessment.

## Authentication policy evidence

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

## Report

Start with the numerical results and the Security Gate outcomes. Show every calculable Observed Score with its result scope, status, coverage, and bounds. A Provisional result remains in the summary even if its scope is sparse or conditional. If a higher-level score is Unavailable, give the reason and include the available lower-level results in the same summary.

| Result scope | Observed Score and status | Scored / applicable, unassigned | Not Applicable / Undetermined | Applicable weight / count verified | Applicability resolved | Bounds and their scope |
|---|---|---|---|---|---|---|
| Declared scope | Score and Complete, Qualified, or Provisional, or Unavailable | Counts | Counts | Percentages | Resolved / candidates and percentage | Lower to upper, with conditional or full scope |
| Each evaluated technical domain and subdomain | Same fields | | | | | |
| Capability, Quality, and Experience | One row per evaluated dimension | | | | | |
| Each evaluated Product Assessment area | Same fields | | | | | |

- **Qualification and evidence, by result row.** Give qualification and all unmet or unresolved requirements, evidence confidence, runtime and other material verification limitations, and wholly unassessed applicable dimensions or areas. A conditional row uses the confirmed applicable inventory for its numerical result and verification coverage and includes undetermined candidates in the applicability counts. For a resolved empty applicable inventory, show N/A for the score, bounds, and verification percentages and retain the applicability counts.
- **Security Gates.** Place each gate's outcome, scope, and relevant security conclusion restrictions with the summary. Keep Failed and Undetermined outcomes visible irrespective of score or qualification.
- **Material deficiencies and gaps.** Identify confirmed deficiencies with evidence, then list unresolved questions and missing evidence. Distinguish inspected behavior, inspected test artifacts, actual executions, and deployed observations.
- **Scope and reproducibility.** Record assessed version, ARS revision, criterion inventory, material instances, component versions and delivery models, exclusions, and responsibility and trust boundaries. Attach the shared fact worksheet, evidence references, criterion records, and calculation inputs.
