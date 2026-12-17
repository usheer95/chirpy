import { Router, Request, Response } from "express";
import {z} from "zod";
import { createChirp } from "../db/queries/chirps.js";
import { BadRequest } from "../error.js";
import { removeProfane } from "../utils.js";

// Validation Schemas
const chirpSchema = z.object({"userId": z.string(), "body": z.string().max(140)});

const chirpsRouter = Router();

chirpsRouter.post("/", async (request: Request, response: Response) => {

    const validatedChirp = chirpSchema.safeParse(request.body);

    if (validatedChirp.success) {
        const cleanedBody = removeProfane(validatedChirp.data.body);
        const newChirp = await createChirp({userId: validatedChirp.data.userId, body: cleanedBody});
        return response.status(201).send(JSON.stringify(newChirp));
    } else {
        throw new BadRequest(`Invalid chirp ${validatedChirp.error}`);
    }
});

export default chirpsRouter;

// Testing 
/*
curl -X POST localhost:8080/api/chirps -H "Content-Type: application/json" -d '{"userId": "77e4fa54-cf7f-411f-aee2-5c341bf51837", "body": "hello world"}'
*/