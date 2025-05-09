import { AuthenticatedContext } from '~/setup/context';
import { checkOrganisationMembership } from '../utils/authorisation';
import * as organisationService from './organisation.service';

export async function getOrganisation(ctx: AuthenticatedContext, id: string) {
  await checkOrganisationMembership(ctx);

  return await organisationService.getOrganisation(ctx.db, id);
}

export async function getUserOrganisations(
  ctx: AuthenticatedContext,
  userId: string
) {
  //tsekattu
  return await organisationService.getUserOrganisations(ctx.db, userId);
}

export async function getUserOrganisationsWithRoles(
  ctx: AuthenticatedContext,
  userId: string
) {
  return await organisationService.getUserOrganisationsWithRoles(
    ctx.db,
    userId
  );
}
