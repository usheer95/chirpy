
import type { MigrationConfig } from "drizzle-orm/migrator";
import { platform } from "node:os";
import { env } from "node:process";

// Load environment variables from .env file
process.loadEnvFile()

function envOrThrow(key: string) : string
{
    let value = process.env[key];

    if (value) return value;

    throw Error(`Key ${key} does not exist within the process environment.`)
}

type ApiConfig = {
    fileServerHits: number,
    dbURL: string,
    port: number,
    platform: string
    secret: string
}

type DBConfig = {
    conn: string,
    migrationConfig: MigrationConfig
}

type Config = {
    api: ApiConfig,
    db: DBConfig
}

const migrationConfig: MigrationConfig = {
    migrationsFolder: "src/migrations"
}

export let config: Config =  {
    api: {fileServerHits: 0, dbURL: envOrThrow("DB_URL"), port: Number(envOrThrow("PORT")), platform: envOrThrow("PLATFORM"), secret: envOrThrow("SERVER_SECRET")},
    db: {conn: "", migrationConfig}
}

