import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCashFlow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amount: {
      displayName: 'Amount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    cashFlowId: {
      displayName: 'CashFlowId';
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
    direction: {
      displayName: 'Direction';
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
    isSettled: {
      displayName: 'IsSettled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    traceId: {
      displayName: 'TraceId';
      multiplicity: false;
      nullable: true;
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
   * Records a monetary flow event in the value network for economic evidence and backfill.
   */
  export interface Params {
    readonly amount: ActionParam.PrimitiveType<'double'>;

    readonly cashFlowId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly direction: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSettled: ActionParam.PrimitiveType<'boolean'>;

    readonly occurredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly traceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a monetary flow event in the value network for economic evidence and backfill.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCashFlow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCashFlow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a monetary flow event in the value network for economic evidence and backfill.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amount
 * @param {ActionParam.PrimitiveType<"string">} cashFlowId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} direction
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSettled
 * @param {ActionParam.PrimitiveType<"timestamp">} [occurredAt]
 * @param {ActionParam.PrimitiveType<"string">} [traceId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCashFlow extends ActionDefinition<recordCashFlow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCashFlow';
    description: 'Records a monetary flow event in the value network for economic evidence and backfill.';
    displayName: 'Record Cash Flow';
    modifiedEntities: {
      CashFlow: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCashFlow.ParamsDefinition;
    rid: 'ri.action.record-cash-flow';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-cash-flow';

    signatures: recordCashFlow.Signatures;
  };
  apiName: 'recordCashFlow';
  type: 'action';
  unsanitizedApiName: 'record-cash-flow';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCashFlow: recordCashFlow = {
  apiName: 'recordCashFlow',
  type: 'action',
  unsanitizedApiName: 'record-cash-flow',
  osdkMetadata: $osdkMetadata,
};
