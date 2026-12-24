# Flow-based assessment worked examples

These are synthetic Standard Assessment examples. Each assumes the listed responsibilities and
operations are applicable. The facts establish results only for the stated property and variant.
Resolve scope and cases before selecting anchors. Use the versioned criterion text for actual
assessment. See the [workflow](standard-assessment.md#trace-technical-flows) and
[evidence rules](../standard/evidence.md#210-sufficient-static-evidence-and-proportional-investigation).

## Identity creation and activation

- **Boundary and variants.** Trace self-registration and delegated administrator creation from
  their supported interfaces to the persisted identity and first intended consumer. Trace activation
  through the effective verification policy to eligibility. A local approval path and delegated
  proof service are distinct when they establish different eligibility conditions.
- **Shared evidence and mapping.** Capture route and actor resolution, applied policy, initial
  state, verified transition and consumer eligibility once. Creation and activation use the resulting
  operations and states for IDN-02-C-001 and C-006. Q-001 uses the creation authority checks and
  Q-002 uses the applicable prerequisites and effective participation. A required enrollment task can
  reuse contextual facts with its separate Experience criterion, such as ATH-02-E-003, if the task
  actually includes authenticator enrollment. Identity creation alone supplies no enrollment score.
- **Anchor and next check.** Where the entry point, required policy, state writes and eligible
  consumer are established in each required route, static evidence can support full Capability.
  A documented pending state alone leaves Q-002 open if the effective delegated decision is unknown.
  Inspect the selected integration or obtain version-aligned boundary evidence before considering a
  targeted observation. A complete policy-to-decision trace can support Quality without that run.

## Concurrent identity modification

- **Boundary and variants.** Follow permitted overlapping administrative operations from the first
  record read to commit and caller-visible outcome. A local versioned store and a delegated relational
  adapter require separate examination where their transaction guarantees differ. Concurrent writes
  to disjoint records need no separate case if they cannot affect the assessed same-record invariant.
- **Shared evidence and mapping.** Capture selected provider, version condition, transaction and
  error mapping. The same operation can support C-007 only if the scope requires an independent
  lifecycle record edit. Q-003 uses the authority path and Q-004 uses the overlap, commit and
  result contract. Experience can reuse the returned conflict and recovery semantics under any
  independently applicable workflow criterion. A conflict result alone supplies no Experience score.
- **Anchor and next check.** An enforced version condition, atomic update, correct rejection or
  serialization and caller-visible result can establish Q-004's 4 through static reasoning across
  the retained provider cases. There is no need to schedule every interleaving when the invariant
  excludes their effect. If the selected adapter and its dependency contract leave write ordering or
  error propagation unresolved, target that boundary with source, assurance or a relevant execution.
  A confirmed silent loss contrary to the update contract is evidence for the 0 anchor.

## Account restriction and retained access

- **Boundary and variants.** Trace a permitted suspension from the identity state write to fresh
  eligibility and each material retained participation decision. Establish the applicable policy and
  enforcement window. A local authorization decision and a deployment using a replicated consumer
  are distinct if their guarantees differ. Related session and authorization criteria retain their
  own boundaries and are evaluated only where applicable.
- **Shared evidence and mapping.** Record the identity state transition and the effective decision
  used at each retained consumer. C-002 uses the supported transition. Q-005 uses the independently
  required restriction and the actual participation decision. A separately applicable operator
  workflow can reuse the state-change result if it evaluates the corresponding visible feedback.
- **Anchor and next check.** A bounded trace through all material consumers and their applicable
  windows can support Q-005's full anchor. A committed status change supports C-002 even if an
  independent consumer outcome is open. The code of one eligibility validator does not establish
  what an unresolved consumer does. First trace its effective wiring and policy. If a timing
  guarantee remains material and cannot be established, seek bound-specific evidence. Evaluate the
  lifecycle gate independently at the defined unauthorized-participation boundary, keeping it
  Undetermined when evidence is insufficient for either passage or failure.

## Account deletion and restoration

- **Boundary and variants.** Follow user or delegated administrator requests through authority,
  state selection, record changes, controlled dependents and the returned state. Split recoverable
  deletion, permanent purge and restoration where their policies and effects differ. Identify
  retained record classes, configured hold or cutoff, and external responsibilities.
- **Shared evidence and mapping.** Record state transitions, recoverable copies and restored
  eligibility. C-003 and C-004 use operational availability and result. Q-006 uses effective
  disposition and retention policy over controlled records. Q-007 uses recovered state and retained
  safeguards. E-001 can reuse the confirmed effect and reported result, with actor-facing evidence
  for identification, confirmation, and incomplete handling.
- **Anchor and next check.** A complete source trace can establish recoverable deletion and
  restoration without runtime exercise. If a managed backup is in scope and its retention and
  recovery behavior is unknown, Q-006 may remain open despite the anchor supported for the primary
  operation. Obtain applicable backup-policy and provider evidence, targeting verification only
  where needed to decide that retained property. A scoped, confirmed restoration that reinstates
  prohibited state must be considered under the relevant Quality and gate conditions.

## SDK and UI consumption of a disposition operation

- **Boundary and variants.** Trace intended SDK and UI actors from target selection to commitment,
  then through applicable rejected and pending outcomes to status and next action. Treat the SDK and
  UI as separate instances when they differ on this property. An alternate front end using the same
  contract can share evidence only to the extent that its presentation and failure behavior are
  evidenced as equivalent.
- **Shared evidence and mapping.** Reuse the callable operation, resulting state and scoped policy
  from C-003 and Q-006 where they explain visible effects or status. Evaluate E-001 with the
  interface the actor actually uses, including the versioned SDK contract and accompanying guide.
  A statically inspected confirmation and message mapping can establish the Experience property.
- **Anchor and next check.** An independently applicable workflow with a demonstrated missing target
  or effect in a required pre-commit case supports 0. If all required pre-commit cases establish
  both and one applicable incomplete result lacks status or an appropriate next action, 2 is fixed
  for that workflow even if other outcome checks remain open. To establish 4, cover every material
  applicable incomplete outcome. When a workflow at 2 coexists with an unresolved workflow that can
  still yield 0, the minimum lies in 0–2 and its scalar stays unassigned. If versioned UI messages,
  SDK feedback or consumer behavior are unavailable and material, target the missing evidence.
  Record outstanding required verification independently of any fixed instance or aggregate.
