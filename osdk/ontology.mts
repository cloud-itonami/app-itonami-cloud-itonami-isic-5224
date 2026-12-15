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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5224 under ADR-2608130100 and ADR-0093.",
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

export const objTerminalSafetyScope = defineObject({
  apiName: "TerminalSafetyScope",
  displayName: "Terminal Safety Scope",
  pluralDisplayName: "Terminal Safety Scopes",
  description: "A certified safety scope governing which cargo types, weight limits, and handling procedures are permitted at a specific terminal zone.",
  primaryKeyPropertyApiName: "scopeId",
  titlePropertyApiName: "scopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scopeId: str(),
    zoneCode: str(),
    certificationLevel: str(),
    maxWeightTonnes: dbl(),
    hazmatPermitted: bool(),
    issuedAt: ts(),
    revokedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGantryCraneOperation = defineObject({
  apiName: "GantryCraneOperation",
  displayName: "Gantry Crane Operation",
  pluralDisplayName: "Gantry Crane Operations",
  description: "A robotics-assisted gantry-crane loading or unloading operation at a terminal, tracking equipment state, operator assignment, and phase progression.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    craneId: str(),
    operatorBadgeId: str(),
    phase: str(),
    loadWeightTonnes: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    scopeId: str(),
    bookingId: str(),
    equipmentId: str(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsignmentBooking = defineObject({
  apiName: "ConsignmentBooking",
  displayName: "Consignment Booking",
  pluralDisplayName: "Consignment Bookings",
  description: "A booking record for cargo consignment at a terminal, linking shipper, consignee, and scheduled handling window.",
  primaryKeyPropertyApiName: "bookingId",
  titlePropertyApiName: "bookingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bookingId: str(),
    shipperCode: str(),
    consigneeCode: str(),
    cargoDescription: str(),
    scheduledWindowStart: ts(),
    scheduledWindowEnd: ts(),
    reconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoadSafetyViolation = defineObject({
  apiName: "LoadSafetyViolation",
  displayName: "Load Safety Violation",
  pluralDisplayName: "Load Safety Violations",
  description: "A flagged safety concern arising from weight-limit exceedance, hazmat segregation failure, or securing deficiency during cargo handling.",
  primaryKeyPropertyApiName: "violationId",
  titlePropertyApiName: "violationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    violationId: str(),
    severity: str(),
    violationType: str(),
    detectedAt: ts(),
    resolvedAt: ts(),
    governorAcknowledged: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHandlingEquipmentRegistry = defineObject({
  apiName: "HandlingEquipmentRegistry",
  displayName: "Handling Equipment Registry",
  pluralDisplayName: "Handling Equipment Registrys",
  description: "A registry entry for terminal handling equipment (reach-stackers, forklifts, gantry cranes) tracking maintenance status and certification.",
  primaryKeyPropertyApiName: "equipmentId",
  titlePropertyApiName: "equipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equipmentId: str(),
    equipmentType: str(),
    lastMaintenanceAt: ts(),
    nextInspectionDue: ts(),
    operational: bool(),
    certificationExpiry: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorIdentityRecord = defineObject({
  apiName: "OperatorIdentityRecord",
  displayName: "Operator Identity Record",
  pluralDisplayName: "Operator Identity Records",
  description: "An identity record for a qualified cargo-handling operator, tracking certification status and scope authorizations.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    badgeId: str(),
    certificationTier: str(),
    authorizedScopeCount: int(),
    lastVerifiedAt: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScopeGovernsOperation = defineLink({
  apiName: "scopeGovernsOperation",
  one: {
    object: objTerminalSafetyScope,
    metadata: {
      apiName: "governedOperations",
      displayName: "governedOperations",
      pluralDisplayName: "governedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGantryCraneOperation,
    metadata: {
      apiName: "governingScope",
      displayName: "governingScope",
      pluralDisplayName: "governingScope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scopeId",
});

export const linkBookingTriggersOperation = defineLink({
  apiName: "bookingTriggersOperation",
  one: {
    object: objConsignmentBooking,
    metadata: {
      apiName: "triggeredOperations",
      displayName: "triggeredOperations",
      pluralDisplayName: "triggeredOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGantryCraneOperation,
    metadata: {
      apiName: "originatingBooking",
      displayName: "originatingBooking",
      pluralDisplayName: "originatingBooking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bookingId",
});

export const linkOperationYieldsViolation = defineLink({
  apiName: "operationYieldsViolation",
  one: {
    object: objGantryCraneOperation,
    metadata: {
      apiName: "resultingViolations",
      displayName: "resultingViolations",
      pluralDisplayName: "resultingViolations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoadSafetyViolation,
    metadata: {
      apiName: "sourceOperation",
      displayName: "sourceOperation",
      pluralDisplayName: "sourceOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkEquipmentUsedInOperation = defineLink({
  apiName: "equipmentUsedInOperation",
  one: {
    object: objHandlingEquipmentRegistry,
    metadata: {
      apiName: "usedInOperations",
      displayName: "usedInOperations",
      pluralDisplayName: "usedInOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGantryCraneOperation,
    metadata: {
      apiName: "equipmentRecord",
      displayName: "equipmentRecord",
      pluralDisplayName: "equipmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "equipmentId",
});

export const linkOperatorAssignedToOperation = defineLink({
  apiName: "operatorAssignedToOperation",
  one: {
    object: objOperatorIdentityRecord,
    metadata: {
      apiName: "assignedOperations",
      displayName: "assignedOperations",
      pluralDisplayName: "assignedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGantryCraneOperation,
    metadata: {
      apiName: "operatorRecord",
      displayName: "operatorRecord",
      pluralDisplayName: "operatorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionIssueSafetyScope = defineCreateObjectAction({
  objectType: objTerminalSafetyScope,
  apiName: "issue-safety-scope",
  displayName: "Issue Safety Scope",
  description: "Issue a new terminal safety scope for a designated zone, setting weight limits, hazmat permissions, and certification level.",
  status: "active",
  parameterConfiguration: {
    scopeId: reqStr(),
    zoneCode: reqStr(),
    certificationLevel: reqStr(),
    maxWeightTonnes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagLoadSafetyViolation = defineCreateObjectAction({
  objectType: objLoadSafetyViolation,
  apiName: "flag-load-safety-violation",
  displayName: "Flag Load Safety Violation",
  description: "Create a safety violation record when weight-limit exceedance, hazmat segregation failure, or securing deficiency is detected during handling.",
  status: "active",
  parameterConfiguration: {
    violationId: reqStr(),
    severity: reqStr(),
    violationType: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileConsignmentBooking = defineCreateObjectAction({
  objectType: objConsignmentBooking,
  apiName: "reconcile-consignment-booking",
  displayName: "Reconcile Consignment Booking",
  description: "Mark a consignment booking as reconciled after cargo has been loaded or unloaded and manifest verified.",
  status: "active",
  parameterConfiguration: {
    bookingId: reqStr(),
    shipperCode: reqStr(),
    consigneeCode: reqStr(),
    cargoDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objHandlingEquipmentRegistry,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Update the maintenance schedule for a handling equipment entry, recording last maintenance and setting next inspection due date.",
  status: "active",
  parameterConfiguration: {
    equipmentId: reqStr(),
    equipmentType: reqStr(),
    lastMaintenanceAt: reqTs(),
    nextInspectionDue: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOperatorIdentity = defineCreateObjectAction({
  objectType: objOperatorIdentityRecord,
  apiName: "verify-operator-identity",
  displayName: "Verify Operator Identity",
  description: "Re-verify a qualified operator's identity and certification status, updating the last verification timestamp.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    badgeId: reqStr(),
    certificationTier: reqStr(),
    authorizedScopeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
