import { Router, Request, Response } from "express";
import { PublicUser, User, getPublicUser } from "../db/schema.js"
import * as auth from "../auth.js";
import { z } from "zod";
import { BadRequest } from "../error.js";
import { selectUserByEmail } from "../db/queries/users.js";
import { config } from "../config.js";

// Validation
const loginRequestSchema = z.object({"email": z.email(), "password": z.string(), "expiresInSeconds": z.number().optional()});

// API
const loginRouter = Router();

const ONE_HOUR_IN_SECONDS=3600

function calculateExpirationTime(expiresInSeconds: number | undefined) 
{
    // If not specified default expiration time is 1 hour
    if (!expiresInSeconds) return ONE_HOUR_IN_SECONDS;

    // Cap expiration time to max of 1 hour
    if (expiresInSeconds > ONE_HOUR_IN_SECONDS) return ONE_HOUR_IN_SECONDS;

    return expiresInSeconds;
}


loginRouter.post("/", async (request: Request, response: Response) => {

    // Validate the login request body
    const validation = loginRequestSchema.safeParse(request.body);

    if (validation.success) {

        const password = validation.data.password;
        const email = validation.data.email;
        const expiresInSeconds = calculateExpirationTime(validation.data.expiresInSeconds);
        
        const selectedUser: User = await selectUserByEmail(email);

        if(!selectedUser) {
            return response.status(401).send();
        }

        const passwordMatchResult: boolean = await auth.checkPasswordHash(selectedUser.hashedPassword, password);

        if(!passwordMatchResult) {
            return response.status(401).send();
        }

        const publicUser: PublicUser = getPublicUser(selectedUser);

        // create a valid token 
        const jwt = auth.makeJWT(publicUser.id, expiresInSeconds, config.api.secret);

        const fullResponse = {...publicUser, "token": jwt}

        return response.status(200).send(JSON.stringify(fullResponse));

    } else {
        throw new BadRequest(`${validation.error}`);  
    }
});

export default loginRouter;

