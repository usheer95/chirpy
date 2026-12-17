import { Request, Response, NextFunction} from "express";
import { config } from "./config.js";
import { BadRequest } from "./error.js";

export function middlewareMetricInc(req: Request, res: Response, next: NextFunction) : void
{
    config.api.fileServerHits++;
    next();
}

export function middlewareLogResponse(req: Request, res: Response, next: NextFunction) : void 
{
    res.on("finish", () => {

        const responseStatus = res.statusCode;

        if (responseStatus === 404) {
            console.log(`[NON-OK] ${req.method} ${req.url} - Status: ${responseStatus}`)
        }
    });

    next();
};

export function middlewareHandleError(err: Error, req: Request, res: Response, next: NextFunction)
{
    if (err instanceof BadRequest) {
        res.status(400).json({ error: err.message });
    } else {
        res.status(500).json({ error: "Something went wrong on our end" });
    }
}