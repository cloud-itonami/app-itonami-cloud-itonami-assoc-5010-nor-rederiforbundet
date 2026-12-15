import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordComplianceAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditDate: {
      displayName: 'AuditDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    factId: {
      displayName: 'FactId';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    remediationDeadline: {
      displayName: 'RemediationDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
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
    violationCount: {
      displayName: 'ViolationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Records a compliance audit result for a member organization against a specific industry rule, updating the audit ledger.
   */
  export interface Params {
    readonly auditDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly complianceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly remediationDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a compliance audit result for a member organization against a specific industry rule, updating the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordComplianceAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordComplianceAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a compliance audit result for a member organization against a specific industry rule, updating the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} auditDate
 * @param {ActionParam.PrimitiveType<"string">} complianceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [remediationDeadline]
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} violationCount
 */
export interface recordComplianceAudit extends ActionDefinition<recordComplianceAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordComplianceAudit';
    description: 'Records a compliance audit result for a member organization against a specific industry rule, updating the audit ledger.';
    displayName: 'Record Compliance Audit';
    modifiedEntities: {
      ComplianceFact: {
        created: true;
        modified: false;
      };
    };
    parameters: recordComplianceAudit.ParamsDefinition;
    rid: 'ri.action.record-compliance-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-compliance-audit';

    signatures: recordComplianceAudit.Signatures;
  };
  apiName: 'recordComplianceAudit';
  type: 'action';
  unsanitizedApiName: 'record-compliance-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordComplianceAudit: recordComplianceAudit = {
  apiName: 'recordComplianceAudit',
  type: 'action',
  unsanitizedApiName: 'record-compliance-audit',
  osdkMetadata: $osdkMetadata,
};
