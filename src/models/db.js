import { drizzle as drizzlePg } from 'drizzle-orm/postgres-js';
import { drizzle as drizzleSqlite } from 'drizzle-orm/better-sqlite3';
import postgres from 'postgres';
import Database from 'better-sqlite3';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL;
const isPostgres = connectionString?.startsWith('postgres') || process.env.DATABASE_TYPE === 'postgres';

/**
 * Patrón Strategy para la conexión a la base de datos.
 */
export const db = isPostgres 
  ? drizzlePg(postgres(connectionString), { schema })
  : drizzleSqlite(new Database('sqlite.db'), { schema });
