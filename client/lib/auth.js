import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import clientPromise from "./mongodb";

let auth = null;

export async function getAuth() {
  if (!auth) {
    const mongoClient = await clientPromise;
    auth = betterAuth({
      database: mongodbAdapter(mongoClient.db(), { client: mongoClient }),
      secret: process.env.BETTER_AUTH_SECRET,
      baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
      emailAndPassword: {
        enabled: true,
        requireEmailVerification: false,
      },
      user: {
        additionalFields: {
          role: {
            type: "string",
            required: false,
            defaultValue: "waiter",
            input: false,
          },
        },
      },
      session: {
        expiresIn: 60 * 60 * 24 * 7,
        updateAge: 60 * 60 * 24,
      },
      trustedOrigins: [process.env.BETTER_AUTH_URL || "http://localhost:3000"],
      plugins: [nextCookies()],
    });
  }

  return auth;
}

export async function getSession() {
  const authInstance = await getAuth();
  const { headers } = await import("next/headers");
  return authInstance.api.getSession({
    headers: await headers(),
  });
}

export async function requireStaffSession() {
  const session = await getSession();

  if (!session?.user) {
    return null;
  }

  const staffRoles = ["admin", "manager", "waiter", "kitchen"];

  if (!staffRoles.includes(session.user.role)) {
    return null;
  }

  return session;
}
