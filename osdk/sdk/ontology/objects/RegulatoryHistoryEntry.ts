import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IndustryRule } from './IndustryRule.js';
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

export namespace RegulatoryHistoryEntry {
  export type PropertyKeys =
    | 'affectedRuleIds'
    | 'changeDate'
    | 'changeType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'historyId'
    | 'publicCommentPeriodDays'
    | 'rationale'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly affectedRules: IndustryRule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffectedRuleIds'
     */
    readonly affectedRuleIds: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChangeDate'
     */
    readonly changeDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChangeType'
     */
    readonly changeType: $PropType['string'] | undefined;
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
     *   display name: 'HistoryId'
     */
    readonly historyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PublicCommentPeriodDays'
     */
    readonly publicCommentPeriodDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Rationale'
     */
    readonly rationale: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RegulatoryHistoryEntry, RegulatoryHistoryEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryHistoryEntry.Props = keyof RegulatoryHistoryEntry.Props,
  > = $Osdk.Instance<RegulatoryHistoryEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryHistoryEntry.Props = keyof RegulatoryHistoryEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryHistoryEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryHistoryEntry';
  primaryKeyApiName: 'historyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryHistoryEntry.ObjectSet;
    props: RegulatoryHistoryEntry.Props;
    linksType: RegulatoryHistoryEntry.Links;
    strictProps: RegulatoryHistoryEntry.StrictProps;
    requiredProps: 'historyId';
    apiName: 'RegulatoryHistoryEntry';
    description: "A historical record of regulatory changes, amendments, or retirements within the association's rule catalog.";
    displayName: 'Regulatory History Entry';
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
      affectedRules: $ObjectMetadata.Link<IndustryRule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'historyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffectedRuleIds'
       */
      affectedRuleIds: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChangeDate'
       */
      changeDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChangeType'
       */
      changeType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HistoryId'
       */
      historyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicCommentPeriodDays'
       */
      publicCommentPeriodDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Rationale'
       */
      rationale: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.RegulatoryHistoryEntry';
    status: 'ACTIVE';
    titleProperty: 'historyId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryHistoryEntry = {
  type: 'object',
  apiName: 'RegulatoryHistoryEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'historyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryHistoryEntry',
  },
} satisfies RegulatoryHistoryEntry & { internalDoNotUseMetadata: { rid: string } } as RegulatoryHistoryEntry;
