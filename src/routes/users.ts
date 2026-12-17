import { Router, Request, Response, response } from "express";
import { createUser } from "../db/queries/users.js";
import { NewUser } from "../db/schema.js";
import { resourceUsage } from "node:process";

import {email, z} from "zod";
import { BadRequest } from "../error.js";
import { stat } from "node:fs";

const usersRouter = Router();

// Expected request form
const createUserRequestSchema = z.object({"email": z.email()})

usersRouter.post("/", async (request: Request, response: Response) => {

    // Get the email address from the reuest body.
    const validatedRequest = createUserRequestSchema.safeParse(request.body);

    if (validatedRequest.success) {

        const email: string = validatedRequest.data.email;
        const newUser: NewUser = {
            email: email
        }

        const newCreatedUser: NewUser = await createUser({email: email});
        console.log(newCreatedUser);
        response.status(201).send(JSON.stringify(newCreatedUser));
    } else {
        throw new BadRequest("Invalid request, please check request includes a valid email address.")
    }
});

export default usersRouter;


// Testing 
/*
curl -X POST localhost:8080/api/users -H "Content-Type: application/json" -d '{"email": "alastair@gmail.com"}'
*/

// 77e4fa54-cf7f-411f-aee2-5c341bf51837