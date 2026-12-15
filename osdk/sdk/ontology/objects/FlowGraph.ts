import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CriticalPath } from './CriticalPath.js';
import type { ValueEquation } from './ValueEquation.js';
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

export namespace FlowGraph {
  export type PropertyKeys =
    | 'builtAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'graphId'
    | 'isAcyclic'
    | 'linkCount'
    | 'nodeCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly criticalPaths: CriticalPath.ObjectSet;
    readonly valueEquations: ValueEquation.ObjectSet;
    readonly valueRollups: ValueRollup.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BuiltAt'
     */
    readonly builtAt: $PropType['timestamp'] | undefined;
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
    readonly graphId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsAcyclic'
     */
    readonly isAcyclic: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkCount'
     */
    readonly linkCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeCount'
     */
    readonly nodeCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FlowGraph, FlowGraph.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlowGraph.Props = keyof FlowGraph.Props,
  > = $Osdk.Instance<FlowGraph, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlowGraph.Props = keyof FlowGraph.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlowGraph extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlowGraph';
  primaryKeyApiName: 'graphId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlowGraph.ObjectSet;
    props: FlowGraph.Props;
    linksType: FlowGraph.Links;
    strictProps: FlowGraph.StrictProps;
    requiredProps: 'graphId';
    apiName: 'FlowGraph';
    description: 'A directed graph composed of nodes and links that serves as the shared substrate for all valueflow algorithms; cyclic recipes are refused here.';
    displayName: 'Flow Graph';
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
      criticalPaths: $ObjectMetadata.Link<CriticalPath, true>;
      valueEquations: $ObjectMetadata.Link<ValueEquation, true>;
      valueRollups: $ObjectMetadata.Link<ValueRollup, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'graphId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BuiltAt'
       */
      builtAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      graphId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAcyclic'
       */
      isAcyclic: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkCount'
       */
      linkCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeCount'
       */
      nodeCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.FlowGraph';
    status: 'ACTIVE';
    titleProperty: 'graphId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlowGraph = {
  type: 'object',
  apiName: 'FlowGraph',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'graphId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlowGraph',
  },
} satisfies FlowGraph & { internalDoNotUseMetadata: { rid: string } } as FlowGraph;
