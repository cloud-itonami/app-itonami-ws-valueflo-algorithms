import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlowGraph } from './FlowGraph.js';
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

export namespace CriticalPath {
  export type PropertyKeys =
    | 'activityCount'
    | 'computedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'graphId'
    | 'hasSlack'
    | 'pathId'
    | 'totalDuration'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly containingGraph: $SingleLinkAccessor<FlowGraph>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActivityCount'
     */
    readonly activityCount: $PropType['integer'] | undefined;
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
    readonly graphId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasSlack'
     */
    readonly hasSlack: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PathId'
     */
    readonly pathId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TotalDuration'
     */
    readonly totalDuration: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CriticalPath, CriticalPath.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CriticalPath.Props = keyof CriticalPath.Props,
  > = $Osdk.Instance<CriticalPath, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CriticalPath.Props = keyof CriticalPath.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CriticalPath extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CriticalPath';
  primaryKeyApiName: 'pathId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CriticalPath.ObjectSet;
    props: CriticalPath.Props;
    linksType: CriticalPath.Links;
    strictProps: CriticalPath.StrictProps;
    requiredProps: 'pathId';
    apiName: 'CriticalPath';
    description: 'The longest path through a process network that determines minimum project duration; previously no algorithm scheduled process networks.';
    displayName: 'Critical Path';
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
      containingGraph: $ObjectMetadata.Link<FlowGraph, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pathId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActivityCount'
       */
      activityCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
      graphId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasSlack'
       */
      hasSlack: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PathId'
       */
      pathId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalDuration'
       */
      totalDuration: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.CriticalPath';
    status: 'ACTIVE';
    titleProperty: 'pathId';
    type: 'object';
    visibility: undefined;
  };
}

export const CriticalPath = {
  type: 'object',
  apiName: 'CriticalPath',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pathId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CriticalPath',
  },
} satisfies CriticalPath & { internalDoNotUseMetadata: { rid: string } } as CriticalPath;
