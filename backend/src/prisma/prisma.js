require("dotenv/config");

const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined");
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
  max: 5,
  min: 1,
  idleTimeoutMillis: 300_000, // Keep idle connections for 5 minutes
  connectionTimeoutMillis: 5_000,
  keepAlive: true,
});

const Prisma = new PrismaClient({ adapter });

module.exports = { Prisma };
