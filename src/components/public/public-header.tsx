"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
    ArrowUpRight,
    Menu,
    X,
    HeartPulse,
} from "lucide-react";
import { publicNavigation, hospitalInfo } from "@/data/public-content";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

export function PublicHeader() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
            <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
                <Link
                    href="/"
                    className="flex min-w-0 items-center gap-3"
                    onClick={() => setMobileOpen(false)}
                >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                        <HeartPulse size={24} />
                    </span>

                    <span className="min-w-0">
                        <span className="block truncate text-sm font-bold tracking-tight text-foreground sm:text-base">
                            {hospitalInfo.name}
                        </span>
                        <span className="block text-[11px] tracking-wide text-muted">
                            {hospitalInfo.location}
                        </span>
                    </span>
                </Link>

                <nav className="hidden items-center gap-5 xl:flex">
                    {publicNavigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "whitespace-nowrap text-[13px] font-medium transition-colors hover:text-primary",
                                isActive(item.href)
                                    ? "text-primary"
                                    : "text-muted"
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center gap-3 xl:flex">
                    <ThemeToggle />
                    <Link
                        href="/appointments"
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                    >
                        Appointments
                        <ArrowUpRight size={16} />
                    </Link>
                </div>

                <div className="flex items-center gap-2 xl:hidden">
                    <ThemeToggle />
                    <button
                        type="button"
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        onClick={() => setMobileOpen((value) => !value)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground"
                    >
                        {mobileOpen ? <X size={21} /> : <Menu size={21} />}
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <div className="border-t border-border bg-background px-4 pb-5 pt-3 shadow-xl xl:hidden">
                    <nav className="mx-auto flex max-w-[1440px] flex-col">
                        {publicNavigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className={cn(
                                    "border-b border-border py-3 text-sm font-medium",
                                    isActive(item.href)
                                        ? "text-primary"
                                        : "text-foreground"
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}

                        <Link
                            href="/appointments"
                            onClick={() => setMobileOpen(false)}
                            className="mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-primary-foreground"
                        >
                            Book an Appointment
                            <ArrowUpRight size={17} />
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}