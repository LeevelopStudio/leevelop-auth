import { prisma } from "../lib/prisma";
import { comparePassword, hashPassword } from "../utils/hash";
import { signAccessToken } from "../utils/jwt";

export async function registerUser(input: {
    name?: string;
    email: string;
    password: string;
}) {
    const existingUser = await prisma.user.findUnique({
        where: { email: input.email },
    });

    if (existingUser) {
        throw new Error("Invalid credentials");
    }

    const passwordHash = await hashPassword(input.password);

    const user = await prisma.user.create({
        data: {
            name: input.name,
            email: input.email,
            passwordHash,
            provider: "LOCAL",
        },
    });

    const token = signAccessToken({
        userId: user.id,
        email: user.email,
    });

    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        },
        token,
    };
}

export async function loginUser(input: {
    email: string;
    password: string;
}) {
    const user = await prisma.user.findUnique({
        where: { email: input.email },
    });

    if (!user || !user.passwordHash) {
        throw new Error("Invalid credentials");
    }

    const isValid = await comparePassword(input.password, user.passwordHash);

    if (!isValid) {
        throw new Error("Invalid credentials");
    }

    const token = signAccessToken({
        userId: user.id,
        email: user.email,
    });
    
    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        },
        token,
    };
}

export async function getCurrentUser(userId: string) {
    const user = await prisma.user.findUnique({
        where: { id: userId },
    });

    if (!user) {
        throw new Error("Invalid credentials");
    }

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        provider: user.provider,
        createAt: user.createAt,
    };
}