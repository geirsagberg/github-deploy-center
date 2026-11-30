import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** The possible states in which a deployment can be. */
export enum DeploymentState {
  /** The pending deployment was not updated after 30 minutes. */
  Abandoned = 'ABANDONED',
  /** The deployment is currently active. */
  Active = 'ACTIVE',
  /** An inactive transient deployment. */
  Destroyed = 'DESTROYED',
  /** The deployment experienced an error. */
  Error = 'ERROR',
  /** The deployment has failed. */
  Failure = 'FAILURE',
  /** The deployment is inactive. */
  Inactive = 'INACTIVE',
  /** The deployment is in progress. */
  InProgress = 'IN_PROGRESS',
  /** The deployment is pending. */
  Pending = 'PENDING',
  /** The deployment has queued */
  Queued = 'QUEUED',
  /** The deployment was successful. */
  Success = 'SUCCESS',
  /** The deployment is waiting. */
  Waiting = 'WAITING'
}

export type FetchCurrentUserIdQueryVariables = Exact<{ [key: string]: never; }>;


export type FetchCurrentUserIdQuery = { __typename: 'Query', viewer: { __typename: 'User', id: string } };

export type FetchReleasesQueryVariables = Exact<{
  repoName: string;
  repoOwner: string;
  prefix: string;
}>;


export type FetchReleasesQuery = { __typename: 'Query', repository: { __typename: 'Repository', refs: { __typename: 'RefConnection', nodes: Array<{ __typename: 'Ref', id: string, name: string, target:
          | { __typename: 'Blob' }
          | { __typename: 'Commit', oid: string, pushedDate: string | null, committedDate: string, deployments: { __typename: 'DeploymentConnection', nodes: Array<{ __typename: 'Deployment', id: string, databaseId: number | null, createdAt: string, environment: string | null, state: DeploymentState | null, payload: string | null, latestStatus: { __typename: 'DeploymentStatus', createdAt: string } | null } | null> | null, pageInfo: { __typename: 'PageInfo', endCursor: string | null, hasNextPage: boolean } } | null }
          | { __typename: 'Tag' }
          | { __typename: 'Tree' }
         | null } | null> | null } | null } | null };

export type CommitFragment = { __typename: 'Commit', oid: string, pushedDate: string | null, committedDate: string, deployments: { __typename: 'DeploymentConnection', nodes: Array<{ __typename: 'Deployment', id: string, databaseId: number | null, createdAt: string, environment: string | null, state: DeploymentState | null, payload: string | null, latestStatus: { __typename: 'DeploymentStatus', createdAt: string } | null } | null> | null, pageInfo: { __typename: 'PageInfo', endCursor: string | null, hasNextPage: boolean } } | null };

export type DeployFragment = { __typename: 'Deployment', id: string, databaseId: number | null, createdAt: string, environment: string | null, state: DeploymentState | null, payload: string | null, latestStatus: { __typename: 'DeploymentStatus', createdAt: string } | null };

export type FetchReposWithWriteAccessQueryVariables = Exact<{
  after: string | null | undefined;
}>;


export type FetchReposWithWriteAccessQuery = { __typename: 'Query', viewer: { __typename: 'User', repositories: { __typename: 'RepositoryConnection', totalCount: number, nodes: Array<{ __typename: 'Repository', id: string, name: string, owner:
          | { __typename: 'Organization', login: string }
          | { __typename: 'User', login: string }
        , defaultBranchRef: { __typename: 'Ref', name: string } | null } | null> | null, pageInfo: { __typename: 'PageInfo', endCursor: string | null, hasNextPage: boolean } } } };

export type RepoFragment = { __typename: 'Repository', id: string, name: string, owner:
    | { __typename: 'Organization', login: string }
    | { __typename: 'User', login: string }
  , defaultBranchRef: { __typename: 'Ref', name: string } | null };

export const DeployFragmentDoc = gql`
    fragment Deploy on Deployment {
  id
  databaseId
  createdAt
  environment
  state
  latestStatus {
    createdAt
  }
  payload
}
    `;
export const CommitFragmentDoc = gql`
    fragment Commit on Commit {
  __typename
  oid
  pushedDate
  committedDate
  deployments(first: 100, orderBy: {field: CREATED_AT, direction: DESC}) {
    nodes {
      ...Deploy
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `;
export const RepoFragmentDoc = gql`
    fragment Repo on Repository {
  id
  name
  owner {
    login
  }
  defaultBranchRef {
    name
  }
}
    `;
export const FetchCurrentUserIdDocument = gql`
    query fetchCurrentUserId {
  viewer {
    id
  }
}
    `;
export const FetchReleasesDocument = gql`
    query fetchReleases($repoName: String!, $repoOwner: String!, $prefix: String!) {
  repository(name: $repoName, owner: $repoOwner) {
    refs(
      refPrefix: "refs/tags/"
      first: 100
      query: $prefix
      orderBy: {field: TAG_COMMIT_DATE, direction: DESC}
    ) {
      nodes {
        id
        name
        target {
          ...Commit
        }
      }
    }
  }
}
    ${CommitFragmentDoc}
${DeployFragmentDoc}`;
export const FetchReposWithWriteAccessDocument = gql`
    query fetchReposWithWriteAccess($after: String) {
  viewer {
    repositories(
      first: 100
      after: $after
      ownerAffiliations: [COLLABORATOR, ORGANIZATION_MEMBER, OWNER]
      affiliations: [COLLABORATOR, ORGANIZATION_MEMBER, OWNER]
      orderBy: {direction: ASC, field: NAME}
    ) {
      totalCount
      nodes {
        ...Repo
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
}
    ${RepoFragmentDoc}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    fetchCurrentUserId(variables?: FetchCurrentUserIdQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<FetchCurrentUserIdQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<FetchCurrentUserIdQuery>({ document: FetchCurrentUserIdDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'fetchCurrentUserId', 'query', variables);
    },
    fetchReleases(variables: FetchReleasesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<FetchReleasesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<FetchReleasesQuery>({ document: FetchReleasesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'fetchReleases', 'query', variables);
    },
    fetchReposWithWriteAccess(variables?: FetchReposWithWriteAccessQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<FetchReposWithWriteAccessQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<FetchReposWithWriteAccessQuery>({ document: FetchReposWithWriteAccessDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'fetchReposWithWriteAccess', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;