
import { cn } from "@/lib/utils";

type Props = {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: "left" | "center";
    className?: string;
};

export function SectionHeading({
    eyebrow,
    title,
    description,
    align = "left",
    className,
}: Props) {
    return (
        <div
            className={cn(
                "max-w-3xl",
                align === "center" && "mx-auto text-center",
                className
            )}
        >
            {eyebrow && (
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                    {eyebrow}
                </p>
            )}

            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {title}
            </h2>

            {description && (
                <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
                    {description}
                </p>
            )}
        </div>
    );
}
