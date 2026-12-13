# Auth Review Standard (ARS)

Start a product review with the [Standard Assessment workflow](assessment/standard-assessment.md).

An open, evidence-based evaluation standard for authentication and identity products, designed for human reviewers and AI agents.

## Overview

Auth Review Standard (ARS) provides a structured and technology-neutral methodology for evaluating authentication, authorization, and identity management products.

ARS aims to establish a common evaluation language across authentication libraries, frameworks, identity providers, authorization servers, and identity platforms, regardless of their implementation language, architecture, or deployment model.

Rather than relying on popularity, feature counts, or subjective impressions, ARS evaluates products through defined criteria, verifiable evidence, and transparent assessment rules.

## Evaluation Model

ARS evaluates products across three independent dimensions:

| Dimension | Description |
|---|---|
| **Capability** | What the product supports and which scenarios it enables. |
| **Quality** | How securely, correctly, reliably, and consistently those capabilities are implemented. |
| **Experience** | How effectively developers, operators, and users can adopt, configure, and use those capabilities. |

A product may offer extensive capabilities without implementing them well. Similarly, a focused product may provide limited capabilities with exceptional quality and experience.

ARS preserves these distinctions rather than reducing them to a single subjective judgment.

## Evaluation Domains

### Core Domains

| Domain | Scope |
|---|---|
| Identity | Identity representation, organization, attributes, and lifecycle. |
| Authentication | Identity verification, authenticators, authentication flows, and assurance. |
| Session & Token Management | Establishment, continuation, validation, and termination of authenticated access. |
| Authorization | Access control models, policies, decisions, and enforcement. |

### Extended Domains

| Domain | Scope |
|---|---|
| Protocols & Federation | Standard protocols, interoperability, federation, and cross-system trust. |
| Infrastructure | Deployment, persistence, distributed operation, scalability, and availability. |

Each of the six domains is evaluated across Capability, Quality, and Experience, forming an 18-dimensional evaluation matrix.

### Product Assessment

ARS also defines a separate product-level assessment for characteristics that cannot be meaningfully attributed to a single domain.

### Cross-Domain Assessments

Existing evaluation criteria may be combined into specialized assessments, such as security, standards alignment, privacy, and future readiness, without duplicating their contribution to the primary evaluation.

## Guiding Principles

- **Evidence-based:** Conclusions must be supported by identifiable and verifiable evidence.
- **Technology-neutral:** No programming language, framework, architecture, or implementation pattern is inherently preferred.
- **Product-independent:** Evaluation criteria are defined independently of the products being evaluated.
- **Scope-aware:** Products are evaluated according to their applicable responsibilities and declared scope.
- **Transparent:** Evaluation criteria, scoring rules, assumptions, and limitations are publicly documented.
- **Reproducible:** Evaluations should be traceable to specific product versions, standard versions, and evidence.
- **Security-conscious:** Security and correctness cannot be replaced by feature breadth or popularity.
- **Extensible:** The standard evolves alongside industry requirements, established practices, and emerging technologies.
- **Human and AI compatible:** The methodology is designed to support both human reviewers and AI-assisted evaluations.

## Industry Foundations

ARS draws upon established industry standards, security guidance, and recognized practices, including publications from:

- OWASP
- NIST
- IETF
- OpenID Foundation
- W3C
- FIDO Alliance
- OASIS

ARS does not replace these standards or constitute formal certification of compliance with them.

## Project Status

ARS is currently under initial development.

The domain taxonomy, evaluation criteria, evidence requirements, scoring methodology, product profiles, and review workflows are being defined.

Until a versioned specification is published, the methodology should be considered experimental and subject to change.

## Contributing

ARS is an open initiative.

Contributions, technical discussions, proposed criteria, industry references, and methodological improvements are welcome.

## Disclaimer

ARS provides structured product evaluations, not security certifications or guarantees.

Evaluation results reflect the available evidence, applicable criteria, product version, standard version, and assessment scope at the time of review.