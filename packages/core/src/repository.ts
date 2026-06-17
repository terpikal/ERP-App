import type { TenantContext } from "./tenant";

export interface TenantScopedRepository {
  readonly entityName: string;
}

export interface ListByTenantInput extends TenantContext {
  limit?: number;
  offset?: number;
}

export interface RepositoryResult<T> {
  data: T;
}

export interface RepositoryListResult<T> {
  data: T[];
  total?: number;
}
