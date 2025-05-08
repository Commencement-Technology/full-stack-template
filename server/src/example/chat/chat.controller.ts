import { checkOrganisationMembership } from '~/src/utils/authorisation';
import * as chatService from './chat.service';
import { AuthenticatedContext } from '~/setup/graphql/types';

export async function getChatMessages(
  ctx: AuthenticatedContext,
  userId: string
) {
  await checkOrganisationMembership(ctx);

  return await chatService.getChatMessages(ctx.db, userId);
}
