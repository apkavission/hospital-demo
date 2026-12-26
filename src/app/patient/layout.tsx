
import type { ReactNode } from "react";
import { AuthGuard } from "@/components/auth/auth-guard";
import { DashboardShell } from "@/components/shared/dashboard-shell";

export default function PatientLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <AuthGuard allowedRoles={["patient"]}>
            <DashboardShell type="patient">
                {children}
            </DashboardShell>
        </AuthGuard>
    );
}
