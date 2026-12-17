import { Router, Request, Response } from "express";
import { BadRequest } from "../error.js";
import { removeProfane } from "../utils.js";

import {z} from "zod";

// Router for API 
const apiRouter = Router();

apiRouter.get('/healthz', (request, response) => {

    response.set({"Content-Type": "text/plain; charset=utf-8"});
    response.send('OK');
});

const ChirpSchema = z.object({"body": z.string()});
type ResponseBody = {"error": string } | {"cleanedBody": string }

apiRouter.post('/validate_chirp', async (request, response) => {
    let responseBody: ResponseBody = {"error": "Something went wrong"};
    let status = 400;

    const validatedChrip = ChirpSchema.safeParse(request.body);

    if (validatedChrip.success) {
        const body = validatedChrip.data.body;

        if (body.length > 140) {
            throw new BadRequest("Chirp is too long. Max length is 140")
        } else {
            const cleanedBody = removeProfane(body);
            responseBody = {"cleanedBody": cleanedBody};
            status = 200;
        }
    }

    response.status(status).send(responseBody);
});

export default apiRouter;