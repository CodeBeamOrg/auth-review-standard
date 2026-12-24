# Pilot #008 · Experimental IDN.02 assessment

**Experimental IDN.02 Observed Score · 86.5 / 100, Provisional; full-scope bounds 70.7–90.0.** Nine of 13 applicable criteria have assigned scores, with 69.2% count coverage and 74.3% weighted coverage. Eight have complete required verification. The lifecycle gate remains **Undetermined**. These are experimental scores under the graded overlay.

| Dimension | Observed | Assigned / applicable | Weighted coverage | Bounds | Status |
|---|---:|---:|---:|---|---|
| capability | 100.0 | 5/5 | 100.0% | 100.0–100.0 | Complete |
| quality | 100.0 | 3/7 | 42.9% | 57.1–100.0 | Provisional |
| experience | 50.0 | 1/1 | 100.0% | 50.0–50.0 | Provisional |
| IDN.02 | 86.5 | 9/13 | 74.3% | 70.7–90.0 | Provisional |

The 16-candidate inventory has three exclusions and no unresolved applicability. Critical verification is complete on three of five criteria. The applicable Quality coverage and independent open obligations prevent qualification. The 2/4 Experience score carries incomplete verification.

## Scope and provenance

- ARS main and merged PR #12 at `9cb0d56d4bc0ff4efacb3c30d735fcf04e1232a2acb46faa3e7ca6cb5c313569`.
- Frozen experimental design at `a335f198b7df11fc3f42dfd5be0a769d3fd161f62a4a455f0ddd37a617abfefe`.
- UltimateAuth at `62ef229ac9c431fb45f2dcf4c494b09a50b03d87` as verified by the pinned archive commit ID. Reference server and SDK, bundled InMemory and EF Core, and the relevant shipped sample and Identity Lab individual-account workflows. Arbitrary replacements and sandbox-wide administration are excluded. Demo-only audit is supporting evidence and outside framework retention unless a retained duty is shown.

The review reused version-pinned implementation facts where they continued to support the property. Targeted follow-ups resolved consumer API signatures, feedback and transaction contract boundaries. Identity Lab and shipped samples show how supported paths are used and expose consumer-facing limitations. The demo-owned audit table does not establish a framework retention deficiency. No product was built, deployed or tested, and no new product test was written.

## Criterion results

| Criterion | Applicability | Score or bounds | Flows | Established fact | Remaining uncertainty and stop |
|---|---|---|---|---|---|
| IDN-02-C-001 | applicable | 4 | F1 | Authorized creation writes lifecycle and profile records and publishes the new key. Lab delegates to the same creation service and completes onboarding. | established anchor or applicability |
| IDN-02-C-002 | applicable | 4 | F3, F4 | The self and admin commands select and persist the scoped restriction states and report the transition. | established anchor or applicability |
| IDN-02-C-003 | applicable | 4 | F5 | The reference service persists recoverable deletion and uses a separate age-guarded operation to purge the primary record and owned data. | established anchor or applicability |
| IDN-02-C-004 | applicable | 4 | F5 | Administrator restore checks the recoverable state then commits the restored account through the selected lifecycle store. | established anchor or applicability |
| IDN-02-C-005 | not-applicable | — | F5 | The scoped delivered account contract uses explicit requests. The background cleanup inspected concerns expired authentication artifacts; the scope supplies no independent automated account transition obligation. | established anchor or applicability |
| IDN-02-C-006 | applicable | 4 | F2, F3 | Creation makes the identity active and status handlers provide the intended admin activation and self-reactivation transitions. Prerequisite enforcement is a separate property. | established anchor or applicability |
| IDN-02-C-007 | not-applicable | — | F3 | The assessed account contract requires specialized status and disposition transitions. Profile and identifier edits are separate, and no independently required lifecycle metadata edit is in this scope. | established anchor or applicability |
| IDN-02-Q-001 | applicable | 4 | F1 | Handlers supply the creation action and the access orchestrator applies policy before executing the creation command. Lab owner and delegated provisioning have additional host authorization. | established anchor or applicability |
| IDN-02-Q-002 | applicable | 0–4 | F1, F2 | Lab establishes membership and role after base account creation. It is unclear which first participation decisions require those prerequisites and which reference activation routes require independent prerequisites. C-006 establishes route availability only. Checked host registration and sandbox access policy after creation flow. Membership gating is evidenced for selected operations. | The authoritative first-participation and reference activation prerequisite contract is still missing. effective policy or retained consumer contract not established by bounded source discovery |
| IDN-02-Q-003 | applicable | 4 | F1, F3 | The access orchestrator decides against the actor, target and action before executing a mutation; self status transitions are further constrained in the command. | established anchor or applicability |
| IDN-02-Q-004 exp1 | applicable | 2–4 | F3, F5 | Both stores enforce versioned writes. The in-memory coordinator and relational executor establish transaction mechanisms, but the scoped interactions and provider abort mapping are not complete enough to exclude 2 or establish 3 or 4. | Establish cross-operation coordination for all relevant side effects and the actual returned result of a provider-level abort. A version-aligned provider and transaction contract could resolve this without routine testing. provider and cross-operation contract gap after tracing concrete registrations, commit, rollback, and error mapping |
| IDN-02-Q-005 | applicable | 0–4 | F3, F4 | A status write and selected status-aware authorization decisions are established. The retained consumer inventory and effective enforcement window are open for the material session and stateless boundaries. Followed the ASP.NET handler through HubValidated selection, effective status and inactive endpoint allowance. | The final scope and governing restriction window of each retained consumer remain unresolved. effective policy or retained consumer contract not established by bounded source discovery |
| IDN-02-Q-006 exp1 | applicable | 2–4 | F5 | Primary cutoff is enforced. The command invokes known authorization and credential hooks and purges profile, identifier and authentication records. Lab audit records belong to the demonstration host and supply no framework deficiency. Closure of the product-controlled copy inventory and retention duties remains unresolved. | A versioned retained-copy inventory with governing expiry, hold and recovery duties, including any framework-owned records outside the inspected cascade. no authoritative eligible product-owned copy inventory identified after tracing cleanup registration and host ownership |
| IDN-02-Q-007 | applicable | 4 | F5 | Restore requires a deleted record and preserves its prior lifecycle state. Deletion revokes existing lineage and the restoration command does not reinstate it or separately removed dependent data. | established anchor or applicability |
| IDN-02-Q-008 | not-applicable | — | F5 | Independent automatic account transitions are outside the required lifecycle contract, so their repeated-delivery and failure behavior is outside scope. | established anchor or applicability |
| IDN-02-E-001 exp1 | applicable | 2 | F6 | Each boundary exposes a direct single operation with a known intended account and effect. SDK operation names, route handlers and distinct result contracts establish what the callable task does. Rejections or unavailable outcomes leave the consuming actor to derive a next action so the demonstrated workflow maturity is 2. The stale SDK guide remains a documented defect. The ordinary actor-owned selection, confirmation and error display do not constitute multi-operation orchestration. | Complete verification of all distinct incomplete results remains open. The definite feedback shortfall fixes the instance anchor without that census. decisive integration limitation established by workflow reconstruction and effective result trace |

## Security Gate

**GATE-IDENTITY-LIFECYCLE · Undetermined.** Identity lifecycle management and the relevant account capabilities are retained. Selected authority and restoration paths have corroboration. The applicable activation prerequisites and retained participation decisions and windows do not establish either an unauthorized participation consequence or sufficient coverage for passage. Graded maturity cannot mask an established mandatory security failure. No applicable prohibited participation consequence was established in this bounded review.

## Validation and recommendation

The full ARS validator passed and nine arithmetic checks passed. Synthetic judgments are model-reviewed examples. They were not executed as product tests. The investigation log records 10 evidence passes in five grouped areas covering six flows, and three consumer workflows were reconstructed. Timing and tool telemetry were not captured.

**Refine through targeted changes before migrating the broader catalog.** The graded overlay makes the observed Experience limitation visible and narrows two Quality outcomes. It still relies on judging material transaction and copy-policy boundaries, and the current SDK anchor asks evaluators to distinguish ordinary integration from substantial orchestration. Calibrate those definitions with blinded counterexamples and independent reviewer agreement. Retain binary security invariants and minimum aggregation for required delivery variants during that validation.

[Criterion redesign](criterion-redesign-register.md) · [Comparative validation](pilot-comparison.md) · [Consumer workflows](consumer-workflows.md) · [Evidence register](flow-evidence-register.md)

## Validation update

The bundled calculator derives qualification using ARS §19 and Publication Status Determination. A prior version required complete verification of every applicable criterion for qualification. The corrected version uses explicit material outstanding obligations and preserves Complete as a separate state. The committed replay produces the same Pilot #008 headline values and publication statuses. The recorded Q-004 range is uncertainty about coordination and provider results. No concurrency invariant violation was established. The SDK documentation and feedback deficiency is recorded separately in the criterion input.
