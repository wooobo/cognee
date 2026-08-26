import localFetch from "../instances/localFetch";

/**
 * The signed-in user's id, shown on the API keys page alongside the keys.
 * Returns null when it cannot be resolved so the field is simply omitted.
 */
export default async function getMyUserId(): Promise<string | null> {
  try {
    const response = await localFetch("/v1/users/me");
    if (!response.ok) return null;
    const me: { id?: string } = await response.json();
    return me?.id ?? null;
  } catch {
    return null;
  }
}
