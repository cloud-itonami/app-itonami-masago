<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-masago — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-masago-v1`
- **Display Name**: Masago Materials Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `masagoMaterialsObservatoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `masagoMaterialsObservatoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MaterialRecord` (PK: `entityId`) — A single materials entry from the open-materials commons, carrying formula, crystal structure, and provenance metadata.
- `ConstituentElement` (PK: `entityId`) — A chemical element that forms part of a material's composition, drawn from the periodic table.
- `ComputedProperty` (PK: `entityId`) — A DFT or MLIP-derived physical property attached to a material record, such as band gap or formation energy.
- `ApplicationClass` (PK: `entityId`) — A downstream application category for which a material is a candidate, such as battery electrode or photovoltaic absorber.
- `DatasetSourceAttestation` (PK: `entityId`) — A provenance attestation binding a dataset source to the VALIDATE_ONLY admission gate, ensuring FAIR-compliant ingestion.
- `DiscoveryCandidateReport` (PK: `entityId`) — An edge-primary discovery-evidence report routed to RESEARCH as a candidate shortlist for human scientists.
