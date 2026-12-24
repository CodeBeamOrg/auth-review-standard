# Normative consistency and scoring readiness

The review covers the 522 technical criteria in the 39 authored subdomain catalogs at base commit
`2ae3e17aa81267eb6e7975add431288142973527257ccc9b142f8883902277fd`. The
[criterion consistency register at PR #11](https://github.com/CodeBeamOrg/auth-review-standard/blob/18b9f326495b593c31ae01d3ebf3a4853e7b5df3a938a81200e541240af3a418/assessment/criterion-consistency.jsonl) has one JSON record per criterion and
records its property, baseline and proposed revisions and aggregation, disposition, and rationale.
Review findings concern the standard and use no product assessment as test evidence.

| Catalog measure | Before | After |
| --- | ---: | ---: |
| Technical criteria | 522 | 522 |
| Binary / ternary / ordinal | 496 / 22 / 4 | 496 / 22 / 4 |
| Minimum satisfaction | 502 | 518 |
| Single instance | 3 | 4 |
| Separate results | 0 | 0 |
| Missing aggregation declaration | 17 | 0 |

The 17 omission dispositions include three Capability and fourteen Experience criteria. Sixteen use
minimum satisfaction because their property applies independently to each scoped delivery contract or
required workflow, and success on one cannot supply the property on another. Adaptive policy
administration uses the existing single-instance model, because the criterion measures one declared
representative conflict-and-preview exercise. No criterion silently falls back to an undeclared model.

The three existing single-instance criteria (IDN-01-C-001 through C-003) evaluate product-scope
representation tasks. Their required subject or extension variants remain evidence cases inside that
task. If an assessment retains materially different properties that do not fit the declared task, it
must preserve that limitation and keep any unsupported scalar unassigned.

## Confirmed defects and changes

| Criterion | Defect | Correction |
| --- | --- | --- |
| IDN-02-C-007 | Status updates could trigger applicability even though the evidence rule redirects specialized transitions. | Require a scoped independent lifecycle record modification scenario in conjunction with required identity update. Required but unsupported edits remain applicable. Q-003 and Q-004 retain their original predicates. |
| IDN-02-E-001 | Distinct disposition workflows had no aggregation declaration. The anchors did not quantify mixed cases within a workflow. | Use minimum satisfaction across required workflows and explicit per-workflow conditions for target, effect and handling incomplete outcomes. |
| ATH-02-E-003 | A clear rejected enrollment with actionable next steps could fall between anchors that required confirmation of success for full satisfaction. | Evaluate whether the enrollment disposition is determinable and the next action is available for both successful and unsuccessful outcomes. |
| ATH-07-Q-005 | Minimum evidence required tracing downstream enforcement even though the property and anchors concern the risk decision. | Trace policy, independent obligations and effective decision behavior. Retain corroboration and assess downstream enforcement under its own criterion. |
| IDN-05-C-003 | A representative relationship trace alone could not support the universal anchor across genuinely distinct required relationship classes. | Trace each required relationship class or an evidenced equivalence class. |

The register identifies all 19 changed criterion revisions and their individual rationales. The
other 14 aggregation omissions are classified as normative ambiguities. The register also records
ten intentional designs, three assessment execution limitations, and 490 criteria for which the
review found no specific conflict.

## Review and validation

The review screened the full inventory for applicability bindings, related references and prerequisites,
anchor model and text, minimum evidence, and aggregation. The semantic follow-up focused on missing
declarations, all nonbinary anchors, scope redirects, and apparent mismatches between requirements and
evidence. The register records the review disposition. A no-change entry is a screening conclusion
and does not certify that prose anchors exhaust every possible behavior.

The validator checks the register inventory, recognized aggregation, anchor keys and duplicate text,
resolved applicability and criterion references, and base-to-head criterion revision changes. Existing
schema, dependency, and prerequisite cycle checks remain active. The new fixtures cover specialized
status transitions, required but unsupported and optional capabilities, unknown applicability, and
distinct disposition workflows. They exercise a supported intermediate and zero, an unresolved
minimum, and the difference between an assigned score and incomplete instance verification. Existing
partial result fixtures preserve independent Security Gate uncertainty.

Run the combined suite from the repository root with
`node tests/identity-model/check.cjs . <base-checkout>` after installing its locked dependencies.
The local run passed with Node 24.22.1 against the baseline checkout. It compiled seven schemas,
parsed 75 YAML documents, exercised 169 applicability cases, 22 hierarchical reporting vectors,
eight known-minimum numerical cases, and the additional instance, revision and modular fixtures.
Forty-eight existing semantic vectors passed structural checks. The validator does not determine
the semantic truth of applicability facts, evidence sufficiency, material equivalence or the
correctness of prose anchors. Those judgments remain with the evaluator.
