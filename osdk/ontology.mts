import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-masago under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMaterialRecord = defineObject({
  apiName: "MaterialRecord",
  displayName: "Material Record",
  pluralDisplayName: "Material Records",
  description: "A single material entry mirrored from the open-materials commons, identified by chemical formula and crystal structure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chemicalFormula: str(),
    crystalStructure: str(),
    sourceDataset: str(),
    licenseIdentifier: str(),
    discoveryTimestamp: ts(),
    isWeaponizable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstituentElement = defineObject({
  apiName: "ConstituentElement",
  displayName: "Constituent Element",
  pluralDisplayName: "Constituent Elements",
  description: "A chemical element that forms part of a material's composition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    elementSymbol: str(),
    atomicNumber: int(),
    standardAtomicMass: dbl(),
    electronegativity: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComputedProperty = defineObject({
  apiName: "ComputedProperty",
  displayName: "Computed Property",
  pluralDisplayName: "Computed Propertys",
  description: "A DFT- or MLIP-derived physical property attached to a material record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    propertyName: str(),
    propertyValue: dbl(),
    propertyUnit: str(),
    computationMethod: str(),
    isReliable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApplicationClass = defineObject({
  apiName: "ApplicationClass",
  displayName: "Application Class",
  pluralDisplayName: "Application Classes",
  description: "A downstream application category for which a material is a candidate (battery, catalysis, structural, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    className: str(),
    confidenceScore: dbl(),
    isResearchOnly: bool(),
    lastEvaluated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiscoveryCandidateReport = defineObject({
  apiName: "DiscoveryCandidateReport",
  displayName: "Discovery Candidate Report",
  pluralDisplayName: "Discovery Candidate Reports",
  description: "An evidence report emitted by the discovery pipeline, listing materials shortlisted for human-scientist review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    candidateCount: int(),
    generatedAt: ts(),
    isRoutedToResearch: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatasetSourceAttestation = defineObject({
  apiName: "DatasetSourceAttestation",
  displayName: "Dataset Source Attestation",
  pluralDisplayName: "Dataset Source Attestations",
  description: "Provenance attestation for an external dataset ingested into the observatory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datasetName: str(),
    datasetUrl: str(),
    licenseType: str(),
    attestedAt: ts(),
    isAttested: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMaterialContainsElement = defineLink({
  apiName: "materialContainsElement",
  one: {
    object: objMaterialRecord,
    metadata: {
      apiName: "constituentElements",
      displayName: "constituentElements",
      pluralDisplayName: "constituentElements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstituentElement,
    metadata: {
      apiName: "materials",
      displayName: "materials",
      pluralDisplayName: "materials",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaterialCarriesProperty = defineLink({
  apiName: "materialCarriesProperty",
  one: {
    object: objMaterialRecord,
    metadata: {
      apiName: "computedProperties",
      displayName: "computedProperties",
      pluralDisplayName: "computedProperties",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputedProperty,
    metadata: {
      apiName: "materials",
      displayName: "materials",
      pluralDisplayName: "materials",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaterialCandidateForApplication = defineLink({
  apiName: "materialCandidateForApplication",
  one: {
    object: objMaterialRecord,
    metadata: {
      apiName: "applicationClasses",
      displayName: "applicationClasses",
      pluralDisplayName: "applicationClasses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApplicationClass,
    metadata: {
      apiName: "materials",
      displayName: "materials",
      pluralDisplayName: "materials",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportShortlistsMaterial = defineLink({
  apiName: "reportShortlistsMaterial",
  one: {
    object: objDiscoveryCandidateReport,
    metadata: {
      apiName: "shortlistedMaterials",
      displayName: "shortlistedMaterials",
      pluralDisplayName: "shortlistedMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialRecord,
    metadata: {
      apiName: "reports",
      displayName: "reports",
      pluralDisplayName: "reports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttestationCoversDataset = defineLink({
  apiName: "attestationCoversDataset",
  one: {
    object: objDatasetSourceAttestation,
    metadata: {
      apiName: "attestedMaterials",
      displayName: "attestedMaterials",
      pluralDisplayName: "attestedMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialRecord,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestMaterialRecord = defineCreateObjectAction({
  objectType: objMaterialRecord,
  apiName: "ingest-material-record",
  displayName: "Ingest Material Record",
  description: "Create or update a material record from an open-materials commons source dataset.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chemicalFormula: reqStr(),
    crystalStructure: reqStr(),
    sourceDataset: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateApplicationCandidate = defineCreateObjectAction({
  objectType: objApplicationClass,
  apiName: "evaluate-application-candidate",
  displayName: "Evaluate Application Candidate",
  description: "Score a material's fit for a given application class using computed properties.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    className: reqStr(),
    confidenceScore: reqDbl(),
    isResearchOnly: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateDiscoveryReport = defineCreateObjectAction({
  objectType: objDiscoveryCandidateReport,
  apiName: "generate-discovery-report",
  displayName: "Generate Discovery Report",
  description: "Produce a candidate shortlist report from evaluated materials, routed to RESEARCH.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    candidateCount: reqInt(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestDatasetProvenance = defineCreateObjectAction({
  objectType: objDatasetSourceAttestation,
  apiName: "attest-dataset-provenance",
  displayName: "Attest Dataset Provenance",
  description: "Record and verify the provenance and license of an ingested dataset.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datasetName: reqStr(),
    datasetUrl: reqStr(),
    licenseType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagWeaponizableGuard = defineCreateObjectAction({
  objectType: objMaterialRecord,
  apiName: "flag-weaponizable-guard",
  displayName: "Flag Weaponizable Guard",
  description: "Enforce the G1 guard by verifying that no weaponizable application or synthesis route is representable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chemicalFormula: reqStr(),
    crystalStructure: reqStr(),
    sourceDataset: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
