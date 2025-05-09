import { NonNullableFields } from '~/src/utils/types';
import { GraphQlContext } from './server';

/** GraphQL context that has been authenticated. */
export type AuthenticatedGraphQLContext = NonNullableFields<
  GraphQlContext,
  'user' | 'session'
>;
