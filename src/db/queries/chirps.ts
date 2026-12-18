import { asc, eq} from "drizzle-orm";
import { db } from "../index.js";
import { chirps, NewChirp, Chirp} from "../schema.js";


export async function createChirp(chirp: NewChirp) : Promise<NewChirp> 
{
    const [createdChirp] = await db.insert(chirps).values({userId: chirp.userId, body: chirp.body}).returning();
    return createdChirp;
}

export async function selectChirps() : Promise<Chirp[]>
{
    const selectedChirps: Chirp[] = await db.select().from(chirps).orderBy(asc(chirps.createdAt));
    return selectedChirps;
}

export async function selectChipById(chirpId: string) : Promise<Chirp | undefined>
{
    const [selectedChirp] = await db.select().from(chirps).where(eq(chirps.id, chirpId));
    return selectedChirp;
}