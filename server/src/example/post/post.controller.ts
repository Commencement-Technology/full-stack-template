import {
  checkOrganisationMembership,
  hasValidOrganisationRole,
  ROLES,
} from '~/src/utils/authorisation';
import { GraphQLError } from '~/src/utils/error';
import { postService } from './post.service';
import { AuthenticatedContext } from '~/setup/context';

async function getPosts(
  ctx: AuthenticatedContext,
  params: {
    organisationId?: string | null;
    search?: string | null;
  }
) {
  await checkOrganisationMembership(ctx);

  return await postService.getPosts(ctx.db, params);
}

async function getPost(
  ctx: AuthenticatedContext,
  params: { id: string; organisationId?: string | null }
) {
  await checkOrganisationMembership(ctx);

  return await postService.getPost(ctx.db, params);
}

async function createPost(
  ctx: AuthenticatedContext,
  values: {
    title: string;
    content: string;
    authorId: string;
    organisationId: string | null;
  }
) {
  await checkOrganisationMembership(ctx);

  if (!hasValidOrganisationRole(ctx, ROLES.ADMIN, ROLES.MANAGER)) {
    throw GraphQLError.forbidden();
  }

  return await postService.createPost(ctx.db, values);
}

export const postController = {
  getPosts,
  getPost,
  createPost,
};
