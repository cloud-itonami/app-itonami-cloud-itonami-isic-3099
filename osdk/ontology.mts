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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3099 under ADR-2608130100 and ADR-0093.",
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

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A logged batch of other-transport-equipment units produced on the chassis/axle/wheel/body assembly line, carrying product-category, weight-capacity, quantity, and assembly-defect-r",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productCategory: str(),
    weightCapacityKg: dbl(),
    quantityProduced: int(),
    assemblyDefectRate: dbl(),
    batchOpenedAt: ts(),
    batchClosedAt: ts(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssemblyLineStation = defineObject({
  apiName: "AssemblyLineStation",
  displayName: "Assembly Line Station",
  pluralDisplayName: "Assembly Line Stations",
  description: "A physical station on the chassis/axle/wheel/body assembly line, tracked for maintenance scheduling and operational status.",
  primaryKeyPropertyApiName: "stationId",
  titlePropertyApiName: "stationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stationId: str(),
    stationName: str(),
    lastMaintenanceAt: ts(),
    isOperational: bool(),
    maintenanceIntervalDays: int(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety issue related to load-safety, road-user-safety, or worker-safety within the plant or in shipped equipment.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernType: str(),
    severityLevel: int(),
    description: str(),
    flaggedAt: ts(),
    isResolved: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "An outbound shipment coordination record linking produced equipment batches to destination and logistics details.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    destinationRegion: str(),
    totalUnitsShipped: int(),
    shippingMethod: str(),
    dispatchedAt: ts(),
    isDelivered: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceEvent = defineObject({
  apiName: "MaintenanceEvent",
  displayName: "Maintenance Event",
  pluralDisplayName: "Maintenance Events",
  description: "A logged maintenance event on an assembly line station, recording the type of work performed and the technician responsible.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    eventDescription: str(),
    technicianName: str(),
    performedAt: ts(),
    durationMinutes: int(),
    stationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit record in the governor's immutable ledger, capturing state transitions and decisions made by the plant operations advisor.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionTaken: str(),
    governorVerdict: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProducedAtStation = defineLink({
  apiName: "batchProducedAtStation",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "stationsUsed",
      displayName: "stationsUsed",
      pluralDisplayName: "stationsUsed",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyLineStation,
    metadata: {
      apiName: "batchesProduced",
      displayName: "batchesProduced",
      pluralDisplayName: "batchesProduced",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkStationMaintainedByEvent = defineLink({
  apiName: "stationMaintainedByEvent",
  one: {
    object: objAssemblyLineStation,
    metadata: {
      apiName: "maintenanceEvents",
      displayName: "maintenanceEvents",
      pluralDisplayName: "maintenanceEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceEvent,
    metadata: {
      apiName: "stationsMaintained",
      displayName: "stationsMaintained",
      pluralDisplayName: "stationsMaintained",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stationId",
});

export const linkBatchLinkedToSafetyConcern = defineLink({
  apiName: "batchLinkedToSafetyConcern",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "sourceBatches",
      displayName: "sourceBatches",
      pluralDisplayName: "sourceBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchShippedInOrder = defineLink({
  apiName: "batchShippedInOrder",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "shipmentOrders",
      displayName: "shipmentOrders",
      pluralDisplayName: "shipmentOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "sourceBatches",
      displayName: "sourceBatches",
      pluralDisplayName: "sourceBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkLedgerEntryForBatch = defineLink({
  apiName: "ledgerEntryForBatch",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Create a new production batch record with product-category, weight-capacity, quantity, and assembly-defect-rate data for the ISIC 3099 assembly line.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productCategory: reqStr(),
    weightCapacityKg: reqDbl(),
    quantityProduced: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleStationMaintenance = defineCreateObjectAction({
  objectType: objAssemblyLineStation,
  apiName: "schedule-station-maintenance",
  displayName: "Schedule Station Maintenance",
  description: "Update an assembly line station's maintenance schedule by setting the next maintenance interval and recording the last maintenance timestamp.",
  status: "active",
  parameterConfiguration: {
    stationId: reqStr(),
    stationName: reqStr(),
    lastMaintenanceAt: reqTs(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Create a new safety concern record with type classification, severity level, and description for load-safety, road-user-safety, or worker-safety issues.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipmentOrder = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "dispatch-shipment-order",
  displayName: "Dispatch Shipment Order",
  description: "Create and dispatch an outbound shipment order linking produced equipment batches to a destination region and logistics method.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    destinationRegion: reqStr(),
    totalUnitsShipped: reqInt(),
    shippingMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the governor's audit ledger, recording a state transition, decision, or governor verdict.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionTaken: reqStr(),
    governorVerdict: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
