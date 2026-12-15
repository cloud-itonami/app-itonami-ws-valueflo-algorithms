import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveTrackTrace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hopCount: {
      displayName: 'HopCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceResource: {
      displayName: 'SourceResource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetResource: {
      displayName: 'TargetResource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tracedAt: {
      displayName: 'TracedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    traceId: {
      displayName: 'TraceId';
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
   * Resolves resource lineage across the value network, extending artefact lineage to full provenance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hopCount: ActionParam.PrimitiveType<'integer'>;

    readonly sourceResource: ActionParam.PrimitiveType<'string'>;

    readonly targetResource: ActionParam.PrimitiveType<'string'>;

    readonly tracedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly traceId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Resolves resource lineage across the value network, extending artefact lineage to full provenance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveTrackTrace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveTrackTrace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Resolves resource lineage across the value network, extending artefact lineage to full provenance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} hopCount
 * @param {ActionParam.PrimitiveType<"string">} sourceResource
 * @param {ActionParam.PrimitiveType<"string">} targetResource
 * @param {ActionParam.PrimitiveType<"timestamp">} [tracedAt]
 * @param {ActionParam.PrimitiveType<"string">} traceId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveTrackTrace extends ActionDefinition<resolveTrackTrace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveTrackTrace';
    description: 'Resolves resource lineage across the value network, extending artefact lineage to full provenance.';
    displayName: 'Resolve Track and Trace';
    modifiedEntities: {
      TrackTrace: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveTrackTrace.ParamsDefinition;
    rid: 'ri.action.resolve-track-trace';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-track-trace';

    signatures: resolveTrackTrace.Signatures;
  };
  apiName: 'resolveTrackTrace';
  type: 'action';
  unsanitizedApiName: 'resolve-track-trace';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveTrackTrace: resolveTrackTrace = {
  apiName: 'resolveTrackTrace',
  type: 'action',
  unsanitizedApiName: 'resolve-track-trace',
  osdkMetadata: $osdkMetadata,
};
