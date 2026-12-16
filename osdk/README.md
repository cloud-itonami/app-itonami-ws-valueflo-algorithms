<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ws-valueflo-algorithms — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ws-valueflo-algorithms-v1`
- **Display Name**: Valueflows Network Algorithms
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `valuefloAlgorithmsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `valuefloAlgorithmsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FlowGraph` (PK: `entityId`) — A directed graph composed of nodes and links that serves as the shared substrate for all value-flow algorithms.
- `CriticalPath` (PK: `entityId`) — The longest path through a process network, identifying the sequence of tasks that determines minimum project duration.
- `ValueRollup` (PK: `entityId`) — Aggregated value computation that rolls value contributions across the flow graph, extending beyond cost-only rollup.
- `ValueEquation` (PK: `entityId`) — A mathematical equation expressing the value of a contribution within the value network, recognising contribution by equation rather than by credit mechanism.
- `TrackTrace` (PK: `entityId`) — A traceable record of value movement through the flow graph, enabling end-to-end provenance from origin to destination.
- `CashFlow` (PK: `entityId`) — A monetary flow record within the value network, capturing cash movement between nodes with temporal ordering.
