import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
import type { MaintenanceEvent } from './MaintenanceEvent.js';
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

export namespace AssemblyLineStation {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOperational'
    | 'lastMaintenanceAt'
    | 'maintenanceIntervalDays'
    | 'stationId'
    | 'stationName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly batchesProduced: $SingleLinkAccessor<ProductionBatch>;
    readonly maintenanceEvents: MaintenanceEvent.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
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
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMaintenanceAt'
     */
    readonly lastMaintenanceAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceIntervalDays'
     */
    readonly maintenanceIntervalDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StationId'
     */
    readonly stationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StationName'
     */
    readonly stationName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AssemblyLineStation, AssemblyLineStation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssemblyLineStation.Props = keyof AssemblyLineStation.Props,
  > = $Osdk.Instance<AssemblyLineStation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssemblyLineStation.Props = keyof AssemblyLineStation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AssemblyLineStation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AssemblyLineStation';
  primaryKeyApiName: 'stationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AssemblyLineStation.ObjectSet;
    props: AssemblyLineStation.Props;
    linksType: AssemblyLineStation.Links;
    strictProps: AssemblyLineStation.StrictProps;
    requiredProps: 'stationId';
    apiName: 'AssemblyLineStation';
    description: 'A physical station on the chassis/axle/wheel/body assembly line, tracked for maintenance scheduling and operational status.';
    displayName: 'Assembly Line Station';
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
      batchesProduced: $ObjectMetadata.Link<ProductionBatch, false>;
      maintenanceEvents: $ObjectMetadata.Link<MaintenanceEvent, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMaintenanceAt'
       */
      lastMaintenanceAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceIntervalDays'
       */
      maintenanceIntervalDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StationId'
       */
      stationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StationName'
       */
      stationName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AssemblyLineStation';
    status: 'ACTIVE';
    titleProperty: 'stationId';
    type: 'object';
    visibility: undefined;
  };
}

export const AssemblyLineStation = {
  type: 'object',
  apiName: 'AssemblyLineStation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AssemblyLineStation',
  },
} satisfies AssemblyLineStation & { internalDoNotUseMetadata: { rid: string } } as AssemblyLineStation;
