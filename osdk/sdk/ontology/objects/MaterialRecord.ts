import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConstituentElement } from './ConstituentElement.js';
import type { ComputedProperty } from './ComputedProperty.js';
import type { ApplicationClass } from './ApplicationClass.js';
import type { DiscoveryCandidateReport } from './DiscoveryCandidateReport.js';
import type { DatasetSourceAttestation } from './DatasetSourceAttestation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MaterialRecord {
  export type PropertyKeys =
    | 'chemicalFormula'
    | 'createdAt'
    | 'crystalStructure'
    | 'discoveryTimestamp'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isWeaponizable'
    | 'licenseIdentifier'
    | 'sourceDataset'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applicationClasses: ApplicationClass.ObjectSet;
    readonly attestations: $SingleLinkAccessor<DatasetSourceAttestation>;
    readonly computedProperties: ComputedProperty.ObjectSet;
    readonly constituentElements: ConstituentElement.ObjectSet;
    readonly reports: $SingleLinkAccessor<DiscoveryCandidateReport>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChemicalFormula'
     */
    readonly chemicalFormula: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrystalStructure'
     */
    readonly crystalStructure: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiscoveryTimestamp'
     */
    readonly discoveryTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsWeaponizable'
     */
    readonly isWeaponizable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseIdentifier'
     */
    readonly licenseIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceDataset'
     */
    readonly sourceDataset: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MaterialRecord, MaterialRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaterialRecord.Props = keyof MaterialRecord.Props,
  > = $Osdk.Instance<MaterialRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaterialRecord.Props = keyof MaterialRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaterialRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaterialRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaterialRecord.ObjectSet;
    props: MaterialRecord.Props;
    linksType: MaterialRecord.Links;
    strictProps: MaterialRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MaterialRecord';
    description: 'A single material entry mirrored from the open-materials commons, identified by chemical formula and crystal structure.';
    displayName: 'Material Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      applicationClasses: $ObjectMetadata.Link<ApplicationClass, true>;
      attestations: $ObjectMetadata.Link<DatasetSourceAttestation, false>;
      computedProperties: $ObjectMetadata.Link<ComputedProperty, true>;
      constituentElements: $ObjectMetadata.Link<ConstituentElement, true>;
      reports: $ObjectMetadata.Link<DiscoveryCandidateReport, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChemicalFormula'
       */
      chemicalFormula: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrystalStructure'
       */
      crystalStructure: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiscoveryTimestamp'
       */
      discoveryTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsWeaponizable'
       */
      isWeaponizable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseIdentifier'
       */
      licenseIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceDataset'
       */
      sourceDataset: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MaterialRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MaterialRecord = {
  type: 'object',
  apiName: 'MaterialRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaterialRecord',
  },
} satisfies MaterialRecord & { internalDoNotUseMetadata: { rid: string } } as MaterialRecord;
