import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagWeaponizableGuard {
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
   * Enforce the G1 guard by verifying that no weaponizable application or synthesis route is representable.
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
     * Enforce the G1 guard by verifying that no weaponizable application or synthesis route is representable.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagWeaponizableGuard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagWeaponizableGuard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enforce the G1 guard by verifying that no weaponizable application or synthesis route is representable.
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
export interface flagWeaponizableGuard extends ActionDefinition<flagWeaponizableGuard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagWeaponizableGuard';
    description: 'Enforce the G1 guard by verifying that no weaponizable application or synthesis route is representable.';
    displayName: 'Flag Weaponizable Guard';
    modifiedEntities: {
      MaterialRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagWeaponizableGuard.ParamsDefinition;
    rid: 'ri.action.flag-weaponizable-guard';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-weaponizable-guard';

    signatures: flagWeaponizableGuard.Signatures;
  };
  apiName: 'flagWeaponizableGuard';
  type: 'action';
  unsanitizedApiName: 'flag-weaponizable-guard';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagWeaponizableGuard: flagWeaponizableGuard = {
  apiName: 'flagWeaponizableGuard',
  type: 'action',
  unsanitizedApiName: 'flag-weaponizable-guard',
  osdkMetadata: $osdkMetadata,
};
