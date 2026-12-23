import * as argon from "argon2"
import jwt from "jsonwebtoken"
import type { JwtPayload } from "jsonwebtoken"
import { BadRequest } from "./error.js"
import { Request } from "express";

type TokenPayload = Required<Pick<JwtPayload, "iss" | "sub" | "iat" | "exp">>

export class TokenValidationError extends Error {
    constructor(public readonly code: "expired" | "invalid" | "token not active", options?: ErrorOptions)
    {
        super(`Token ${code}`, options);
        this.name = "AuthError";
    }
}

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

export function makeJWT(userID: string, expiresIn: number, secret: string): string
{
    const issuedAt: number = Math.floor(Date.now() / 1000); 

    const payload : TokenPayload = { 
        "iss": "chirpy",
        "sub": userID,
        "iat": issuedAt,
        "exp": issuedAt + expiresIn
    }

    return jwt.sign(payload, secret);
};

export function validateJWT(tokenString: string, secret: string) : string 
{
    try {
        const payload: TokenPayload = jwt.verify(tokenString, secret) as TokenPayload;
        return payload.sub;

    } catch(error) {
        if (error instanceof jwt.TokenExpiredError) {
            throw new TokenValidationError("expired", {cause: error});
        }

        if (error instanceof jwt.JsonWebTokenError || error instanceof SyntaxError) {
            throw new TokenValidationError("invalid", {cause: error});
        }

        throw error; // Unexpected error
    }
}

export function extractBearerTokenFromAuthHeader(authHeader: string | undefined) : string
{
    if (!authHeader) throw new BadRequest("Authorization header is empty");

    const headerParts: string[] = authHeader.split(" ");

    if (headerParts.length !== 2) throw new BadRequest("Invalid authorization header format");

    const type = headerParts.at(0)?.trim();

    if (type !== "Bearer") throw new BadRequest("Expected authorization header type to be Bearer");

    const token = headerParts.at(1)?.trim();

    if (!token) throw new BadRequest("Authorization header doesn't include a token.");

    return token;
}

export function getBearerToken(req: Request) : string
{
    const authHeader = req.get("Authorization")

    if (!authHeader) throw new BadRequest("Unable to authentiate request as no authentication header given.");

    const token = extractBearerTokenFromAuthHeader(authHeader);

    return token
}

