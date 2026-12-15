import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeValueRollup {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    depth: {
      displayName: 'Depth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    equationId: {
      displayName: 'EquationId';
      multiplicity: false;
      nullable: true;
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
    graphId: {
      displayName: 'GraphId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    includesCost: {
      displayName: 'IncludesCost';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    rolledValue: {
      displayName: 'RolledValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    rollupId: {
      displayName: 'RollupId';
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
   * Aggregates economic value upward through a resource hierarchy, extending beyond cost-only rollup.
   */
  export interface Params {
    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depth: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphId?: ActionParam.PrimitiveType<'string'> | null;

    readonly includesCost: ActionParam.PrimitiveType<'boolean'>;

    readonly rolledValue: ActionParam.PrimitiveType<'double'>;

    readonly rollupId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregates economic value upward through a resource hierarchy, extending beyond cost-only rollup.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeValueRollup.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeValueRollup.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Aggregates economic value upward through a resource hierarchy, extending beyond cost-only rollup.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} depth
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [equationId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [graphId]
 * @param {ActionParam.PrimitiveType<"boolean">} includesCost
 * @param {ActionParam.PrimitiveType<"double">} rolledValue
 * @param {ActionParam.PrimitiveType<"string">} rollupId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeValueRollup extends ActionDefinition<executeValueRollup.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeValueRollup';
    description: 'Aggregates economic value upward through a resource hierarchy, extending beyond cost-only rollup.';
    displayName: 'Execute Value Rollup';
    modifiedEntities: {
      ValueRollup: {
        created: true;
        modified: false;
      };
    };
    parameters: executeValueRollup.ParamsDefinition;
    rid: 'ri.action.execute-value-rollup';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-value-rollup';

    signatures: executeValueRollup.Signatures;
  };
  apiName: 'executeValueRollup';
  type: 'action';
  unsanitizedApiName: 'execute-value-rollup';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeValueRollup: executeValueRollup = {
  apiName: 'executeValueRollup',
  type: 'action',
  unsanitizedApiName: 'execute-value-rollup',
  osdkMetadata: $osdkMetadata,
};
