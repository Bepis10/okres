import { pgTable as pgTableCore, text as pgText, integer as pgInteger, timestamp as pgTimestamp, uuid as pgUuid } from 'drizzle-orm/pg-core';
import { sqliteTable as sqliteTableCore, text as sqliteText, integer as sqliteInteger } from 'drizzle-orm/sqlite-core';

const isPostgres = process.env.DATABASE_URL?.startsWith('postgres') || process.env.DATABASE_TYPE === 'postgres';

export const defineTable = (name, columns) => {
  return isPostgres ? pgTableCore(name, columns) : sqliteTableCore(name, columns);
};

// Abstracción de tipos de columnas
export const text = (name) => isPostgres ? pgText(name) : sqliteText(name);
export const integer = (name) => isPostgres ? pgInteger(name) : sqliteInteger(name);
export const timestamp = (name) => isPostgres ? pgTimestamp(name) : sqliteText(name); // SQLite usa texto para ISO strings
export const uuid = (name) => isPostgres ? pgUuid(name) : sqliteText(name);
