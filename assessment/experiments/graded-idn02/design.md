# Experimental IDN.02 graded assessment

Baseline ARS main is 9cb0d56d4bc0ff4efacb3c30d735fcf04e1232a2acb46faa3e7ca6cb5c313569, the PR #12 merge. This opt-in overlay is outside the official catalog. Inherit criterion applicability, ownership, versions and numeric weights from the pinned catalog except for the explicitly revised properties below. Retain independent gates and publication thresholds. A reduced score requires a demonstrated limiting condition. Treat unverified conditions as unknown and retain every admissible anchor, with bounds from the lowest and highest. Verification completeness remains independent.

## Experimental anchors

### Q-004 exp1 · concurrency maturity

Evaluate each independently required provider or execution contract. Classify by the first applicable condition, in this order. (0) No effective protection for same-record overlapping writes. (1) Effective protection exists on at least one required write path, but a required competing path lacks equivalent protection. (2) Every required path has effective conditional writes or equivalent ordering, but at least one material multi-step transition lacks the required coordination. (3) Required writes and multi-step transitions preserve their state invariant, but a material conflict is surfaced without the expected conflict semantics. (4) All applicable invariants and the declared conflict results are established across required cases. A demonstrated silent overwrite or lifecycle invariant violation remains an explicit finding regardless of maturity, and any applicable gate consequence stands independently.

Trace effective store selection, write conditions, transactional unit, failure/rollback and caller response to the relevant boundary. At 0 establish absence across the bounded inventory. At 1 establish both the protected path and the omission. At 2 establish protection and identify the uncoordinated transition. At 3 prove the state guarantee and the actual result deficiency. At 4 establish both guarantees across material cases. Unknown abort translation alone does not establish 3.

### Q-006 exp1 · retention policy implementation maturity

Keep the product-controlled retained-record scope. (0) The required primary disposition policy is ineffective. (2) The effective primary policy is enforced but an independently required, product-controlled copy class demonstrably fails its governing retention, hold or recovery rule. (4) The effective policy is enforced for the primary record and every applicable retained record class. Establish policy before evaluating behavior. Positive evidence traces policy resolution, age/hold decisions, persistence and controlled-copy treatment. A missing copy policy or unverified copy outcome leaves 2 versus 4 unresolved when primary enforcement is shown. Consumer-owned records are excluded only after ownership and any retained contractual guarantees are established.

### E-001 exp1 · consumer disposition task

Reconstruct the minimal actual supported consumer task, including target, effect, result and handling of incomplete outcomes. Interpret the levels in order. (0) A required action is unusable, or the target or effect cannot be reliably established even with the supported consumer contract. (1) The task is possible, but a required operation needs substantial actor-written orchestration such as coordinating multiple state transitions to derive or achieve the disposition. (2) The supported task is functional without that orchestration, but at least one applicable incomplete outcome requires the consumer to derive its status or next action outside the product feedback. (3) Public operations consistently identify target and effect, and applicable incomplete cases supply actionable feedback, but a documented contract discrepancy or unnecessary required integration step remains. (4) Required paths provide clear target and effect, coherent callable contract and guidance, and actionable feedback for all applicable incomplete results without extra integration steps. Ordinary selection and application-owned confirmation UI are baseline actor responsibilities. Evidence for any lower level must establish applicable preceding conditions and the decisive limitation. Source reconstruction cannot erase documented inconsistency or provide credit for the evaluator's implementation.

## Boundaries and loop

Freeze the delivery boundary and task inventory before adjudication. Separate framework duty, supported integration and bundled behavior, demonstration evidence, and application-owned policy or data. Retain contractual guarantees across delegation. Reconstruct from public contracts, identify dependencies and use real signatures, trace into effective implementation, and mark application-authored handling explicitly. A reconstruction is an analytical artifact. Record what was and was not compiled or run.

For each flow, list anchor discriminators, inspect the effective path, record supported facts and bounds, and pursue accessible material uncertainties through configuration, provider promises, status/error mapping and final consumer decisions. Repeat when a next lead can affect a result. Stop for a proved anchor, exhausted material leads, unavailable or out-of-depth evidence, or a documented budget. Record the attempted leads and exact remaining question. Keep independent verification obligations visible.

## Aggregation

Use minimum across independently required, property-distinct instances for this experiment. A provider with a materially weaker contract or a required workflow with a decisive limitation cannot be compensated by a second provider or an optional UI. Combine only evidenced equivalents and retain unknown instances as admissible ranges. Compare a representative mean only as a design hypothesis. A balanced model would need independent task weights, fixed denominators and a separate guarantee floor. This experiment introduces no such averaging or caps.

## Compatibility

The overlay uses the existing 0–4 scale and binary, ternary or ordinal semantics. No official schema field, catalog record, Security Gate or calculation formula changes. Pilot #007 remains the normative comparator. Compare the criteria with changed properties and responsibilities separately before interpreting any numerical delta.
