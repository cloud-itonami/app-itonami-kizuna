<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kizuna — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kizuna-v1`
- **Display Name**: Kizuna Reciprocal-Tie Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kizunaTieObservatoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kizunaTieObservatoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorNode` (PK: `entityId`) — A registered actor within the Etzhayyim mesh capable of proposing reciprocal ties; does not represent a human person and holds no follow or server authority.
- `TieProposal` (PK: `entityId`) — A proposal for a reciprocal tie between two actor nodes; does not auto-actuate a follow and remains delegated to CACAO gates.
- `InteractionRecord` (PK: `entityId`) — A recorded interaction between actor nodes used to evaluate reciprocity and inform tie proposals.
- `MeshCell` (PK: `entityId`) — A computational cell within the Kizuna mesh responsible for processing tie-observatory workloads on the KSE edge tier.
- `RepositoryContract` (PK: `entityId`) — A canonical EDN-backed contract governing repository layout, actor gates, and dependency pinning for the Kizuna observatory.
- `SocialPost` (PK: `entityId`) — A published social post within the mesh that may trigger or inform tie proposals and interaction records.
