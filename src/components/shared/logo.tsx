
import Link from "next/link";
import { Activity } from "lucide-react";

export function Logo() {
    return (
        <Link
            href="/"
            aria-label="Oda Government Hospital homepage"
            className="group inline-flex items-center gap-3"
        >
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-6">
                <Activity size={24} strokeWidth={2.2} />
            </span>

            <span className="flex flex-col">
                <span className="text-sm font-bold tracking-[0.08em]">
                    ODA HEALTHCARE
                </span>
                <span className="text-[10px] tracking-[0.12em] text-muted">
                    ODA GOVERNMENT HOSPITAL
                </span>
            </span>
        </Link>
    );
}
