import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagLoadSafetyViolation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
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
    governorAcknowledged: {
      displayName: 'GovernorAcknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severity: {
      displayName: 'Severity';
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
    violationId: {
      displayName: 'ViolationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    violationType: {
      displayName: 'ViolationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a safety violation record when weight-limit exceedance, hazmat segregation failure, or securing deficiency is detected during handling.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorAcknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationId: ActionParam.PrimitiveType<'string'>;

    readonly violationType: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a safety violation record when weight-limit exceedance, hazmat segregation failure, or securing deficiency is detected during handling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagLoadSafetyViolation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagLoadSafetyViolation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a safety violation record when weight-limit exceedance, hazmat segregation failure, or securing deficiency is detected during handling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorAcknowledged]
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedAt]
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} violationId
 * @param {ActionParam.PrimitiveType<"string">} violationType
 */
export interface flagLoadSafetyViolation extends ActionDefinition<flagLoadSafetyViolation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagLoadSafetyViolation';
    description: 'Create a safety violation record when weight-limit exceedance, hazmat segregation failure, or securing deficiency is detected during handling.';
    displayName: 'Flag Load Safety Violation';
    modifiedEntities: {
      LoadSafetyViolation: {
        created: true;
        modified: false;
      };
    };
    parameters: flagLoadSafetyViolation.ParamsDefinition;
    rid: 'ri.action.flag-load-safety-violation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-load-safety-violation';

    signatures: flagLoadSafetyViolation.Signatures;
  };
  apiName: 'flagLoadSafetyViolation';
  type: 'action';
  unsanitizedApiName: 'flag-load-safety-violation';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagLoadSafetyViolation: flagLoadSafetyViolation = {
  apiName: 'flagLoadSafetyViolation',
  type: 'action',
  unsanitizedApiName: 'flag-load-safety-violation',
  osdkMetadata: $osdkMetadata,
};
