import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateApplicationCandidate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    className: {
      displayName: 'ClassName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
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
    isResearchOnly: {
      displayName: 'IsResearchOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEvaluated: {
      displayName: 'LastEvaluated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Score a material's fit for a given application class using computed properties.
   */
  export interface Params {
    readonly className: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResearchOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Score a material's fit for a given application class using computed properties.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateApplicationCandidate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateApplicationCandidate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Score a material's fit for a given application class using computed properties.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} className
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isResearchOnly
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateApplicationCandidate extends ActionDefinition<evaluateApplicationCandidate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateApplicationCandidate';
    description: "Score a material's fit for a given application class using computed properties.";
    displayName: 'Evaluate Application Candidate';
    modifiedEntities: {
      ApplicationClass: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateApplicationCandidate.ParamsDefinition;
    rid: 'ri.action.evaluate-application-candidate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-application-candidate';

    signatures: evaluateApplicationCandidate.Signatures;
  };
  apiName: 'evaluateApplicationCandidate';
  type: 'action';
  unsanitizedApiName: 'evaluate-application-candidate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateApplicationCandidate: evaluateApplicationCandidate = {
  apiName: 'evaluateApplicationCandidate',
  type: 'action',
  unsanitizedApiName: 'evaluate-application-candidate',
  osdkMetadata: $osdkMetadata,
};
