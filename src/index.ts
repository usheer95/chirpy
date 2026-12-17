// Migration imports for drizzle orm and postgres client 
import postgres from "postgres";
import { migrate } from "drizzle-orm/postgres-js/migrator"
import { drizzle } from "drizzle-orm/postgres-js"

// API imports
import express, { type Express, type Response, type Request, request, NextFunction, response } from "express";
import { middlewareHandleError, middlewareLogResponse, middlewareMetricInc } from "./middleware.js";

// API Routers
import adminRouter from "./routes/admin.js";
import apiRouter from "./routes/api.js";

// My imports
import { config } from "./config.js";

// Routine automated migration step on node server start up
const migrationClient = postgres(config.api.dbURL, { max: 1});
await migrate(drizzle(migrationClient), config.db.migrationConfig);

// Set routes and routers
const app: Express = express();
const PORT: number = 8080;

// Root
app.use(express.json());
app.use("/", middlewareLogResponse);

// Application static html, CSS and JS
app.use("/app", middlewareMetricInc, express.static("./src/app"));

// Routers
app.use("/admin", adminRouter)

app.use("/api", apiRouter);

app.use(middlewareHandleError);

app.listen(PORT, () => {
    console.log(`Starting server, listening on port ${PORT}`);
});