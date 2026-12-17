import { Router, Request, Response } from "express";
import { config } from "../config.js";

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

adminRouter.post('/reset', (request, response) => {

    config.api.fileServerHits = 0;
    response.send("Reset complete");
});

export default adminRouter;