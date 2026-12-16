export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kizuna" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kizuna-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kizunatieobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKizuna" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kizuna Reciprocal-Tie Observatory" as const;
export const ONTOLOGY_SUMMARY = "Actor-to-actor reciprocal-tie observatory for the Etzhayyim mesh, modelling tie proposals, interactions, and repository governance without actuating follows or holding member/server keys." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kizunaTieObservatoryToRepositoryAnchor",
    "fromObject": "ActorNode",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kizunaTieObservatoryToCanonicalParent",
    "fromObject": "ActorNode",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/kizuna-tie-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorNode": "entityId",
  "TieProposal": "entityId",
  "InteractionRecord": "entityId",
  "MeshCell": "entityId",
  "RepositoryContract": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-actor-node": {
    "objectType": "ActorNode",
    "primaryKey": "entityId"
  },
  "submit-tie-proposal": {
    "objectType": "TieProposal",
    "primaryKey": "entityId"
  },
  "evaluate-reciprocity": {
    "objectType": "TieProposal",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  },
  "validate-repository-contract": {
    "objectType": "RepositoryContract",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
