import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlowGraph } from './FlowGraph.js';
import type { ValueEquation } from './ValueEquation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ValueRollup {
  export type PropertyKeys =
    | 'computedAt'
    | 'createdAt'
    | 'depth'
    | 'egressPermitted'
    | 'equationId'
    | 'executionMode'
    | 'governanceStatus'
    | 'graphId'
    | 'includesCost'
    | 'rolledValue'
    | 'rollupId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly contributingEquation: $SingleLinkAccessor<ValueEquation>;
    readonly sourceGraph: $SingleLinkAccessor<FlowGraph>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComputedAt'
     */
    readonly computedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Depth'
     */
    readonly depth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EquationId'
     */
    readonly equationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GraphId'
     */
    readonly graphId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IncludesCost'
     */
    readonly includesCost: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RolledValue'
     */
    readonly rolledValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RollupId'
     */
    readonly rollupId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ValueRollup, ValueRollup.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ValueRollup.Props = keyof ValueRollup.Props,
  > = $Osdk.Instance<ValueRollup, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ValueRollup.Props = keyof ValueRollup.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ValueRollup extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ValueRollup';
  primaryKeyApiName: 'rollupId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ValueRollup.ObjectSet;
    props: ValueRollup.Props;
    linksType: ValueRollup.Links;
    strictProps: ValueRollup.StrictProps;
    requiredProps: 'rollupId';
    apiName: 'ValueRollup';
    description: 'An aggregation that rolls economic value (not merely cost) upward through a bill-of-materials or resource hierarchy.';
    displayName: 'Value Rollup';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      contributingEquation: $ObjectMetadata.Link<ValueEquation, false>;
      sourceGraph: $ObjectMetadata.Link<FlowGraph, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'rollupId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComputedAt'
       */
      computedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Depth'
       */
      depth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EquationId'
       */
      equationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GraphId'
       */
      graphId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IncludesCost'
       */
      includesCost: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RolledValue'
       */
      rolledValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RollupId'
       */
      rollupId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ValueRollup';
    status: 'ACTIVE';
    titleProperty: 'rollupId';
    type: 'object';
    visibility: undefined;
  };
}

export const ValueRollup = {
  type: 'object',
  apiName: 'ValueRollup',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'rollupId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ValueRollup',
  },
} satisfies ValueRollup & { internalDoNotUseMetadata: { rid: string } } as ValueRollup;
