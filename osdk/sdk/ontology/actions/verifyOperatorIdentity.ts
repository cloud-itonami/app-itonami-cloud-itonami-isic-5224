import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyOperatorIdentity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    authorizedScopeCount: {
      displayName: 'AuthorizedScopeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    badgeId: {
      displayName: 'BadgeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationTier: {
      displayName: 'CertificationTier';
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
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operatorId: {
      displayName: 'OperatorId';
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
   * Re-verify a qualified operator's identity and certification status, updating the last verification timestamp.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly authorizedScopeCount: ActionParam.PrimitiveType<'integer'>;

    readonly badgeId: ActionParam.PrimitiveType<'string'>;

    readonly certificationTier: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verify a qualified operator's identity and certification status, updating the last verification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyOperatorIdentity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyOperatorIdentity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verify a qualified operator's identity and certification status, updating the last verification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"integer">} authorizedScopeCount
 * @param {ActionParam.PrimitiveType<"string">} badgeId
 * @param {ActionParam.PrimitiveType<"string">} certificationTier
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyOperatorIdentity extends ActionDefinition<verifyOperatorIdentity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyOperatorIdentity';
    description: "Re-verify a qualified operator's identity and certification status, updating the last verification timestamp.";
    displayName: 'Verify Operator Identity';
    modifiedEntities: {
      OperatorIdentityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyOperatorIdentity.ParamsDefinition;
    rid: 'ri.action.verify-operator-identity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-operator-identity';

    signatures: verifyOperatorIdentity.Signatures;
  };
  apiName: 'verifyOperatorIdentity';
  type: 'action';
  unsanitizedApiName: 'verify-operator-identity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyOperatorIdentity: verifyOperatorIdentity = {
  apiName: 'verifyOperatorIdentity',
  type: 'action',
  unsanitizedApiName: 'verify-operator-identity',
  osdkMetadata: $osdkMetadata,
};
