import * as postService from './post.service';

export async function getPosts(
  ctx: GraphQlContext,
  params: {
    organisationId?: string | null;
    search?: string | null;
  }
) {
  return await postService.getPosts(db, params);
}

export async function getPost(
  ctx: GraphQlContext,
  params: { id: string; organisationId?: string | null }
) {
  return await postService.getPost(db, params);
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
  return await postService.createPost(db, values);
}
