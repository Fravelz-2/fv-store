/** Client session shape — no Firebase SDK import (keeps types off the critical path). */
export type SessionUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  getIdToken: (forceRefresh?: boolean) => Promise<string>;
};
