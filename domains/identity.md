# Identity

| Property | Value |
|---|---|
| Domain ID | IDN |
| Domain Group | Core |
| Status | Draft |

See the [Identity coverage inventory and authoring review](../criteria/identity/coverage.md) for catalog coverage, boundaries and calibration notes.

## 1. Purpose

The Identity domain evaluates a product's capabilities, implementation quality, and experience related to the representation, establishment, organization, and management of digital identities.

An identity may represent a human or non-human subject, including individuals, services, machines, workloads, devices, and software agents.

The domain does not prescribe a particular identity model, persistence mechanism, organizational structure, or implementation architecture.

## 2. Scope

The Identity domain covers:

- Identity representation and supported identity types.
- Identity creation and lifecycle management.
- Identity proofing and enrollment.
- Identifiers, attributes, and identity-related data.
- Organizational structures and identity relationships.
- Identity provisioning and synchronization.

The domain distinguishes identity management from authentication, authorization, session management, and federation.

## 3. Subdomains

### IDN.01 — Identity Model

Evaluates how a product represents, distinguishes, and manages digital identities.

#### Evaluation Topics

| ID | Topic |
|---|---|
| IDN.01.01 | Human Identities |
| IDN.01.02 | Non-Human Identities |
| IDN.01.03 | Identity Representation |
| IDN.01.04 | Identity Uniqueness and Stability |
| IDN.01.05 | External Identity References |

#### Evaluation Dimensions

- **Capability:** Supported identity types, representation models, and identity extension mechanisms.
- **Quality:** Identity integrity, uniqueness, stability, and consistency.
- **Experience:** Ease of defining, extending, resolving, and working with identities.

### IDN.02 — Identity Lifecycle

Evaluates the management of identities throughout their existence within a system.

#### Evaluation Topics

| ID | Topic |
|---|---|
| IDN.02.01 | Identity Creation and Registration |
| IDN.02.02 | Identity Activation |
| IDN.02.03 | Identity Modification |
| IDN.02.04 | Identity Suspension and Deactivation |
| IDN.02.05 | Identity Deletion and Retention |
| IDN.02.06 | Identity Restoration |
| IDN.02.07 | Lifecycle Policies and Automation |

#### Evaluation Dimensions

- **Capability:** Supported lifecycle operations, states, policies, and automation mechanisms.
- **Quality:** Valid state transitions, lifecycle consistency, data integrity, and prevention of unauthorized or invalid operations.
- **Experience:** Ease of managing identities, configuring lifecycle policies, and understanding lifecycle outcomes.

### IDN.03 — Identity Proofing

Evaluates mechanisms used to establish confidence in the association between a digital identity and its claimed real-world subject.

#### Evaluation Topics

| ID | Topic |
|---|---|
| IDN.03.01 | Identity Resolution |
| IDN.03.02 | Identity Evidence Validation |
| IDN.03.03 | Identity Verification |
| IDN.03.04 | Identity Assurance |
| IDN.03.05 | Identity Enrollment |
| IDN.03.06 | Proofing Fraud Prevention |
| IDN.03.07 | Proofing Exceptions and Redress |

#### Evaluation Dimensions

- **Capability:** Supported proofing methods, evidence types, verification mechanisms, and assurance models.
- **Quality:** Evidence integrity, verification reliability, fraud resistance, and privacy protection.
- **Experience:** Accessibility, usability, integration effort, and handling of unsuccessful or exceptional proofing outcomes.

Identity proofing requirements must be applied according to the product's responsibilities and applicable assurance requirements.

Verification of an email address or telephone number must not, by itself, be treated as proof of a person's real-world identity.

### IDN.04 — Identifiers & Attributes

Evaluates the management of identifiers and descriptive information associated with identities.

#### Evaluation Topics

| ID | Topic |
|---|---|
| IDN.04.01 | Identifier Types |
| IDN.04.02 | Identifier Resolution |
| IDN.04.03 | Identifier Lifecycle |
| IDN.04.04 | Identifier Uniqueness and Normalization |
| IDN.04.05 | Attribute and Profile Management |
| IDN.04.06 | Attribute Validation and Verification |
| IDN.04.07 | Attribute Schema and Extensibility |
| IDN.04.08 | Identity Data Privacy |

#### Evaluation Dimensions

- **Capability:** Supported identifier types, attribute models, verification mechanisms, and schema extensibility.
- **Quality:** Identifier consistency, attribute integrity, validation correctness, and protection of identity data.
- **Experience:** Ease of configuring identifiers, managing profiles, extending attributes, and controlling identity information.

### IDN.05 — Identity Organization

Evaluates the organization of identities into logical, administrative, and organizational structures.

#### Evaluation Topics

| ID | Topic |
|---|---|
| IDN.05.01 | Identity Groups |
| IDN.05.02 | Organizations and Hierarchies |
| IDN.05.03 | Membership Management |
| IDN.05.04 | Tenancy and Identity Partitioning |
| IDN.05.05 | Identity Relationships |

#### Evaluation Dimensions

- **Capability:** Supported organizational models, memberships, hierarchies, and identity partitioning mechanisms.
- **Quality:** Organizational consistency, membership integrity, identity isolation, and boundary enforcement.
- **Experience:** Ease of creating, managing, and navigating organizational structures.

Organizational membership and identity partitioning are evaluated within this domain.

Permissions, access policies, and authorization decisions associated with these structures are evaluated within the Authorization domain.

### IDN.06 — Identity Provisioning

Evaluates mechanisms for establishing, updating, and removing identity records across connected systems.

#### Evaluation Topics

| ID | Topic |
|---|---|
| IDN.06.01 | External Directory Integration |
| IDN.06.02 | Automated Provisioning |
| IDN.06.03 | Automated Deprovisioning |
| IDN.06.04 | Identity Synchronization |
| IDN.06.05 | Attribute Mapping and Transformation |
| IDN.06.06 | Identity Reconciliation |
| IDN.06.07 | Bulk Identity Operations |
| IDN.06.08 | Standardized Provisioning Protocols |

#### Evaluation Dimensions

- **Capability:** Supported provisioning mechanisms, directory integrations, synchronization models, and standardized protocols.
- **Quality:** Provisioning correctness, synchronization consistency, conflict handling, and reliable deprovisioning.
- **Experience:** Ease of connecting external systems, configuring mappings, monitoring provisioning, and resolving synchronization failures.

## 4. Domain Boundaries

| Responsibility | Primary Domain |
|---|---|
| Identity representation and lifecycle | Identity |
| Identity proofing | Identity |
| Identifier and profile management | Identity |
| Authenticator enrollment and management | Authentication |
| Credential verification | Authentication |
| Authentication assurance | Authentication |
| Session and token lifecycle | Session & Token Management |
| Role and permission management | Authorization |
| Access policy evaluation | Authorization |
| Federated authentication | Protocols & Federation |
| Cross-system identity trust | Protocols & Federation |
| Identity provisioning and synchronization | Identity |
| General persistence infrastructure | Infrastructure |

Cross-domain interactions must be evaluated according to the responsibility of each participating domain.

The same atomic criterion must not be scored more than once.

## 5. Applicability

Identity products may support different identity types, lifecycle models, organizational structures, and provisioning responsibilities.

The absence of a particular identity capability must be evaluated according to predefined applicability rules rather than assumptions about the product's architecture.

A product is not inherently required to support:

- Both human and non-human identities.
- Real-world identity proofing.
- Multiple identifier types.
- Multi-tenancy.
- Hierarchical organizations.
- External directory integration.
- Standardized provisioning protocols.

Applicability does not imply that an unsupported capability is automatically excluded from evaluation.

Detailed applicability rules are defined through product profiles and atomic criteria.

## 6. Industry References

The following publications are initial references for developing Identity domain criteria:

| Reference | Relevance |
|---|---|
| [NIST SP 800-63-4](https://csrc.nist.gov/pubs/sp/800/63/4/final) | Digital identity concepts and assurance |
| [NIST SP 800-63A-4](https://csrc.nist.gov/pubs/sp/800/63/a/4/final) | Identity proofing and enrollment |
| [RFC 7642](https://www.rfc-editor.org/rfc/rfc7642) | SCIM definitions, overview, concepts, and requirements |
| [RFC 7643](https://www.rfc-editor.org/rfc/rfc7643) | SCIM core schema |
| [RFC 7644](https://www.rfc-editor.org/rfc/rfc7644) | SCIM protocol |
| [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) | Applicable application security verification requirements |
| [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) | Applicable security implementation guidance |

These references provide foundations for criterion development. They do not imply that every requirement applies to every product.

Version-specific references and control mappings will be established during atomic criterion development.

## 7. Specification Status

This document defines the initial Identity domain taxonomy.

Atomic criteria, scoring anchors, applicability rules, evidence requirements, and criterion-level industry mappings remain to be defined.