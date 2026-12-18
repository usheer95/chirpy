import { Router, Request, Response } from "express";
import { BadRequest } from "../error.js";
import { removeProfane } from "../utils.js";

import {z} from "zod";
import usersRouter from "./users.js";
import { chirps } from "../db/schema.js";
import chirpsRouter from "./chirps.js";
import loginRouter from "./login.js";

// Router for API 
const apiRouter = Router();

// Install the api routes
apiRouter.use('/users', usersRouter);
apiRouter.use('/chirps', chirpsRouter);
apiRouter.use('/login', loginRouter);

apiRouter.get('/healthz', (request, response) => {

    response.set({"Content-Type": "text/plain; charset=utf-8"});
    response.send('OK');
});


export default apiRouter;