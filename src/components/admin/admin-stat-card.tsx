import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

type Props = {
    title: string;
    value: string | number;
    description: string;
    icon: LucideIcon;
};

export function AdminStatCard({
    title,
    value,
    description,
    icon: Icon,
}: Props) {
    return (
        <div className="rounded-2xl border border-border bg-surface p-5 transition hover:border-primary/40 hover:shadow-lg sm:p-6">
            <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={21} />
                </div>
                <ArrowUpRight size={17} className="text-muted" />
            </div>

            <p className="mt-6 text-sm font-medium text-muted">{title}</p>
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                {value}
            </p>
            <p className="mt-2 text-xs text-muted">{description}</p>
        </div>
    );
}