import { Request, Response } from "express";
import { z } from "zod";
import { getCurrentUser, loginUser, registerUser } from "../services/auth.service";
import { AuthenticatedRequest } from "../middleware/auth.middleware";

const registerSchema = z.object({
    name: z.string().min(2).optional(),
    email: z.email(),
    password: z.string().min(6),
});

const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(6),
});

export async function register(req: Request, res: Response) {
    try {
        const input = registerSchema.parse(req.body);
        const result = await registerUser(input);
        return res.status(201).json(result);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ message: "Invalid input", issues: error.issues });
        }

        return res.status(400).json({
            message: error instanceof Error ? error.message : "Registration failed",
        });
    }
}

export async function login(req: Request, res: Response) {
    try {
        const input = loginSchema.parse(req.body);
        const result = await loginUser(input);
        return res.status(200).json(result);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ message: "Invalid input", issues: error.issues });
        }

        return res.status(400).json({
            message: error instanceof Error ? error.message : "Login failed",
        });
    }
}

export async function me(req: AuthenticatedRequest, res: Response) {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const user = await getCurrentUser(req.user.userId);
        return res.status(200).json(user);
    } catch (error) {
        return res.status(400).json({
            message: error instanceof Error ? error.message : "Could not fetch user",
        });
    }
}