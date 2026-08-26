import localFetch from "../instances/localFetch";

export interface CreatedApiKey {
  id: string;
  key: string;
}

/**
 * Create an API key for the signed-in user on the local backend.
 *
 * The raw key is returned once, at creation; afterwards the list endpoint
 * may only expose its masked label, so callers must surface it immediately.
 */
export default async function createApiKey(
  options: { name?: string; noRedirectOnAuth?: boolean } = {},
): Promise<CreatedApiKey> {
  const response = await localFetch("/v1/auth/api-keys", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: options.name ?? null }),
  });
  if (!response.ok) {
    throw new Error(`Failed to create API key (${response.status})`);
  }
  const created = await response.json();
  return { id: created.id, key: created.key };
}
