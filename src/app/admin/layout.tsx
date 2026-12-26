
import type { ReactNode } from "react";
import { AuthGuard } from "@/components/auth/auth-guard";
import { DashboardShell } from "@/components/shared/dashboard-shell";

export default function AdminLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <AuthGuard allowedRoles={["admin"]}>
            <DashboardShell type="admin">
                {children}
            </DashboardShell>
        </AuthGuard>
    );
}
