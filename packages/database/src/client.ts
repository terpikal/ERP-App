import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema/index";

export type DatabaseClient = ReturnType<typeof drizzle<typeof schema>>;

export interface DatabaseConnection {
  db: DatabaseClient;
  close: () => Promise<void>;
}

export function createDatabaseConnection(connectionString = process.env.DATABASE_URL): DatabaseConnection {
  if (!connectionString) {
    throw new Error("DATABASE_URL is required to create a database connection.");
  }

  const client = postgres(connectionString, {
    max: 10,
    prepare: false
  });

  return {
    db: drizzle(client, { schema }),
    close: () => client.end()
  };
}
