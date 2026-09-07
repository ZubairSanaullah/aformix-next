import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/auth";

import WorkspaceLayoutClient from "./WorkspaceLayoutClient";

export const dynamic = "force-dynamic";

interface WorkspaceLayoutProps {
    children: ReactNode;
}

export default async function WorkspaceLayout({
    children,
}: WorkspaceLayoutProps) {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    return (
        <SessionProvider session={session}>
            <WorkspaceLayoutClient user={session.user}>
                {children}
            </WorkspaceLayoutClient>
        </SessionProvider>
    );
}