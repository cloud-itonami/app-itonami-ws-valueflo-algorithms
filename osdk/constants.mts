export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ws-valueflo-algorithms" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ws-valueflo-algorithms-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.valuefloalgorithms" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWsValuefloAlgorithms" as const;
export const ONTOLOGY_DISPLAY_NAME = "Valueflows Network Algorithms" as const;
export const ONTOLOGY_SUMMARY = "Ontology for directed-graph value-flow algorithms including critical path, value rollup, dependent demand, track-and-trace, and cash flow analysis over economic resource networks." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/valueflo-algorithms-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FlowGraph": "graphId",
  "ValueEquation": "equationId",
  "CriticalPath": "pathId",
  "ValueRollup": "rollupId",
  "TrackTrace": "traceId",
  "CashFlow": "cashFlowId"
} as const;
export const ACTION_BINDINGS = {
  "build-flow-graph": {
    "objectType": "FlowGraph",
    "primaryKey": "graphId"
  },
  "compute-critical-path": {
    "objectType": "CriticalPath",
    "primaryKey": "pathId"
  },
  "evaluate-value-equation": {
    "objectType": "ValueEquation",
    "primaryKey": "equationId"
  },
  "execute-value-rollup": {
    "objectType": "ValueRollup",
    "primaryKey": "rollupId"
  },
  "resolve-track-trace": {
    "objectType": "TrackTrace",
    "primaryKey": "traceId"
  },
  "record-cash-flow": {
    "objectType": "CashFlow",
    "primaryKey": "cashFlowId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
