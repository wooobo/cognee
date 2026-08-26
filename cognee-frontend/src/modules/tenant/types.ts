export interface Tenant {
  // Null when the signed-in user belongs to no tenant. This is a real
  // principal id — it is posted to /permissions/datasets/{principal_id} to
  // share a brain with the workspace — so it must never carry a placeholder.
  tenant_id: string | null;
  tenant_name: string;
}
