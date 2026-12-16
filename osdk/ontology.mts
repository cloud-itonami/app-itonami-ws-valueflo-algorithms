import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFlowGraph = defineObject({
  apiName: "FlowGraph",
  displayName: "Flow Graph",
  pluralDisplayName: "Flow Graphs",
  description: "A directed graph composed of nodes and links that serves as the shared substrate for all value-flow algorithms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphName: str(),
    nodeCount: int(),
    linkCount: int(),
    isCyclic: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCriticalPath = defineObject({
  apiName: "CriticalPath",
  displayName: "Critical Path",
  pluralDisplayName: "Critical Paths",
  description: "The longest path through a process network, identifying the sequence of tasks that determines minimum project duration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pathLength: int(),
    totalDuration: dbl(),
    earliestStart: ts(),
    latestFinish: ts(),
    isScheduleCritical: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValueRollup = defineObject({
  apiName: "ValueRollup",
  displayName: "Value Rollup",
  pluralDisplayName: "Value Rollups",
  description: "Aggregated value computation that rolls value contributions across the flow graph, extending beyond cost-only rollup.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalValue: dbl(),
    costComponent: dbl(),
    valueComponent: dbl(),
    rollupDepth: int(),
    computedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValueEquation = defineObject({
  apiName: "ValueEquation",
  displayName: "Value Equation",
  pluralDisplayName: "Value Equations",
  description: "A mathematical equation expressing the value of a contribution within the value network, recognising contribution by equation rather than by credit mechanism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equationExpression: str(),
    resultValue: dbl(),
    isSatisfied: bool(),
    tolerance: dbl(),
    evaluatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrackTrace = defineObject({
  apiName: "TrackTrace",
  displayName: "Track Trace",
  pluralDisplayName: "Track Traces",
  description: "A traceable record of value movement through the flow graph, enabling end-to-end provenance from origin to destination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originNodeId: str(),
    destinationNodeId: str(),
    traceDepth: int(),
    isComplete: bool(),
    tracedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCashFlow = defineObject({
  apiName: "CashFlow",
  displayName: "Cash Flow",
  pluralDisplayName: "Cash Flows",
  description: "A monetary flow record within the value network, capturing cash movement between nodes with temporal ordering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    amount: dbl(),
    currencyCode: str(),
    flowDirection: str(),
    sourceNodeId: str(),
    settledAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsNode = defineLink({
  apiName: "containsNode",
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
  manyForeignKeyProperty: "entityId",
});

export const linkRollsUpTo = defineLink({
  apiName: "rollsUpTo",
  one: {
    object: objValueRollup,
    metadata: {
      apiName: "sourceGraphs",
      displayName: "sourceGraphs",
      pluralDisplayName: "sourceGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowGraph,
    metadata: {
      apiName: "rollupRecords",
      displayName: "rollupRecords",
      pluralDisplayName: "rollupRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvaluatesEquation = defineLink({
  apiName: "evaluatesEquation",
  one: {
    object: objValueEquation,
    metadata: {
      apiName: "sourceGraphs",
      displayName: "sourceGraphs",
      pluralDisplayName: "sourceGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowGraph,
    metadata: {
      apiName: "equationRecords",
      displayName: "equationRecords",
      pluralDisplayName: "equationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracesFrom = defineLink({
  apiName: "tracesFrom",
  one: {
    object: objTrackTrace,
    metadata: {
      apiName: "sourceGraphs",
      displayName: "sourceGraphs",
      pluralDisplayName: "sourceGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowGraph,
    metadata: {
      apiName: "traceRecords",
      displayName: "traceRecords",
      pluralDisplayName: "traceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlesCashFlow = defineLink({
  apiName: "settlesCashFlow",
  one: {
    object: objCashFlow,
    metadata: {
      apiName: "sourceGraphs",
      displayName: "sourceGraphs",
      pluralDisplayName: "sourceGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowGraph,
    metadata: {
      apiName: "cashFlowRecords",
      displayName: "cashFlowRecords",
      pluralDisplayName: "cashFlowRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "valuefloAlgorithmsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "valuefloAlgorithmsGovernedRecords",
      displayName: "valuefloAlgorithmsGovernedRecords",
      pluralDisplayName: "valuefloAlgorithmsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowGraph,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "valuefloAlgorithmsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "valuefloAlgorithmsDomainItems",
      displayName: "valuefloAlgorithmsDomainItems",
      pluralDisplayName: "valuefloAlgorithmsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowGraph,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionBuildFlowGraph = defineCreateObjectAction({
  objectType: objFlowGraph,
  apiName: "build-flow-graph",
  displayName: "Build Flow Graph",
  description: "Constructs a directed flow graph from node and link definitions, refusing cyclic configurations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphName: reqStr(),
    nodeCount: reqInt(),
    linkCount: reqInt(),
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
  description: "Schedules a process network and identifies the critical path through the flow graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pathLength: reqInt(),
    totalDuration: reqDbl(),
    earliestStart: reqTs(),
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
  description: "Evaluates a value equation against the flow graph to determine contribution value.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equationExpression: reqStr(),
    resultValue: reqDbl(),
    isSatisfied: reqBool(),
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
  description: "Rolls value contributions across the flow graph beyond cost-only aggregation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalValue: reqDbl(),
    costComponent: reqDbl(),
    valueComponent: reqDbl(),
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
  description: "Records a monetary cash flow event within the value network graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    amount: reqDbl(),
    currencyCode: reqStr(),
    flowDirection: reqStr(),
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
  displayName: "Resolve Track Trace",
  description: "Resolves a track trace through the flow graph from origin to destination node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originNodeId: reqStr(),
    destinationNodeId: reqStr(),
    traceDepth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
