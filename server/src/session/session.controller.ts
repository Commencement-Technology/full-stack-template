import type { Cookie } from 'lucia';

import * as sessionService from './session.service';
import { GraphQlContext } from '~/setup/graphql/server';
import { LoginOptions } from '~/types/login';

/**
 * Cookie-based login with email and password.
 * This should be used for web apps.
 */
export async function login(
  ctx: GraphQlContext,
  credentials: LoginOptions
): Promise<{ cookie: Cookie }> {
  return await sessionService.login(ctx.db, credentials);
}

/**
 * Token-based login with email and password.
 * This should be used for mobile apps.
 */
export async function tokenLogin(
  ctx: GraphQlContext,
  credentials: LoginOptions
) {
  return await sessionService.tokenLogin(ctx.db, credentials);
}
