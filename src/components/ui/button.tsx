
import Link from "next/link";
import type {
    ReactNode,
    ButtonHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    href?: string;
    icon?: ReactNode;
    block?: boolean;
};

export function Button({
    children,
    variant = "primary",
    size = "md",
    href,
    icon,
    block = false,
    className,
    type = "button",
    ...props
}: ButtonProps) {
    const styles = cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium",
        "transition-all duration-300 active:scale-[0.97]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        block && "w-full",
        {
            "bg-primary text-primary-foreground hover:bg-primary-hover":
                variant === "primary",
            "bg-surface-secondary text-foreground hover:opacity-80":
                variant === "secondary",
            "border border-border text-foreground hover:border-primary hover:text-primary":
                variant === "outline",
            "text-muted hover:bg-surface-secondary hover:text-foreground":
                variant === "ghost",
        },
        {
            "px-4 py-2 text-xs": size === "sm",
            "px-6 py-3 text-sm": size === "md",
            "px-8 py-4 text-sm": size === "lg",
        },
        className
    );

    if (href) {
        return (
            <Link href={href} className={styles}>
                {children}
                {icon}
            </Link>
        );
    }

    return (
        <button type={type} className={styles} {...props}>
            {children}
            {icon}
        </button>
    );
}
