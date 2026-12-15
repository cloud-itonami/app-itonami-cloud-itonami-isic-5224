export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5224" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-522-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitycargohandling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5224" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Cargo Handling Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 5224 cargo-handling services covering terminal safety scopes, robotics-assisted gantry-crane operations, consignment booking, and load-safety governance at ports, airports, and" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-cargo-handling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TerminalSafetyScope": "scopeId",
  "GantryCraneOperation": "operationId",
  "ConsignmentBooking": "bookingId",
  "LoadSafetyViolation": "violationId",
  "HandlingEquipmentRegistry": "equipmentId",
  "OperatorIdentityRecord": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "issue-safety-scope": {
    "objectType": "TerminalSafetyScope",
    "primaryKey": "scopeId"
  },
  "flag-load-safety-violation": {
    "objectType": "LoadSafetyViolation",
    "primaryKey": "violationId"
  },
  "reconcile-consignment-booking": {
    "objectType": "ConsignmentBooking",
    "primaryKey": "bookingId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "HandlingEquipmentRegistry",
    "primaryKey": "equipmentId"
  },
  "verify-operator-identity": {
    "objectType": "OperatorIdentityRecord",
    "primaryKey": "operatorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
