import type { ModulePermission, RegisteredModule } from "./module-contract";
import type { TenantContext } from "./tenant";

export interface ActiveBusiness {
  id: number;
  name: string;
  slug: string;
}

export interface MembershipSummary {
  id: number;
  businessId: number;
  userId: number;
  status: "invited" | "active" | "suspended" | "removed";
  roleKeys: string[];
}

export interface CoreAppContext extends TenantContext {
  business: ActiveBusiness;
  membership: MembershipSummary;
  permissions: ModulePermission[];
  activeModules: RegisteredModule[];
}

export interface CoreContextService {
  resolveContext(input: TenantContext): Promise<CoreAppContext>;
}
