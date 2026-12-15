import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateDiscoveryReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    candidateCount: {
      displayName: 'CandidateCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRoutedToResearch: {
      displayName: 'IsRoutedToResearch';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportTitle: {
      displayName: 'ReportTitle';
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
   * Produce a candidate shortlist report from evaluated materials, routed to RESEARCH.
   */
  export interface Params {
    readonly candidateCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRoutedToResearch?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce a candidate shortlist report from evaluated materials, routed to RESEARCH.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateDiscoveryReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateDiscoveryReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce a candidate shortlist report from evaluated materials, routed to RESEARCH.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} candidateCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRoutedToResearch]
 * @param {ActionParam.PrimitiveType<"string">} reportTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateDiscoveryReport extends ActionDefinition<generateDiscoveryReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateDiscoveryReport';
    description: 'Produce a candidate shortlist report from evaluated materials, routed to RESEARCH.';
    displayName: 'Generate Discovery Report';
    modifiedEntities: {
      DiscoveryCandidateReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateDiscoveryReport.ParamsDefinition;
    rid: 'ri.action.generate-discovery-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-discovery-report';

    signatures: generateDiscoveryReport.Signatures;
  };
  apiName: 'generateDiscoveryReport';
  type: 'action';
  unsanitizedApiName: 'generate-discovery-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateDiscoveryReport: generateDiscoveryReport = {
  apiName: 'generateDiscoveryReport',
  type: 'action',
  unsanitizedApiName: 'generate-discovery-report',
  osdkMetadata: $osdkMetadata,
};
