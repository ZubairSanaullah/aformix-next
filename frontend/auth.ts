import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validations/auth";
import { authConfig } from "./auth.config";

export class EmailNotVerifiedError extends CredentialsSignin {
    code = "email_not_verified";
}

export const { handlers, signIn, signOut, auth } = NextAuth({
    ...authConfig,
    adapter: PrismaAdapter(prisma),

    providers: [
        Credentials({
            name: "Credentials",

            credentials: {
                email: {
                    label: "Email",
                    type: "email",
                },
                password: {
                    label: "Password",
                    type: "password",
                },
            },

            async authorize(credentials) {
                const result = loginSchema.safeParse(credentials);

                if (!result.success) {
                    return null;
                }

                const { email, password } = result.data;
                const normalizedEmail = email.trim().toLowerCase();

                const user = await prisma.user.findUnique({
                    where: {
                        email: normalizedEmail,
                    },
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        password: true,
                        image: true,
                        role: true,
                        emailVerified: true,
                    },
                });

                if (!user || !user.password) {
                    return null;
                }

                const passwordMatches = await bcrypt.compare(
                    password,
                    user.password
                );

                if (!passwordMatches) {
                    return null;
                }

                if (!user.emailVerified) {
                    throw new EmailNotVerifiedError();
                }

                return {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    image: user.image,
                    role: user.role,
                    emailVerified: user.emailVerified,
                };
            },
        }),
    ],

    callbacks: {
        ...authConfig.callbacks,
        async jwt({ token, user, trigger, session }) {
            if (user) {
                token.role = user.role;
                token.emailVerified = user.emailVerified;
            }

            if (trigger === "update") {
                if (session?.name !== undefined && typeof session.name === "string") {
                    token.name = session.name.trim().slice(0, 100);
                }
                if (session?.image !== undefined) {
                    token.picture = typeof session.image === "string" ? session.image : null;
                }

                if (token.sub) {
                    const dbUser = await prisma.user.findUnique({
                        where: { id: token.sub },
                        select: {
                            name: true,
                            image: true,
                            role: true,
                            emailVerified: true,
                        },
                    });

                    if (dbUser) {
                        token.name = dbUser.name;
                        token.picture = dbUser.image;
                        token.role = dbUser.role;
                        token.emailVerified = dbUser.emailVerified;
                    }
                }
            }

            return token;
        },

        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.sub!;
                session.user.role = token.role as string;
                session.user.emailVerified = (token.emailVerified as Date | null) ?? null;
                if (token.name) {
                    session.user.name = token.name;
                }
                session.user.image = (token.picture as string | null) ?? null;
            }

            return session;
        },
    },

    secret: process.env.AUTH_SECRET,
});