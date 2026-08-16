import { GraphQLClient, type RequestDocument, type Variables } from 'graphql-request';

function getEndpoint(): string {
  const endpoint = process.env.WPGRAPHQL_ENDPOINT;
  if (!endpoint) {
    throw new Error(
      'WPGRAPHQL_ENDPOINT environment variable is not set. Add it to .env.local (see .env.example).'
    );
  }
  return endpoint;
}

export const wpGraphQLClient = new GraphQLClient(getEndpoint());

export async function wpQuery<TData = unknown, TVariables extends Variables = Variables>(
  query: RequestDocument,
  variables?: TVariables
): Promise<TData> {
  return wpGraphQLClient.request<TData>(query, variables);
}
