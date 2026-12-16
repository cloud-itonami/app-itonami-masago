import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMaterialRecord = defineObject({
  apiName: "MaterialRecord",
  displayName: "Material Record",
  pluralDisplayName: "Material Records",
  description: "A single materials entry from the open-materials commons, carrying formula, crystal structure, and provenance metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formula: str(),
    crystalStructure: str(),
    sourceRepository: str(),
    licenseIdentifier: str(),
    ingestedAt: ts(),
    isPublicMirror: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstituentElement = defineObject({
  apiName: "ConstituentElement",
  displayName: "Constituent Element",
  pluralDisplayName: "Constituent Elements",
  description: "A chemical element that forms part of a material's composition, drawn from the periodic table.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    elementSymbol: str(),
    atomicNumber: int(),
    standardAtomicWeight: dbl(),
    electronegativity: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComputedProperty = defineObject({
  apiName: "ComputedProperty",
  displayName: "Computed Property",
  pluralDisplayName: "Computed Propertys",
  description: "A DFT or MLIP-derived physical property attached to a material record, such as band gap or formation energy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    propertyName: str(),
    propertyValue: dbl(),
    propertyUnit: str(),
    computationMethod: str(),
    computedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApplicationClass = defineObject({
  apiName: "ApplicationClass",
  displayName: "Application Class",
  pluralDisplayName: "Application Classes",
  description: "A downstream application category for which a material is a candidate, such as battery electrode or photovoltaic absorber.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    className: str(),
    confidenceScore: dbl(),
    isResearchCandidate: bool(),
    reviewedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatasetSourceAttestation = defineObject({
  apiName: "DatasetSourceAttestation",
  displayName: "Dataset Source Attestation",
  pluralDisplayName: "Dataset Source Attestations",
  description: "A provenance attestation binding a dataset source to the VALIDATE_ONLY admission gate, ensuring FAIR-compliant ingestion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    attestedAt: ts(),
    isAttested: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiscoveryCandidateReport = defineObject({
  apiName: "DiscoveryCandidateReport",
  displayName: "Discovery Candidate Report",
  pluralDisplayName: "Discovery Candidate Reports",
  description: "An edge-primary discovery-evidence report routed to RESEARCH as a candidate shortlist for human scientists.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    candidateCount: int(),
    discoveryMethod: str(),
    generatedAt: ts(),
    isRoutedToResearch: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkDatasetSourceAttestsMaterial = defineLink({
  apiName: "datasetSourceAttestsMaterial",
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
      apiName: "attestingAttestations",
      displayName: "attestingAttestations",
      pluralDisplayName: "attestingAttestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDiscoveryReportCoversMaterial = defineLink({
  apiName: "discoveryReportCoversMaterial",
  one: {
    object: objDiscoveryCandidateReport,
    metadata: {
      apiName: "coveredMaterials",
      displayName: "coveredMaterials",
      pluralDisplayName: "coveredMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialRecord,
    metadata: {
      apiName: "coveringReports",
      displayName: "coveringReports",
      pluralDisplayName: "coveringReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "masagoMaterialsObservatoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "masagoMaterialsObservatoryGovernedRecords",
      displayName: "masagoMaterialsObservatoryGovernedRecords",
      pluralDisplayName: "masagoMaterialsObservatoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "masagoMaterialsObservatoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "masagoMaterialsObservatoryDomainItems",
      displayName: "masagoMaterialsObservatoryDomainItems",
      pluralDisplayName: "masagoMaterialsObservatoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestMaterialRecord = defineCreateObjectAction({
  objectType: objMaterialRecord,
  apiName: "ingest-material-record",
  displayName: "Ingest Material Record",
  description: "Ingest a new material record from an open-materials commons source into the Datom log, validating FAIR compliance and license metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formula: reqStr(),
    crystalStructure: reqStr(),
    sourceRepository: reqStr(),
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
  description: "Record a provenance attestation for a dataset source, binding the SHA-256 validation digest and setting the egress posture flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    attestedAt: reqTs(),
    isAttested: reqBool(),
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
  description: "Score and flag a material as a candidate for a specific application class, computing the confidence score and routing to RESEARCH.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    className: reqStr(),
    confidenceScore: reqDbl(),
    isResearchCandidate: reqBool(),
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
  description: "Apply the G1 research-only guard to a material record, ensuring it is never used for weapons-design or synthesis-recipe purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formula: reqStr(),
    crystalStructure: reqStr(),
    sourceRepository: reqStr(),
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
  description: "Produce an edge-primary discovery-evidence report from filtered material records and route the candidate shortlist to RESEARCH.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    candidateCount: reqInt(),
    discoveryMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
