# Standard Overview

**Status:** Draft

## 1. Purpose

Auth Review Standard (ARS) defines a structured methodology for evaluating authentication and identity products through independently defined criteria and verifiable evidence.

The standard aims to make evaluations transparent, consistent, reproducible, and meaningful across different product types and technology ecosystems.

## 2. Evaluation Architecture

ARS consists of three complementary assessment components:

1. Domain Assessment
2. Product Assessment
3. Cross-Domain Assessments

These components serve distinct purposes and must not introduce duplicate scoring of the same criterion.

## 3. Domain Assessment

Domain Assessment evaluates the functional and technical responsibilities of a product.

The domain taxonomy consists of four core domains and two extended domains.

### 3.1. Core Domains

| ID | Domain |
|---|---|
| IDN | Identity |
| ATH | Authentication |
| STM | Session & Token Management |
| AZN | Authorization |

Core domains represent the fundamental responsibilities of authentication and identity systems.

### 3.2. Extended Domains

| ID | Domain |
|---|---|
| PFD | Protocols & Federation |
| INF | Infrastructure |

Extended domains represent interoperability, cross-system trust, and infrastructure capabilities.

The distinction between core and extended domains is organizational. It does not imply lower importance, optional applicability, or reduced scoring weight.

## 4. Evaluation Dimensions

Each domain is evaluated across three independent dimensions.

### 4.1. Capability

Capability measures the functional scope of a product, including supported features, scenarios, mechanisms, and extension capabilities.

Capability answers:

> What can the product do?

### 4.2. Quality

Quality measures the security, correctness, reliability, consistency, and technical integrity of implemented capabilities.

Quality answers:

> How well does the product do it?

### 4.3. Experience

Experience measures the usability, accessibility, configurability, integration effort, and operational experience associated with implemented capabilities.

Experience answers:

> How effectively can people use it?

### 4.4. Dimension Independence

The three dimensions must remain independently measurable.

The absence of a capability must not automatically be interpreted as poor implementation quality or poor experience.

Conversely, the existence of a capability must not automatically imply that it is secure, correct, reliable, or easy to use.

Missing capabilities, insufficient evidence, and non-applicable criteria must be treated as distinct evaluation conditions.

## 5. Domain Hierarchy

Domain criteria are organized using the following hierarchy:

- Domain
  - Subdomain
    - Evaluation Topic
      - Atomic Criterion

Each atomic criterion belongs to a single primary domain and evaluation dimension.

A criterion may reference multiple industry standards, product profiles, or cross-domain assessment categories.

Such references must not cause the criterion to be counted more than once in the primary evaluation.

## 6. Product Assessment

Product Assessment evaluates characteristics that apply to the product as a whole rather than to a specific functional domain.

Its scope may include overall architecture, integration experience, documentation, maintainability, operational characteristics, and product assurance.

The assessment structure, scoring methodology, and relationship to the overall evaluation remain to be defined.

## 7. Cross-Domain Assessments

Cross-Domain Assessments provide specialized views of existing evaluation criteria.

Potential assessment areas include:

- Security
- Standards alignment
- Privacy
- Zero Trust readiness
- Enterprise readiness
- Future readiness

Cross-Domain Assessments do not constitute additional functional domains.

Criteria reused in these assessments must not contribute additional weight to the primary evaluation.

## 8. Product Applicability

ARS recognizes that authentication and identity products differ in purpose, responsibility, architecture, and deployment model.

Applicability must be determined through predefined product profiles and objective scope rules.

A product must not be penalized solely for excluding responsibilities that fall outside its applicable scope.

However, a missing capability must not be classified as non-applicable merely because the product does not implement it.

## 9. Evidence and Traceability

Every evaluation conclusion must be traceable to its supporting evidence.

Evaluations must distinguish between verified findings, documented claims, reviewer interpretations, and insufficient evidence.

An evaluation must identify the evaluated product version, ARS version, assessment scope, and relevant limitations.

Detailed evidence requirements and confidence rules are defined separately.

## 10. Industry Alignment

ARS criteria should be grounded in applicable industry standards, established security practices, practical requirements, and emerging industry needs.

Normative requirements, recommended practices, and emerging capabilities must be distinguished from one another.

References to external standards must identify the relevant publication and version where applicable.

ARS evaluations must not be represented as formal compliance certifications.

## 11. Technology Neutrality

ARS evaluates observable capabilities, behavior, implementation properties, and experience.

The standard must not inherently favor:

- Specific programming languages or frameworks.
- Stateful or stateless authentication models.
- Particular token representations.
- Monolithic, modular, or distributed architectures.
- Specific persistence technologies.
- Open-source or proprietary development models.
- Self-hosted or managed deployment models.

Architectural and implementation choices are evaluated according to their suitability, security, correctness, reliability, and applicable requirements.

## 12. Evaluation Limitations

ARS evaluations represent the available evidence at a particular point in time.

An evaluation does not guarantee the absence of vulnerabilities, implementation defects, or operational risks.

Uncertainty and assessment limitations must be explicitly reported rather than concealed through unsupported scoring.

## 13. Specification Status

This document defines the initial evaluation architecture.

Detailed domain definitions, atomic criteria, product profiles, evidence requirements, scoring rules, and review workflows will be specified in subsequent documents.