# Infrastructure Draft coverage

All canonical topics below have a direct coverage decision.

| Subdomain | Topics | Criteria | C / Q / E | Baseline / Established / Advanced / Emerging | Binary / Ternary / Ordinal | Security relevant | Critical |
|---|---:|---:|---|---|---|---:|---:|
| [INF.01](deployment-and-hosting.yaml) | 12 | 12 | 4 / 7 / 1 | 2 / 9 / 1 / 0 | 11 / 1 / 0 | 3 | 3 |
| [INF.02](data-and-state-infrastructure.yaml) | 15 | 15 | 2 / 13 / 0 | 2 / 10 / 3 / 0 | 15 / 0 / 0 | 11 | 10 |
| [INF.03](distributed-infrastructure.yaml) | 14 | 14 | 3 / 11 / 0 | 0 / 5 / 9 / 0 | 14 / 0 / 0 | 8 | 7 |
| [INF.04](scalability-and-performance.yaml) | 14 | 14 | 2 / 12 / 0 | 0 / 11 / 3 / 0 | 14 / 0 / 0 | 1 | 0 |
| [INF.05](availability-and-recovery.yaml) | 15 | 15 | 3 / 11 / 1 | 1 / 11 / 3 / 0 | 15 / 0 / 0 | 6 | 5 |
| [INF.06](cryptographic-infrastructure.yaml) | 18 | 19 | 2 / 16 / 1 | 3 / 11 / 4 / 1 | 18 / 0 / 1 | 15 | 14 |
| [INF.07](infrastructure-security-and-isolation.yaml) | 15 | 15 | 0 / 15 / 0 | 0 / 14 / 1 / 0 | 15 / 0 / 0 | 15 | 14 |
| **INF** | 103 | 104 | 16 / 85 / 3 | 8 / 71 / 24 / 1 | 102 / 1 / 1 | 59 | 53 |

## INF.01 Deployment & Hosting

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| supported-execution-environments | INF-01-C-001 Execution environment delivery | scenario supported-execution-environments | — | — | — |
| hosting-and-deployment-models | INF-01-C-002 Hosted or embedded delivery | scenario hosting-and-deployment-models | — | — | — |
| deployment-topology-support | INF-01-C-003 Topology support | scenario deployment-topology-support | — | — | — |
| infrastructure-dependency-integration | INF-01-Q-001 External dependency integration | scenario infrastructure-dependency-integration | — | — | — |
| environment-specific-configuration | INF-01-Q-002 Environment configuration precedence | scenario environment-specific-configuration | — | — | — |
| deployment-configuration-validation | INF-01-Q-003 Deployment configuration admission | scenario deployment-configuration-validation | INF-01-Q-003 (critical) | GATE-INF-ADMIN | — |
| deployment-initialization-and-bootstrap | INF-01-Q-004 Bootstrap authority | scenario deployment-initialization-and-bootstrap | INF-01-Q-004 (critical) | GATE-INF-ADMIN | — |
| runtime-startup-and-shutdown | INF-01-Q-005 Startup and shutdown state | scenario runtime-startup-and-shutdown | — | — | — |
| deployment-automation | INF-01-E-001 Deploy a supported release | scenario deployment-automation | — | — | — |
| infrastructure-portability | INF-01-C-004 Portability contract | scenario infrastructure-portability | — | — | — |
| deployment-upgrade-and-compatibility | INF-01-Q-006 Upgrade compatibility | scenario deployment-upgrade-and-compatibility | INF-01-Q-006 (critical) | GATE-INF-ADMIN | — |
| runtime-dependency-compatibility | INF-01-Q-007 Runtime dependency compatibility | scenario runtime-dependency-compatibility | — | — | — |

## INF.02 Data & State Infrastructure

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| data-persistence-models | INF-02-C-001 Persistence availability | required-capability persistent-state-storage | — | — | — |
| storage-provider-integration | INF-02-C-002 Storage provider support | required-capability replaceable-state-storage | — | — | — |
| security-state-representation | INF-02-Q-001 Security state representation | scenario security-state-representation | INF-02-Q-001 | — | — |
| data-integrity-and-constraints | INF-02-Q-002 Storage boundary constraints | scenario data-integrity-and-constraints | INF-02-Q-002 (critical) | GATE-INF-STATE | — |
| atomic-state-modification | INF-02-Q-003 Atomic security state change | scenario atomic-state-modification | INF-02-Q-003 (critical) | GATE-INF-STATE | — |
| transaction-and-operation-boundaries | INF-02-Q-004 Transaction lifecycle semantics | scenario transaction-and-operation-boundaries | — | — | — |
| concurrent-state-modification | INF-02-Q-005 Concurrent storage changes | scenario concurrent-state-modification | INF-02-Q-005 (critical) | GATE-INF-STATE | — |
| state-consistency-guarantees | INF-02-Q-006 Storage consistency contract | scenario state-consistency-guarantees | INF-02-Q-006 (critical) | GATE-INF-STATE | — |
| data-durability | INF-02-Q-007 Durable acknowledgment | scenario data-durability | INF-02-Q-007 (critical) | GATE-INF-STATE | — |
| cache-and-derived-state-management | INF-02-Q-008 Derived state validity | scenario cache-and-derived-state-management | INF-02-Q-008 (critical) | GATE-INF-STATE | — |
| data-confidentiality-at-rest | INF-02-Q-009 Storage confidentiality | scenario data-confidentiality-at-rest | INF-02-Q-009 (critical) | GATE-INF-ISOLATION | — |
| data-retention-and-physical-disposal | INF-02-Q-010 State disposal | scenario data-retention-and-physical-disposal | — | — | — |
| storage-schema-and-data-migration | INF-02-Q-011 Storage migration integrity | scenario storage-schema-and-data-migration | INF-02-Q-011 (critical) | GATE-INF-STATE | — |
| storage-failure-and-conflict-handling | INF-02-Q-012 Storage failure classification | scenario storage-failure-and-conflict-handling | INF-02-Q-012 (critical) | GATE-INF-STATE | — |
| storage-access-isolation | INF-02-Q-013 Independent storage access | scenario storage-access-isolation | INF-02-Q-013 (critical) | GATE-INF-ISOLATION | — |

## INF.03 Distributed Infrastructure

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| multi-instance-operation | INF-03-C-001 Multi-instance operating capability | required-capability multi-instance-operation | — | — | — |
| shared-and-distributed-state | INF-03-C-002 Shared state integration | required-capability shared-state-operation | — | — | — |
| distributed-operation-coordination | INF-03-Q-001 Distributed coordination authority | scenario distributed-operation-coordination | INF-03-Q-001 (critical) | GATE-INF-STATE | — |
| distributed-concurrency-control | INF-03-Q-002 Cross-node concurrency | scenario distributed-concurrency-control | INF-03-Q-002 (critical) | GATE-INF-STATE | — |
| inter-component-communication | INF-03-Q-003 Inter-component communication | scenario inter-component-communication | INF-03-Q-003 (critical) | GATE-INF-ISOLATION | — |
| event-publication-and-consumption | INF-03-C-003 Distributed event interfaces | scenario event-publication-and-consumption | — | — | — |
| message-delivery-semantics | INF-03-Q-004 Message delivery semantics | scenario message-delivery-semantics | — | — | — |
| duplicate-operation-handling | INF-03-Q-005 Idempotent operation effects | scenario duplicate-operation-handling | INF-03-Q-005 (critical) | GATE-INF-STATE | — |
| operation-ordering-and-causality | INF-03-Q-006 Ordering and causality | scenario operation-ordering-and-causality | — | — | — |
| state-replication-and-propagation | INF-03-Q-007 Replication bound | scenario state-replication-and-propagation | INF-03-Q-007 (critical) | GATE-INF-STATE | — |
| distributed-cache-consistency | INF-03-Q-008 Distributed cache context | scenario distributed-cache-consistency | INF-03-Q-008 (critical) | GATE-INF-STATE | — |
| clock-synchronization-and-time-consistency | INF-03-Q-009 Time infrastructure consistency | scenario clock-synchronization-and-time-consistency | INF-03-Q-009 | — | — |
| network-partition-and-partial-failure-handling | INF-03-Q-010 Partition consistency | scenario network-partition-and-partial-failure-handling | INF-03-Q-010 (critical) | GATE-INF-STATE | — |
| geographic-and-regional-distribution | INF-03-Q-011 Regional placement constraints | scenario geographic-and-regional-distribution | — | — | — |

## INF.04 Scalability & Performance

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| request-processing-capacity | INF-04-Q-001 Request throughput | scenario request-processing-capacity | — | — | — |
| concurrent-operation-capacity | INF-04-Q-002 Concurrent operation capacity | scenario concurrent-operation-capacity | — | — | — |
| identity-and-security-state-capacity | INF-04-Q-003 Security state capacity | scenario identity-and-security-state-capacity | — | — | — |
| end-to-end-operation-latency | INF-04-Q-004 End-to-end latency | scenario end-to-end-operation-latency | — | — | — |
| tail-latency-and-performance-stability | INF-04-Q-005 Tail latency | scenario tail-latency-and-performance-stability | — | — | — |
| sustained-workload-handling | INF-04-Q-006 Sustained workload operation | scenario sustained-workload-handling | — | — | — |
| burst-workload-handling | INF-04-Q-007 Burst workload behavior | scenario burst-workload-handling | — | — | — |
| horizontal-scaling | INF-04-C-001 Horizontal workload expansion | required-capability horizontal-scaling | — | — | — |
| vertical-scaling | INF-04-C-002 Vertical resource configuration | scenario vertical-scaling | — | — | — |
| resource-utilization-and-efficiency | INF-04-Q-008 Runtime resource budget | scenario resource-utilization-and-efficiency | — | — | — |
| storage-and-communication-efficiency | INF-04-Q-009 Storage and communication budget | scenario storage-and-communication-efficiency | — | — | — |
| capacity-management-and-backpressure | INF-04-Q-010 Capacity feedback and overload | scenario capacity-management-and-backpressure | — | — | — |
| resource-exhaustion-resistance | INF-04-Q-011 Resource exhaustion containment | scenario resource-exhaustion-resistance | INF-04-Q-011 | — | — |
| performance-isolation-and-fairness | INF-04-Q-012 Performance isolation | scenario performance-isolation-and-fairness | — | — | — |

## INF.05 Availability & Recovery

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| service-availability | INF-05-Q-001 Measured availability | scenario service-availability | — | — | — |
| infrastructure-redundancy | INF-05-C-001 Required redundancy delivery | scenario infrastructure-redundancy | — | — | — |
| failure-detection | INF-05-Q-002 Failure detection accuracy | scenario failure-detection | — | — | — |
| dependency-failure-handling | INF-05-Q-003 Safe dependency failure | scenario dependency-failure-handling | INF-05-Q-003 (critical) | GATE-INF-RECOVERY | — |
| fault-isolation | INF-05-Q-004 Fault containment boundary | scenario fault-isolation | — | — | — |
| failover-and-service-continuity | INF-05-Q-005 Failover security continuity | scenario failover-and-service-continuity | INF-05-Q-005 (critical) | GATE-INF-RECOVERY | — |
| graceful-degradation | INF-05-Q-006 Permitted service degradation | scenario graceful-degradation | INF-05-Q-006 (critical) | GATE-INF-RECOVERY | — |
| retry-and-recovery-coordination | INF-05-Q-007 Retry and recovery coordination | scenario retry-and-recovery-coordination | INF-05-Q-007 | — | — |
| backup-and-restore-integration | INF-05-C-002 Backup and restore integration | required-capability state-restoration | — | — | — |
| disaster-recovery | INF-05-C-003 Disaster recovery path | scenario disaster-recovery | — | — | — |
| recovery-time-objectives | INF-05-Q-008 Recovery time achievement | scenario recovery-time-objectives | — | — | — |
| recovery-point-objectives | INF-05-Q-009 Recovery point achievement | scenario recovery-point-objectives | — | — | — |
| security-state-reconciliation | INF-05-Q-010 Security state reconciliation | scenario security-state-reconciliation | INF-05-Q-010 (critical) | GATE-INF-RECOVERY | — |
| recovery-time-security-guarantees | INF-05-Q-011 Recovery-time protective controls | scenario recovery-time-security-guarantees | INF-05-Q-011 (critical) | GATE-INF-RECOVERY | — |
| recovery-verification | INF-05-E-001 Verify recoverability | scenario recovery-verification | — | — | — |

## INF.06 Cryptographic Infrastructure

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| cryptographic-inventory | INF-06-Q-001 Cryptographic inventory accuracy | scenario cryptographic-inventory | — | — | — |
| cryptographic-key-generation | INF-06-Q-002 Appropriate key generation | scenario cryptographic-key-generation | INF-06-Q-002 (critical) | GATE-INF-KEYS | — |
| entropy-and-randomness-infrastructure | INF-06-Q-003 Randomness infrastructure | scenario entropy-and-randomness-infrastructure | INF-06-Q-003 (critical) | GATE-INF-KEYS | — |
| cryptographic-key-storage | INF-06-Q-004 Cryptographic key storage | scenario cryptographic-key-storage | INF-06-Q-004 (critical) | GATE-INF-KEYS | — |
| key-access-and-usage-control | INF-06-Q-005 Authorized cryptographic key use | scenario key-access-and-usage-control | INF-06-Q-005 (critical) | GATE-INF-KEYS | — |
| key-distribution-and-synchronization | INF-06-Q-006 Authorized key distribution | scenario key-distribution-and-synchronization | INF-06-Q-006 (critical) | GATE-INF-KEYS | — |
| key-identification-and-version-management | INF-06-Q-007 Key version association | scenario key-identification-and-version-management | INF-06-Q-007 (critical) | GATE-INF-KEYS | — |
| key-rotation-and-rollover | INF-06-Q-008 Safe rollover<br>INF-06-E-001 Operate a scoped key transition | scenario key-rotation-and-rollover, scenario key-rotation-and-rollover-actor-task | INF-06-Q-008 (critical) | GATE-INF-KEYS | — |
| key-expiration-and-retirement | INF-06-Q-009 Key usage periods | scenario key-expiration-and-retirement | INF-06-Q-009 (critical) | GATE-INF-KEYS | REF-NIST-800-57-PT1-R5 §5.3 |
| key-revocation-and-compromise-response | INF-06-Q-010 Key revocation and compromise response | scenario key-revocation-and-compromise-response | INF-06-Q-010 (critical) | GATE-INF-KEYS | — |
| key-backup-and-recovery | INF-06-Q-011 Recover protected keys | scenario key-backup-and-recovery | INF-06-Q-011 (critical) | GATE-INF-KEYS | — |
| key-destruction-and-sanitization | INF-06-Q-012 Key disposal | scenario key-destruction-and-sanitization | INF-06-Q-012 (critical) | GATE-INF-KEYS | — |
| external-key-management-integration | INF-06-C-001 External key management support | required-capability external-key-management | — | — | — |
| protected-cryptographic-execution | INF-06-Q-013 Protected cryptographic execution | scenario protected-cryptographic-execution | INF-06-Q-013 (critical) | GATE-INF-KEYS | — |
| cryptographic-purpose-and-scope-separation | INF-06-Q-014 Key purpose separation | scenario cryptographic-purpose-and-scope-separation | INF-06-Q-014 (critical) | GATE-INF-KEYS | — |
| certificate-lifecycle-management | INF-06-Q-015 Certificate lifecycle integrity | scenario certificate-lifecycle-management | INF-06-Q-015 (critical) | GATE-INF-KEYS | — |
| cryptographic-agility-and-migration | INF-06-C-002 Cryptographic migration path | required-capability cryptographic-agility | — | — | — |
| post-quantum-cryptographic-readiness | INF-06-Q-016 Scoped post-quantum readiness | scenario post-quantum-cryptographic-readiness | INF-06-Q-016 | — | REF-NIST-FIPS203 §7 |

## INF.07 Infrastructure Security & Isolation

| Topic | Direct criteria | Applicability dependencies | Security / critical | Gate relationships | Candidate references |
|---|---|---|---|---|---|
| infrastructure-trust-boundaries | INF-07-Q-001 Infrastructure boundary enforcement | scenario infrastructure-trust-boundaries | INF-07-Q-001 (critical) | GATE-INF-ISOLATION | — |
| runtime-identity-and-privilege-management | INF-07-Q-002 Runtime privilege scope | scenario runtime-identity-and-privilege-management | INF-07-Q-002 (critical) | GATE-INF-ADMIN | — |
| infrastructure-access-control | INF-07-Q-003 Infrastructure access control | scenario infrastructure-access-control | INF-07-Q-003 (critical) | GATE-INF-ADMIN | — |
| runtime-and-process-isolation | INF-07-Q-004 Runtime isolation | scenario runtime-and-process-isolation | INF-07-Q-004 (critical) | GATE-INF-ISOLATION | — |
| infrastructure-level-tenant-isolation | INF-07-Q-005 Infrastructure tenant isolation | scenario infrastructure-level-tenant-isolation | INF-07-Q-005 (critical) | GATE-INF-ISOLATION | — |
| network-and-communication-protection | INF-07-Q-006 Protected infrastructure communications | scenario network-and-communication-protection | INF-07-Q-006 (critical) | GATE-INF-ISOLATION | — |
| infrastructure-dependency-authentication | INF-07-Q-007 Infrastructure dependency authentication | scenario infrastructure-dependency-authentication | INF-07-Q-007 (critical) | GATE-INF-ISOLATION | — |
| infrastructure-secret-management | INF-07-Q-008 Infrastructure secret custody | scenario infrastructure-secret-management | INF-07-Q-008 (critical) | GATE-INF-ISOLATION | — |
| secure-runtime-configuration | INF-07-Q-009 Effective secure configuration | scenario secure-runtime-configuration | INF-07-Q-009 (critical) | GATE-INF-ADMIN | — |
| infrastructure-exposure-and-attack-surface | INF-07-Q-010 Infrastructure exposure limits | scenario infrastructure-exposure-and-attack-surface | INF-07-Q-010 (critical) | GATE-INF-ADMIN | — |
| infrastructure-resource-isolation | INF-07-Q-011 Infrastructure resource isolation | scenario infrastructure-resource-isolation | INF-07-Q-011 (critical) | GATE-INF-ISOLATION | — |
| administrative-interface-protection | INF-07-Q-012 Administrative interface protection | scenario administrative-interface-protection | INF-07-Q-012 (critical) | GATE-INF-ADMIN | — |
| infrastructure-telemetry-and-health-signals | INF-07-Q-013 Security health signal fidelity | scenario infrastructure-telemetry-and-health-signals | INF-07-Q-013 | — | — |
| infrastructure-compromise-containment | INF-07-Q-014 Infrastructure containment enforcement | scenario infrastructure-compromise-containment | INF-07-Q-014 (critical) | GATE-INF-ISOLATION | — |
| infrastructure-security-configuration-changes | INF-07-Q-015 Authorized security configuration changes | scenario infrastructure-security-configuration-changes | INF-07-Q-015 (critical) | GATE-INF-ADMIN | — |


## Infrastructure responsibilities and operational evidence

A product receives credit for the infrastructure outcome delivered within its assessed boundary, including available supported integrations. Establish operator, service-provider and product responsibilities from the actual version and configuration. An independently required product responsibility stays applicable when its mechanism is missing. A measurement applies only to its workload, environment, version, configuration, interval and observed boundary. Existing qualified measurement or equivalent assurance may suffice. Architectural paths, effective setting behavior and deterministic resource bounds can often be established without executing the product.

| Hypothetical model | Retained guarantees and proportionate evidence |
|---|---|
| Embedded authentication library | The host owns deployment, process isolation and observed service availability. Inspect the library’s supported runtime and provider contracts, any retained key use, and its handling of errors at the host interface. |
| Self-hosted identity framework | Inspect its supported storage, transaction and startup integration contracts. The operator provides the actual host and database. Trace whether the framework retains the transaction boundary and delegates compatible persistence. |
| Standalone identity server | Assess owned bootstrap, runtime configuration, shutdown, recovery interfaces and actual storage or key integrations. A backup adapter can establish delivery of the applicable interface without an availability or recovery objective measurement. |
| Stateless security service | A confirmed stateless design can leave persistent storage outside scope while retaining provider dependencies, deployment configuration, cryptography and independent service objectives. |
| Distributed identity platform | Assess only the independently required consistency, partition, ordering and propagation bounds. A supported multi-instance path establishes a capability independently of benchmark results. |
| Managed SaaS identity provider | Use version-aligned operational and independent assurance evidence for retained availability, restoration and isolation. The hosting provider supplies evidence for delegated guarantees only where the actual service integration establishes them. |
| Infrastructure-integrated security product | Trace runtime binding and external key or isolation handoffs. The external provider's capabilities do not establish correct use, configuration or recovery at the retained product boundary. |

The Draft gates identify prohibited effects at administration, state, isolation, recovery and key boundaries. Assess 53 scoped critical requirements with criterion-specific reasons. Security-related diagnostic, exhaustion and emerging readiness criteria remain distinct from security gates. Evidence of an outage or missed performance target alone establishes no prohibited security effect. The numeric assessment remains available whenever supported.

Primary-source identity, version, publication status and relevant sections were checked for the Candidate NIST SP 800-57 Part 1 Revision 5 §5.3 and FIPS 203 §7 mappings. Formal ARS mapping, errata, supersession and licensing review remain open. Cryptoperiods follow actual key usage and independently applicable rules. FIPS 203 informs independently scoped ML-KEM obligations and is not a universal requirement. [NIST SP 800-57 Part 1 Revision 5](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final), [FIPS 203](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf).

All 103 topics are directly covered. Quantitative workload and service objectives can require operational evidence even when the architecture is verifiable from source. Check concurrency and distributed consistency on material boundaries only. Inspect a representative backup or recovery record and use a new exercise when material uncertainty about the claimed obligation remains. Independently assess migration and post-quantum readiness within their scoped use cases. Formerly authored criteria remain at their existing revisions, with reference dependency pins updated for the amended registry.

## Six-domain Technical Assessment readiness

The technical inventory supports a pilot under the current scoring and [Technical Assessment Scorecard](../../assessment/standard-assessment.md#six-domain-technical-assessment-scope) rules. No real-product assessment has been performed. Product Assessment remains outside these catalogs and must be completed separately before the first full Overall ARS assessment.

| Domain | Subdomains | Topics | Criteria | C / Q / E | Baseline / Established / Advanced / Emerging | Binary / Ternary / Ordinal | Security relevant | Critical | Gates |
|---|---:|---:|---:|---|---|---|---:|---:|---:|
| IDN | 6 | 40 | 73 | 28 / 37 / 8 | 35 / 28 / 10 / 0 | 64 / 8 / 1 | 31 | 23 | 6 |
| ATH | 7 | 66 | 86 | 18 / 59 / 9 | 23 / 46 / 17 / 0 | 77 / 9 / 0 | 57 | 48 | 6 |
| STM | 6 | 68 | 80 | 13 / 59 / 8 | 17 / 49 / 14 / 0 | 78 / 1 / 1 | 57 | 52 | 6 |
| AZN | 6 | 73 | 92 | 18 / 64 / 10 | 24 / 57 / 11 / 0 | 90 / 1 / 1 | 56 | 40 | 5 |
| PFD | 7 | 86 | 87 | 15 / 66 / 6 | 1 / 77 / 9 / 0 | 85 / 2 / 0 | 53 | 53 | 7 |
| INF | 7 | 103 | 104 | 16 / 85 / 3 | 8 / 71 / 24 / 1 | 102 / 1 / 1 | 59 | 53 | 5 |
| **Technical** | **39** | **436** | **522** | **108 / 370 / 44** | **108 / 328 / 85 / 1** | **496 / 22 / 4** | **313** | **269** | **35** |

### Ownership and calibration during pilots

| Domain | Primary ownership and selected calibration candidates |
|---|---|
| Identity | Identify and govern canonical identity state and associations. Review proofing and external provisioning evidence cost. Reuse association traces in federation linking and record the separately evidenced federation proof. |
| Authentication | Verify authentication evidence and establish assurance. Review advanced recovery, concurrent attempt limits and independence of assurance evidence. Reuse the authoritative outcome across federation and access traces. |
| Session & Token Management | Establish and govern validity of access material. Compare local invalidation and distributed consistency evidence with PFD logout, AZN withdrawal and the INF persistence boundary. Review criticality and deployment dependence for STM.04 and STM.06. |
| Authorization | Evaluate effective permissions and effects. Review decision-to-effect ordering, distributed permission withdrawal and delegated decision freshness. Share state and transaction traces with INF while recording the business operation separately. |
| Protocols & Federation | Validate cross-system protocol processing and trust exchange. Review PFD.02 assertion validity for potentially separable claims and PFD.07 security profile applicability and anchor clarity. Calibrate critical criteria against the particular consequences and adjudicate specialized interoperability evidence. |
| Infrastructure | Verify general execution, storage, consistency, cryptography, resilience and security isolation. Review INF.02 storage and INF.03 distributed invariants for evidence reuse, and scope operational objectives to INF.04 and INF.05 when independently applicable. Calibrate combined startup/shutdown and signal fidelity tasks, required negative cases, measured evidence burden, protected key execution and post-quantum readiness. |

During pilots, check where roles overlap at distributed control boundaries and establish property-specific equivalence before reusing a trace across instances. Record ambiguous applicability, overly broad scenario gates, and alternative evidence sources before revising criteria. Review the balance between gate linkage and critical qualification for the protocol, access protection and infrastructure isolation areas. The six-domain fixture checks that an assigned minimum contributes to the score once at its criterion weight, while unassigned applicable weight, applicability uncertainty, incomplete critical verification and independent gate status remain visible.
