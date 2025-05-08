import { AuthenticatedContext } from '~/setup/graphql/types';
import { checkOrganisationMembership } from '../utils/authorisation';
import * as userService from './user.service';
import { GraphQlContext } from '~/setup/graphql/server';

export async function getOrgUsers(
  ctx: AuthenticatedContext,
  params: { organisationId: string }
) {
  await checkOrganisationMembership(ctx);

  return await userService.getOrgUsers(ctx.db, params);
}

export async function getOrgUser(
  ctx: AuthenticatedContext,
  params: { id: string; organisationId: string }
) {
  await checkOrganisationMembership(ctx);

  return await userService.getOrgUser(ctx.db, params);
}

export async function getUser(ctx: GraphQlContext, id: string) {
  return await userService.getUser(ctx.db, id);
}

export function getUserByEmail(ctx: GraphQlContext, email: string) {
  return userService.getUserByEmail(ctx.db, email);
}

export function updateUserLastLogin(ctx: GraphQlContext, userId: string) {
  return userService.updateUserLastLogin(ctx.db, userId);
}
