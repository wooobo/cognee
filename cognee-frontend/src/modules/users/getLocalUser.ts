import CogneeUser from "./CogneeUser";
import localFetch from "../instances/localFetch";

/**
 * Resolve the signed-in user in local mode.
 *
 * Runs in the browser on purpose: the backend session lives in an httponly
 * cookie held by the browser, and on a split deployment (UI and API on
 * different hosts) that cookie never reaches the Next.js server, so a server
 * action cannot read it. localFetch sends credentials, so this is the only
 * place the real identity is available.
 *
 * Returns null when the identity cannot be resolved — callers fall back to a
 * generic label rather than showing a wrong account.
 */
export default async function getLocalUser(): Promise<CogneeUser | null> {
  try {
    const response = await localFetch("/v1/users/me");
    if (!response.ok) return null;
    const me: { id?: string; email?: string } = await response.json();
    if (!me?.email) return null;
    return {
      id: me.id ?? me.email,
      name: me.email.split("@")[0],
      email: me.email,
      picture: "",
    };
  } catch {
    return null;
  }
}
