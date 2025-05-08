import { type FastifyRequest } from 'fastify';

import { getUserOrganisationsWithRoles } from '../organisation/organisation.service';
import { AuthenticatedContext } from '~/setup/graphql/types';

export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  VIEWER: 'viewer',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export function hasValidOrganisation(ctx: FastifyRequest['ctx']) {
  return ctx.organisationId
    ? ctx.userOrganisations.some((org) => org.id === ctx.organisationId)
    : false;
}

// check if user is member of the organisation specified in x-organisation-id header
export async function checkOrganisationMembership(ctx: AuthenticatedContext) {
  const userOrganisations = await getUserOrganisationsWithRoles(
    ctx.db,
    ctx.user.id
  );
  const isMember = ctx.organisationId
    ? userOrganisations.some((org) => org.organisationId === ctx.organisationId)
    : false;

  if (!isMember) {
    console.error(
      'user was not member of organization present in x-organization-id header'
    );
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
