import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateReciprocity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isReciprocal: {
      displayName: 'IsReciprocal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Recomputes the reciprocity score for a tie proposal based on observed interaction records between the proposing and target actors.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReciprocal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposingActorId: ActionParam.PrimitiveType<'string'>;

    readonly reciprocityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly targetActorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recomputes the reciprocity score for a tie proposal based on observed interaction records between the proposing and target actors.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateReciprocity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateReciprocity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recomputes the reciprocity score for a tie proposal based on observed interaction records between the proposing and target actors.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReciprocal]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposalTimestamp
 * @param {ActionParam.PrimitiveType<"string">} proposingActorId
 * @param {ActionParam.PrimitiveType<"double">} [reciprocityScore]
 * @param {ActionParam.PrimitiveType<"string">} targetActorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateReciprocity extends ActionDefinition<evaluateReciprocity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateReciprocity';
    description: 'Recomputes the reciprocity score for a tie proposal based on observed interaction records between the proposing and target actors.';
    displayName: 'Evaluate Reciprocity';
    modifiedEntities: {
      TieProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateReciprocity.ParamsDefinition;
    rid: 'ri.action.evaluate-reciprocity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-reciprocity';

    signatures: evaluateReciprocity.Signatures;
  };
  apiName: 'evaluateReciprocity';
  type: 'action';
  unsanitizedApiName: 'evaluate-reciprocity';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateReciprocity: evaluateReciprocity = {
  apiName: 'evaluateReciprocity',
  type: 'action',
  unsanitizedApiName: 'evaluate-reciprocity',
  osdkMetadata: $osdkMetadata,
};
