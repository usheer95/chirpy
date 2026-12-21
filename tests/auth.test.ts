import { describe, it, expect, beforeAll } from "vitest";
import { makeJWT,  validateJWT, checkPasswordHash, hashPassword, TokenValidationError} from "../src/auth.js"
import { TokenExpiredError } from "jsonwebtoken";


describe("Password Hashing", () => {

    const password1 = "passwordOne";
    const password2 = "passwordTwo";

    let passwordHash1: string;
    let passwordHash2: string;


    beforeAll(async () => {
        passwordHash1 = await hashPassword(password1);
        passwordHash2 = await hashPassword(password2);
    });

    it("Can create password hash and validate it", async () => {
        const result = await checkPasswordHash(passwordHash1, password1);
        expect(result).toBe(true);
    });

    it("Can detect incorrect password against password hash", async () => {
        const result = await checkPasswordHash(passwordHash1, password2);
        expect(result).toBe(false);
    });
});

describe("JWT Tokens", () => {

    const ourSecret = "mysecret";
    const ourUserId = "123456";
    

    let validToken: string;
    let invalidToken: string;
    let expiredToken: string;


    beforeAll(async () => {
        validToken = makeJWT(ourUserId, 60, ourSecret);
        invalidToken = makeJWT(ourUserId, 60, "notOurSecret")
        expiredToken = makeJWT(ourUserId, -60, ourSecret);

    })

    it("Can validate a valid token", async() => {
        
        const result = validateJWT(validToken, ourSecret);
        expect(result).toBe(ourUserId);
    });

    it("Can detect an invalid token", async() => {
        expect(() => validateJWT(invalidToken, ourSecret)).toThrow(TokenValidationError);
    });


    it("Can detect an expired token", async() => {
        expect(() => validateJWT(expiredToken, ourSecret)).toThrow(TokenValidationError);
    });
});
