
import type { ReactNode } from "react";
import { AuthGuard } from "@/components/auth/auth-guard";
import { DashboardShell } from "@/components/shared/dashboard-shell";

export default function StaffLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <AuthGuard allowedRoles={["staff"]}>
            <DashboardShell type="staff">
                {children}
            </DashboardShell>
        </AuthGuard>
    );
}
