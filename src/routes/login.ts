import { Router, Request, Response } from "express";
import { PublicUser, User, getPublicUser } from "../db/schema.js"
import * as auth from "../auth.js";
import { z } from "zod";
import { BadRequest } from "../error.js";
import { selectUserByEmail } from "../db/queries/users.js";

// Validation
const loginRequestSchema = z.object({"email": z.email(), "password": z.string()});

// API
const loginRouter = Router();

loginRouter.post("/", async (request: Request, response: Response) => {

    // Validate the login request body
    const validation = loginRequestSchema.safeParse(request.body);

    if (validation.success) {

        const password = validation.data.password;
        const email = validation.data.email;
        
        const selectedUser: User = await selectUserByEmail(email);

        if(!selectedUser) {
            return response.status(401).send();
        }

        const passwordMatchResult: boolean = await auth.checkPasswordHash(selectedUser.hashedPassword, password);

        if(!passwordMatchResult) {
            return response.status(401).send();
        }

        const publicUser: PublicUser = getPublicUser(selectedUser);

        return response.status(200).send(JSON.stringify(publicUser));

    } else {
        throw new BadRequest(`${validation.error}`);  
    }
});

export default loginRouter;

