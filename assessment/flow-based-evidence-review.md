# Flow-based evidence consistency review

The review started from ARS commit `18b9f326495b593c31ae01d3ebf3a4853e7b5df3a938a81200e541240af3a418`.
It examined evidence requirements for technical criteria across all six domains. The resulting rules
support property-specific inspection and reuse while retaining applicable security and evidence
requirements. The examples and regressions use synthetic cases.

## Review scope and method

| Domain | Criteria screened |
|---|---:|
| Identity | 73 |
| Authentication | 86 |
| Session and Token Management | 80 |
| Authorization | 92 |
| Protocols and Federation | 87 |
| Infrastructure | 104 |
| **Total in 39 catalogs** | **522** |

The inventory pass compared declared verification methods and screened requirements, anchors,
minimum evidence and limitations for execution and test language, exhaustive scope, hypothetical
defects, and evidence reuse or corroboration. Of the 522 records, 33 contained direct execution,
test, exhaustive, or hypothetical language in those fields. The semantic follow-up examined those
candidate clauses, the 26 nonbinary criteria for anchor-specific evidence conflicts, evidence-method
restrictions and representative configuration and reuse clauses. All 522 records list at least one
analysis, inspection or assessment method. The method list does not by itself establish that a
particular evidence set is sufficient. A screening result does not certify every future application
of a prose anchor.

| Finding | Disposition |
|---|---|
| **IDN-02-E-001 r3 → r4** | Its previous workflow-wide minimum could require a census of incomplete outcomes even after 0 or 2 was established. The revised minimum names the evidence specific to 0, 2 and 4. It preserves all required case definitions, the three anchors, minimum satisfaction across workflows and reporting of unverified obligations. |
| **ATH-06-Q-008 r1 → r2** | The previous minimum referred to synthetic fixtures even where a permitted source, configuration or assurance trace can establish enforcement. The revised evidence distinguishes a confirmed applicable deficiency from coverage for full satisfaction and retains applicable competing-use cases. Synthetic fixtures may corroborate either conclusion. |
| **IDN-02-Q-004, AZN-03-Q-015 and STM-03-Q-007** | Overlap or interleaving is a property of the assessed invariant. Their evidence calls for material cases and effective guarantees. The new guidance explains how versioned writes, ordering or other equivalent guarantees may establish those cases without enumerating schedules. |
| **IDN-06-Q-005 and IDN-02-Q-008** | Repetition, partial completion and interruption are evidence cases. Tracing those cases may establish what happens without requiring a fixture or a run. The existing requirements stand. |
| **INF-05-Q-001 and INF-04-Q-001 through Q-004** | Actual scoped availability and workload outcomes can depend on operational observations or measurements. Preserve the evidence requirements for those properties and their permitted alternatives. A configuration or architecture showing how capacity is intended to work cannot substitute for required observations. |
| **AZN-03-Q-018, STM-02-Q-010, INF-03-Q-007 and INF-04-Q-008/Q-009** | Existing text already admits a justified bound or equivalent evidence where the property supports it. Preserve the workload, scope, and effective dependency conditions that a bound must cover. |
| **PFD-01-Q-006 and PFD-07-E-002** | The former already accepts scoped test artifacts or source. The latter assesses whether integrators can understand supported interoperability evidence. The tested scope and its evidence status are relevant to that task without making the assessor run partner tests. |
| **Shared evidence and hypothetical integrations** | Corroboration clauses that preserve retained responsibility or independent requirements continue to apply. The prohibition on hypothetical integrations supplying Capability, illustrated by INF-01-Q-001, concerns the absence of an effective supported path. It does not require proof that a supported integration is free of undiscovered defects. |

Only the two listed criterion records changed. The affected catalog versions are CAT-IDN-02
0.1.3 → 0.1.4 and CAT-ATH-06 0.1.2 → 0.1.3. CAT-IDN-03, CAT-IDN-06 and CAT-ATH-03
have dependency-only version updates to point to the revised CAT-IDN-02. The consistency register
records the two criterion transitions. The [PR #11 register snapshot](https://github.com/CodeBeamOrg/auth-review-standard/blob/18b9f326495b593c31ae01d3ebf3a4853e7b5df3a938a81200e541240af3a418/assessment/criterion-consistency.jsonl) retains its earlier findings.

## Migration for existing assessments

1. Keep the original revision and conclusions attached to existing records. For a current assessment,
   pin the product and ARS revisions and keep the applicable criterion inventory, material instances,
   and within-instance cases.
2. Add reusable technical flow references to the existing evidence register and criterion records.
   Keep each fact's boundary, configuration, adverse cases and evidence lineage. Reuse a fact only
   where its version, property and conditions match the new decision.
3. For any reopened criterion, check the applicable anchor and required observations before scheduling
   execution. Use sufficient compatible historical evidence when available. Record gaps that are
   material to the anchor, independent verification or gate passage. Legacy tests and their execution
   states stay traceable and can corroborate relevant properties.
4. Re-adjudicate affected criterion revisions when comparing results across this change. Reuse a
   previous E-001 walkthrough only after checking the pre-commit set and the incomplete outcomes
   relevant to its anchor. For ATH-06-Q-008 check retained and competing-use coverage. Neither change
   automatically upgrades an unassigned result.

Quick, Standard, and Comprehensive retain their existing depth definitions. At Standard depth,
start with effective source and configuration where available. Equivalent version-aligned evidence
can establish the same property when source is unavailable. No new weights, anchors, publication
thresholds, numerical coverage treatment, gate conditions or security conclusions are introduced.

## Regression verification

The [evidence and scope suite](../test-vectors/criteria/standard-assessment.yaml) adds semantic
cases for effective static evidence, equivalent assurance, absent tests, contrary implementation
facts, hypothetical defects, material variants, cross-dimension reuse, E-001, gate status and
empirical evidence requirements. The authored cases were reviewed against the applicable text:

| Vectors | Reason for expected result |
|---|---|
| TV-CRT-621–623 | Equivalent facts establish 4. An effective, concrete loss contrary to the overlap contract establishes 0. A known material adapter with unestablished behavior leaves a minimum open. |
| TV-CRT-624 | A successful state transition establishes Capability. The retained-copy policy and actor-visible pre-commit evidence are separate missing facts. |
| TV-CRT-625–628 | All pre-commit cases plus one deficient incomplete outcome establish 2. An open pre-commit case retains a possible 0. A proven pre-commit deficiency fixes 0. Complete applicable interface cases can establish 4 without an observed actor. |
| TV-CRT-629–630 | Gate-specific effective evidence can establish passage. Intermediate evidence and a passing write test leave final participation Undetermined. |
| TV-CRT-631–632 | Source cannot substitute for an unknown historical availability measurement. An effective single-use enforcement trace can establish the anchor even without a fixture. |
| TV-CRT-633 | A retained path with an established prohibited consequence supports gate failure while coverage for other paths remains open. |

CI structurally validates these semantic fixtures and their criterion or gate references. It does
not infer the truth of the supplied facts or establish independent semantic reviewer agreement. The
existing deterministic minimum test executes TV-SCR-709, which tests a decided middle anchor while
required instance verification remains incomplete. The full validator also checks the original
numerical, applicability, revision, schema, cross-catalog and modular contracts.

Run the complete repository CI check with the PR base exported alongside the proposed tree:

```text
npm ci --prefix tests/identity-model --ignore-scripts --no-audit --no-fund
node tests/identity-model/check.cjs . <base-checkout>
```
