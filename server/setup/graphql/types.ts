import { GraphQlContext } from './server';

export type AuthenticatedContext = NonNullableFields<
  GraphQlContext,
  'user' | 'session' | 'userOrganisations'
>;

type NonNullableFields<T, K extends keyof T = keyof T> = Omit<T, K> & {
  [P in K]: NonNullable<T[P]>;
};
