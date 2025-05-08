import * as postService from './post.service';
import { GraphQlContext } from '~/setup/graphql/server';

export async function getPosts(
  ctx: GraphQlContext,
  params: {
    organisationId?: string | null;
    search?: string | null;
  }
) {
  return await postService.getPosts(ctx.db, params);
}

export async function getPost(
  ctx: GraphQlContext,
  params: { id: string; organisationId?: string | null }
) {
  return await postService.getPost(ctx.db, params);
}

export async function createPost(
  ctx: GraphQlContext,
  values: {
    title: string;
    content: string;
    authorId: string;
    organisationId: string;
  }
) {
  return await postService.createPost(ctx.db, values);
}
