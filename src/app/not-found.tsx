
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center">
            <div>
                <p className="text-sm font-semibold tracking-[0.3em] text-primary">
                    ODA HEALTHCARE
                </p>

                <h1 className="mt-6 text-7xl font-semibold">404</h1>

                <h2 className="mt-4 text-xl font-semibold">
                    Page not found
                </h2>

                <p className="mt-3 text-sm text-muted">
                    The page you are looking for could not be found.
                </p>

                <Link
                    href="/"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
                >
                    <ArrowLeft size={16} />
                    Back to Home
                </Link>
            </div>
        </main>
    );
}
