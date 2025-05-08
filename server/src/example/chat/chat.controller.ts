import * as chatService from './chat.service';
import { GraphQlContext } from '~/setup/graphql/server';

export async function getChatMessages(ctx: GraphQlContext, userId: string) {
  return await chatService.getChatMessages(ctx.db, userId);
}
