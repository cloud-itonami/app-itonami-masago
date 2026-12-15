export const REPO_FULL_NAME = "cloud-itonami/app-itonami-masago" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-masago-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.masagomaterialsobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMasago" as const;
export const ONTOLOGY_DISPLAY_NAME = "Masago Materials Observatory" as const;
export const ONTOLOGY_SUMMARY = "Governed research-evidence ontology mirroring the public open-materials commons (OMat24, Materials Project, OQMD, NOMAD, AFLOW, JARVIS) into a discovery-evidence graph for materials-science candidate" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/masago-materials-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MaterialRecord": "entityId",
  "ConstituentElement": "entityId",
  "ComputedProperty": "entityId",
  "ApplicationClass": "entityId",
  "DiscoveryCandidateReport": "entityId",
  "DatasetSourceAttestation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-material-record": {
    "objectType": "MaterialRecord",
    "primaryKey": "entityId"
  },
  "evaluate-application-candidate": {
    "objectType": "ApplicationClass",
    "primaryKey": "entityId"
  },
  "generate-discovery-report": {
    "objectType": "DiscoveryCandidateReport",
    "primaryKey": "entityId"
  },
  "attest-dataset-provenance": {
    "objectType": "DatasetSourceAttestation",
    "primaryKey": "entityId"
  },
  "flag-weaponizable-guard": {
    "objectType": "MaterialRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
