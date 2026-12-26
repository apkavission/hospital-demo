
"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import type { UserRole } from "@/types/auth";
import { getRoleHome } from "@/lib/auth/permissions";

export function AuthGuard({
    children,
    allowedRoles,
}: {
    children: ReactNode;
    allowedRoles: UserRole[];
}) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (loading) return;

        if (!user) {
            router.replace("/auth/login");
            return;
        }

        if (!allowedRoles.includes(user.role)) {
            router.replace(getRoleHome(user.role));
        }
    }, [user, loading, allowedRoles, router]);

    if (loading || !user || !allowedRoles.includes(user.role)) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <div className="text-center">
                    <div className="mx-auto size-10 animate-spin rounded-full border-2 border-border border-t-primary" />
                    <p className="mt-4 text-sm text-muted">
                        Preparing your workspace...
                    </p>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
