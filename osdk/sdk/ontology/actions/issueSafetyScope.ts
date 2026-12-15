import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueSafetyScope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationLevel: {
      displayName: 'CertificationLevel';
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
    hazmatPermitted: {
      displayName: 'HazmatPermitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxWeightTonnes: {
      displayName: 'MaxWeightTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scopeId: {
      displayName: 'ScopeId';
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
    zoneCode: {
      displayName: 'ZoneCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Issue a new terminal safety scope for a designated zone, setting weight limits, hazmat permissions, and certification level.
   */
  export interface Params {
    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazmatPermitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxWeightTonnes: ActionParam.PrimitiveType<'double'>;

    readonly revokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scopeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneCode: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a new terminal safety scope for a designated zone, setting weight limits, hazmat permissions, and certification level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueSafetyScope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueSafetyScope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a new terminal safety scope for a designated zone, setting weight limits, hazmat permissions, and certification level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hazmatPermitted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"double">} maxWeightTonnes
 * @param {ActionParam.PrimitiveType<"timestamp">} [revokedAt]
 * @param {ActionParam.PrimitiveType<"string">} scopeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} zoneCode
 */
export interface issueSafetyScope extends ActionDefinition<issueSafetyScope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueSafetyScope';
    description: 'Issue a new terminal safety scope for a designated zone, setting weight limits, hazmat permissions, and certification level.';
    displayName: 'Issue Safety Scope';
    modifiedEntities: {
      TerminalSafetyScope: {
        created: true;
        modified: false;
      };
    };
    parameters: issueSafetyScope.ParamsDefinition;
    rid: 'ri.action.issue-safety-scope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-safety-scope';

    signatures: issueSafetyScope.Signatures;
  };
  apiName: 'issueSafetyScope';
  type: 'action';
  unsanitizedApiName: 'issue-safety-scope';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueSafetyScope: issueSafetyScope = {
  apiName: 'issueSafetyScope',
  type: 'action',
  unsanitizedApiName: 'issue-safety-scope',
  osdkMetadata: $osdkMetadata,
};
