import Link from "next/link";
import {
    ArrowUpRight,
    HeartPulse,
    MapPin,
    ShieldCheck,
} from "lucide-react";
import { hospitalInfo, publicNavigation } from "@/data/public-content";

export function PublicFooter() {
    return (
        <footer className="border-t border-border bg-surface">
            <div className="mx-auto max-w-[1440px] px-4 pb-8 pt-16 sm:px-6 lg:px-10">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-3">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                                <HeartPulse size={25} />
                            </span>
                            <span>
                                <span className="block font-bold text-foreground">
                                    {hospitalInfo.name}
                                </span>
                                <span className="text-xs text-muted">
                                    {hospitalInfo.location}
                                </span>
                            </span>
                        </Link>

                        <p className="mt-6 max-w-md text-sm leading-7 text-muted">
                            {hospitalInfo.tagline} This demonstration website is
                            designed to provide an organised digital information
                            experience for patients and visitors.
                        </p>

                        <div className="mt-6 flex items-start gap-3 text-sm text-muted">
                            <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
                            <span>{hospitalInfo.location}</span>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold text-foreground">Quick Links</h3>
                        <div className="mt-5 flex flex-col gap-3">
                            {publicNavigation.slice(0, 6).map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-sm text-muted transition hover:text-primary"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold text-foreground">
                            Patient Resources
                        </h3>
                        <div className="mt-5 flex flex-col gap-3">
                            <Link href="/patient-information" className="text-sm text-muted hover:text-primary">
                                Patient Information
                            </Link>
                            <Link href="/appointments" className="text-sm text-muted hover:text-primary">
                                Appointment Information
                            </Link>
                            <Link href="/health-resources" className="text-sm text-muted hover:text-primary">
                                Health Resources
                            </Link>
                            <Link href="/contact" className="text-sm text-muted hover:text-primary">
                                Contact Information
                            </Link>
                            <Link href="/privacy-policy" className="text-sm text-muted hover:text-primary">
                                Privacy Policy
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mt-14 flex flex-col justify-between gap-5 border-t border-border pt-7 sm:flex-row sm:items-center">
                    <p className="text-xs text-muted">
                        © 2026 {hospitalInfo.name}. Demo website.
                    </p>

                    <div className="flex items-center gap-2 text-xs text-muted">
                        <ShieldCheck size={15} className="text-primary" />
                        Demonstration content — verify official information before publication.
                        <ArrowUpRight size={14} />
                    </div>
                </div>
            </div>
        </footer>
    );
}