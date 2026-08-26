import localFetch from "../instances/localFetch";

/**
 * Revoke one of the signed-in user's API keys on the local backend.
 */
export default async function deleteApiKey(keyId: string): Promise<void> {
  const response = await localFetch(`/v1/auth/api-keys/${encodeURIComponent(keyId)}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(`Failed to revoke API key (${response.status})`);
  }
}
