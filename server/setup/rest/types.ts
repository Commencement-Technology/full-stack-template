import type { FastifyRequest, RouteGenericInterface } from 'fastify';

import type { NonNullableFields } from '~/src/utils/types';
import type { Context } from '../context';

export type AuthenticatedRestContext = NonNullableFields<
  Context,
  'user' | 'session'
>;

/** REST api request that has been authenticated */
export type AuthenticatedRESTRequest<T extends RouteGenericInterface> =
  FastifyRequest<T> & {
    ctx: AuthenticatedRestContext;
  };
