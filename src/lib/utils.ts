
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatCurrency(
    amount: number,
    currency = "GHS"
) {
    return new Intl.NumberFormat("en-GH", {
        style: "currency",
        currency,
        maximumFractionDigits: 2,
    }).format(amount);
}

export function formatDate(date: string | Date) {
    return new Intl.DateTimeFormat("en-GH", {
        dateStyle: "medium",
    }).format(new Date(date));
}
