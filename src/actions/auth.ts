"use server";

import { prisma } from "@/lib/db";
import { AuthService } from "@/lib/services/auth.service";
import bcryptjs from "bcryptjs";
import { z } from "zod";

const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export async function registerUser(formData: z.infer<typeof registerSchema>) {
  try {
    const { email, password } = registerSchema.parse(formData);

    // 1. Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return { success: false, error: "Email is already registered" };
    }

    // 2. Hash Password
    const passwordHash = await bcryptjs.hash(password, 10);

    // 3. Generate Anonymous ID
    const anonymousId = await AuthService.generateAnonymousId();

    // 4. Create User
    await prisma.user.create({
      data: {
        email,
        passwordHash,
        anonymousId,
      },
    });

    return { success: true };
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.issues[0].message };
    }
    return { success: false, error: "An unexpected error occurred. Please try again." };
  }
}
