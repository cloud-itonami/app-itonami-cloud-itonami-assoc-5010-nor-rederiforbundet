export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-5010-nor-rederiforbundet" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-50-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.norwegianshipownersassociationrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc5010NorRe" as const;
export const ONTOLOGY_DISPLAY_NAME = "Norges Rederiforbund Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Norwegian Shipowners' Association (Norges Rederiforbund) industry rule and compliance history catalog aligned to ISIC 5010 sea and coastal water transport." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/norwegian-shipowners-association-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssociationEntity": "entityId",
  "IndustryRule": "ruleId",
  "MemberOrganization": "memberId",
  "ComplianceFact": "factId",
  "RegulatoryHistoryEntry": "historyId",
  "AuditLedgerRecord": "ledgerId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "record-compliance-audit": {
    "objectType": "ComplianceFact",
    "primaryKey": "factId"
  },
  "amend-existing-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "update-member-status": {
    "objectType": "MemberOrganization",
    "primaryKey": "memberId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerRecord",
    "primaryKey": "ledgerId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
