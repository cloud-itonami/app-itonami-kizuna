import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorNode = defineObject({
  apiName: "ActorNode",
  displayName: "Actor Node",
  pluralDisplayName: "Actor Nodes",
  description: "A registered actor within the Etzhayyim mesh capable of proposing reciprocal ties; does not represent a human person and holds no follow or server authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meshAlias: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    trustTier: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTieProposal = defineObject({
  apiName: "TieProposal",
  displayName: "Tie Proposal",
  pluralDisplayName: "Tie Proposals",
  description: "A proposal for a reciprocal tie between two actor nodes; does not auto-actuate a follow and remains delegated to CACAO gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposingActorId: str(),
    targetActorId: str(),
    proposalTimestamp: ts(),
    reciprocityScore: dbl(),
    isAccepted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInteractionRecord = defineObject({
  apiName: "InteractionRecord",
  displayName: "Interaction Record",
  pluralDisplayName: "Interaction Records",
  description: "A recorded interaction between actor nodes used to evaluate reciprocity and inform tie proposals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceActorId: str(),
    targetActorId: str(),
    interactionTimestamp: ts(),
    interactionType: str(),
    engagementWeight: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshCell = defineObject({
  apiName: "MeshCell",
  displayName: "Mesh Cell",
  pluralDisplayName: "Mesh Cells",
  description: "A computational cell within the Kizuna mesh responsible for processing tie-observatory workloads on the KSE edge tier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellAlias: str(),
    capacityUnits: int(),
    isOperational: bool(),
    lastHeartbeat: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryContract = defineObject({
  apiName: "RepositoryContract",
  displayName: "Repository Contract",
  pluralDisplayName: "Repository Contracts",
  description: "A canonical EDN-backed contract governing repository layout, actor gates, and dependency pinning for the Kizuna observatory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractDigest: str(),
    isValidated: bool(),
    validationTimestamp: ts(),
    contractVersion: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A published social post within the mesh that may trigger or inform tie proposals and interaction records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorActorId: str(),
    publishTimestamp: ts(),
    postContent: str(),
    isPublished: bool(),
    engagementCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    object: objActorNode,
    metadata: {
      apiName: "targetedTies",
      displayName: "targetedTies",
      pluralDisplayName: "targetedTies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTieProposal,
    metadata: {
      apiName: "targetActor",
      displayName: "targetActor",
      pluralDisplayName: "targetActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceInteraction = defineLink({
  apiName: "sourceInteraction",
  one: {
    object: objActorNode,
    metadata: {
      apiName: "sourceInteractions",
      displayName: "sourceInteractions",
      pluralDisplayName: "sourceInteractions",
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

export const linkHostedCell = defineLink({
  apiName: "hostedCell",
  one: {
    object: objMeshCell,
    metadata: {
      apiName: "hostedPosts",
      displayName: "hostedPosts",
      pluralDisplayName: "hostedPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "hostingCell",
      displayName: "hostingCell",
      pluralDisplayName: "hostingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedContract = defineLink({
  apiName: "governedContract",
  one: {
    object: objRepositoryContract,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorNode,
    metadata: {
      apiName: "governingContract",
      displayName: "governingContract",
      pluralDisplayName: "governingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kizunaTieObservatoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kizunaTieObservatoryGovernedRecords",
      displayName: "kizunaTieObservatoryGovernedRecords",
      pluralDisplayName: "kizunaTieObservatoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorNode,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kizunaTieObservatoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kizunaTieObservatoryDomainItems",
      displayName: "kizunaTieObservatoryDomainItems",
      pluralDisplayName: "kizunaTieObservatoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterActorNode = defineCreateObjectAction({
  objectType: objActorNode,
  apiName: "register-actor-node",
  displayName: "Register Actor Node",
  description: "Registers a new actor node in the Etzhayyim mesh with initial trust tier and activation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meshAlias: reqStr(),
    registrationTimestamp: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitTieProposal = defineCreateObjectAction({
  objectType: objTieProposal,
  apiName: "submit-tie-proposal",
  displayName: "Submit Tie Proposal",
  description: "Submits a reciprocal tie proposal between two actor nodes for evaluation by the mesh governance layer.",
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
  description: "Computes and updates the reciprocity score for a tie proposal based on interaction history.",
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
  description: "Publishes a social post authored by an actor node within the mesh.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorActorId: reqStr(),
    publishTimestamp: reqTs(),
    postContent: reqStr(),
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
  description: "Validates the canonical EDN repository contract against the repository layout specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractDigest: reqStr(),
    isValidated: reqBool(),
    validationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
