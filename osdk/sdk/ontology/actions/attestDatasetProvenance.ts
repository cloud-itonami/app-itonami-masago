import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attestDatasetProvenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestedAt: {
      displayName: 'AttestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datasetName: {
      displayName: 'DatasetName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    datasetUrl: {
      displayName: 'DatasetUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isAttested: {
      displayName: 'IsAttested';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseType: {
      displayName: 'LicenseType';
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
   * Record and verify the provenance and license of an ingested dataset.
   */
  export interface Params {
    readonly attestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datasetName: ActionParam.PrimitiveType<'string'>;

    readonly datasetUrl: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAttested?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record and verify the provenance and license of an ingested dataset.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attestDatasetProvenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attestDatasetProvenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record and verify the provenance and license of an ingested dataset.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datasetName
 * @param {ActionParam.PrimitiveType<"string">} datasetUrl
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAttested]
 * @param {ActionParam.PrimitiveType<"string">} licenseType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attestDatasetProvenance extends ActionDefinition<attestDatasetProvenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attestDatasetProvenance';
    description: 'Record and verify the provenance and license of an ingested dataset.';
    displayName: 'Attest Dataset Provenance';
    modifiedEntities: {
      DatasetSourceAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: attestDatasetProvenance.ParamsDefinition;
    rid: 'ri.action.attest-dataset-provenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attest-dataset-provenance';

    signatures: attestDatasetProvenance.Signatures;
  };
  apiName: 'attestDatasetProvenance';
  type: 'action';
  unsanitizedApiName: 'attest-dataset-provenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const attestDatasetProvenance: attestDatasetProvenance = {
  apiName: 'attestDatasetProvenance',
  type: 'action',
  unsanitizedApiName: 'attest-dataset-provenance',
  osdkMetadata: $osdkMetadata,
};
