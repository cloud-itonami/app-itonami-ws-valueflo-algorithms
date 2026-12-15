import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-ws-valueflo-algorithms under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFlowGraph = defineObject({
  apiName: "FlowGraph",
  displayName: "Flow Graph",
  pluralDisplayName: "Flow Graphs",
  description: "A directed graph composed of nodes and links that serves as the shared substrate for all valueflow algorithms; cyclic recipes are refused here.",
  primaryKeyPropertyApiName: "graphId",
  titlePropertyApiName: "graphId",
  implementsInterfaces: interfaceMapping,
  properties: {
    graphId: str(),
    nodeCount: int(),
    linkCount: int(),
    isAcyclic: bool(),
    builtAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValueEquation = defineObject({
  apiName: "ValueEquation",
  displayName: "Value Equation",
  pluralDisplayName: "Value Equations",
  description: "A mathematical expression that recognises economic contribution across a value network, distinct from credit-based mechanisms.",
  primaryKeyPropertyApiName: "equationId",
  titlePropertyApiName: "equationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equationId: str(),
    expression: str(),
    resultValue: dbl(),
    contributionWeight: dbl(),
    computedAt: ts(),
    graphId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCriticalPath = defineObject({
  apiName: "CriticalPath",
  displayName: "Critical Path",
  pluralDisplayName: "Critical Paths",
  description: "The longest path through a process network that determines minimum project duration; previously no algorithm scheduled process networks.",
  primaryKeyPropertyApiName: "pathId",
  titlePropertyApiName: "pathId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pathId: str(),
    totalDuration: dbl(),
    activityCount: int(),
    hasSlack: bool(),
    computedAt: ts(),
    graphId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValueRollup = defineObject({
  apiName: "ValueRollup",
  displayName: "Value Rollup",
  pluralDisplayName: "Value Rollups",
  description: "An aggregation that rolls economic value (not merely cost) upward through a bill-of-materials or resource hierarchy.",
  primaryKeyPropertyApiName: "rollupId",
  titlePropertyApiName: "rollupId",
  implementsInterfaces: interfaceMapping,
  properties: {
    rollupId: str(),
    rolledValue: dbl(),
    depth: int(),
    includesCost: bool(),
    computedAt: ts(),
    graphId: str(),
    equationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrackTrace = defineObject({
  apiName: "TrackTrace",
  displayName: "Track and Trace",
  pluralDisplayName: "Track and Traces",
  description: "Resource lineage tracking that extends artefact lineage to full resource provenance across the value network.",
  primaryKeyPropertyApiName: "traceId",
  titlePropertyApiName: "traceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    traceId: str(),
    sourceResource: str(),
    targetResource: str(),
    hopCount: int(),
    tracedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCashFlow = defineObject({
  apiName: "CashFlow",
  displayName: "Cash Flow",
  pluralDisplayName: "Cash Flows",
  description: "A temporal representation of monetary flows through the value network, used for economic evidence and backfill operations.",
  primaryKeyPropertyApiName: "cashFlowId",
  titlePropertyApiName: "cashFlowId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cashFlowId: str(),
    amount: dbl(),
    direction: str(),
    isSettled: bool(),
    occurredAt: ts(),
    traceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGraphContainsNode = defineLink({
  apiName: "graphContainsNode",
  one: {
    object: objFlowGraph,
    metadata: {
      apiName: "criticalPaths",
      displayName: "criticalPaths",
      pluralDisplayName: "criticalPaths",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCriticalPath,
    metadata: {
      apiName: "containingGraph",
      displayName: "containingGraph",
      pluralDisplayName: "containingGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "graphId",
});

export const linkGraphFeedsEquation = defineLink({
  apiName: "graphFeedsEquation",
  one: {
    object: objFlowGraph,
    metadata: {
      apiName: "valueEquations",
      displayName: "valueEquations",
      pluralDisplayName: "valueEquations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValueEquation,
    metadata: {
      apiName: "sourceGraph",
      displayName: "sourceGraph",
      pluralDisplayName: "sourceGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "graphId",
});

export const linkRollupDerivesFromGraph = defineLink({
  apiName: "rollupDerivesFromGraph",
  one: {
    object: objFlowGraph,
    metadata: {
      apiName: "valueRollups",
      displayName: "valueRollups",
      pluralDisplayName: "valueRollups",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValueRollup,
    metadata: {
      apiName: "sourceGraph",
      displayName: "sourceGraph",
      pluralDisplayName: "sourceGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "graphId",
});

export const linkTraceFollowsCashFlow = defineLink({
  apiName: "traceFollowsCashFlow",
  one: {
    object: objTrackTrace,
    metadata: {
      apiName: "cashFlows",
      displayName: "cashFlows",
      pluralDisplayName: "cashFlows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCashFlow,
    metadata: {
      apiName: "tracedResource",
      displayName: "tracedResource",
      pluralDisplayName: "tracedResource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "traceId",
});

export const linkEquationInfluencesRollup = defineLink({
  apiName: "equationInfluencesRollup",
  one: {
    object: objValueEquation,
    metadata: {
      apiName: "valueRollups",
      displayName: "valueRollups",
      pluralDisplayName: "valueRollups",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValueRollup,
    metadata: {
      apiName: "contributingEquation",
      displayName: "contributingEquation",
      pluralDisplayName: "contributingEquation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "equationId",
});

export const actionBuildFlowGraph = defineCreateObjectAction({
  objectType: objFlowGraph,
  apiName: "build-flow-graph",
  displayName: "Build Flow Graph",
  description: "Constructs a new directed flow graph from nodes and links, refusing cyclic recipes.",
  status: "active",
  parameterConfiguration: {
    graphId: reqStr(),
    nodeCount: reqInt(),
    linkCount: reqInt(),
    isAcyclic: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeCriticalPath = defineCreateObjectAction({
  objectType: objCriticalPath,
  apiName: "compute-critical-path",
  displayName: "Compute Critical Path",
  description: "Schedules the longest path through a process network to determine minimum duration.",
  status: "active",
  parameterConfiguration: {
    pathId: reqStr(),
    totalDuration: reqDbl(),
    activityCount: reqInt(),
    hasSlack: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateValueEquation = defineCreateObjectAction({
  objectType: objValueEquation,
  apiName: "evaluate-value-equation",
  displayName: "Evaluate Value Equation",
  description: "Evaluates a value equation over the flow graph to recognise economic contribution.",
  status: "active",
  parameterConfiguration: {
    equationId: reqStr(),
    expression: reqStr(),
    resultValue: reqDbl(),
    contributionWeight: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteValueRollup = defineCreateObjectAction({
  objectType: objValueRollup,
  apiName: "execute-value-rollup",
  displayName: "Execute Value Rollup",
  description: "Aggregates economic value upward through a resource hierarchy, extending beyond cost-only rollup.",
  status: "active",
  parameterConfiguration: {
    rollupId: reqStr(),
    rolledValue: reqDbl(),
    depth: reqInt(),
    includesCost: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveTrackTrace = defineCreateObjectAction({
  objectType: objTrackTrace,
  apiName: "resolve-track-trace",
  displayName: "Resolve Track and Trace",
  description: "Resolves resource lineage across the value network, extending artefact lineage to full provenance.",
  status: "active",
  parameterConfiguration: {
    traceId: reqStr(),
    sourceResource: reqStr(),
    targetResource: reqStr(),
    hopCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCashFlow = defineCreateObjectAction({
  objectType: objCashFlow,
  apiName: "record-cash-flow",
  displayName: "Record Cash Flow",
  description: "Records a monetary flow event in the value network for economic evidence and backfill.",
  status: "active",
  parameterConfiguration: {
    cashFlowId: reqStr(),
    amount: reqDbl(),
    direction: reqStr(),
    isSettled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
