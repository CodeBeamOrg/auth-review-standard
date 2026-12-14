# Modular technical assessment

Use the [Standard Assessment workflow](standard-assessment.md) for evidence sufficiency,
instance aggregation, scoring, gates, and reporting. This contract gives human and AI-assisted
evaluators a portable way to carry out that workflow. It applies to Capability, Quality, and
Experience at every assessment depth.

## 1. Discover the product and freeze a shared context

Identify the product, evaluated release and immutable revision or artifact, ARS revision,
assessment profiles, and scope. Record architecture, included and excluded boundaries,
responsibilities, component and dependency revisions, supported operating modes, relevant
configurations, known limitations, and open questions as applicable. A service deployment
can use a verifiable release snapshot that identifies the behavior under review. Identify
other artifacts independently where their revisions differ.

Create a Product Capability Map of the facts that will save repeated investigation. Use
stable fact keys for a capability in a particular boundary and operating context. Record
**present** or **absent** with evidence covering that context. Use **conditional** with
evidence and a condition that identifies where it holds. Evaluate that condition for each
relevant instance. Use **unknown** where the investigation cannot establish the fact.
Reuse facts about architecture, responsibility, support, and configuration when they help
resolve the catalog's applicability expressions. Map capabilities as needed by the scoped
assessment. An omitted fact supplies no negative evidence.

Freeze the context and distribute it to each evaluator with its expected identity.
Set its `id` to `sha256:` followed by the lowercase hexadecimal SHA-256 digest of
the canonical UTF-8 JSON for the context object with `id` removed. Canonical JSON
for this contract uses the JSON string escaping defined by ECMAScript JSON.stringify,
no structural whitespace,
object keys sorted by UTF-16 code unit, and original array order. Recompute the
digest when reading a context and compare it with the distributed identity and
each checkpoint reference. Establish trust in the accepted scope and source artifacts
separately from the digest check.

The context includes a candidate criterion manifest keyed
by ARS domain code. Derive it from the pinned catalog and the declared assessment boundary
before observing scores. Retain candidates with absent capabilities or unresolved
applicability. Document boundary exclusions. Use the pinned catalog and accepted
scope declaration to independently reconstruct the expected manifest, then require
the same domain ownership and candidate membership. For a full technical scope the
expected manifest contains every technical criterion. A narrower manifest needs a
traceable scope basis for each excluded group of criteria.
Each evaluator derives their material instance inventory under the existing rules. A
missing checkpoint or outcome cannot narrow the manifest.

## 2. Resolve applicability

For each candidate, identify the responsibilities and boundary first, then evaluate the
criterion's declared technical preconditions using the [applicability standard](../standard/applicability.md).
Reference relevant facts and direct evidence. Assess satisfaction only after applicability
has been resolved for the relevant instance. Capability facts inform this decision and
can guide research. Satisfaction still requires the criterion's own evidence and anchors.

- An in-scope library lacks an optional sign-in capability. If a Capability criterion
  applies to that responsibility, evaluate the absent feature against its anchor.
  A Quality or Experience criterion explicitly conditioned on that optional mechanism
  can be Not Applicable when absence is established.
- A service has a scoped security obligation and the required protection is absent.
  An applicable mechanism requirement receives the evidenced non-satisfaction anchor.
  Keep the service's retained obligations when it delegates part of the work.
- An integration may support a capability, but the available documentation and artifacts
  cannot establish support in the selected mode. Leave the predicate unknown and resolve
  the enclosing expression using the existing three-valued rules. If undecidable, retain
  Undetermined applicability.

## 3. Investigate by mechanism

An **Assessment Unit** is a working group of related responsibilities, mechanisms, or
execution paths. For example, trace one supported decision path from request association
through enforcement, then cite the observations from every supported criterion, including
criteria in other domains. Choose units after discovery and revise them as research proceeds.
Units carry no weight. Each material instance and criterion still receives its own outcome
under the existing rules. A separate unit inventory or exhaustive catalog mapping is optional.

Discovery may produce notes and candidate sources. Promote material observations into the
shared or domain-local evidence register when they support a fact or outcome. Use a stable ID,
existing EVD type, reproducible source reference, and factual observation. Add precise location,
mode, environment, verification status, limitations, or other context wherever required for
traceability or sufficiency. Inherit unambiguous information from the frozen context. A source
can be a versioned dependency, specification, repository, test artifact, actual execution,
or operational observation. Record a test artifact and its observed execution as distinct
claims. Cite evidence by ID instead of copying its observation into each outcome. Record
criterion-specific reasoning for failures, partial anchors, disputed or unclear applicability,
contradictions, and other conclusions that are not evident from the references.

## 4. Work independently and resume

A domain receives the immutable context, its pinned catalog and governing specifications,
and any prior checkpoint for that context. Evaluators can work concurrently or sequentially.
Save the checkpoint after each coherent investigation. Store decisions, local evidence and
facts, instance details and remaining work with it or in portable referenced artifacts.
The receiving evaluator must be able to retrieve those artifacts without conversational
context. A resumed evaluator verifies the context identity, continues the pending work,
and supplies one authoritative snapshot for the domain. A checkpoint is partial while
planned investigation remains. A submitted checkpoint may retain explicit unresolved results after a stopping review.

Before submission, review each unresolved applicability, applicable unscored outcome and material verification obligation, including incomplete security gate work. Record the open property or predicate, the investigation attempted, remaining material leads and why the work is pending or may stop. Distinguish feasible work not yet performed, an execution blocked by the environment, unavailable evidence within the declared scope, residual uncertainty after proportionate investigation, and an unresolved normative rule. Use existing reasons, pending work, evidence and portable attachments. A complete candidate inventory and schema-valid checkpoint establish record integrity. Investigation completion, supported satisfaction, verification coverage and qualification are separate judgments.

Continue accessible, material and proportionate work before submitting. If interrupted with such work remaining, save a partial checkpoint with pending work. Where further work is unavailable, disproportionate at the declared depth, or cannot resolve the uncertainty, explain the stopping basis and retain the unresolved outcome. Assessment depth governs effort and attainable coverage; it never lowers criterion-specific minima or gate evidence requirements. Completion does not impose a scoring or coverage quota.

Use an assigned anchor for confirmed full, partial, or zero satisfaction. For applicable
work with insufficient evidence, omit the score and describe the gap in the outcome.
For a candidate with insufficient evidence to resolve applicability, record Undetermined
and the unresolved condition. An omitted outcome means no criterion result was supplied.
Keep confirmed Not Applicable outcomes with the reason and supporting references.
Include the reason with every partial or zero score. Explain which anchor applies
and which limitations or failures were established.

The [JSON Schema](../schemas/modular-assessment.schema.json) defines a bundle containing a
context and checkpoints. Use the same schema definitions for separately stored context and
checkpoint objects. Use existing normative criteria and instance records for substantive
evaluation. Each scored outcome carries the already aggregated criterion satisfaction and
references its instance and calculation record where required, including for verification gaps,
configuration aggregation or established minima. Fractional criterion scores require a record.
Use `record` for the SHA-256 digest of the exact attachment bytes, formatted as
`sha256:` followed by lowercase hexadecimal. Supply the attachment with the handoff
or provide a portable resolver keyed by the digest. Verify the digest and availability
of referenced assessment artifacts before using their results. The reviewer checks their
contents and the sufficiency of their evidence. Preserve the inputs needed to reproduce
normative scoring, qualification and gates. Checkpoints carry no independent score.

## 5. Consolidate and report

1. Validate the bundle structure, scope manifest, context and all references before producing
   results. Require the same immutable context for each checkpoint. Verify revision, scope,
   profiles and mode compatibility against that artifact. Check candidate domain ownership
   and reject records for out-of-scope candidates. Defer consolidation if a required
   attachment is missing. Schema checks establish structure and required references.
   Decision consistency and substantive evidence sufficiency require the applicability,
   evidence, and scoring rules.
2. Merge shared and local registers by ID. Records with the same ID and identical content
   are idempotent. Reject ID collisions with differing content. Distinct IDs may describe
   the same evidence; optionally alias equivalent records and preserve their references.
   Resolve fact conflicts under the existing evidence rules. Use the same fact key for
   the same scoped predicate. Unify evidence references for agreeing facts, even when
   their supporting sources differ. An unknown
   fact cannot override a supported decision. Check differing observations even when their
   IDs differ. Hold affected outcomes until conflicting resolved facts are reconciled or
   marked unknown and dependent outcomes revisited. Re-evaluate affected catalog
   expressions against the reconciled facts. An unknown predicate alone cannot justify
   a Not Applicable decision. A separate decisive condition may still make the full
   expression false under the existing rules.
3. Accept one current snapshot per domain. An exact replay is harmless. When snapshots
   differ, require an explicitly selected authoritative snapshot or a reviewed replacement.
   Reject duplicate or contradictory outcomes for a candidate in that snapshot. Recheck
   applicability and satisfaction when their referenced facts or material observations
   change. Use a new context revision when shared assumptions change and explicitly
   revalidate any reused decisions against it. An evaluator need only revisit affected work.
4. Traverse the manifest in stable domain and criterion ID order. An omitted outcome
   or missing domain is unassessed and has unresolved applicability unless an explicit
   outcome resolves it. Use an applicable unscored outcome to retain confirmed applicable
   weight. Retain explicit Undetermined and confirmed Not Applicable outcomes. Reject
   unsupported scores or exclusions. Never fill missing results with a zero or remove
   them from applicability coverage.
5. Apply the existing [scoring rules](../standard/scoring.md) once to the validated inventory.
   Recalculate effective weights using the declared hierarchy. Use assigned-score weight
   for the Observed Score and applicable weight for weighted verification coverage and
   bounds, with the existing treatment of established minima. A known zero contributes
   assigned weight. Zero assigned weight yields no observed number. A resolved zero
   applicable inventory is Not Applicable. An entirely missing or unresolved domain
   remains visible as Unavailable. Use the existing conditional qualifier when applicability
   remains unresolved and preserve bounds and coverage denominators. Report pending
   domains, unassessed criteria, and material verification gaps alongside the scorecard.
   Evaluate Security Gates independently.

The [synthetic fixture](examples/modular-assessment.json) uses a small illustrative catalog.
Its shared observations and two independent domain checkpoints produce the same report
when supplied in either order or when the resumed snapshot replaces its earlier version.
The repository validator also builds a full technical scope from the actual catalog and
checks the 18 domain-dimension cells, standalone dimension results, weighted coverage,
and score bounds using the existing numerical evaluator. These fixtures exercise
decision consistency and score propagation with synthetic evidence.

**Scoped ARS Score 71.4 / 100 · Provisional · Confirmed applicability only**

For this numerical illustration, each domain has half of the confirmed applicable weight.
The eligible authorization leaves have relative weights 1 for write, 2 for enforcement,
and 1 for audit. Thus assigned weight is 0.875 and earned contribution is 62.5 points.
Three of four applicable candidates are scored, weighted verification coverage is 87.5%,
and applicability is resolved for five of six candidates. The score is 62.5 ÷ 0.875.
The unassigned audit weight gives conditional bounds of 62.5–75.0. The unresolved
remote-client obligation remains in the candidate count and outside those bounds.
The fixture tests score propagation and supplies no gate conclusions.

To resume the example, save the write outcome and the pending authorization work, then
load that snapshot with the same context, record the enforcement outcome, and retain
the applicable audit outcome with its evidence gap. For Pilot #005, freeze discovery
once, distribute the six candidate inventories with the context, collect domain
snapshots, resolve fact conflicts and missing attachments, and apply the Standard
Assessment scorecard to the consolidated inventory.
