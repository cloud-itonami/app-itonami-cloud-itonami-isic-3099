import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logProductionBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assemblyDefectRate: {
      displayName: 'AssemblyDefectRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    batchClosedAt: {
      displayName: 'BatchClosedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchOpenedAt: {
      displayName: 'BatchOpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    productCategory: {
      displayName: 'ProductCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityProduced: {
      displayName: 'QuantityProduced';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    weightCapacityKg: {
      displayName: 'WeightCapacityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Create a new production batch record with product-category, weight-capacity, quantity, and assembly-defect-rate data for the ISIC 3099 assembly line.
   */
  export interface Params {
    readonly assemblyDefectRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly batchClosedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly batchOpenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly productCategory: ActionParam.PrimitiveType<'string'>;

    readonly quantityProduced: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightCapacityKg: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new production batch record with product-category, weight-capacity, quantity, and assembly-defect-rate data for the ISIC 3099 assembly line.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logProductionBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logProductionBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new production batch record with product-category, weight-capacity, quantity, and assembly-defect-rate data for the ISIC 3099 assembly line.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [assemblyDefectRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [batchClosedAt]
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} [batchOpenedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} productCategory
 * @param {ActionParam.PrimitiveType<"integer">} quantityProduced
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} weightCapacityKg
 */
export interface logProductionBatch extends ActionDefinition<logProductionBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logProductionBatch';
    description: 'Create a new production batch record with product-category, weight-capacity, quantity, and assembly-defect-rate data for the ISIC 3099 assembly line.';
    displayName: 'Log Production Batch';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: logProductionBatch.ParamsDefinition;
    rid: 'ri.action.log-production-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-production-batch';

    signatures: logProductionBatch.Signatures;
  };
  apiName: 'logProductionBatch';
  type: 'action';
  unsanitizedApiName: 'log-production-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const logProductionBatch: logProductionBatch = {
  apiName: 'logProductionBatch',
  type: 'action',
  unsanitizedApiName: 'log-production-batch',
  osdkMetadata: $osdkMetadata,
};
