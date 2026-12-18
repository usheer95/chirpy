import { Router, Request, Response } from "express";
import { insertUser } from "../db/queries/users.js";
import { NewUser, User, PublicUser, getPublicUser } from "../db/schema.js";
import * as auth from "../auth.js";

import { z } from "zod";
import { BadRequest } from "../error.js";

const usersRouter = Router();

// Expected request form
const createUserRequestSchema = z.object({"email": z.email(), "password": z.string()})

usersRouter.post("/", async (request: Request, response: Response) => {

    // Get the email address from the reuest body.
    const validatedRequest = createUserRequestSchema.safeParse(request.body);

    if (validatedRequest.success) {

        const userToInsert: NewUser = {
            email: validatedRequest.data.email,
            hashedPassword: await auth.hashPassword(validatedRequest.data.password)
        }

        const insertedUser : User = await insertUser(userToInsert);
        const publicUser: PublicUser = getPublicUser(insertedUser);

        response.status(201).send(JSON.stringify(publicUser));

    } else {

        throw new BadRequest(`${validatedRequest.error}`);
    }
});

export default usersRouter;


// Testing 
/*
curl -X POST localhost:8080/api/users -H "Content-Type: application/json" -d '{"email": "alastair@gmail.com"}'
*/

// 77e4fa54-cf7f-411f-aee2-5c341bf51837