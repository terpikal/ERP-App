export interface TenantContext {
  businessId: number;
  userId: number;
}

export interface OptionalTenantContext {
  businessId?: number;
  userId?: number;
}

export function assertTenantContext(context: OptionalTenantContext): asserts context is TenantContext {
  if (!context.businessId || !context.userId) {
    throw new Error("Tenant context requires businessId and userId.");
  }
}
