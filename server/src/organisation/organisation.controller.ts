import * as organisationService from './organisation.service';
import { GraphQlContext } from '~/setup/graphql/server';

export async function getOrganisation(ctx: GraphQlContext, id: string) {
  return await organisationService.getOrganisation(ctx.db, id);
}

export async function getUserOrganisations(
  ctx: GraphQlContext,
  userId: string
) {
  return await organisationService.getUserOrganisations(ctx.db, userId);
}

export async function getUserOrganisationsWithRoles(
  ctx: GraphQlContext,
  userId: string
) {
  return await organisationService.getUserOrganisationsWithRoles(
    ctx.db,
    userId
  );
}
