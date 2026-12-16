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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    costComponent: {
      displayName: 'CostComponent';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rollupDepth: {
      displayName: 'RollupDepth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalValue: {
      displayName: 'TotalValue';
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
    valueComponent: {
      displayName: 'ValueComponent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Rolls value contributions across the flow graph beyond cost-only aggregation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly costComponent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rollupDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalValue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly valueComponent: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Rolls value contributions across the flow graph beyond cost-only aggregation.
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
 * Rolls value contributions across the flow graph beyond cost-only aggregation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"double">} costComponent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [rollupDepth]
 * @param {ActionParam.PrimitiveType<"double">} totalValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} valueComponent
 */
export interface executeValueRollup extends ActionDefinition<executeValueRollup.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeValueRollup';
    description: 'Rolls value contributions across the flow graph beyond cost-only aggregation.';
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
