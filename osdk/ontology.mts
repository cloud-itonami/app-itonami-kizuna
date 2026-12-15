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
  description: "Common governed interface for cloud-itonami/app-itonami-kizuna under ADR-2608130100 and ADR-0093.",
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

export const objActorNode = defineObject({
  apiName: "ActorNode",
  displayName: "Actor Node",
  pluralDisplayName: "Actor Nodes",
  description: "A canonical actor identity within the Etzhayyim mesh that participates in reciprocal-tie proposals. Actors are identified by DID and do not represent human persons.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    meshZone: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTieProposal = defineObject({
  apiName: "TieProposal",
  displayName: "Tie Proposal",
  pluralDisplayName: "Tie Proposals",
  description: "A proposed reciprocal connection between two actor nodes. Proposals are observational records only and do not trigger automatic follows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposingActorId: str(),
    targetActorId: str(),
    proposalTimestamp: ts(),
    reciprocityScore: dbl(),
    isReciprocal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInteractionRecord = defineObject({
  apiName: "InteractionRecord",
  displayName: "Interaction Record",
  pluralDisplayName: "Interaction Records",
  description: "An observed interaction event between actors within the mesh, used to compute tie strength and reciprocity signals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceActorId: str(),
    destinationActorId: str(),
    interactionType: str(),
    occurredAt: ts(),
    signalStrength: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A content artifact produced by an actor within the mesh, tracked through a state machine for lifecycle management.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorActorId: str(),
    contentDigest: str(),
    publishedAt: ts(),
    stateMachinePhase: str(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshCell = defineObject({
  apiName: "MeshCell",
  displayName: "Mesh Cell",
  pluralDisplayName: "Mesh Cells",
  description: "A computational cell within the kizuna mesh responsible for processing tie-observatory workloads at a defined scale.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellName: str(),
    scaleFactor: int(),
    placementTier: str(),
    isOperational: bool(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryContract = defineObject({
  apiName: "RepositoryContract",
  displayName: "Repository Contract",
  pluralDisplayName: "Repository Contracts",
  description: "A versioned contract artifact governing the layout, schema, and identity of the kizuna repository within the Tamaki organism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractVersion: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    lastValidatedAt: ts(),
    isValidated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposedTie = defineLink({
  apiName: "proposedTie",
  one: {
    object: objActorNode,
    metadata: {
      apiName: "proposedTies",
      displayName: "proposedTies",
      pluralDisplayName: "proposedTies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTieProposal,
    metadata: {
      apiName: "proposingActor",
      displayName: "proposingActor",
      pluralDisplayName: "proposingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTargetedTie = defineLink({
  apiName: "targetedTie",
  one: {
    object: objTieProposal,
    metadata: {
      apiName: "targetedTies",
      displayName: "targetedTies",
      pluralDisplayName: "targetedTies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorNode,
    metadata: {
      apiName: "targetActor",
      displayName: "targetActor",
      pluralDisplayName: "targetActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservedInteraction = defineLink({
  apiName: "observedInteraction",
  one: {
    object: objActorNode,
    metadata: {
      apiName: "interactionRecords",
      displayName: "interactionRecords",
      pluralDisplayName: "interactionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInteractionRecord,
    metadata: {
      apiName: "sourceActor",
      displayName: "sourceActor",
      pluralDisplayName: "sourceActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthoredPost = defineLink({
  apiName: "authoredPost",
  one: {
    object: objActorNode,
    metadata: {
      apiName: "authoredPosts",
      displayName: "authoredPosts",
      pluralDisplayName: "authoredPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "authorActor",
      displayName: "authorActor",
      pluralDisplayName: "authorActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostedCell = defineLink({
  apiName: "hostedCell",
  one: {
    object: objMeshCell,
    metadata: {
      apiName: "processedProposals",
      displayName: "processedProposals",
      pluralDisplayName: "processedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTieProposal,
    metadata: {
      apiName: "hostingCell",
      displayName: "hostingCell",
      pluralDisplayName: "hostingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitTieProposal = defineCreateObjectAction({
  objectType: objTieProposal,
  apiName: "submit-tie-proposal",
  displayName: "Submit Tie Proposal",
  description: "Records a new reciprocal-tie proposal between two actor nodes without actuating any follow or membership change.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposingActorId: reqStr(),
    targetActorId: reqStr(),
    proposalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateReciprocity = defineCreateObjectAction({
  objectType: objTieProposal,
  apiName: "evaluate-reciprocity",
  displayName: "Evaluate Reciprocity",
  description: "Recomputes the reciprocity score for a tie proposal based on observed interaction records between the proposing and target actors.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposingActorId: reqStr(),
    targetActorId: reqStr(),
    proposalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Transitions a social post through its state machine to the published phase, making it visible within the mesh.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorActorId: reqStr(),
    contentDigest: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActorNode = defineCreateObjectAction({
  objectType: objActorNode,
  apiName: "register-actor-node",
  displayName: "Register Actor Node",
  description: "Registers a new actor identity within the kizuna observatory with its DID and mesh zone placement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    meshZone: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateRepositoryContract = defineCreateObjectAction({
  objectType: objRepositoryContract,
  apiName: "validate-repository-contract",
  displayName: "Validate Repository Contract",
  description: "Runs the repository contract test suite and updates the validation status and timestamp for the contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractVersion: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
