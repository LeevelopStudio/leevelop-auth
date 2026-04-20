import jwt from "jsonwebtoken";
import { env } from "../config/env";

type TokenPayload = {
    userId: string;
    email: string;
};

export function signAccessToken(payload: TokenPayload): string {
    return jwt.sign(payload, env.JWT_SECRET, { expiresIn: "7d" });
}

export function verifyAccessToken(token: string): TokenPayload {
    return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
}