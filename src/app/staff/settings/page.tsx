export default function StaffSettingsPage() {
    return (
        <div className="space-y-5">
            <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Staff workspace
                </p>
                <h1 className="mt-2 text-2xl font-semibold text-foreground">
                    Settings
                </h1>
                <p className="mt-1 text-sm text-muted">
                    Manage your workspace preferences.
                </p>
            </div>

            <section className="max-w-2xl rounded-2xl border border-border bg-surface p-5">
                <h2 className="font-semibold text-foreground">Appearance</h2>
                <p className="mt-1 text-sm text-muted">
                    Switch between dark and light appearance using the theme control in the top navigation.
                </p>
            </section>
        </div>
    );
}