import { checkOrganisationMembership } from '~/src/utils/authorisation';
import * as postService from './post.service';
import { AuthenticatedContext } from '~/setup/graphql/types';

export async function getPosts(
  ctx: AuthenticatedContext,
  params: {
    organisationId?: string | null;
    search?: string | null;
  }
) {
  await checkOrganisationMembership(ctx);

  return await postService.getPosts(ctx.db, params);
}

export async function getPost(
  ctx: AuthenticatedContext,
  params: { id: string; organisationId?: string | null }
) {
  await checkOrganisationMembership(ctx);

  return await postService.getPost(ctx.db, params);
}

export async function createPost(
  ctx: AuthenticatedContext,
  values: {
    title: string;
    content: string;
    authorId: string;
    organisationId: string;
  }
) {
  await checkOrganisationMembership(ctx);

  return await postService.createPost(ctx.db, values);
}
