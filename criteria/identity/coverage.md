# Identity coverage inventory

Authoring base `3f24d0a72e5d52a56d6f5149d4425c7c7bfb46dbc29610940702d88042ab223f`. All six catalogs are Draft. This inventory indexes their structured records.


## Distribution

| Subdomain | Topics | Criteria | C / Q / E | Baseline / Established / Advanced / Emerging | Binary / Ternary / Ordinal | Security-relevant | Critical |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [IDN.01 Identity Model](identity-model.yaml) | 5 | 15 | 5 / 7 / 3 | 14 / 1 / 0 / 0 | 14 / 1 / 0 | 7 | 6 |
| [IDN.02 Identity Lifecycle](identity-lifecycle.yaml) | 7 | 16 | 7 / 8 / 1 | 8 / 5 / 3 / 0 | 14 / 2 / 0 | 7 | 5 |
| [IDN.03 Identity Proofing](identity-proofing.yaml) | 7 | 10 | 3 / 6 / 1 | 4 / 5 / 1 / 0 | 9 / 1 / 0 | 6 | 5 |
| [IDN.04 Identifiers & Attributes](identifiers-and-attributes.yaml) | 8 | 12 | 4 / 7 / 1 | 3 / 8 / 1 / 0 | 11 / 1 / 0 | 6 | 3 |
| [IDN.05 Identity Organization](identity-organization.yaml) | 5 | 8 | 4 / 3 / 1 | 4 / 3 / 1 / 0 | 7 / 1 / 0 | 2 | 2 |
| [IDN.06 Identity Provisioning](identity-provisioning.yaml) | 8 | 12 | 5 / 6 / 1 | 2 / 6 / 4 / 0 | 9 / 2 / 1 | 3 | 2 |
| **Identity** | **40** | 73 | 28 / 37 / 8 | 35 / 28 / 10 / 0 | 64 / 8 / 1 | 31 | 23 |

## Topic coverage

Each listed topic has direct coverage. The related criteria link evidence and boundary decisions without adding scoring credit. No taxonomy topic is deferred.

### IDN.01 Identity Model

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `human-identities` | `IDN-01-C-001` | — | — |
| `non-human-identities` | `IDN-01-C-002`, `IDN-01-Q-001` | `IDN-01-Q-001` | `IDN-01-Q-001` |
| `identity-representation` | `IDN-01-C-003`, `IDN-01-Q-002`, `IDN-01-E-001` | `IDN-01-Q-002` | — |
| `identity-uniqueness-and-stability` | `IDN-01-C-004`, `IDN-01-Q-003`, `IDN-01-Q-004`, `IDN-01-Q-006`, `IDN-01-E-002` | `IDN-01-Q-003`, `IDN-01-Q-004`, `IDN-01-Q-006` | `IDN-01-Q-003`, `IDN-01-Q-004`, `IDN-01-Q-006` |
| `external-identity-references` | `IDN-01-C-005`, `IDN-01-Q-007`, `IDN-01-Q-008`, `IDN-01-E-003` | `IDN-01-Q-007`, `IDN-01-Q-008` | `IDN-01-Q-007`, `IDN-01-Q-008` |

### IDN.02 Identity Lifecycle

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `identity-creation-and-registration` | `IDN-02-C-001`, `IDN-02-Q-001` | `IDN-02-Q-001` | `IDN-02-Q-001` |
| `identity-activation` | `IDN-02-Q-002`, `IDN-02-C-006` | `IDN-02-Q-002` | `IDN-02-Q-002` |
| `identity-modification` | `IDN-02-Q-003`, `IDN-02-Q-004`, `IDN-02-C-007` | `IDN-02-Q-003`, `IDN-02-Q-004` | `IDN-02-Q-003` |
| `identity-suspension-and-deactivation` | `IDN-02-C-002`, `IDN-02-Q-005` | `IDN-02-Q-005` | `IDN-02-Q-005` |
| `identity-deletion-and-retention` | `IDN-02-C-003`, `IDN-02-Q-006`, `IDN-02-E-001` | `IDN-02-Q-006` | — |
| `identity-restoration` | `IDN-02-C-004`, `IDN-02-Q-007` | `IDN-02-Q-007` | `IDN-02-Q-007` |
| `lifecycle-policies-and-automation` | `IDN-02-C-005`, `IDN-02-Q-008` | — | — |

### IDN.03 Identity Proofing

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `identity-resolution` | `IDN-03-Q-001` | `IDN-03-Q-001` | `IDN-03-Q-001` |
| `identity-evidence-validation` | `IDN-03-C-001`, `IDN-03-Q-002` | `IDN-03-Q-002` | `IDN-03-Q-002` |
| `identity-verification` | `IDN-03-Q-003`, `IDN-03-C-003` | `IDN-03-Q-003` | `IDN-03-Q-003` |
| `identity-assurance` | `IDN-03-Q-004` | `IDN-03-Q-004` | `IDN-03-Q-004` |
| `identity-enrollment` | `IDN-03-C-002`, `IDN-03-Q-005` | `IDN-03-Q-005` | `IDN-03-Q-005` |
| `proofing-fraud-prevention` | `IDN-03-Q-006` | `IDN-03-Q-006` | — |
| `proofing-exceptions-and-redress` | `IDN-03-E-001` | — | — |

### IDN.04 Identifiers & Attributes

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `identifier-types` | `IDN-04-C-001` | — | — |
| `identifier-resolution` | `IDN-04-E-001`, `IDN-04-Q-007` | `IDN-04-Q-007` | `IDN-04-Q-007` |
| `identifier-lifecycle` | `IDN-04-C-002`, `IDN-04-Q-001` | `IDN-04-Q-001` | `IDN-04-Q-001` |
| `identifier-uniqueness-and-normalization` | `IDN-04-Q-002` | `IDN-04-Q-002` | `IDN-04-Q-002` |
| `attribute-and-profile-management` | `IDN-04-C-003`, `IDN-04-Q-003` | `IDN-04-Q-003` | — |
| `attribute-validation-and-verification` | `IDN-04-Q-004`, `IDN-04-Q-005` | `IDN-04-Q-005` | — |
| `attribute-schema-and-extensibility` | `IDN-04-C-004` | — | — |
| `identity-data-privacy` | `IDN-04-Q-006` | `IDN-04-Q-006` | — |

### IDN.05 Identity Organization

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `identity-groups` | `IDN-05-C-001` | — | — |
| `organizations-and-hierarchies` | `IDN-05-C-002`, `IDN-05-Q-001` | — | — |
| `membership-management` | `IDN-05-Q-002`, `IDN-05-E-001`, `IDN-05-C-004` | `IDN-05-Q-002` | `IDN-05-Q-002` |
| `tenancy-and-identity-partitioning` | `IDN-05-Q-003` | `IDN-05-Q-003` | `IDN-05-Q-003` |
| `identity-relationships` | `IDN-05-C-003` | — | — |

### IDN.06 Identity Provisioning

| Topic | Criteria | Security-relevant | Critical verification |
| --- | --- | --- | --- |
| `external-directory-integration` | `IDN-06-C-001` | — | — |
| `automated-provisioning` | `IDN-06-C-002`, `IDN-06-Q-001` | `IDN-06-Q-001` | `IDN-06-Q-001` |
| `automated-deprovisioning` | `IDN-06-C-003`, `IDN-06-Q-002` | `IDN-06-Q-002` | `IDN-06-Q-002` |
| `identity-synchronization` | `IDN-06-Q-003` | — | — |
| `attribute-mapping-and-transformation` | `IDN-06-Q-004` | `IDN-06-Q-004` | — |
| `identity-reconciliation` | `IDN-06-Q-005`, `IDN-06-E-001` | — | — |
| `bulk-identity-operations` | `IDN-06-Q-006`, `IDN-06-C-005` | — | — |
| `standardized-provisioning-protocols` | `IDN-06-C-004` | — | — |

## Security Gate relationships

| Draft gate | Related criteria |
| --- | --- |
| `GATE-IDENTITY-CONFUSION` | `IDN-01-Q-001`, `IDN-01-Q-003`, `IDN-01-Q-004`, `IDN-01-Q-006`, `IDN-01-Q-007`, `IDN-04-Q-001`, `IDN-04-Q-002`, `IDN-04-Q-007` |
| `GATE-IDENTITY-LINKING` | `IDN-01-Q-008` |
| `GATE-IDENTITY-LIFECYCLE` | `IDN-02-Q-001`, `IDN-02-Q-002`, `IDN-02-Q-003`, `IDN-02-Q-005`, `IDN-02-Q-007` |
| `GATE-IDENTITY-PROOFING` | `IDN-03-Q-001`, `IDN-03-Q-002`, `IDN-03-Q-003`, `IDN-03-Q-004`, `IDN-03-Q-005` |
| `GATE-IDENTITY-ORGANIZATION` | `IDN-05-Q-002`, `IDN-05-Q-003` |
| `GATE-IDENTITY-PROVISIONING` | `IDN-06-Q-001`, `IDN-06-Q-002` |

Identity Boundary Integrity covers wrong-subject attribution, including managed aliases. Identity Linking Integrity continues to govern associations between representations of a subject. The four added gates cover unauthorized lifecycle participation, proofing status, organization membership or partition outcomes, and invalid destination provisioning state. Ordinary correctness defects and critical findings outside those definitions remain independently reportable. A gate conclusion requires evidence of the specific prohibited outcome or its absence across material paths.

The provisioning gate applies to required synchronous and asynchronous workflows when the product undertakes
provisioning or deprovisioning. Delayed delivery activates the advanced ordering criterion IDN-06-Q-002.
The review of the other five gates found no comparable scenario restriction. Gate passage and failure still
depend on separate evidence of the prohibited outcome.

## Satisfaction anchor review

Review of all 58 newly authored criteria identified 17 anchor revisions. The changes clarify missing support
for required variants, align failure anchors with observable outcomes, and make the existing intermediate
levels distinguishable. In particular, restoration scores zero when any required recoverable state is
unsupported. Partial satisfaction requires evidence of the stated partial outcome. Insufficient evidence
leaves satisfaction unassigned. The 73-criterion inventory and the assessment model distribution are unchanged.

## Scoring boundaries

| Related areas | Scoring decision |
| --- | --- |
| Identity Model and Lifecycle | IDN.01 covers representation and canonical subject reference invariants. IDN.02 covers establishing and changing identity state, including the state consulted for participation. |
| Identity Model and Identifiers | IDN.01 owns canonical reference assignment, continuity and resolution. IDN.04 covers noncanonical aliases, including matching, equality, eligibility for reuse and subject-specific proof of control. Attribute definitions extend profile data. General representation extensions belong to IDN.01. |
| Identity Lifecycle and Authentication | Identity eligibility states belong to IDN.02. Credential enrollment, replacement, recovery and invalidation belong to Authentication. |
| Identity Proofing and Authentication | IDN.03 evaluates association with an asserted real-world subject and reliance on the proofing result. Authentication evaluates evidence presented in a subsequent authentication flow. IDN.04 can verify control of an identifier independently of proofing. |
| Identity Lifecycle and Session & Token Management | IDN.02 evaluates record disposition and retained identity eligibility decisions. Session or token revocation and continuing access belong to Session & Token Management. |
| Organization and Authorization | IDN.05 evaluates organization records, identity relationships, membership changes and identity partition boundaries. Authorization owns permissions derived from them and decisions about resource access. |
| Attributes and Authorization | IDN.04 evaluates stored or accepted attribute values, authority and disclosure. Authorization owns the use of attributes as decision inputs. |
| Provisioning and Federation | IDN.06 evaluates directory exchange, provisioning contracts and destination state. Federation owns processing login assertions and federation protocol semantics. |
| Provisioning and Lifecycle | IDN.06 traces source intent across the provisioning boundary, including the effects of delay. IDN.02 traces the local identity state and eligibility decisions. |
| Provisioning mapping and attribute validation | IDN.06 evaluates whether transformation preserves configured meaning across systems. IDN.04 evaluates whether the resulting value satisfies the local attribute contract. |
| Synchronization and reconciliation | Synchronization covers convergence under ordinary input and supported conflict behavior. Reconciliation covers detecting and addressing pre-existing divergence. Bulk outcome accounting covers visibility into each item’s effective state. |
| Organization and Infrastructure | Identity record partitioning belongs to IDN.05. Infrastructure isolation remains a distinct responsibility. |

## Semantic walkthroughs

These are hypothetical scope and evidence walkthroughs. They are separate from the automated structural validator.

| Product model | Scope and representative decision |
| --- | --- |
| Narrow authentication library | A library receives an opaque handle and has no lifecycle, proofing or provisioning responsibilities. The bounded component and delivery inventory supports exclusions for those areas. If the library resolves canonical handles as part of its own contract, applicable IDN.01 resolution remains in scope. |
| Modular identity framework | A maintained optional adapter supplies required profile extensions and a host integration consumes them. Trace the public extension contract through effective adapter selection. Grade a missing required adapter path as a Capability deficiency. Apply effective-path evidence to Quality where applicable. |
| Comprehensive identity platform | The platform owns group membership, multi-tenant identity state and provisioning. Trace the same managed identity from source withdrawal through destination state and local eligibility, preserving each criterion’s boundary. Advanced concurrent, hierarchy and recovery requirements activate only in their defined scopes. |
| Managed identity service | Compensating public interfaces, effective configuration and version-scoped assurance records may establish an outcome without source disclosure. If the service exposes a reconciliation workflow, inspection can distinguish its partial outcomes. A generic service attestation leaves undisclosed assurance properties unresolved. |
| Product with delegated proofing | The provider validates proofing evidence while the product binds the returned result to an applicant and makes the enrollment decision. Include the provider’s role when the integration is within scope. Inspect retained binding separately. A provider assurance report alone leaves the retained path unresolved. |

## Calibration and remaining limitations

- Baseline establishes foundational outcomes. Higher maturity covers materially different cases such as concurrent changes, identifier reuse, hierarchy edits, delayed delivery and reconciliation. The proposed scope does not include emerging practices with an assessable requirement and sufficient calibration evidence.
- Quality has the most entries because functionality and its failure behavior can vary independently. Experience covers high-consequence actor tasks with observable progress and diagnostics. Broader accessibility, proofing submission experience and operating experience in large deployments warrant independent pilot calibration.
- Reviewers may disagree on a supported path’s materiality, whether two configurations enforce equivalent behavior, the acceptable destination convergence window, and whether a declared assurance or authority policy adequately represents its assessment scope. Record the underlying obligation and evidence in the fact worksheet.
- The NIST SP 800-63A-4 and RFC 7644 publication identities, versions, status and cited sections were checked against primary publishers. The three criterion mappings remain unverified pending formal ARS mapping review. The new RFC 7644 registry entry remains Candidate. Errata, supersession and license reviews remain open.
- Maintainer decisions include approval of scenario requirement definitions, gate boundaries, calibration priorities and the optional-to-required mapping in representative scopes. The Draft Identity boundaries are ready to inform Authentication authoring. Independent product pilots are still needed to calibrate both domains prior to promotion.

## Verification

The existing Node validator discovers the six taxonomy-bound catalogs. It compiles the JSON schemas, parses YAML in strict mode, validates structure, and checks dependencies, references, lifecycle and boundary relationships. The existing reporting fixtures still run. Standard Assessment evidence vectors are validated structurally. The walkthroughs above cover semantic review separately.
