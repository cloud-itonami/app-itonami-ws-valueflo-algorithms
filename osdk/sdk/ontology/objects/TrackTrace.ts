import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CashFlow } from './CashFlow.js';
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

export namespace TrackTrace {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hopCount'
    | 'sourceResource'
    | 'targetResource'
    | 'tracedAt'
    | 'traceId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cashFlows: CashFlow.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'HopCount'
     */
    readonly hopCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceResource'
     */
    readonly sourceResource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetResource'
     */
    readonly targetResource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TracedAt'
     */
    readonly tracedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TraceId'
     */
    readonly traceId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<TrackTrace, TrackTrace.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TrackTrace.Props = keyof TrackTrace.Props,
  > = $Osdk.Instance<TrackTrace, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TrackTrace.Props = keyof TrackTrace.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TrackTrace extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TrackTrace';
  primaryKeyApiName: 'traceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TrackTrace.ObjectSet;
    props: TrackTrace.Props;
    linksType: TrackTrace.Links;
    strictProps: TrackTrace.StrictProps;
    requiredProps: 'traceId';
    apiName: 'TrackTrace';
    description: 'Resource lineage tracking that extends artefact lineage to full resource provenance across the value network.';
    displayName: 'Track and Trace';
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
      cashFlows: $ObjectMetadata.Link<CashFlow, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'traceId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'HopCount'
       */
      hopCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceResource'
       */
      sourceResource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetResource'
       */
      targetResource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TracedAt'
       */
      tracedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TraceId'
       */
      traceId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.TrackTrace';
    status: 'ACTIVE';
    titleProperty: 'traceId';
    type: 'object';
    visibility: undefined;
  };
}

export const TrackTrace = {
  type: 'object',
  apiName: 'TrackTrace',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'traceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TrackTrace',
  },
} satisfies TrackTrace & { internalDoNotUseMetadata: { rid: string } } as TrackTrace;
