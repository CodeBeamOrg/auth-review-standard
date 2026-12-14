# Infrastructure

| Property | Value |
|---|---|
| Domain ID | INF |
| Domain Group | Extended |
| Status | Draft |

See the [Draft catalogs and coverage inventory](../criteria/infrastructure/coverage.md), [scenario registry](../scenarios/infrastructure.yaml), and [Security Gates](../security-gates/infrastructure.yaml).

## 1. Purpose

The Infrastructure domain evaluates a product's capabilities, implementation quality, and experience related to the environments, resources, infrastructure components, and operational mechanisms required to provide secure, reliable, and sustainable authentication and identity services.

The domain evaluates infrastructure outcomes rather than prescribing particular hosting platforms, database technologies, deployment architectures, communication mechanisms, or operational tools.

Infrastructure evaluation considers both normal operating conditions and adverse conditions, including resource exhaustion, component failures, network disruption, concurrent operations, infrastructure compromise, and recovery.

The use of a particular infrastructure technology must not, by itself, establish capability superiority, implementation quality, security, scalability, or operational maturity.

## 2. Scope

The Infrastructure domain covers:

- Deployment and hosting.
- Data and state infrastructure.
- Distributed infrastructure.
- Scalability and performance.
- Availability and recovery.
- Cryptographic infrastructure.
- Infrastructure security and isolation.

The domain applies to products operating in embedded, standalone, self-hosted, managed, cloud-based, on-premises, distributed, and other applicable environments.

Products may provide infrastructure directly, integrate with external infrastructure, or delegate infrastructure responsibilities to adopting applications and operators.

The assessment must distinguish these responsibility models.

The domain does not evaluate an entire hosting environment or organization unless that environment is explicitly included within the assessment scope.

## 3. Architecture-Neutral Evaluation

### 3.1. Outcome-Based Infrastructure Evaluation

Infrastructure criteria must primarily describe the required functional, security, reliability, performance, and operational outcomes.

Different technologies and architectures may satisfy equivalent infrastructure requirements.

Examples of infrastructure approaches include:

- Embedded and standalone execution.
- Single-instance and multi-instance deployment.
- Monolithic and distributed architectures.
- Stateful and stateless processing.
- Relational and non-relational persistence.
- In-memory and persistent storage.
- Local and distributed caching.
- Synchronous and asynchronous communication.
- Event-driven and request-driven coordination.
- Physical, virtualized, containerized, and managed execution.
- Local and externally managed cryptographic infrastructure.

These approaches are not necessarily mutually exclusive.

No particular approach must automatically receive a higher or lower assessment.

The assessment must determine whether the selected approach satisfies the applicable requirements under the evaluated operating conditions.

### 3.2. Infrastructure Responsibility

The assessment must identify which infrastructure responsibilities are:

- Implemented directly by the product.
- Provided through supported integrations.
- Delegated to external infrastructure.
- Assigned to the adopting application.
- Assigned to deployment operators.
- Assigned to a managed service provider.
- Outside the applicable assessment scope.

A product must not be penalized solely for delegating an infrastructure responsibility that is outside its applicable product scope.

However, infrastructure guarantees must not be attributed to a product merely because an external component can provide them.

For example, the use of a transactional database does not establish that the product correctly uses transactions.

Similarly, the use of a highly available hosting platform does not establish that the product preserves its security guarantees during infrastructure failover.

The assessment must evaluate the product's actual interaction with its infrastructure dependencies.

### 3.3. Operational Envelope

Infrastructure guarantees must be evaluated within a defined operational envelope.

The operational envelope describes the conditions under which the evaluated product is expected to operate.

Relevant conditions may include:

- Supported deployment topologies.
- Number of application instances.
- Supported infrastructure dependencies.
- Workload characteristics.
- Request concurrency.
- Data volume.
- Number of identities and active sessions.
- Geographic distribution.
- Network conditions.
- Resource availability.
- Consistency requirements.
- Failure assumptions.
- Recovery objectives.

The operational envelope must not be defined solely by the evaluated product's current limitations.

Applicable requirements must be derived from predefined product profiles, criterion-specific conditions, and independently established operational scenarios.

A product may demonstrate high implementation quality within a limited operational envelope.

A limited operational envelope may nevertheless represent a capability limitation where broader operating conditions are applicable.

### 3.4. Infrastructure Guarantees

The assessment must distinguish between infrastructure mechanisms and the guarantees achieved through those mechanisms.

Relevant guarantees may include:

- Data durability.
- Data integrity.
- State consistency.
- Atomicity.
- Isolation.
- Availability.
- Bounded processing latency.
- Bounded propagation delay.
- Resource isolation.
- Confidentiality.
- Recoverability.
- Compromise containment.

The existence of a mechanism must not automatically establish its intended guarantee.

For example:

- A database transaction does not automatically establish correct lifecycle atomicity.
- A distributed lock does not automatically establish mutual exclusion under every supported failure condition.
- A replicated data store does not automatically establish consistent security state.
- Encryption at rest does not automatically establish protection against unauthorized application-level access.
- Automatic scaling does not automatically establish acceptable performance under load.
- A backup does not automatically establish recoverability.

Guarantees must be evaluated according to their actual implementation, configuration, dependencies, and limitations.

### 3.5. Consistency and Security Invariants

Infrastructure evaluation must consider the consistency requirements of security-sensitive operations.

Different consistency models may be appropriate for different operations.

The standard does not universally require strong consistency, eventual consistency, synchronous replication, distributed transactions, or any particular concurrency control mechanism.

The assessment must determine whether the selected consistency model preserves the applicable security invariants.

Relevant security invariants may include:

- Prevention of unauthorized identity state changes.
- Prevention of conflicting credential assignments.
- Enforcement of applicable uniqueness constraints.
- Prevention of unauthorized access material reuse.
- Preservation of session termination and revocation.
- Enforcement of account restrictions.
- Preservation of authorization restrictions.
- Prevention of unauthorized privilege expansion.
- Preservation of tenant and security boundaries.

Where temporary inconsistency is permitted, its duration, security consequences, and applicable compensating controls must be evaluated.

A consistency model must not be considered acceptable solely because it is commonly used or supported by the selected infrastructure technology.

### 3.6. Availability and Security Independence

Availability and security are related but distinct evaluation properties.

A product must not receive positive security credit solely because it remains available during failures.

Continued operation that permits unauthorized access or violates applicable security invariants constitutes a security deficiency.

Conversely, rejecting an operation during a failure may preserve security while reducing availability.

The assessment must evaluate both outcomes independently.

Failure handling must be assessed according to the security requirements of the affected operation.

No universal failure strategy is required for every infrastructure dependency.

The product must not silently grant authority or accept security state that would otherwise be invalid merely because a dependency is unavailable.

### 3.7. Performance and Security Independence

Performance must be evaluated together with the functional and security guarantees maintained during measurement.

Performance results obtained by disabling required security controls must not be treated as equivalent to results obtained while those controls remain active.

The assessment must distinguish between:

- Performance of individual infrastructure components.
- Performance of individual security operations.
- End-to-end product performance.
- Performance under sustained workloads.
- Performance during infrastructure degradation.
- Performance under adversarial workloads.

Higher throughput or lower latency does not automatically establish higher overall quality.

Performance requirements must be evaluated against applicable workload and operational objectives.

### 3.8. Technology Integration and Functional Equivalence

Support for a particular infrastructure technology may constitute a valid integration capability.

However, support for a technology must be distinguished from the functional outcomes achieved through that integration.

Alternative infrastructure mechanisms may satisfy equivalent outcome-based criteria where sufficient evidence demonstrates the required properties.

A product must not receive integration credit for a technology it does not support.

A product must not lose outcome-based credit solely because it achieves the required outcome through a different technology.

The number of supported infrastructure providers must not, by itself, determine the infrastructure capability assessment.

### 3.9. Capability and Quality Independence

Capability evaluates the infrastructure environments, operational scenarios, integration mechanisms, and infrastructure functions supported by the product.

Quality evaluates whether supported infrastructure responsibilities are fulfilled securely, correctly, reliably, and efficiently.

Experience evaluates how effectively infrastructure capabilities can be configured, deployed, operated, maintained, and diagnosed.

The absence of an advanced infrastructure capability must not automatically reduce the quality assessment of unrelated implemented capabilities.

The absence of a security or reliability control required for an implemented infrastructure capability constitutes a quality deficiency rather than a non-applicable requirement.

## 4. Subdomains

### INF.01 — Deployment & Hosting

Evaluates the ability of a product to operate within applicable hosting environments and deployment topologies.

#### Evaluation Topics

| ID | Topic |
|---|---|
| INF.01.01 | Supported Execution Environments |
| INF.01.02 | Hosting and Deployment Models |
| INF.01.03 | Deployment Topology Support |
| INF.01.04 | Infrastructure Dependency Integration |
| INF.01.05 | Environment-Specific Configuration |
| INF.01.06 | Deployment Configuration Validation |
| INF.01.07 | Deployment Initialization and Bootstrap |
| INF.01.08 | Runtime Startup and Shutdown |
| INF.01.09 | Deployment Automation |
| INF.01.10 | Infrastructure Portability |
| INF.01.11 | Deployment Upgrade and Compatibility |
| INF.01.12 | Runtime Dependency Compatibility |

#### Evaluation Dimensions

- **Capability:** Supported execution environments, hosting models, deployment topologies, infrastructure integrations, configuration mechanisms, and deployment automation.
- **Quality:** Deployment correctness, configuration integrity, secure initialization, runtime lifecycle reliability, compatibility, and preservation of security guarantees during deployment changes.
- **Experience:** Ease of deployment, environment configuration, infrastructure integration, upgrade execution, and deployment troubleshooting.

The standard does not require containerization, orchestration, cloud hosting, self-hosting, or a particular operating system.

Deployment capabilities must be evaluated according to the environments and operational requirements applicable to the product.

Support for a deployment environment must be distinguished from theoretical compatibility with that environment.

The availability of a container image does not establish that the product supports reliable containerized operation.

The availability of a deployment template does not establish that the resulting deployment is secure.

Where deployment initialization creates security-sensitive configuration, identities, credentials, or cryptographic material, the assessment must evaluate the security of that initialization process.

Repeated initialization must not introduce unauthorized state changes or weaken established security controls.

Where rolling upgrades or mixed-version operation are supported, the assessment must consider compatibility and preservation of security guarantees throughout the transition.

Product release governance belongs to Product Assessment.

Technical deployment and runtime upgrade behavior belong to this subdomain.

### INF.02 — Data & State Infrastructure

Evaluates the infrastructure mechanisms used to store, retrieve, protect, modify, and coordinate product data and security state.

#### Evaluation Topics

| ID | Topic |
|---|---|
| INF.02.01 | Data Persistence Models |
| INF.02.02 | Storage Provider Integration |
| INF.02.03 | Security State Representation |
| INF.02.04 | Data Integrity and Constraints |
| INF.02.05 | Atomic State Modification |
| INF.02.06 | Transaction and Operation Boundaries |
| INF.02.07 | Concurrent State Modification |
| INF.02.08 | State Consistency Guarantees |
| INF.02.09 | Data Durability |
| INF.02.10 | Cache and Derived State Management |
| INF.02.11 | Data Confidentiality at Rest |
| INF.02.12 | Data Retention and Physical Disposal |
| INF.02.13 | Storage Schema and Data Migration |
| INF.02.14 | Storage Failure and Conflict Handling |
| INF.02.15 | Storage Access Isolation |

#### Evaluation Dimensions

- **Capability:** Supported persistence mechanisms, storage integrations, state management operations, consistency mechanisms, data protection, and migration capabilities.
- **Quality:** Data integrity, durability, atomicity, concurrency correctness, confidentiality, isolation, and preservation of applicable security invariants.
- **Experience:** Ease of configuring storage, integrating persistence providers, managing data migrations, understanding consistency guarantees, and diagnosing storage failures.

The standard does not require a relational database, document database, distributed cache, object store, or particular persistence technology.

Storage mechanisms must be evaluated according to the guarantees required by the data and operations they support.

Volatile storage may be appropriate where persistence is not required.

Volatile storage must not receive durability credit where data is lost under conditions in which durability is required.

The assessment must consider whether partial failures, conflicting modifications, interrupted operations, or stale reads can produce invalid security state.

Where an operation modifies multiple related records or infrastructure components, the assessment must evaluate whether applicable invariants are preserved throughout the operation.

The standard does not require a particular transaction implementation.

Equivalent mechanisms may satisfy atomicity or consistency requirements where their guarantees are demonstrated.

Where caching is used for security-sensitive information, the assessment must consider freshness, invalidation, isolation, and behavior when authoritative state changes.

The assessment must distinguish between logical deletion, physical deletion, retention expiration, and storage media sanitization.

The deletion of an application record does not automatically establish that all copies of the associated information have been physically removed.

Domain-specific lifecycle semantics belong to the domain responsible for the affected entity.

The infrastructure mechanisms preserving those semantics belong to this subdomain.

### INF.03 — Distributed Infrastructure

Evaluates the ability of a product to coordinate operations and preserve applicable guarantees across multiple execution instances or infrastructure components.

#### Evaluation Topics

| ID | Topic |
|---|---|
| INF.03.01 | Multi-Instance Operation |
| INF.03.02 | Shared and Distributed State |
| INF.03.03 | Distributed Operation Coordination |
| INF.03.04 | Distributed Concurrency Control |
| INF.03.05 | Inter-Component Communication |
| INF.03.06 | Event Publication and Consumption |
| INF.03.07 | Message Delivery Semantics |
| INF.03.08 | Duplicate Operation Handling |
| INF.03.09 | Operation Ordering and Causality |
| INF.03.10 | State Replication and Propagation |
| INF.03.11 | Distributed Cache Consistency |
| INF.03.12 | Clock Synchronization and Time Consistency |
| INF.03.13 | Network Partition and Partial Failure Handling |
| INF.03.14 | Geographic and Regional Distribution |

#### Evaluation Dimensions

- **Capability:** Supported distributed topologies, multi-instance execution, shared state, coordination mechanisms, messaging, replication, and geographic distribution.
- **Quality:** Distributed operation correctness, consistency, concurrency safety, reliable propagation, duplicate handling, time-related correctness, and preservation of security invariants during partial failures.
- **Experience:** Ease of configuring distributed deployments, understanding coordination guarantees, integrating infrastructure components, and diagnosing distributed failures.

Distributed infrastructure must be evaluated according to the actual coordination and consistency requirements of the product.

The standard does not require distributed locking, message brokers, consensus algorithms, shared databases, or a particular replication topology.

A product may avoid certain coordination requirements through its architecture.

Avoiding a coordination requirement must not be treated as a deficiency where the applicable outcome is achieved.

The assessment must consider whether independently executing instances can produce conflicting security state.

Relevant conditions may include:

- Concurrent authentication operations.
- Concurrent credential changes.
- Concurrent session issuance and termination.
- Concurrent access material renewal.
- Concurrent policy and entitlement modifications.
- Delayed or duplicated security events.
- Infrastructure component restarts.
- Network partitions.
- Stale replicated state.
- Clock divergence.

Where retries are supported, the assessment must determine whether repeated execution preserves applicable operation semantics.

Idempotency, deduplication, conditional modification, compensation, and other mechanisms may provide suitable outcomes.

No particular mechanism is universally required.

Where security-sensitive decisions depend on time, the assessment must consider clock skew, time adjustments, synchronization failures, and differences between participating systems.

Distributed operation must not automatically be considered more secure, scalable, or reliable than single-instance operation.

### INF.04 — Scalability & Performance

Evaluates the ability of a product to satisfy applicable workload, capacity, latency, and resource efficiency requirements.

#### Evaluation Topics

| ID | Topic |
|---|---|
| INF.04.01 | Request Processing Capacity |
| INF.04.02 | Concurrent Operation Capacity |
| INF.04.03 | Identity and Security State Capacity |
| INF.04.04 | End-to-End Operation Latency |
| INF.04.05 | Tail Latency and Performance Stability |
| INF.04.06 | Sustained Workload Handling |
| INF.04.07 | Burst Workload Handling |
| INF.04.08 | Horizontal Scaling |
| INF.04.09 | Vertical Scaling |
| INF.04.10 | Resource Utilization and Efficiency |
| INF.04.11 | Storage and Communication Efficiency |
| INF.04.12 | Capacity Management and Backpressure |
| INF.04.13 | Resource Exhaustion Resistance |
| INF.04.14 | Performance Isolation and Fairness |

#### Evaluation Dimensions

- **Capability:** Supported workload ranges, scaling mechanisms, capacity management, workload isolation, and resource control mechanisms.
- **Quality:** Measured latency, throughput, stability, efficiency, overload behavior, scalability characteristics, and preservation of security guarantees under load.
- **Experience:** Ease of capacity planning, performance configuration, scaling, performance measurement, and diagnosis of resource bottlenecks.

Performance evaluation must use explicitly defined workload scenarios.

A benchmark must identify the operations performed and the security controls active during measurement.

Relevant workload characteristics may include:

- Authentication method.
- Credential verification cost.
- Session or access material representation.
- Authorization requirements.
- Infrastructure topology.
- Persistence behavior.
- Data volume.
- Concurrency level.
- Request distribution.
- Cache state.
- Network latency.
- Available computing resources.

The assessment must not compare materially different workloads as though they were equivalent.

For example, local validation of self-contained access material and authoritative validation involving persistent security state may provide different security guarantees.

Their performance results must be interpreted together with those guarantees.

Credential verification mechanisms intentionally designed to impose computational or memory costs must not be treated as performance deficiencies solely because weaker mechanisms execute more quickly.

The assessment must consider whether the product can maintain required security controls while operating within applicable capacity requirements.

Overload handling must consider both legitimate workload increases and adversarial resource consumption.

Infrastructure-level resource exhaustion protection belongs to this subdomain.

Authentication-specific abuse protection belongs to the Authentication domain.

### INF.05 — Availability & Recovery

Evaluates the ability of a product to maintain or restore applicable services and security guarantees during infrastructure failures and disruptive events.

#### Evaluation Topics

| ID | Topic |
|---|---|
| INF.05.01 | Service Availability |
| INF.05.02 | Infrastructure Redundancy |
| INF.05.03 | Failure Detection |
| INF.05.04 | Dependency Failure Handling |
| INF.05.05 | Fault Isolation |
| INF.05.06 | Failover and Service Continuity |
| INF.05.07 | Graceful Degradation |
| INF.05.08 | Retry and Recovery Coordination |
| INF.05.09 | Backup and Restore Integration |
| INF.05.10 | Disaster Recovery |
| INF.05.11 | Recovery Time Objectives |
| INF.05.12 | Recovery Point Objectives |
| INF.05.13 | Security State Reconciliation |
| INF.05.14 | Recovery-Time Security Guarantees |
| INF.05.15 | Recovery Verification |

#### Evaluation Dimensions

- **Capability:** Supported redundancy, failover, degradation, backup, restoration, disaster recovery, and security state reconciliation mechanisms.
- **Quality:** Availability, failure containment, recovery correctness, data preservation, recovery predictability, and maintenance of applicable security invariants.
- **Experience:** Ease of configuring availability mechanisms, establishing recovery objectives, executing recovery procedures, and verifying restored operation.

Availability must be evaluated according to explicitly defined service responsibilities and operating conditions.

The standard does not universally require automatic failover, multiple geographic regions, redundant infrastructure, or continuous operation during every failure.

The assessment must distinguish between:

- Planned service interruption.
- Unplanned service interruption.
- Partial service degradation.
- Loss of a security-sensitive dependency.
- Loss of infrastructure state.
- Infrastructure compromise.
- Recovery from previously stored state.

Recovery must be evaluated as a security-sensitive operation.

Restoring previously valid data may introduce security risks when relevant state has changed since the recovery point.

Relevant scenarios may include:

- Restoration of previously revoked sessions.
- Restoration of previously invalidated access material.
- Restoration of removed permissions.
- Restoration of disabled or deleted identities.
- Restoration of superseded credentials.
- Restoration of compromised cryptographic material.
- Loss of security events recorded after the recovery point.

The assessment must consider whether recovery mechanisms preserve or reestablish applicable security invariants before affected operations are accepted.

The standard does not require a particular state reconciliation mechanism.

Where historical security state cannot be safely restored, appropriate invalidation, reconciliation, reauthentication, or other compensating mechanisms may satisfy the applicable requirement.

A successful infrastructure restore does not automatically establish secure product recovery.

Recovery Time Objectives (RTOs) and Recovery Point Objectives (RPOs) must be evaluated according to applicable operational requirements and demonstrated recovery behavior.

Documented recovery objectives must not automatically be treated as achieved recovery guarantees.

### INF.06 — Cryptographic Infrastructure

Evaluates the infrastructure mechanisms supporting the generation, protection, distribution, use, lifecycle management, and replacement of cryptographic material.

#### Evaluation Topics

| ID | Topic |
|---|---|
| INF.06.01 | Cryptographic Inventory |
| INF.06.02 | Cryptographic Key Generation |
| INF.06.03 | Entropy and Randomness Infrastructure |
| INF.06.04 | Cryptographic Key Storage |
| INF.06.05 | Key Access and Usage Control |
| INF.06.06 | Key Distribution and Synchronization |
| INF.06.07 | Key Identification and Version Management |
| INF.06.08 | Key Rotation and Rollover |
| INF.06.09 | Key Expiration and Retirement |
| INF.06.10 | Key Revocation and Compromise Response |
| INF.06.11 | Key Backup and Recovery |
| INF.06.12 | Key Destruction and Sanitization |
| INF.06.13 | External Key Management Integration |
| INF.06.14 | Protected Cryptographic Execution |
| INF.06.15 | Cryptographic Purpose and Scope Separation |
| INF.06.16 | Certificate Lifecycle Management |
| INF.06.17 | Cryptographic Agility and Migration |
| INF.06.18 | Post-Quantum Cryptographic Readiness |

#### Evaluation Dimensions

- **Capability:** Supported key lifecycle operations, cryptographic infrastructure integrations, protected execution mechanisms, certificate management, algorithm transition mechanisms, and cryptographic migration capabilities.
- **Quality:** Key protection, lifecycle correctness, appropriate randomness, access restriction, purpose separation, compromise containment, rotation reliability, and preservation of security guarantees during cryptographic changes.
- **Experience:** Ease of configuring cryptographic infrastructure, managing key lifecycles, integrating external providers, rotating keys, and recovering from cryptographic incidents.

The standard does not universally require a Hardware Security Module (HSM), external Key Management Service (KMS), particular cryptographic provider, or specific key storage architecture.

The assessment must determine whether cryptographic material receives protection appropriate to its purpose, sensitivity, threat model, and applicable requirements.

Where a criterion explicitly requires hardware-backed protection or validated cryptographic modules, alternative mechanisms must satisfy the specific criterion requirements.

The existence of a cryptographic key management integration does not establish correct key lifecycle management.

The assessment must consider:

- Key generation quality.
- Key ownership and authority.
- Permitted key usage.
- Key accessibility.
- Key exposure during operation.
- Key distribution security.
- Key version compatibility.
- Key compromise consequences.
- Key retirement behavior.
- Recovery and destruction requirements.

Different cryptographic purposes may require different key protection and lifecycle properties.

The assessment must consider whether inappropriate key reuse can undermine isolation or security guarantees.

Key rotation must be evaluated according to its actual lifecycle behavior.

Relevant scenarios may include:

- Activation of replacement keys.
- Concurrent use of old and new keys.
- Verification of previously issued security material.
- Coordination across multiple instances.
- Retirement of superseded keys.
- Emergency replacement of compromised keys.
- Failure during rotation.
- Rollback and recovery.

Routine key rotation and compromise-driven key replacement must not automatically be treated as equivalent operations.

Continued acceptance of security material associated with a compromised key may violate applicable security requirements even where ordinary rollover permits historical verification.

Cryptographic agility evaluates the ability to transition between suitable cryptographic mechanisms without unacceptable security or operational consequences.

The existence of a configurable algorithm identifier does not, by itself, establish cryptographic agility.

Post-quantum readiness must be evaluated according to the actual cryptographic dependencies and applicable quantum-related threats.

The assessment must distinguish between:

- Cryptographic dependency inventory.
- Exposure to quantum-vulnerable cryptographic mechanisms.
- Algorithm and key management agility.
- Support for applicable post-quantum algorithms.
- Hybrid cryptographic transition mechanisms.
- Interoperability constraints.
- Demonstrated migration capabilities.
- Verified security properties of the resulting mechanisms.

A product must not receive post-quantum security credit solely because it avoids a particular asymmetric algorithm or uses symmetric cryptography in one component.

The complete security mechanism and its dependencies must be considered.

Post-quantum readiness must not be treated as a universal baseline requirement unless justified by the applicable product profile, security objective, and criterion maturity classification.

Cryptographic infrastructure belongs to this subdomain.

Correct use of cryptographic mechanisms within authentication, session management, authorization, and federation belongs to the respective functional domains.

### INF.07 — Infrastructure Security & Isolation

Evaluates the protection of infrastructure components, runtime resources, communication channels, configuration, and infrastructure trust boundaries.

#### Evaluation Topics

| ID | Topic |
|---|---|
| INF.07.01 | Infrastructure Trust Boundaries |
| INF.07.02 | Runtime Identity and Privilege Management |
| INF.07.03 | Infrastructure Access Control |
| INF.07.04 | Runtime and Process Isolation |
| INF.07.05 | Infrastructure-Level Tenant Isolation |
| INF.07.06 | Network and Communication Protection |
| INF.07.07 | Infrastructure Dependency Authentication |
| INF.07.08 | Infrastructure Secret Management |
| INF.07.09 | Secure Runtime Configuration |
| INF.07.10 | Infrastructure Exposure and Attack Surface |
| INF.07.11 | Infrastructure Resource Isolation |
| INF.07.12 | Administrative Interface Protection |
| INF.07.13 | Infrastructure Telemetry and Health Signals |
| INF.07.14 | Infrastructure Compromise Containment |
| INF.07.15 | Infrastructure Security Configuration Changes |

#### Evaluation Dimensions

- **Capability:** Supported infrastructure isolation mechanisms, protected communication, runtime identity management, secret management, administrative controls, health signals, and infrastructure security integrations.
- **Quality:** Trust boundary enforcement, least privilege, communication protection, configuration integrity, isolation correctness, secret protection, and resistance to infrastructure compromise propagation.
- **Experience:** Ease of configuring secure infrastructure, managing runtime permissions, protecting dependencies, understanding trust boundaries, and diagnosing infrastructure security problems.

Infrastructure security must be evaluated according to the actual trust boundaries and responsibilities of the product.

The standard does not require a particular network topology, service mesh, container runtime, secret management provider, or infrastructure identity system.

Network location must not automatically establish trust.

Infrastructure components must not receive unrestricted authority solely because they operate within a common deployment environment.

The assessment must consider whether compromised or misconfigured infrastructure components can exercise authority beyond their intended responsibilities.

Where infrastructure is shared between tenants, applications, or security domains, the assessment must evaluate applicable isolation guarantees.

The existence of separate databases, namespaces, processes, containers, or network segments does not automatically establish effective isolation.

The assessment must consider access paths, shared dependencies, configuration, resource consumption, and applicable failure scenarios.

Infrastructure communication must receive protection appropriate to its trust boundaries and security requirements.

Transport protection must not automatically be interpreted as sufficient application-level authorization or message-level security.

Where infrastructure telemetry is provided, the assessment must consider its correctness, sensitivity, accessibility, and usefulness for diagnosing infrastructure conditions.

Product-wide monitoring, security event management, and operational governance belong to Product Assessment.

Infrastructure-specific health and diagnostic mechanisms belong to this subdomain.

## 5. Domain Boundaries

| Responsibility | Primary Domain |
|---|---|
| Identity lifecycle and identity state semantics | Identity |
| Credential and authenticator lifecycle | Authentication |
| Authentication-specific abuse prevention | Authentication |
| Credential verification security | Authentication |
| Session lifecycle and access material semantics | Session & Token Management |
| Token issuance, validation, and invalidation | Session & Token Management |
| Access material cryptographic processing | Session & Token Management |
| Authorization policy semantics | Authorization |
| Resource-level authorization enforcement | Authorization |
| Authorization-related tenant isolation | Authorization |
| Cross-system trust establishment | Protocols & Federation |
| Federation assertion protection | Protocols & Federation |
| Cross-system security signal exchange | Protocols & Federation |
| Deployment and runtime infrastructure | Infrastructure |
| Persistence and storage guarantees | Infrastructure |
| Infrastructure-level concurrency and coordination | Infrastructure |
| Distributed infrastructure guarantees | Infrastructure |
| Infrastructure scalability and resource management | Infrastructure |
| Availability and disaster recovery | Infrastructure |
| General cryptographic key infrastructure | Infrastructure |
| Infrastructure communication protection | Infrastructure |
| Infrastructure-level tenant isolation | Infrastructure |
| Infrastructure health and diagnostic mechanisms | Infrastructure |
| Product-wide architecture assessment | Product Assessment |
| Product maintenance and release governance | Product Assessment |
| Software supply chain security | Product Assessment |
| Product-wide operational monitoring | Product Assessment |
| Product-wide documentation and support | Product Assessment |

Cross-domain interactions must be evaluated according to the responsibility of each participating domain.

For example, a session termination operation may depend on:

- Correct session termination semantics.
- Atomic modification of persistent state.
- Reliable propagation to other execution instances.
- Correct handling of cached state.
- Rejection of subsequently presented invalid access material.

Session termination semantics and access material rejection belong to Session & Token Management.

The infrastructure mechanisms supporting atomicity, propagation, and state consistency belong to Infrastructure.

A single observed failure may affect multiple security properties.

The assessment must identify the primary criterion responsible for the underlying deficiency and record related consequences without automatically applying duplicate scoring penalties.

Distinct deficiencies may be evaluated separately where they represent independently defined requirements.

## 6. Applicability

Products may differ in their infrastructure responsibilities, execution environments, workload requirements, persistence models, and operational objectives.

A product is not inherently required to support:

- Persistent storage.
- Multiple storage providers.
- Distributed caching.
- Multi-instance deployment.
- Containerized deployment.
- Infrastructure orchestration.
- Horizontal scaling.
- Geographic distribution.
- Automatic failover.
- Continuous availability.
- Built-in backup management.
- Built-in disaster recovery.
- External key management services.
- Hardware-backed cryptographic execution.
- Multi-tenant infrastructure.
- Post-quantum cryptographic algorithms.
- Every recognized infrastructure technology.

Applicability must be determined through predefined product profiles, criterion-specific conditions, and actual product responsibilities.

An unsupported infrastructure outcome must not be classified as non-applicable solely because the selected architecture cannot provide it.

Where a product supports only a limited deployment topology, the assessment must report that limitation.

Where an applicable security invariant depends on external infrastructure, the assessment must identify the required external guarantees and evaluate the product's dependency on them.

The assessment must distinguish between:

- Native infrastructure capabilities.
- Supported infrastructure integrations.
- Documented infrastructure extension mechanisms.
- External infrastructure capabilities.
- Custom implementations required from the adopting application.
- Infrastructure responsibilities outside the applicable product scope.

The theoretical ability to implement an infrastructure integration using arbitrary application code must not automatically be treated as an implemented product capability.

A managed service must not automatically receive credit for infrastructure capabilities merely because its provider operates a large-scale infrastructure platform.

A self-hosted product must not automatically receive credit for infrastructure capabilities merely because its operators can deploy it on sophisticated infrastructure.

Requirements arising from supported deployment configurations, implemented specifications, explicit security guarantees, or contractual operational commitments remain applicable within the evaluated scope.

## 7. Evaluation and Evidence Considerations

### 7.1. Infrastructure Model Identification

The assessment must identify the actual infrastructure model before evaluating its guarantees.

Relevant information may include:

- Runtime components.
- Deployment topologies.
- Infrastructure dependencies.
- State ownership.
- Persistence mechanisms.
- Communication channels.
- Trust boundaries.
- Resource dependencies.
- Coordination mechanisms.
- Cryptographic infrastructure.
- Configuration requirements.
- Failure assumptions.
- Recovery mechanisms.
- Operator responsibilities.

Architecture diagrams and documentation may provide evidence of intended infrastructure design.

They must not automatically be treated as evidence of actual runtime behavior.

### 7.2. Infrastructure Guarantee Verification

Infrastructure guarantees must be evaluated through evidence appropriate to the claim.

Relevant evidence may include:

- Source code inspection.
- Infrastructure configuration inspection.
- Deployment inspection.
- Integration testing.
- Transaction and concurrency testing.
- Distributed operation testing.
- Performance testing.
- Failure injection testing.
- Recovery testing.
- Security testing.
- Operational measurements.
- Independent infrastructure assessments.

The assessment must distinguish between guarantees provided by infrastructure dependencies and guarantees established by the product's use of those dependencies.

The availability of a test must not automatically establish that the test is correct, comprehensive, or successfully executed.

### 7.3. Concurrency and State Transition Evaluation

Infrastructure mechanisms supporting security-sensitive state transitions must be evaluated under applicable concurrent operations.

Relevant scenarios may include:

- Concurrent creation of uniquely constrained records.
- Concurrent modification of related security state.
- Conflicting lifecycle operations.
- Concurrent issuance and invalidation of access material.
- Concurrent authorization state changes.
- Duplicate operation execution.
- Retry after an uncertain operation outcome.
- Failure between related state modifications.
- Concurrent cryptographic key changes.

The assessment must determine whether the applicable security invariants remain satisfied.

The standard does not require a particular concurrency control strategy.

The absence of a race condition during a limited test execution must not automatically establish concurrency correctness.

### 7.4. Failure Condition Evaluation

Infrastructure behavior must be evaluated under applicable adverse conditions.

Relevant conditions may include:

- Storage unavailability.
- Storage operation timeout.
- Cache unavailability.
- Stale cached state.
- Network disruption.
- Network partition.
- Component restart.
- Unexpected process termination.
- Partial operation completion.
- Duplicate or delayed messages.
- Clock divergence.
- Resource exhaustion.
- Cryptographic infrastructure unavailability.
- Invalid or expired infrastructure credentials.

The assessment must identify which security guarantees are preserved, weakened, or unavailable under each evaluated condition.

Failure handling must not be evaluated solely according to whether the product continues responding to requests.

### 7.5. Performance Measurement

Performance claims must be accompanied by sufficient information to interpret and reproduce the results.

Relevant measurement metadata may include:

- Product version and configuration.
- Hardware and resource allocation.
- Runtime environment.
- Infrastructure dependency versions.
- Deployment topology.
- Dataset characteristics.
- Workload definition.
- Security controls enabled.
- Concurrency level.
- Measurement duration.
- Warm-up conditions.
- Cache conditions.
- Throughput.
- Latency distribution.
- Error rate.
- Resource consumption.
- Observed security or consistency failures.

Latency measurements should include appropriate distribution information rather than relying exclusively on arithmetic averages.

Where relevant, measurements may include median latency and upper-percentile latency.

Benchmark results must not be extrapolated beyond the evaluated conditions without supporting evidence.

Comparative performance assessments must use equivalent or explicitly differentiated functional and security requirements.

The assessment must not assign performance credit based solely on programming language, runtime, architectural pattern, or vendor claims.

### 7.6. Scalability Verification

Scalability must be distinguished from absolute processing performance.

Relevant scalability evidence may include:

- Behavior under increasing workload.
- Behavior under increasing data volume.
- Behavior under increasing concurrency.
- Behavior when additional resources are allocated.
- Behavior when additional instances are introduced.
- Coordination overhead.
- Infrastructure dependency bottlenecks.
- Performance isolation.
- Resource utilization.
- Security guarantee preservation.

The theoretical ability to add infrastructure resources does not automatically establish effective scalability.

The assessment must consider whether scaling introduces new consistency, coordination, isolation, or security problems.

A product must not be described as horizontally scalable solely because multiple instances can be started.

### 7.7. Availability and Recovery Verification

Availability and recovery claims must be evaluated according to their defined scope.

Relevant evidence may include:

- Service availability measurements.
- Dependency failure tests.
- Failover tests.
- Backup restoration tests.
- Disaster recovery exercises.
- Recovery duration measurements.
- Data loss measurements.
- Security state reconciliation tests.
- Post-recovery security verification.

Availability commitments, Service Level Agreements (SLAs), Service Level Objectives (SLOs), and measured Service Level Indicators (SLIs) must be distinguished.

A contractual availability commitment does not automatically establish achieved availability.

A successful recovery test must identify the state restored and the security properties verified.

Recovery evidence must consider whether historical state can reintroduce previously invalidated identities, credentials, sessions, privileges, or cryptographic material.

### 7.8. Cryptographic Infrastructure Verification

Cryptographic infrastructure evaluation must consider the complete applicable key lifecycle.

Relevant evidence may include:

- Cryptographic inventory.
- Key generation implementation.
- Key storage configuration.
- Key access restrictions.
- Key lifecycle implementation.
- Rotation and rollover tests.
- Compromise response procedures.
- Cryptographic provider integration tests.
- Key recovery tests.
- Key destruction procedures.
- Cryptographic module validation records.
- Algorithm migration tests.

Cryptographic module validation must be distinguished from product-level security evaluation.

The use of a validated cryptographic module does not establish that the complete product is validated or that the module is used correctly.

Where validation or certification is claimed, the assessment must identify the applicable module, version, operating environment, validation scope, and status.

### 7.9. Infrastructure Equivalence Assessment

Alternative infrastructure mechanisms may satisfy outcome-based criteria through demonstrated equivalence.

The assessment must identify:

1. The required infrastructure outcome.
2. The applicable security and reliability properties.
3. The required operating conditions.
4. The mechanism used by the evaluated product.
5. Its infrastructure dependencies and assumptions.
6. The evidence demonstrating the required properties.
7. Relevant failure and concurrency behavior.
8. Missing guarantees and limitations.
9. Residual uncertainty.

The assessment must not require the internal structure of a reference architecture where that structure is unnecessary to achieve the required outcome.

The assessment must not weaken the required outcome to accommodate the evaluated product.

Functional equivalence does not automatically establish security, reliability, performance, or interoperability equivalence.

### 7.10. Configuration and Deployment Variants

Where a product supports multiple infrastructure providers, deployment topologies, consistency models, or runtime configurations, materially different variants must be evaluated according to their applicable behavior.

A guarantee demonstrated using one infrastructure provider must not automatically be attributed to another provider.

The assessment must distinguish between:

- Default deployment behavior.
- Supported secure configurations.
- Optional infrastructure integrations.
- Experimental infrastructure support.
- Legacy configurations.
- External infrastructure guarantees.
- Custom implementations required from the adopting application.

A secure reference deployment must not conceal insecure behavior in other supported configurations.

### 7.11. Infrastructure Experience

Infrastructure experience must consider the needs of developers, administrators, operators, and other applicable users.

Relevant considerations may include:

- Clarity of infrastructure requirements.
- Discoverability of supported deployment models.
- Ease of initial deployment.
- Configuration clarity.
- Secure configuration guidance.
- Infrastructure dependency setup.
- Storage integration.
- Deployment validation.
- Upgrade execution.
- Capacity planning.
- Failure diagnosis.
- Recovery procedures.
- Cryptographic key management.
- Operational visibility.
- Prevention of common infrastructure configuration errors.

Infrastructure experience must not be evaluated solely according to the number of supported platforms, configuration options, graphical interfaces, or automation tools.

The assessment must consider the effort required to achieve and maintain the intended operational and security outcomes.

## 8. Industry References

The following publications provide the initial reference foundation for Infrastructure domain criteria.

Their inclusion does not require every evaluated product to implement every referenced architecture, infrastructure control, cryptographic mechanism, or operational process.

### 8.1. Secure Systems Engineering

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-160 Vol. 1 Rev. 1 — Engineering Trustworthy Secure Systems](https://doi.org/10.6028/NIST.SP.800-160v1r1) | Revision 1, 2022 | Security engineering, system requirements, trustworthiness, and verification |
| [NIST SP 800-160 Vol. 2 Rev. 1 — Developing Cyber-Resilient Systems: A Systems Security Engineering Approach](https://doi.org/10.6028/NIST.SP.800-160v2r1) | Revision 1, 2021 | Cyber resiliency, adverse condition handling, recovery, and system adaptation |
| [NIST SP 800-53 Rev. 5 — Security and Privacy Controls for Information Systems and Organizations](https://doi.org/10.6028/NIST.SP.800-53r5) | Revision 5, 2020 | Infrastructure security, operational controls, availability, and system integrity |

Relevant NIST SP 800-53 control families include:

| Identifier | Control Family |
|---|---|
| AC | Access Control |
| AU | Audit and Accountability |
| CM | Configuration Management |
| CP | Contingency Planning |
| IA | Identification and Authentication |
| IR | Incident Response |
| MP | Media Protection |
| SC | System and Communications Protection |
| SI | System and Information Integrity |

These publications address system-level and organizational responsibilities.

Only requirements attributable to the evaluated product or its supported infrastructure integrations should be mapped to Infrastructure domain criteria.

### 8.2. Deployment and Infrastructure Architecture

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-190 — Application Container Security Guide](https://doi.org/10.6028/NIST.SP.800-190) | 2017 | Containerized execution and infrastructure security |
| [NIST SP 800-204 — Security Strategies for Microservices-based Application Systems](https://doi.org/10.6028/NIST.SP.800-204) | 2019 | Distributed application security and inter-component communication |
| [NIST SP 800-204A — Building Secure Microservices-based Applications Using Service-Mesh Architecture](https://doi.org/10.6028/NIST.SP.800-204A) | 2020 | Service communication protection and infrastructure security controls |
| [NIST SP 800-207 — Zero Trust Architecture](https://doi.org/10.6028/NIST.SP.800-207) | 2020 | Infrastructure trust boundaries and resource protection |
| [NIST SP 800-207A — A Zero Trust Architecture Model for Access Control in Cloud-Native Applications in Multi-Cloud Environments](https://doi.org/10.6028/NIST.SP.800-207A) | 2023 | Distributed infrastructure identity and service-level access control |

Architecture-specific references must not be interpreted as requiring the adoption of the referenced architecture.

Container-specific requirements apply where containerized execution is relevant.

Microservices and service-mesh guidance may inform equivalent security outcomes in other architectures where justified.

### 8.3. Data and Storage Infrastructure

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-209 — Security Guidelines for Storage Infrastructure](https://doi.org/10.6028/NIST.SP.800-209) | 2020 | Storage security, isolation, data protection, and infrastructure management |
| [NIST SP 800-88 Rev. 2 — Guidelines for Media Sanitization](https://doi.org/10.6028/NIST.SP.800-88r2) | Revision 2, 2025 | Data sanitization and secure media disposal |
| [NIST SP 800-53 Rev. 5](https://doi.org/10.6028/NIST.SP.800-53r5) | Revision 5, 2020 | Information integrity, storage protection, backup, and recovery controls |

Relevant NIST SP 800-53 controls include:

| Identifier | Control |
|---|---|
| AC-4 | Information Flow Enforcement |
| CP-9 | System Backup |
| CP-10 | System Recovery and Reconstitution |
| MP-6 | Media Sanitization |
| SC-28 | Protection of Information at Rest |
| SI-7 | Software, Firmware, and Information Integrity |
| SI-12 | Information Management and Retention |

Media sanitization requirements must be distinguished from application-level deletion requirements.

Where physical media management is delegated to an external infrastructure provider, the assessment must identify the applicable responsibility boundary.

### 8.4. Availability and Recovery

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-34 Rev. 1 — Contingency Planning Guide for Federal Information Systems](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final) | Revision 1, including November 2010 update | Contingency planning, recovery objectives, and recovery verification |
| [NIST SP 800-160 Vol. 2 Rev. 1](https://doi.org/10.6028/NIST.SP.800-160v2r1) | Revision 1, 2021 | Resilience engineering and adverse condition handling |
| [NIST SP 800-53 Rev. 5](https://doi.org/10.6028/NIST.SP.800-53r5) | Revision 5, 2020 | Contingency planning and availability-related controls |
| [ISO 22301:2019 — Security and resilience — Business continuity management systems — Requirements](https://www.iso.org/standard/75106.html) | 2019 | Business continuity and recovery management context |

Relevant NIST SP 800-53 controls include:

| Identifier | Control |
|---|---|
| CP-2 | Contingency Plan |
| CP-4 | Contingency Plan Testing |
| CP-6 | Alternate Storage Site |
| CP-7 | Alternate Processing Site |
| CP-8 | Telecommunications Services |
| CP-9 | System Backup |
| CP-10 | System Recovery and Reconstitution |
| SC-5 | Denial-of-Service Protection |
| SC-6 | Resource Availability |

Business continuity and organizational contingency planning requirements must not automatically be attributed to individual software products.

The assessment must evaluate the product's contribution to applicable recovery and continuity outcomes.

### 8.5. Performance and Software Quality

| Reference | Version / Publication | Relevance |
|---|---|---|
| [ISO/IEC 25010:2023 — Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model](https://www.iso.org/standard/78176.html) | 2023 | Product quality characteristics, performance efficiency, reliability, and related quality concepts |
| [NIST SP 800-160 Vol. 1 Rev. 1](https://doi.org/10.6028/NIST.SP.800-160v1r1) | Revision 1, 2022 | Requirements-based engineering and verification |
| [RFC 2330 — Framework for IP Performance Metrics](https://www.rfc-editor.org/info/rfc2330) | 1998 | Network performance measurement concepts where applicable |

These references provide measurement and quality concepts.

They do not establish universal authentication throughput, latency, resource utilization, or scalability thresholds.

ARS performance requirements must be defined through applicable workload scenarios, product profiles, and criterion-specific measurement procedures.

The standard must not invent industry-mandated performance thresholds where no such requirements exist.

### 8.6. Cryptographic Key Management

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-57 Part 1 Rev. 5 — Recommendation for Key Management: Part 1 – General](https://doi.org/10.6028/NIST.SP.800-57pt1r5) | Revision 5, 2020 | General cryptographic key lifecycle and protection requirements |
| [NIST SP 800-57 Part 2 Rev. 1 — Recommendation for Key Management: Part 2 – Best Practices for Key Management Organizations](https://doi.org/10.6028/NIST.SP.800-57pt2r1) | Revision 1, 2019 | Key management policies and organizational responsibilities |
| [NIST SP 800-57 Part 3 Rev. 1 — Recommendation for Key Management: Part 3 – Application-Specific Key Management Guidance](https://doi.org/10.6028/NIST.SP.800-57pt3r1) | Revision 1, 2015 | Application-specific key management considerations |
| [NIST SP 800-130 — A Framework for Designing Cryptographic Key Management Systems](https://doi.org/10.6028/NIST.SP.800-130) | 2013 | Cryptographic key management system design |
| [NIST SP 800-133 Rev. 2 — Recommendation for Cryptographic Key Generation](https://doi.org/10.6028/NIST.SP.800-133r2) | Revision 2, 2020 | Cryptographic key generation |
| [NIST SP 800-90A Rev. 1 — Recommendation for Random Number Generation Using Deterministic Random Bit Generators](https://doi.org/10.6028/NIST.SP.800-90Ar1) | Revision 1, 2015 | Deterministic random bit generation |
| [NIST SP 800-90B — Recommendation for the Entropy Sources Used for Random Bit Generation](https://doi.org/10.6028/NIST.SP.800-90B) | 2018 | Entropy source requirements |
| [FIPS 140-3 — Security Requirements for Cryptographic Modules](https://doi.org/10.6028/NIST.FIPS.140-3) | 2019 | Cryptographic module security and validation |

These publications provide foundations for cryptographic material generation, protection, management, lifecycle control, and assurance.

FIPS validation requirements apply where required by an applicable criterion, regulatory profile, contractual requirement, or explicit product claim.

FIPS validation must not be treated as a universal requirement for every authentication or identity product.

The use of a validated module must not automatically establish product-level validation.

### 8.7. Cryptographic Transition and Post-Quantum Readiness

| Reference | Version / Publication | Relevance |
|---|---|---|
| [NIST SP 800-131A Rev. 2 — Transitioning the Use of Cryptographic Algorithms and Key Lengths](https://doi.org/10.6028/NIST.SP.800-131Ar2) | Revision 2, 2019 | Cryptographic algorithm and key length transitions |
| [FIPS 203 — Module-Lattice-Based Key-Encapsulation Mechanism Standard](https://doi.org/10.6028/NIST.FIPS.203) | 2024 | Post-quantum key encapsulation |
| [FIPS 204 — Module-Lattice-Based Digital Signature Standard](https://doi.org/10.6028/NIST.FIPS.204) | 2024 | Post-quantum digital signatures |
| [FIPS 205 — Stateless Hash-Based Digital Signature Standard](https://doi.org/10.6028/NIST.FIPS.205) | 2024 | Post-quantum digital signatures |

These publications inform cryptographic transition and post-quantum readiness criteria.

The publication of a post-quantum algorithm standard does not establish that every product must immediately implement that algorithm.

Applicability must consider the cryptographic purpose, threat model, interoperability requirements, security lifetime, and maturity classification of the criterion.

Algorithm support must be distinguished from correct implementation, secure integration, and complete system-level protection.

Applicable successor publications, transition guidance, and errata must be considered during criterion development.

### 8.8. Infrastructure Communication Security

| Reference | Version / Publication | Relevance |
|---|---|---|
| [RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3](https://www.rfc-editor.org/info/rfc8446) | 2018 | Secure communication protocol |
| [RFC 9325 — Recommendations for Secure Use of Transport Layer Security (TLS) and Datagram Transport Layer Security (DTLS)](https://www.rfc-editor.org/info/rfc9325) | BCP 195, 2022 | Secure transport configuration |
| [RFC 8996 — Deprecating TLS 1.0 and TLS 1.1](https://www.rfc-editor.org/info/rfc8996) | BCP 195, 2021 | Deprecation of obsolete TLS versions |
| [NIST SP 800-52 Rev. 2 — Guidelines for the Selection, Configuration, and Use of Transport Layer Security (TLS) Implementations](https://doi.org/10.6028/NIST.SP.800-52r2) | Revision 2, 2019 | TLS configuration and certificate-related security |
| [RFC 5280 — Internet X.509 Public Key Infrastructure Certificate and Certificate Revocation List (CRL) Profile](https://www.rfc-editor.org/info/rfc5280) | 2008 | Certificate-based infrastructure trust |

These references apply according to the communication mechanisms and trust infrastructure used by the evaluated product.

Where TLS is implemented, applicable TLS security requirements must be evaluated.

General communication protection requirements may be satisfied through alternative mechanisms where their equivalence is demonstrated.

The presence of encrypted communication does not automatically establish correct participant authentication or authorization.

### 8.9. Application Security Verification

| Reference | Version / Publication | Relevance |
|---|---|---|
| [OWASP Application Security Verification Standard](https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release) | 5.0.0, 2025 | Application security verification requirements |
| [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/v42/) | 4.2 | Security testing methodology |

Relevant ASVS chapters include:

| Chapter | Subject |
|---|---|
| V11 | Cryptography |
| V12 | Secure Communication |
| V13 | Configuration |
| V14 | Data Protection |
| V15 | Secure Coding and Architecture |
| V16 | Security Logging and Error Handling |

Particularly relevant ASVS sections include:

| Section | Subject |
|---|---|
| V11.1 | Cryptographic Inventory and Documentation |
| V11.2 | Secure Cryptography Implementation |
| V11.5 | Random Values |
| V12.1 | General TLS Security Guidance |
| V12.3 | General Service to Service Communication Security |
| V13.2 | Backend Communication Configuration |
| V13.3 | Secret Management |
| V14.2 | General Data Protection |
| V15.2 | Security Architecture and Dependencies |
| V15.4 | Safe Concurrency |
| V16.4 | Log Protection |
| V16.5 | Error Handling |

These sections provide relevant application security requirements.

Criterion-level mappings must identify the applicable individual requirements rather than treating entire chapters as universally applicable.

ASVS verification levels must not be directly equated with ARS scores.

### 8.10. Implementation Guidance

The following OWASP Cheat Sheets provide supplementary implementation guidance.

| Reference | Relevance |
|---|---|
| [Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html) | Data protection and cryptographic storage |
| [Key Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html) | Cryptographic key lifecycle and protection |
| [Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) | Infrastructure secret management |
| [Transport Layer Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html) | Secure communication configuration |
| [Database Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html) | Database access and configuration security |
| [Docker Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html) | Container infrastructure security |
| [Kubernetes Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Kubernetes_Security_Cheat_Sheet.html) | Container orchestration security |
| [Microservices Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Microservices_Security_Cheat_Sheet.html) | Distributed application infrastructure security |
| [Multi Tenant Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html) | Shared infrastructure and tenant isolation |
| [Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) | Operational diagnostics and log protection |
| [Denial of Service Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Denial_of_Service_Cheat_Sheet.html) | Resource exhaustion and availability protection |

The Docker and Kubernetes references are illustrative guidance for those platforms. Evaluate the underlying security properties for the product's actual architecture and operating context.

OWASP Cheat Sheets are continuously maintained documents.

Criterion-level references should identify a specific revision, repository commit, or dated snapshot where reproducibility requires a fixed reference.

### 8.11. Draft and Evolving Specifications

Draft publications may inform emerging capability assessments and future criterion development.

They must not be represented as finalized standards.

Relevant evolving reference areas include:

- Cryptographic key management.
- Cryptographic algorithm transitions.
- Post-quantum migration.
- Cryptographic agility.
- Secure communication configuration.
- Distributed infrastructure security.
- Confidential computing.
- Workload identity infrastructure.

The specific publication status and revision must be recorded when a draft is used as an evaluation reference.

Draft requirements must not automatically become established baseline requirements.

Requirements independently supported by finalized publications may remain applicable regardless of their inclusion in a draft.

### 8.12. Reference Interpretation

Industry references may contain normative requirements, recommended practices, architectural guidance, measurement frameworks, organizational controls, or informational material.

Each atomic criterion must identify:

- Its applicable source references.
- The relevant publication or version.
- The applicable section or control identifier.
- The publication status.
- The nature of the referenced requirement or recommendation.
- The applicable infrastructure responsibilities.
- The required operational, functional, or security outcome.
- The applicable operating conditions.
- Whether a particular infrastructure integration is required.
- Whether alternative mechanisms may satisfy the criterion.
- Any ARS-specific interpretation or extension.

Architecture-specific requirements must not be generalized into universal infrastructure requirements without justification.

Where a criterion permits alternative mechanisms, the required equivalence properties must be defined independently of the evaluated product.

Where an applicable specification mandates particular mechanisms or guarantees, architecture neutrality does not override those requirements.

Applicable updates, errata, successor publications, and current security guidance must be considered during criterion development.

ARS does not provide formal certification against the referenced publications.

## 9. Specification Status

This document defines the initial Infrastructure domain taxonomy, architecture-neutral evaluation principles, infrastructure responsibility model, operational envelope considerations, and industry reference foundation.

Atomic criteria, scoring anchors, applicability rules, workload definitions, performance thresholds, evidence requirements, and criterion-level industry mappings remain to be defined.

Infrastructure capability, quality, and experience assessments must be aligned with the general ARS evidence and scoring methodology.

The taxonomy and reference foundation may evolve as additional infrastructure requirements, operational models, industry specifications, and security mechanisms are incorporated into the standard.