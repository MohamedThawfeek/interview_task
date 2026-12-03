require("dotenv/config");

const { defineConfig, env } = require("prisma/config");

module.exports = defineConfig({
  schema: "schema.prisma",
  migrations: {
    path: "migrations",
  },
  datasource: {
    url: env("DIRECT_URL"),
  },
});
