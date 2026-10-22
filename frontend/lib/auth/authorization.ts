import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export class AuthorizationError extends Error {
    status: 401 | 403;

    constructor(message: string, status: 401 | 403) {
        super(message);
        this.name = "AuthorizationError";
        this.status = status;
    }
}

export type AdminUser = {
    id: string;
    name: string | null;
    email: string;
    image: string | null;
    role: "ADMIN" | "USER";
};

export type BlogWriterUser = {
    id: string;
    name: string | null;
    email: string;
    image: string | null;
    role: "ADMIN" | "USER";
    isBlogWriter: boolean;
};

export async function requireBlogWriterOrAdmin(
    currentUser?: (OwnerCheckUser & { isBlogWriter?: boolean }) | null
): Promise<BlogWriterUser> {
    let user: any = currentUser ?? null;

    if (!user) {
        const session = await auth();

        if (!session?.user?.id) {
            throw new AuthorizationError(
                "Authentication required.",
                401
            );
        }

        let dbUser;
        try {
            dbUser = await prisma.user.findUnique({
                where: {
                    id: session.user.id,
                },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    image: true,
                    role: true,
                    isBlogWriter: true,
                },
            });
        } catch (err: any) {
            if (
                err?.message?.includes("isBlogWriter") ||
                err?.code === "P2021" ||
                err?.code === "P2022"
            ) {
                const fallbackUser = await prisma.user.findUnique({
                    where: {
                        id: session.user.id,
                    },
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        image: true,
                        role: true,
                    },
                });
                if (fallbackUser) {
                    dbUser = {
                        ...fallbackUser,
                        isBlogWriter: false,
                    };
                }
            } else {
                throw err;
            }
        }

        if (!dbUser) {
            throw new AuthorizationError(
                "Authenticated user not found.",
                401
            );
        }

        user = dbUser;
    }

    if (!user.id) {
        throw new AuthorizationError(
            "Authentication required.",
            401
        );
    }

    if (user.role !== "ADMIN" && !user.isBlogWriter) {
        throw new AuthorizationError(
            "Blog writer access required.",
            403
        );
    }

    return user;
}

export async function assertBlogWriterOrAdmin(
    currentUser?: (OwnerCheckUser & { isBlogWriter?: boolean }) | null,
    customError?: NextResponse | string
): Promise<
    | { user: BlogWriterUser; error: null }
    | { user: null; error: NextResponse }
> {
    try {
        const user = await requireBlogWriterOrAdmin(currentUser);
        return { user, error: null };
    } catch (error) {
        if (customError instanceof NextResponse && isAuthorizationError(error) && error.status === 403) {
            return { user: null, error: customError };
        }
        const response = handleAuthorizationError(error);
        if (response) {
            return { user: null, error: response };
        }
        throw error;
    }
}
export async function requireAdmin(): Promise<AdminUser> {
    const session = await auth();

    if (!session?.user?.id) {
        throw new AuthorizationError(
            "Authentication required.",
            401
        );
    }

    const user = await prisma.user.findUnique({
        where: {
            id: session.user.id,
        },
        select: {
            id: true,
            name: true,
            email: true,
            image: true,
            role: true,
        },
    });

    if (!user) {
        throw new AuthorizationError(
            "Authenticated user not found.",
            401
        );
    }

    if (user.role !== "ADMIN") {
        throw new AuthorizationError(
            "Administrator access required.",
            403
        );
    }

    return user;
}

export function isAuthorizationError(
    error: unknown
): error is AuthorizationError {
    return error instanceof AuthorizationError;
}

export function handleAuthorizationError(error: unknown): NextResponse | null {
    if (isAuthorizationError(error)) {
        return NextResponse.json(
            { error: error.message },
            { status: error.status }
        );
    }
    return null;
}

export async function assertAdmin(): Promise<
    | { user: AdminUser; error: null }
    | { user: null; error: NextResponse }
> {
    try {
        const user = await requireAdmin();
        return { user, error: null };
    } catch (error) {
        const response = handleAuthorizationError(error);
        if (response) {
            return { user: null, error: response };
        }
        throw error;
    }
}

export type AuthenticatedUser = AdminUser;

export type OwnerCheckUser = {
    id: string;
    role?: string | null;
};

export async function requireOwnerOrAdmin(
    resourceOwnerId: string | null | undefined,
    currentUser?: OwnerCheckUser | null,
    errorMessage?: string
): Promise<AuthenticatedUser | OwnerCheckUser> {
    let user: OwnerCheckUser | null = currentUser ?? null;

    if (!user) {
        const session = await auth();

        if (!session?.user?.id) {
            throw new AuthorizationError(
                "Authentication required.",
                401
            );
        }

        const dbUser = await prisma.user.findUnique({
            where: {
                id: session.user.id,
            },
            select: {
                id: true,
                name: true,
                email: true,
                image: true,
                role: true,
            },
        });

        if (!dbUser) {
            throw new AuthorizationError(
                "Authenticated user not found.",
                401
            );
        }

        user = dbUser;
    }

    if (!user.id) {
        throw new AuthorizationError(
            "Authentication required.",
            401
        );
    }

    if (user.role !== "ADMIN" && (!resourceOwnerId || user.id !== resourceOwnerId)) {
        throw new AuthorizationError(
            errorMessage || "You do not have permission to access this resource.",
            403
        );
    }

    return user;
}

export async function assertOwnerOrAdmin(
    resourceOwnerId: string | null | undefined,
    currentUser?: OwnerCheckUser | null,
    customError?: NextResponse | string
): Promise<
    | { user: AuthenticatedUser | OwnerCheckUser; error: null }
    | { user: null; error: NextResponse }
> {
    try {
        const user = await requireOwnerOrAdmin(
            resourceOwnerId,
            currentUser,
            typeof customError === "string" ? customError : undefined
        );
        return { user, error: null };
    } catch (error) {
        if (customError instanceof NextResponse && isAuthorizationError(error) && error.status === 403) {
            return { user: null, error: customError };
        }
        const response = handleAuthorizationError(error);
        if (response) {
            return { user: null, error: response };
        }
        throw error;
    }
}