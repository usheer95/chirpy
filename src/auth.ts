import * as argon from "argon2"


export async function hashPassword(password: string) : Promise<string>
{
    const hash: string = await argon.hash(password);
    return hash;
}

export async function checkPasswordHash(hash: string, password: string) : Promise<boolean>
{
    const result: boolean = await argon.verify(hash, password);
    return result;
}