# Experimental criterion redesign register

| IDN.02 criterion | Disposition and rationale |
|---|---|
| C-001 | Binary retained. Each required creation route either yields a usable identity or fails to do so. |
| C-002 | Binary retained. Required restriction operations must establish the intended state. Consumer enforcement is separate. |
| C-003 | Binary retained. Recoverable deletion and purge are required functional outcomes, with policy behavior separately scored. |
| C-004 | Binary retained. Recoverable state and effective restoration are functionally decidable. |
| C-005 | Binary retained. Required trigger availability is the property, not implementation maturity. |
| C-006 | Binary retained. Required activation route availability is distinct from prerequisite enforcement. |
| C-007 | Binary retained. Independently required edit must be possible and the resulting state visible. |
| Q-001 | Binary retained. An unauthorized creation is incompatible with the guarantee. |
| Q-002 | Binary retained. Eligibility with an unmet applicable prerequisite is a security invariant. Distinguish consumer-defined prerequisites from the framework enforcement duty. |
| Q-003 | Binary retained. Mutation outside the permitted authority is a security condition. |
| Q-004 | Ordinal exp1. Protecting some paths, covering writes, coordinating state, and mapping conflicts are observable maturity differences. A defect and any gate consequence remain separately reportable. |
| Q-005 | Binary retained. Retained participation must honor the applicable policy and its window. Trace the final decision. |
| Q-006 | Ternary exp1. Primary enforcement and controlled-copy enforcement are separable. Verify the scope and copy policy before using intermediate credit. |
| Q-007 | Binary retained. Restoration must preserve prohibited state exclusions and applicable safeguards. |
| Q-008 | Existing anchors retained. Reliability is evaluated according to the catalog where independent automation is required. |
| E-001 | Ordinal exp1. Distinguish unsupported, application-orchestrated, functional with feedback gaps, integrated with limited friction, and comprehensive workflows. This intentionally expands the property from clarity to consumer integration maturity. |

Retain minimum satisfaction for each row because the assessed variants are independently required, and the properties are scoped to each retained variant. For unchanged criteria, apply their existing minimum evidence and gate references. For revised criteria, use the anchor discriminators and targeted trace in the experimental design. Identify product-owned requirements before evaluating either fulfillment or deficiency. No higher anchor is presumed from missing evidence.
