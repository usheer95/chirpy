import {db} from "../index.js";
import {eq} from "drizzle-orm"
import  { NewUser, users, User} from "../schema.js";


export async function insertUser(user: NewUser) : Promise<User>
{
    const [createdUser] = await db.insert(users).values(user).onConflictDoNothing().returning();
    return createdUser;
}

export async function deleteAllUsers() 
{
    await db.delete(users);
}

export async function selectUserByEmail(email: string) : Promise<User>
{
    const [selectedUser] : User[] = await db.select().from(users).where(eq(users.email, email));
    return selectedUser;
}