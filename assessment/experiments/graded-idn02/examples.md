# Product-neutral semantic examples

| Family | Facts supplied | Expected anchor |
|---|---|---|
| Concurrency | No required write checks versions or provides equivalent ordering. | 0 |
| Concurrency | One writer uses a compare-and-write; another required writer can overwrite. | 1, with overwrite finding if demonstrated |
| Concurrency | All writers check versions; one required multi-step update is proven to commit independently of its associated state. | 2, with invariant finding where applicable |
| Concurrency | Writes and transactions preserve state; a known conflict gets generic failure despite the declared conflict contract. | 3 |
| Concurrency | All required transitions preserve state, and conflicts map to the declared result. Static evidence establishes this. | 4 |
| Experience | An independently required task cannot be performed through the supported contract. | 0 |
| Experience | Consumer must orchestrate separate operations and state transitions to achieve the required disposition. | 1 |
| Experience | One clear supported operation completes the task, but a rejection has no usable next action in available product feedback. | 2 |
| Experience | Callable operations and all incomplete results are actionable, but the guide documents a materially different signature. | 3 |
| Experience | Callable contract, guidance, and all applicable results are consistent and sufficient with ordinary consumer integration. | 4 |
| Uncertainty | All state guarantees established; conflict translation unknown. | 3–4 unassigned |
| Uncertainty | Applicable activation prerequisite cannot be identified, and an eligibility outcome depends on it. | Q-002 unknown, not partial |
| Security | A prohibited participation consequence is established within an applicable gate path. | Gate Failed independently of maturity and remaining cases |
| Retention | Primary policy holds and one required controlled copy class demonstrably violates its applicable rule. | 2 |
| Uncertainty | Primary policy holds; controlled copy behavior remains unknown. | 2–4 unassigned |

These are semantic adjudications of supplied synthetic facts. The numerical regression exercises known minima, bounded unknowns and incomplete verification separately.
