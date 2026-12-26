
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/shared/logo";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    CalendarDays,
    UserRound,
    Users,
    ClipboardList,
    Settings,
    LogOut,
    Bell,
    Stethoscope,
    Building2,
    FileText,
    FlaskConical,
    Clock3,
    HeartPulse,
    Pill,
    Activity,
    ClipboardCheck,
    CreditCard,
    UserCog,
} from "lucide-react";
import type { ReactNode } from "react";

type DashboardType = "patient" | "staff" | "admin";

type NavItem = {
    label: string;
    href: string;
    icon: typeof LayoutDashboard;
};

const navigation: Record<DashboardType, NavItem[]> = {
    patient: [
        { label: "Overview", href: "/patient", icon: LayoutDashboard },
        { label: "Appointments", href: "/patient/appointments", icon: CalendarDays },
        { label: "Book Appointment", href: "/patient/book-appointment", icon: ClipboardCheck },
        { label: "My Doctors", href: "/patient/doctors", icon: Stethoscope },
        { label: "Medical Records", href: "/patient/medical-records", icon: FileText },
        { label: "Prescriptions", href: "/patient/prescriptions", icon: Pill },
        { label: "Lab Reports", href: "/patient/lab-reports", icon: FlaskConical },
        { label: "Admissions", href: "/patient/admissions", icon: Building2 },
        { label: "Billing", href: "/patient/billing", icon: CreditCard },
        { label: "Notifications", href: "/patient/notifications", icon: Bell },
        { label: "My Profile", href: "/patient/profile", icon: UserRound },
        { label: "Settings", href: "/patient/settings", icon: Settings },
    ],

    staff: [
        { label: "Overview", href: "/staff", icon: LayoutDashboard },
        { label: "Appointments", href: "/staff/appointments", icon: CalendarDays },
        { label: "Patients", href: "/staff/patients", icon: Users },
        { label: "Consultations", href: "/staff/consultations", icon: Stethoscope },
        { label: "Prescriptions", href: "/staff/prescriptions", icon: Pill },
        { label: "Laboratory", href: "/staff/laboratory", icon: FlaskConical },
        { label: "My Schedule", href: "/staff/schedule", icon: Clock3 },
        { label: "Notifications", href: "/staff/notifications", icon: Bell },
        { label: "My Profile", href: "/staff/profile", icon: UserRound },
        { label: "Settings", href: "/staff/settings", icon: Settings },
    ],

    admin: [
        { label: "Overview", href: "/admin", icon: LayoutDashboard },
        { label: "Patients", href: "/admin/patients", icon: Users },
        { label: "Staff", href: "/admin/staff", icon: UserCog },
        { label: "Doctors", href: "/admin/doctors", icon: Stethoscope },
        { label: "Departments", href: "/admin/departments", icon: Building2 },
        { label: "Appointments", href: "/admin/appointments", icon: CalendarDays },
        { label: "Services", href: "/admin/services", icon: HeartPulse },
        { label: "Reports", href: "/admin/reports", icon: Activity },
        { label: "News", href: "/admin/news", icon: FileText },
        { label: "Messages", href: "/admin/messages", icon: Bell },
        { label: "Settings", href: "/admin/settings", icon: Settings },
    ],
};

const labels: Record<DashboardType, string> = {
    patient: "Patient Portal",
    staff: "Staff Workspace",
    admin: "Hospital Administration",
};

function isActiveRoute(pathname: string, href: string) {
    if (href === "/patient" || href === "/staff" || href === "/admin") {
        return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
}

export function DashboardShell({
    type,
    children,
}: {
    type: DashboardType;
    children: ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, logout } = useAuth();

    const menuItems = navigation[type];

    const handleLogout = () => {
        logout();
        router.replace("/auth/login");
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Desktop sidebar */}
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col border-r border-border bg-surface lg:flex">
                <div className="border-b border-border px-6 py-6">
                    <Logo />
                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                        {labels[type]}
                    </p>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto p-4">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const active = isActiveRoute(pathname, item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all",
                                    active
                                        ? "bg-primary/10 font-semibold text-primary"
                                        : "text-muted hover:bg-surface-secondary hover:text-foreground"
                                )}
                            >
                                <Icon size={18} />
                                <span>{item.label}</span>
                                {active && (
                                    <span className="ml-auto size-1.5 rounded-full bg-primary" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="border-t border-border p-4">
                    <div className="mb-4 flex items-center gap-3 rounded-xl bg-surface-secondary p-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                            <UserRound size={19} />
                        </div>
                        <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-foreground">
                                {user?.name || "Hospital User"}
                            </p>
                            <p className="truncate text-[10px] capitalize text-muted">
                                {user?.staffRole?.replaceAll("_", " ") || user?.role}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-muted transition hover:bg-danger/10 hover:text-danger"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main area */}
            <div className="lg:pl-[260px]">
                <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-border bg-background/90 px-5 backdrop-blur-xl sm:px-8">
                    <div>
                        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                            ODA GOVERNMENT HOSPITAL / {type.toUpperCase()}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-foreground">
                            {labels[type]}
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <div className="hidden text-right sm:block">
                            <p className="text-xs font-semibold text-foreground">
                                {user?.name || "Hospital User"}
                            </p>
                            <p className="text-[10px] capitalize text-muted">
                                {user?.staffRole?.replaceAll("_", " ") || user?.role}
                            </p>
                        </div>
                    </div>
                </header>

                <main className="min-h-[calc(100vh-76px)] p-5 pb-24 sm:p-8 lg:pb-8">
                    {children}
                </main>
            </div>

            {/* Mobile bottom navigation */}
            <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface/95 px-1 py-2 backdrop-blur-xl lg:hidden">
                <div className="flex items-center justify-around gap-1">
                    {menuItems.slice(0, 5).map((item) => {
                        const Icon = item.icon;
                        const active = isActiveRoute(pathname, item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-label={item.label}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                    "flex min-w-0 flex-1 flex-col items-center gap-1 rounded-lg px-1 py-1.5 text-[9px] transition",
                                    active
                                        ? "font-semibold text-primary"
                                        : "text-muted"
                                )}
                            >
                                <Icon size={19} />
                                <span className="max-w-full truncate">{item.label}</span>
                            </Link>
                        );
                    })}

                    <button
                        onClick={handleLogout}
                        className="flex min-w-0 flex-1 flex-col items-center gap-1 rounded-lg px-1 py-1.5 text-[9px] text-muted"
                    >
                        <LogOut size={19} />
                        <span>Sign Out</span>
                    </button>
                </div>
            </nav>
        </div>
    );
}
