import type { Cookie } from 'lucia';

import { type DrizzleDb } from '~/db';
import * as sessionService from './session.service';

/**
 * Cookie-based login with email and password.
 * This should be used for web apps.
 */
export async function login(
  db: DrizzleDb,
  credentials: sessionService.LoginOptions
): Promise<{ cookie: Cookie }> {
  return await sessionService.login(db, credentials);
}

/**
 * Token-based login with email and password.
 * This should be used for mobile apps.
 */
export async function tokenLogin(
  db: DrizzleDb,
  credentials: sessionService.LoginOptions
) {
  return await sessionService.tokenLogin(db, credentials);
}
