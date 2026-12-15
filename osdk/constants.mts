export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3099" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-309-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.othertransportequipmentplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3099" as const;
export const ONTOLOGY_DISPLAY_NAME = "Other Transport Equipment Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 3099 residual-class plant operations: production-batch logging, assembly-line maintenance, safety-concern flagging, and outbound shipment coordination for animal-drawn and hand-prope" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/other-transport-equipment-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "AssemblyLineStation": "stationId",
  "SafetyConcern": "concernId",
  "ShipmentOrder": "orderId",
  "MaintenanceEvent": "eventId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-station-maintenance": {
    "objectType": "AssemblyLineStation",
    "primaryKey": "stationId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "orderId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
