import { type FastifyRequest } from 'fastify';

import { getUserOrganisations } from '../organisation/organisation.service';
import { AuthenticatedContext } from '~/setup/context';
import { throwApiError } from './error';

export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  VIEWER: 'viewer',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

// resolver level organization checker!
export function hasValidOrganisation(ctx: FastifyRequest['ctx']) {
  const isValid = ctx.organisationId
    ? ctx.userOrganisations.some((org) => org.id === ctx.organisationId)
    : false;
  console.log('isvalid');
  console.log(isValid);
  return true;
}

// check if user is member of the organisation specified in x-organisation-id header
export async function checkOrganisationMembership(ctx: AuthenticatedContext) {
  const userOrganisations = await getUserOrganisations(ctx.db, ctx.user.id);
  const isMember = ctx.organisationId
    ? userOrganisations.some(
        (org) => org.organisation.id === ctx.organisationId
      )
    : false;

  if (!isMember) {
    throwApiError({
      originApi: ctx.originApi,
      errorType: 'forbidden',
      message: 'User is not member of given organisation',
    });
  }
}

export function hasValidOrganisationRole(
  ctx: FastifyRequest['ctx'],
  ...roles: Role[]
) {
  const selectedOrganisation = ctx.userOrganisations.find(
    (org) => org.id === ctx.organisationId
  );

  if (!selectedOrganisation) {
    return false;
  }

  return roles.includes(selectedOrganisation.role);
}
