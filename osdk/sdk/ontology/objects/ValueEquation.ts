import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlowGraph } from './FlowGraph.js';
import type { ValueRollup } from './ValueRollup.js';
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

export namespace ValueEquation {
  export type PropertyKeys =
    | 'computedAt'
    | 'contributionWeight'
    | 'createdAt'
    | 'egressPermitted'
    | 'equationId'
    | 'executionMode'
    | 'expression'
    | 'governanceStatus'
    | 'graphId'
    | 'resultValue'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceGraph: $SingleLinkAccessor<FlowGraph>;
    readonly valueRollups: ValueRollup.ObjectSet;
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
     *   display name: 'ContributionWeight'
     */
    readonly contributionWeight: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
    readonly equationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Expression'
     */
    readonly expression: $PropType['string'] | undefined;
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
     *   display name: 'ResultValue'
     */
    readonly resultValue: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ValueEquation, ValueEquation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ValueEquation.Props = keyof ValueEquation.Props,
  > = $Osdk.Instance<ValueEquation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ValueEquation.Props = keyof ValueEquation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ValueEquation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ValueEquation';
  primaryKeyApiName: 'equationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ValueEquation.ObjectSet;
    props: ValueEquation.Props;
    linksType: ValueEquation.Links;
    strictProps: ValueEquation.StrictProps;
    requiredProps: 'equationId';
    apiName: 'ValueEquation';
    description: 'A mathematical expression that recognises economic contribution across a value network, distinct from credit-based mechanisms.';
    displayName: 'Value Equation';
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
      sourceGraph: $ObjectMetadata.Link<FlowGraph, false>;
      valueRollups: $ObjectMetadata.Link<ValueRollup, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'equationId';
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
       *   display name: 'ContributionWeight'
       */
      contributionWeight: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      equationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Expression'
       */
      expression: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ResultValue'
       */
      resultValue: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ValueEquation';
    status: 'ACTIVE';
    titleProperty: 'equationId';
    type: 'object';
    visibility: undefined;
  };
}

export const ValueEquation = {
  type: 'object',
  apiName: 'ValueEquation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'equationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ValueEquation',
  },
} satisfies ValueEquation & { internalDoNotUseMetadata: { rid: string } } as ValueEquation;
