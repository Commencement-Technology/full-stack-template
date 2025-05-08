import { type DrizzleDb } from '~/db';
import * as userService from './user.service';

export async function getOrgUsers(
  db: DrizzleDb,
  params: { organisationId: string }
) {
  return await userService.getOrgUsers(db, params);
}

export async function getOrgUser(
  db: DrizzleDb,
  params: { id: string; organisationId: string }
) {
  return await userService.getOrgUser(db, params);
}

export async function getUser(db: DrizzleDb, id: string) {
  return await userService.getUser(db, id);
}

export function getUserByEmail(db: DrizzleDb, email: string) {
  return userService.getUserByEmail(db, email);
}

export function updateUserLastLogin(db: DrizzleDb, userId: string) {
  return userService.updateUserLastLogin(db, userId);
}
