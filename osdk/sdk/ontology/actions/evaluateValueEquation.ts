import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateValueEquation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    contributionWeight: {
      displayName: 'ContributionWeight';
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
    equationId: {
      displayName: 'EquationId';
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
    expression: {
      displayName: 'Expression';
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
    resultValue: {
      displayName: 'ResultValue';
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
   * Evaluates a value equation over the flow graph to recognise economic contribution.
   */
  export interface Params {
    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly contributionWeight: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equationId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expression: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resultValue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates a value equation over the flow graph to recognise economic contribution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateValueEquation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateValueEquation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates a value equation over the flow graph to recognise economic contribution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"double">} contributionWeight
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equationId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} expression
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [graphId]
 * @param {ActionParam.PrimitiveType<"double">} resultValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateValueEquation extends ActionDefinition<evaluateValueEquation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateValueEquation';
    description: 'Evaluates a value equation over the flow graph to recognise economic contribution.';
    displayName: 'Evaluate Value Equation';
    modifiedEntities: {
      ValueEquation: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateValueEquation.ParamsDefinition;
    rid: 'ri.action.evaluate-value-equation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-value-equation';

    signatures: evaluateValueEquation.Signatures;
  };
  apiName: 'evaluateValueEquation';
  type: 'action';
  unsanitizedApiName: 'evaluate-value-equation';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateValueEquation: evaluateValueEquation = {
  apiName: 'evaluateValueEquation',
  type: 'action',
  unsanitizedApiName: 'evaluate-value-equation',
  osdkMetadata: $osdkMetadata,
};
