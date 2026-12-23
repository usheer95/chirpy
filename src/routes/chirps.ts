import { Router, Request, Response } from "express";
import {z} from "zod";
import { createChirp, selectChipById, selectChirps } from "../db/queries/chirps.js";
import { BadRequest } from "../error.js";
import { removeProfane } from "../utils.js";
import { getBearerToken, validateJWT } from "../auth.js";
import { config } from "../config.js"

// Validation Schemas
const chirpSchema = z.object({"body": z.string().max(140)});

const chirpsRouter = Router();

// Create a chirp 
chirpsRouter.post("/", async (request: Request, response: Response) => {

    // Authenticate request
    const token = getBearerToken(request)
    const validatedUserId = validateJWT(token, config.api.secret)
    
    const validatedChirp = chirpSchema.safeParse(request.body);

    if (validatedChirp.success) {
        const cleanedBody = removeProfane(validatedChirp.data.body);
        const newChirp = await createChirp({userId: validatedUserId, body: cleanedBody});

        return response.status(201).send(JSON.stringify(newChirp));
    } else {
        throw new BadRequest(`Invalid chirp ${validatedChirp.error}`);
    }
});

// Read from chirps
chirpsRouter.get("/", async (request: Request, response: Response) => {

    // Validate the incoming request

    // Read from the database
    const selectedChirps = await selectChirps();


    return response.status(200).send(JSON.stringify(selectedChirps, undefined, 1));
    
    // Respond with the array of chirps with status 200

    // if something goes wrong we should responed with an error status 
});

chirpsRouter.get("/:chirpId", async (request: Request, response: Response) => {

    // Validate the request

    // select the single chirp using the parameter ID from the path parameter#
    const chirpId = request.params.chirpId;

    console.log(chirpId);
    
    // If the request is not as we expect then we should throw a bad request
    if (!chirpId) {
        throw new BadRequest("Request invalid, expected chirpId but does not exist.")
    }

    const selectedChirp = await selectChipById(chirpId.toString());

    console.log(selectedChirp)
    
    if (selectedChirp) {
        return response.status(200).send(JSON.stringify(selectedChirp));
    } else {
        return response.status(404).send();
    }
});

export default chirpsRouter;

// Testing 
/*
curl -X POST localhost:8080/api/chirps -H "Content-Type: application/json" -d '{"userId": "77e4fa54-cf7f-411f-aee2-5c341bf51837", "body": "hello world"}'

curl -X GET localhost:8080/api/chirps

*/