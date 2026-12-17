import { db } from "../index.js";
import { chirps, NewChirp } from "../schema.js";

export async function createChirp(chirp: NewChirp) : Promise<NewChirp> 
{
    const [createdChirp] = await db.insert(chirps).values({userId: chirp.userId, body: chirp.body}).returning();
    return createdChirp;
}