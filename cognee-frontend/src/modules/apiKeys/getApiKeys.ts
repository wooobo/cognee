import localFetch from "../instances/localFetch";

export interface ApiKey {
  id: string;
  key: string;
  label: string;
  name: string;
}

/**
 * List the signed-in user's API keys from the local backend.
 *
 * The key values come back masked when the server hashes them
 * (HASH_API_KEY=true); `label` is always safe to display.
 */
export default async function getApiKeys(_instance?: unknown): Promise<ApiKey[]> {
  const response = await localFetch("/v1/auth/api-keys");
  if (!response.ok) return [];
  const keys = await response.json();
  return Array.isArray(keys) ? keys : [];
}
