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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-5010-nor-rederiforbundet under ADR-2608130100 and ADR-0093.",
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

export const objAssociationEntity = defineObject({
  apiName: "AssociationEntity",
  displayName: "Association Entity",
  pluralDisplayName: "Association Entitys",
  description: "A governing industry association such as Norges Rederiforbund, identified by its ISIC code and ISO 3166 country code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    associationName: str(),
    isicCode: str(),
    iso3166Code: str(),
    foundingYear: int(),
    membershipCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Rule",
  pluralDisplayName: "Industry Rules",
  description: "A regulatory or compliance rule published by the association for the maritime sector under ISIC 5010.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isMandatory: bool(),
    complianceCostEstimate: dbl(),
    entityId: str(),
    memberId: str(),
    historyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberOrganization = defineObject({
  apiName: "MemberOrganization",
  displayName: "Member Organization",
  pluralDisplayName: "Member Organizations",
  description: "A shipping company or maritime organization that is a member of the association.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    organizationName: str(),
    vesselCount: int(),
    registrationPort: str(),
    membershipTier: str(),
    joinedDate: ts(),
    annualRevenue: dbl(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "An auditable fact record documenting a member's compliance status against a specific industry rule.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    complianceStatus: str(),
    auditDate: ts(),
    violationCount: int(),
    remediationDeadline: ts(),
    isVerified: bool(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryHistoryEntry = defineObject({
  apiName: "RegulatoryHistoryEntry",
  displayName: "Regulatory History Entry",
  pluralDisplayName: "Regulatory History Entrys",
  description: "A historical record of regulatory changes, amendments, or retirements within the association's rule catalog.",
  primaryKeyPropertyApiName: "historyId",
  titlePropertyApiName: "historyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    historyId: str(),
    changeType: str(),
    changeDate: ts(),
    affectedRuleIds: str(),
    rationale: str(),
    publicCommentPeriodDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerRecord = defineObject({
  apiName: "AuditLedgerRecord",
  displayName: "Audit Ledger Record",
  pluralDisplayName: "Audit Ledger Records",
  description: "An immutable ledger entry recording governance actions and compliance verification events.",
  primaryKeyPropertyApiName: "ledgerId",
  titlePropertyApiName: "ledgerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    ledgerHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssociationPublishesRule = defineLink({
  apiName: "associationPublishesRule",
  one: {
    object: objAssociationEntity,
    metadata: {
      apiName: "publishedRules",
      displayName: "publishedRules",
      pluralDisplayName: "publishedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "publishingAssociation",
      displayName: "publishingAssociation",
      pluralDisplayName: "publishingAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssociationHasMember = defineLink({
  apiName: "associationHasMember",
  one: {
    object: objAssociationEntity,
    metadata: {
      apiName: "memberOrganizations",
      displayName: "memberOrganizations",
      pluralDisplayName: "memberOrganizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberOrganization,
    metadata: {
      apiName: "memberAssociation",
      displayName: "memberAssociation",
      pluralDisplayName: "memberAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberOrganizationSubjectToRule = defineLink({
  apiName: "memberOrganizationSubjectToRule",
  one: {
    object: objMemberOrganization,
    metadata: {
      apiName: "subjectRules",
      displayName: "subjectRules",
      pluralDisplayName: "subjectRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "subjectMember",
      displayName: "subjectMember",
      pluralDisplayName: "subjectMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkIndustryRuleHasComplianceFact = defineLink({
  apiName: "industryRuleHasComplianceFact",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "complianceFacts",
      displayName: "complianceFacts",
      pluralDisplayName: "complianceFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "relatedRule",
      displayName: "relatedRule",
      pluralDisplayName: "relatedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkRegulatoryHistoryEntryAffectsRule = defineLink({
  apiName: "regulatoryHistoryEntryAffectsRule",
  one: {
    object: objRegulatoryHistoryEntry,
    metadata: {
      apiName: "affectedRules",
      displayName: "affectedRules",
      pluralDisplayName: "affectedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "affectingHistoryEntry",
      displayName: "affectingHistoryEntry",
      pluralDisplayName: "affectingHistoryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "historyId",
});

export const actionRegisterNewIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "register-new-industry-rule",
  displayName: "Register New Industry Rule",
  description: "Registers a new industry rule in the association's catalog under ISIC 5010, creating an initial audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "record-compliance-audit",
  displayName: "Record Compliance Audit",
  description: "Records a compliance audit result for a member organization against a specific industry rule, updating the audit ledger.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    complianceStatus: reqStr(),
    auditDate: reqTs(),
    violationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAmendExistingRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "amend-existing-rule",
  displayName: "Amend Existing Rule",
  description: "Creates a revision of an existing industry rule, incrementing the revision count and logging the change in regulatory history.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMemberStatus = defineCreateObjectAction({
  objectType: objMemberOrganization,
  apiName: "update-member-status",
  displayName: "Update Member Status",
  description: "Updates the membership tier or status of a member organization within the association.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    organizationName: reqStr(),
    vesselCount: reqInt(),
    registrationPort: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerRecord,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Seals an audit ledger record as immutable, computing and storing its cryptographic hash for tamper-evidence.",
  status: "active",
  parameterConfiguration: {
    ledgerId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
