"use client";

import { useEffect, useState } from "react";
import { CalendarDays, CheckCircle2 } from "lucide-react";
import { toast } from "react-hot-toast";

export function AppointmentForm() {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        preferredDate: "",
        message: "",
    });
    const [today, setToday] = useState("");

    function update(
        field: keyof typeof form,
        value: string
    ) {
        setForm((current) => ({ ...current, [field]: value }));
    }

    useEffect(() => {
        setToday(new Date().toLocaleDateString("en-CA"));
    }, []);

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!form.name.trim() || !form.phone.trim() || !form.department) {
            toast.error("Please complete the required fields.");
            return;
        }

        try {
            const key = "oda_demo_appointment_requests";
            const existing = JSON.parse(localStorage.getItem(key) || "[]");

            const record = {
                id: `demo-${Date.now()}`,
                ...form,
                createdAt: new Date().toISOString(),
                status: "Demo submission",
            };

            localStorage.setItem(key, JSON.stringify([...existing, record]));

            setSubmitted(true);
            toast.success("Demo request saved in this browser.");
        } catch {
            toast.error("Unable to save the demo request.");
        }
    }

    if (submitted) {
        return (
            <div className="rounded-[24px] border border-border bg-surface p-10 text-center">
                <CheckCircle2 size={45} className="mx-auto text-primary" />
                <h2 className="mt-5 text-2xl font-semibold text-foreground">
                    Demo request saved
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted">
                    Your demonstration entry has been saved in this browser only.
                    It has not been sent to Oda Government Hospital and does not
                    represent a confirmed appointment.
                </p>
                <button
                    type="button"
                    onClick={() => {
                        setSubmitted(false);
                        setForm({
                            name: "",
                            email: "",
                            phone: "",
                            department: "",
                            preferredDate: "",
                            message: "",
                        });
                    }}
                    className="mt-7 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                >
                    Submit another demo request
                </button>
            </div>
        );
    }

    const fieldClass =
        "mt-2 h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground outline-none transition focus:border-primary";

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-[24px] border border-border bg-surface p-6 sm:p-9"
        >
            <div className="mb-8 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <CalendarDays size={23} />
                </div>
                <div>
                    <h2 className="font-semibold text-foreground">
                        Appointment enquiry demo
                    </h2>
                    <p className="text-xs text-muted">
                        Demonstration only — no real booking
                    </p>
                </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-medium text-foreground">
                    Full name *
                    <input
                        required
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        className={fieldClass}
                        placeholder="Enter your name"
                    />
                </label>

                <label className="text-sm font-medium text-foreground">
                    Phone number *
                    <input
                        required
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className={fieldClass}
                        placeholder="Enter phone number"
                    />
                </label>

                <label className="text-sm font-medium text-foreground">
                    Email address
                    <input
                        type="email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        className={fieldClass}
                        placeholder="Email address"
                    />
                </label>

                <label className="text-sm font-medium text-foreground">
                    Department *
                    <select
                        required
                        value={form.department}
                        onChange={(e) => update("department", e.target.value)}
                        className={fieldClass}
                    >
                        <option value="">Select department</option>
                        <option value="General Medicine">General Medicine</option>
                        <option value="Outpatient">Outpatient</option>
                        <option value="Maternity">Maternity</option>
                        <option value="Laboratory">Laboratory</option>
                        <option value="Other">Other</option>
                    </select>
                </label>

                <label className="text-sm font-medium text-foreground sm:col-span-2">
                    Preferred date (optional)
                    <input
                        type="date"
                        min={today}
                        value={form.preferredDate}
                        onChange={(e) => update("preferredDate", e.target.value)}
                        className={fieldClass}
                    />
                </label>

                <label className="text-sm font-medium text-foreground sm:col-span-2">
                    Additional message
                    <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) => update("message", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-border bg-background p-4 text-sm text-foreground outline-none focus:border-primary"
                        placeholder="Optional message"
                    />
                </label>
            </div>

            <div className="mt-6 rounded-xl bg-amber-500/10 p-4 text-xs leading-6 text-muted">
                Do not enter real medical information or sensitive personal
                details. This is a local-only demonstration form, not an official
                hospital appointment system.
            </div>

            <button
                type="submit"
                className="mt-7 flex h-12 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:opacity-90"
            >
                Save demo request
            </button>
        </form>
    );
}