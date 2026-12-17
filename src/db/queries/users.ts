import {db} from "../index.js";
import  { NewUser, users } from "../schema.js";


export async function createUser(user: NewUser) : Promise<NewUser>
{
    const [createdUser] = await db.insert(users).values(user).onConflictDoNothing().returning();
    return createdUser;
}

export async function deleteAllUsers() 
{
    await db.delete(users);
}