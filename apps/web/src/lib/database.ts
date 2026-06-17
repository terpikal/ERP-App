import { createDatabaseConnection, type DatabaseClient } from "@erp/database";

let cachedDb: DatabaseClient | null = null;

export function getDatabase() {
  if (!cachedDb) {
    cachedDb = createDatabaseConnection().db;
  }

  return cachedDb;
}
