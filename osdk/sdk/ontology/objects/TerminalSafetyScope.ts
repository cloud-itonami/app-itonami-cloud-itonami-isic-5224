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

export namespace TerminalSafetyScope {
  export type PropertyKeys =
    | 'certificationLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hazmatPermitted'
    | 'issuedAt'
    | 'maxWeightTonnes'
    | 'revokedAt'
    | 'scopeId'
    | 'updatedAt'
    | 'validationDigest'
    | 'zoneCode';

  export interface Links {
    readonly governedOperations: GantryCraneOperation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CertificationLevel'
     */
    readonly certificationLevel: $PropType['string'] | undefined;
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
     *   display name: 'HazmatPermitted'
     */
    readonly hazmatPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxWeightTonnes'
     */
    readonly maxWeightTonnes: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevokedAt'
     */
    readonly revokedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeId'
     */
    readonly scopeId: $PropType['string'];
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
     *   display name: 'ZoneCode'
     */
    readonly zoneCode: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TerminalSafetyScope, TerminalSafetyScope.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TerminalSafetyScope.Props = keyof TerminalSafetyScope.Props,
  > = $Osdk.Instance<TerminalSafetyScope, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TerminalSafetyScope.Props = keyof TerminalSafetyScope.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TerminalSafetyScope extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TerminalSafetyScope';
  primaryKeyApiName: 'scopeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TerminalSafetyScope.ObjectSet;
    props: TerminalSafetyScope.Props;
    linksType: TerminalSafetyScope.Links;
    strictProps: TerminalSafetyScope.StrictProps;
    requiredProps: 'scopeId';
    apiName: 'TerminalSafetyScope';
    description: 'A certified safety scope governing which cargo types, weight limits, and handling procedures are permitted at a specific terminal zone.';
    displayName: 'Terminal Safety Scope';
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
      governedOperations: $ObjectMetadata.Link<GantryCraneOperation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'scopeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CertificationLevel'
       */
      certificationLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HazmatPermitted'
       */
      hazmatPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxWeightTonnes'
       */
      maxWeightTonnes: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevokedAt'
       */
      revokedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeId'
       */
      scopeId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'ZoneCode'
       */
      zoneCode: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TerminalSafetyScope';
    status: 'ACTIVE';
    titleProperty: 'scopeId';
    type: 'object';
    visibility: undefined;
  };
}

export const TerminalSafetyScope = {
  type: 'object',
  apiName: 'TerminalSafetyScope',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'scopeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TerminalSafetyScope',
  },
} satisfies TerminalSafetyScope & { internalDoNotUseMetadata: { rid: string } } as TerminalSafetyScope;
