import { PublicHeader } from "./public-header";
import { PublicFooter } from "./public-footer";

export function PublicShell({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <PublicHeader />
            <main>{children}</main>
            <PublicFooter />
        </div>
    );
}