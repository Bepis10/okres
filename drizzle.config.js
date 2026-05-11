import { defineConfig } from "drizzle-kit";

/**
 * Configuración de Drizzle Kit
 * Ajustada para desarrollo con SQLite.
 */
export default defineConfig({
  schema: "./src/models/schema.js",
  out: "./drizzle",
  dialect: "sqlite",
  dbCredentials: {
    url: "sqlite.db",
  },
});
