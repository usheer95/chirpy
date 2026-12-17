import { Router, Request, Response, response } from "express";

const usersRouter = Router();

usersRouter.post("/", (request, response) => {
    response.send("HI")
});

export default usersRouter;