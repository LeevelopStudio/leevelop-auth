import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const connectionString = process.env.DATABASE_URL!;

if(!connectionString) {
    throw new Error("DATABASE_URL is not defined");
}

const pool = new pg.Pool({
    connectionString,
});

const adapter = new PrismaPg(pool);

console.log("DATABASE_URL loaded:", Boolean(process.env.DATABASE_URL));
console.log("DATABASE_URL preview:", process.env.DATABASE_URL?.replace(/:(.*?)@/, ":****@"));

export const prisma = new PrismaClient({
    adapter,
});