import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace buildFlowGraph {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    builtAt: {
      displayName: 'BuiltAt';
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
      nullable: false;
      type: 'string';
    };
    isAcyclic: {
      displayName: 'IsAcyclic';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    linkCount: {
      displayName: 'LinkCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Constructs a new directed flow graph from nodes and links, refusing cyclic recipes.
   */
  export interface Params {
    readonly builtAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphId: ActionParam.PrimitiveType<'string'>;

    readonly isAcyclic: ActionParam.PrimitiveType<'boolean'>;

    readonly linkCount: ActionParam.PrimitiveType<'integer'>;

    readonly nodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Constructs a new directed flow graph from nodes and links, refusing cyclic recipes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: buildFlowGraph.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<buildFlowGraph.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Constructs a new directed flow graph from nodes and links, refusing cyclic recipes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [builtAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} graphId
 * @param {ActionParam.PrimitiveType<"boolean">} isAcyclic
 * @param {ActionParam.PrimitiveType<"integer">} linkCount
 * @param {ActionParam.PrimitiveType<"integer">} nodeCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface buildFlowGraph extends ActionDefinition<buildFlowGraph.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'buildFlowGraph';
    description: 'Constructs a new directed flow graph from nodes and links, refusing cyclic recipes.';
    displayName: 'Build Flow Graph';
    modifiedEntities: {
      FlowGraph: {
        created: true;
        modified: false;
      };
    };
    parameters: buildFlowGraph.ParamsDefinition;
    rid: 'ri.action.build-flow-graph';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'build-flow-graph';

    signatures: buildFlowGraph.Signatures;
  };
  apiName: 'buildFlowGraph';
  type: 'action';
  unsanitizedApiName: 'build-flow-graph';
  osdkMetadata: typeof $osdkMetadata;
}

export const buildFlowGraph: buildFlowGraph = {
  apiName: 'buildFlowGraph',
  type: 'action',
  unsanitizedApiName: 'build-flow-graph',
  osdkMetadata: $osdkMetadata,
};
