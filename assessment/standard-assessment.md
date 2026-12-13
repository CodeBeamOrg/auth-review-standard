# Standard Assessment

## Workflow

1. Record the product URL, exact version or commit, edition, ARS revision, and the result scope. Identify any excluded editions and deliberately selected scenarios or configurations. A repository URL is a sufficient starting point for discovery.
2. Locate relevant repositories, packages, modules, integrations, and external services. Record component versions, compatibility, functional availability, prerequisites and maintenance or support evidence. Allocate product, component, developer, operator, and provider responsibilities and identify trust crossings. See [Product and Component Boundaries](../standard/profiles.md#42-product-and-component-boundaries).
3. Record profiles, supported and required scenarios, conformance claims, and applicability facts with their evidence and configuration. Use the [IDN.01 capability mapping](../standard/applicability.md#77-required-capability-conditions). Assess each declared expression against true, false, or unknown facts. Retain factual exclusions and unresolved facts in the record.
4. Inventory the material evaluation instances for each applicable criterion. Use shared evidence where it demonstrates equivalence for the evaluated property. Inspect public contracts, effective configuration, implementation and execution flows, documentation, and test artifacts. Use targeted execution for material uncertainties that require it.
5. Assign the evidenced anchor for each applicable instance. Record the criterion revision, relevant path or task, evidence sufficiency and confidence, deficiencies, and limitations. Record each test artifact and execution according to the evidence available. Keep scores unassigned when the anchor cannot be established. Apply the criterion's declared aggregation.
6. Calculate observed scores, coverage, uncertainty bounds, and reporting status for the intended scope and its dimensions under the [scoring methodology](../standard/scoring.md). Reconcile the counts to the candidate inventory. Evaluate [Security Gates](../standard/security-gates.md) independently, including retained integration guarantees and unresolved verification obligations.
7. Report the result for the declared scope using the structure below. Record enough evidence references, methods, scope facts, and calculation inputs for another reviewer to reproduce the assessment.

## Report

| Result scope | Assessment score and status | Bounds | Scored / applicable | Unassigned applicable | Applicability resolved / candidates | Weighted / count coverage |
|---|---|---|---|---|---|---|
| Declared scope | Value and Complete, Qualified, or Provisional status, or Unavailable | Lower to upper | Counts | Count | Counts and percentage | Percentages |
| Capability | As above | | | | | |
| Quality | As above | | | | | |
| Experience | As above | | | | | |

- **Qualification and confidence** Record unmet requirements, evidence confidence, conditional bounds, unresolved applicability count, and material verification gaps. For an Unavailable headline, label any Observed Score as a diagnostic over the scored subset. Use N/A for an empty resolved scope and show its denominator.
- **Security Gates** Show each gate's scope, result, evidence, and security conclusion limitations. Preserve Failed and Undetermined outcomes prominently.
- **Material deficiencies and gaps** Identify confirmed deficiencies with evidence, then list unresolved questions and missing evidence separately. Identify inspected behavior, inspected test artifacts, actual executions, and deployed observations with their coverage and limitations.
- **Scope and ecosystem** Record assessed version, ARS revision, criterion inventory, configuration instances, component versions and delivery models, excluded scope, and responsibility and trust boundaries. Attach the fact worksheet and criterion records with evidence references and calculation inputs.
