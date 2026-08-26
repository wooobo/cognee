import CogneeUser from "./CogneeUser";
import getLocalUser from "./getLocalUser";

/**
 * Open-source version — delegates to getLocalUser.
 * The SaaS version uses Auth0 session to resolve the authenticated user.
 *
 * The fallback is only reached when the identity lookup fails; it must stay
 * generic rather than naming an account, so a failed lookup can never be
 * mistaken for "signed in as someone".
 */
export default async function getUser(): Promise<CogneeUser> {
  return await getLocalUser() ?? {
    id: "local",
    name: "Signed in",
    email: "",
    picture: "",
  };
}
