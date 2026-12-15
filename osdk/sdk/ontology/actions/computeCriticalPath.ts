import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeCriticalPath {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activityCount: {
      displayName: 'ActivityCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    computedAt: {
      displayName: 'ComputedAt';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    graphId: {
      displayName: 'GraphId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    hasSlack: {
      displayName: 'HasSlack';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    pathId: {
      displayName: 'PathId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalDuration: {
      displayName: 'TotalDuration';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Schedules the longest path through a process network to determine minimum duration.
   */
  export interface Params {
    readonly activityCount: ActionParam.PrimitiveType<'integer'>;

    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphId?: ActionParam.PrimitiveType<'string'> | null;

    readonly hasSlack: ActionParam.PrimitiveType<'boolean'>;

    readonly pathId: ActionParam.PrimitiveType<'string'>;

    readonly totalDuration: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedules the longest path through a process network to determine minimum duration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeCriticalPath.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeCriticalPath.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedules the longest path through a process network to determine minimum duration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activityCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [graphId]
 * @param {ActionParam.PrimitiveType<"boolean">} hasSlack
 * @param {ActionParam.PrimitiveType<"string">} pathId
 * @param {ActionParam.PrimitiveType<"double">} totalDuration
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeCriticalPath extends ActionDefinition<computeCriticalPath.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeCriticalPath';
    description: 'Schedules the longest path through a process network to determine minimum duration.';
    displayName: 'Compute Critical Path';
    modifiedEntities: {
      CriticalPath: {
        created: true;
        modified: false;
      };
    };
    parameters: computeCriticalPath.ParamsDefinition;
    rid: 'ri.action.compute-critical-path';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-critical-path';

    signatures: computeCriticalPath.Signatures;
  };
  apiName: 'computeCriticalPath';
  type: 'action';
  unsanitizedApiName: 'compute-critical-path';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeCriticalPath: computeCriticalPath = {
  apiName: 'computeCriticalPath',
  type: 'action',
  unsanitizedApiName: 'compute-critical-path',
  osdkMetadata: $osdkMetadata,
};
