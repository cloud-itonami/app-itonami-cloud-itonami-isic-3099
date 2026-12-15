import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleStationMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastMaintenanceAt: {
      displayName: 'LastMaintenanceAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    maintenanceIntervalDays: {
      displayName: 'MaintenanceIntervalDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    stationId: {
      displayName: 'StationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stationName: {
      displayName: 'StationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Update an assembly line station's maintenance schedule by setting the next maintenance interval and recording the last maintenance timestamp.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational: ActionParam.PrimitiveType<'boolean'>;

    readonly lastMaintenanceAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly maintenanceIntervalDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly stationId: ActionParam.PrimitiveType<'string'>;

    readonly stationName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update an assembly line station's maintenance schedule by setting the next maintenance interval and recording the last maintenance timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleStationMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleStationMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update an assembly line station's maintenance schedule by setting the next maintenance interval and recording the last maintenance timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOperational
 * @param {ActionParam.PrimitiveType<"timestamp">} lastMaintenanceAt
 * @param {ActionParam.PrimitiveType<"integer">} [maintenanceIntervalDays]
 * @param {ActionParam.PrimitiveType<"string">} stationId
 * @param {ActionParam.PrimitiveType<"string">} stationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleStationMaintenance extends ActionDefinition<scheduleStationMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleStationMaintenance';
    description: "Update an assembly line station's maintenance schedule by setting the next maintenance interval and recording the last maintenance timestamp.";
    displayName: 'Schedule Station Maintenance';
    modifiedEntities: {
      AssemblyLineStation: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleStationMaintenance.ParamsDefinition;
    rid: 'ri.action.schedule-station-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-station-maintenance';

    signatures: scheduleStationMaintenance.Signatures;
  };
  apiName: 'scheduleStationMaintenance';
  type: 'action';
  unsanitizedApiName: 'schedule-station-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleStationMaintenance: scheduleStationMaintenance = {
  apiName: 'scheduleStationMaintenance',
  type: 'action',
  unsanitizedApiName: 'schedule-station-maintenance',
  osdkMetadata: $osdkMetadata,
};
