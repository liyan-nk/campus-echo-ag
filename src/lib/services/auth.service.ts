import { prisma } from "../db";
import { customAlphabet } from "nanoid";

/**
 * AuthService handles the core business logic for user identity.
 * In Campus Echo, privacy is paramount. This service ensures that users
 * receive a persistent, cryptographically generated "anonymous identifier" 
 * upon account creation, separating their real email from their public persona.
 */
export class AuthService {
  /**
   * Generates a unique anonymous identifier (e.g., Echo#4819)
   */
  static async generateAnonymousId(): Promise<string> {
    const nanoid = customAlphabet("1234567890abcdefghijklmnopqrstuvwxyz", 4);
    let isUnique = false;
    let newId = "";

    while (!isUnique) {
      newId = `Echo#${nanoid()}`;
      const existing = await prisma.user.findUnique({
        where: { anonymousId: newId },
      });
      if (!existing) {
        isUnique = true;
      }
    }

    return newId;
  }

  /**
   * Safe fetch for the currently authenticated user's data
   */
  static async getUserById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      // Important: Only return safe fields
      select: {
        id: true,
        email: true,
        role: true,
        anonymousId: true,
        isBanned: true,
        reputation: true,
      },
    });
  }
}
