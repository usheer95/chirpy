import { Router, Request, Response } from "express";
import { config } from "../config.js";
import { deleteAllUsers } from "../db/queries/users.js";

const adminRouter = Router();

adminRouter.get('/metrics', (request, response) => {
    response.set({"Content-Type": "text/html; charset=utf-8"})
    response.send(`<html>
                       <body>
                           <h1>Welcome, Chirpy Admin</h1>
                           <p>Chirpy has been visited ${config.api.fileServerHits} times!</p>
                       </body>
                   </html>`
    );
});

adminRouter.post('/reset', async (request, response) => {

    if(config.api.platform !== "dev") {
        return response.sendStatus(403);
    }

    await deleteAllUsers();
    config.api.fileServerHits = 0;
    return response.send("Reset complete");
});

export default adminRouter;



// Testing
/*
curl -X POST localhost:8080/admin/reset
*/