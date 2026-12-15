import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileConsignmentBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingId: {
      displayName: 'BookingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cargoDescription: {
      displayName: 'CargoDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consigneeCode: {
      displayName: 'ConsigneeCode';
      multiplicity: false;
      nullable: false;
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
    reconciled: {
      displayName: 'Reconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledWindowEnd: {
      displayName: 'ScheduledWindowEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledWindowStart: {
      displayName: 'ScheduledWindowStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shipperCode: {
      displayName: 'ShipperCode';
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
   * Mark a consignment booking as reconciled after cargo has been loaded or unloaded and manifest verified.
   */
  export interface Params {
    readonly bookingId: ActionParam.PrimitiveType<'string'>;

    readonly cargoDescription: ActionParam.PrimitiveType<'string'>;

    readonly consigneeCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledWindowEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledWindowStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shipperCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a consignment booking as reconciled after cargo has been loaded or unloaded and manifest verified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileConsignmentBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileConsignmentBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a consignment booking as reconciled after cargo has been loaded or unloaded and manifest verified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bookingId
 * @param {ActionParam.PrimitiveType<"string">} cargoDescription
 * @param {ActionParam.PrimitiveType<"string">} consigneeCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [reconciled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledWindowEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledWindowStart]
 * @param {ActionParam.PrimitiveType<"string">} shipperCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileConsignmentBooking extends ActionDefinition<reconcileConsignmentBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileConsignmentBooking';
    description: 'Mark a consignment booking as reconciled after cargo has been loaded or unloaded and manifest verified.';
    displayName: 'Reconcile Consignment Booking';
    modifiedEntities: {
      ConsignmentBooking: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileConsignmentBooking.ParamsDefinition;
    rid: 'ri.action.reconcile-consignment-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-consignment-booking';

    signatures: reconcileConsignmentBooking.Signatures;
  };
  apiName: 'reconcileConsignmentBooking';
  type: 'action';
  unsanitizedApiName: 'reconcile-consignment-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileConsignmentBooking: reconcileConsignmentBooking = {
  apiName: 'reconcileConsignmentBooking',
  type: 'action',
  unsanitizedApiName: 'reconcile-consignment-booking',
  osdkMetadata: $osdkMetadata,
};
