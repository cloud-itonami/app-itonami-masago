import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestMaterialRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chemicalFormula: {
      displayName: 'ChemicalFormula';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crystalStructure: {
      displayName: 'CrystalStructure';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    discoveryTimestamp: {
      displayName: 'DiscoveryTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isWeaponizable: {
      displayName: 'IsWeaponizable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseIdentifier: {
      displayName: 'LicenseIdentifier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceDataset: {
      displayName: 'SourceDataset';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create or update a material record from an open-materials commons source dataset.
   */
  export interface Params {
    readonly chemicalFormula: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crystalStructure: ActionParam.PrimitiveType<'string'>;

    readonly discoveryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWeaponizable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseIdentifier?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceDataset: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a material record from an open-materials commons source dataset.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestMaterialRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestMaterialRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a material record from an open-materials commons source dataset.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chemicalFormula
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crystalStructure
 * @param {ActionParam.PrimitiveType<"timestamp">} [discoveryTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWeaponizable]
 * @param {ActionParam.PrimitiveType<"string">} [licenseIdentifier]
 * @param {ActionParam.PrimitiveType<"string">} sourceDataset
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestMaterialRecord extends ActionDefinition<ingestMaterialRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestMaterialRecord';
    description: 'Create or update a material record from an open-materials commons source dataset.';
    displayName: 'Ingest Material Record';
    modifiedEntities: {
      MaterialRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestMaterialRecord.ParamsDefinition;
    rid: 'ri.action.ingest-material-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-material-record';

    signatures: ingestMaterialRecord.Signatures;
  };
  apiName: 'ingestMaterialRecord';
  type: 'action';
  unsanitizedApiName: 'ingest-material-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestMaterialRecord: ingestMaterialRecord = {
  apiName: 'ingestMaterialRecord',
  type: 'action',
  unsanitizedApiName: 'ingest-material-record',
  osdkMetadata: $osdkMetadata,
};
