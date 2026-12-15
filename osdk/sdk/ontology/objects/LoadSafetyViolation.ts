import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GantryCraneOperation } from './GantryCraneOperation.js';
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

export namespace LoadSafetyViolation {
  export type PropertyKeys =
    | 'createdAt'
    | 'detectedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorAcknowledged'
    | 'operationId'
    | 'resolvedAt'
    | 'severity'
    | 'updatedAt'
    | 'validationDigest'
    | 'violationId'
    | 'violationType';

  export interface Links {
    readonly sourceOperation: $SingleLinkAccessor<GantryCraneOperation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectedAt'
     */
    readonly detectedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernorAcknowledged'
     */
    readonly governorAcknowledged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolvedAt'
     */
    readonly resolvedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Severity'
     */
    readonly severity: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'ViolationId'
     */
    readonly violationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ViolationType'
     */
    readonly violationType: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LoadSafetyViolation, LoadSafetyViolation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LoadSafetyViolation.Props = keyof LoadSafetyViolation.Props,
  > = $Osdk.Instance<LoadSafetyViolation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LoadSafetyViolation.Props = keyof LoadSafetyViolation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LoadSafetyViolation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LoadSafetyViolation';
  primaryKeyApiName: 'violationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LoadSafetyViolation.ObjectSet;
    props: LoadSafetyViolation.Props;
    linksType: LoadSafetyViolation.Links;
    strictProps: LoadSafetyViolation.StrictProps;
    requiredProps: 'violationId';
    apiName: 'LoadSafetyViolation';
    description: 'A flagged safety concern arising from weight-limit exceedance, hazmat segregation failure, or securing deficiency during cargo handling.';
    displayName: 'Load Safety Violation';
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
      sourceOperation: $ObjectMetadata.Link<GantryCraneOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'violationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectedAt'
       */
      detectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernorAcknowledged'
       */
      governorAcknowledged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolvedAt'
       */
      resolvedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Severity'
       */
      severity: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ViolationId'
       */
      violationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ViolationType'
       */
      violationType: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LoadSafetyViolation';
    status: 'ACTIVE';
    titleProperty: 'violationId';
    type: 'object';
    visibility: undefined;
  };
}

export const LoadSafetyViolation = {
  type: 'object',
  apiName: 'LoadSafetyViolation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'violationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LoadSafetyViolation',
  },
} satisfies LoadSafetyViolation & { internalDoNotUseMetadata: { rid: string } } as LoadSafetyViolation;
