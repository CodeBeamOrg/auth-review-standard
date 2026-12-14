# ARS Security Gate Catalog

Machine-readable Security Gate definitions for the Auth Review Standard (ARS).

## 1. Purpose

Security Gates establish independent security assessment outcomes for explicitly defined prohibited security conditions.

The catalog is governed by the [Security Gates Specification](../standard/security-gates.md).

Security Gates remain independent of numerical criterion scoring and aggregation.

## 2. Catalog Organization

Gate definitions are grouped according to their primary security concerns.

Catalog organization does not restrict a gate to a particular technical domain, product profile, implementation mechanism, or assessment dimension.

A Security Gate may be associated with multiple atomic criteria across multiple evaluation domains.

Each gate has a stable identifier and an independently identifiable definition revision.

## 3. Gate Definition

Each gate definition identifies:

- The evaluated security property.
- The prohibited failure condition.
- Applicable security responsibilities.
- Applicability conditions.
- Relevant security properties and threats.
- Minimum evidence requirements.
- Verification approaches.
- Related atomic criteria, where available.
- Security conclusion implications.

Gate definitions must remain independent of individual product implementations and assessment results.

## 4. Relationship to Atomic Criteria

Atomic criteria may reference applicable Security Gates through their security metadata.

A criterion reference does not independently establish gate applicability, passage, or failure.

Multiple criteria may provide evidence relevant to the same gate.

A failed criterion does not automatically establish a failed Security Gate.

A passed criterion does not automatically establish a passed Security Gate.

Security Gate outcomes must be established against the governing prohibited condition and evidence requirements.

## 5. Evidence and Verification

Gate verification follows the governing ARS evidence and applicability specifications.

A sufficiently verified counterexample may establish gate failure without exhaustive verification of the remaining scope.

Gate passage requires sufficient evidence addressing the applicable prohibited condition across the relevant verification scope.

Unavailable evidence must not be interpreted as successful verification.

## 6. Technology Neutrality

Gate definitions evaluate security outcomes rather than preferred implementation mechanisms.

Equivalent implementations may satisfy the same security requirement where the applicable security properties are sufficiently demonstrated.

Applicable protocol-specific and mechanism-specific security requirements remain effective.

## 7. Catalog Development

The Draft catalog covers Identity Model and applicable lifecycle, proofing, identifier, organizational and provisioning boundaries.

Additional gates will be introduced where independently justified security conditions require separate security conclusions.

A gate must not be introduced solely because a new criterion, evaluation topic, or technical domain is added.

Draft gate definitions must not be represented as approved active Security Gates.

The machine-readable gate schema and release validation contracts remain under development.
The [Draft Authentication gate catalog](authentication.yaml) covers retained evidence acceptance, authenticator authority, assurance, recovery, secret handling and adaptive enforcement.

The [Draft Session & Token Management gate catalog](session-and-token-management.yaml) covers prohibited outcomes at retained established-access boundaries.

The [Draft Authorization gate catalog](authorization.yaml) covers prohibited outcomes at retained permission and protected operation boundaries.
