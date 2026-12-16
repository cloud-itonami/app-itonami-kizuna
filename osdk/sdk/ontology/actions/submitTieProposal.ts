import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitTieProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isAccepted: {
      displayName: 'IsAccepted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalTimestamp: {
      displayName: 'ProposalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    proposingActorId: {
      displayName: 'ProposingActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reciprocityScore: {
      displayName: 'ReciprocityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetActorId: {
      displayName: 'TargetActorId';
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
   * Submits a reciprocal tie proposal between two actor nodes for evaluation by the mesh governance layer.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAccepted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposingActorId: ActionParam.PrimitiveType<'string'>;

    readonly reciprocityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetActorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a reciprocal tie proposal between two actor nodes for evaluation by the mesh governance layer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitTieProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitTieProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a reciprocal tie proposal between two actor nodes for evaluation by the mesh governance layer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAccepted]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposalTimestamp
 * @param {ActionParam.PrimitiveType<"string">} proposingActorId
 * @param {ActionParam.PrimitiveType<"double">} [reciprocityScore]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} targetActorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitTieProposal extends ActionDefinition<submitTieProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitTieProposal';
    description: 'Submits a reciprocal tie proposal between two actor nodes for evaluation by the mesh governance layer.';
    displayName: 'Submit Tie Proposal';
    modifiedEntities: {
      TieProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitTieProposal.ParamsDefinition;
    rid: 'ri.action.submit-tie-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-tie-proposal';

    signatures: submitTieProposal.Signatures;
  };
  apiName: 'submitTieProposal';
  type: 'action';
  unsanitizedApiName: 'submit-tie-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitTieProposal: submitTieProposal = {
  apiName: 'submitTieProposal',
  type: 'action',
  unsanitizedApiName: 'submit-tie-proposal',
  osdkMetadata: $osdkMetadata,
};
