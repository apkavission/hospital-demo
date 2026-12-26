"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";

export function ContactForm() {
    const [sent, setSent] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            const key = "oda_demo_contact_messages";
            const existing = JSON.parse(localStorage.getItem(key) || "[]");

            localStorage.setItem(
                key,
                JSON.stringify([
                    ...existing,
                    {
                        id: `message-${Date.now()}`,
                        ...form,
                        createdAt: new Date().toISOString(),
                    },
                ])
            );

            setSent(true);
            toast.success("Demo message saved locally.");
        } catch {
            toast.error("Unable to save your demo message.");
        }
    }

    if (sent) {
        return (
            <div className="rounded-2xl border border-border bg-surface p-9 text-center">
                <h2 className="text-xl font-semibold text-foreground">
                    Demo message saved
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted">
                    This message is stored only in this browser. It has not been
                    delivered to the hospital.
                </p>
                <button
                    type="button"
                    onClick={() => {
                        setSent(false);
                        setForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                >
                    Send another demo message
                </button>
            </div>
        );
    }

    const inputClass =
        "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary";

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-[24px] border border-border bg-surface p-6 sm:p-9"
        >
            <h2 className="text-2xl font-semibold text-foreground">
                Send an enquiry
            </h2>
            <p className="mt-2 text-sm text-muted">
                Demo form — messages are not delivered to the hospital.
            </p>

            <div className="mt-7 space-y-5">
                <label className="block text-sm font-medium text-foreground">
                    Name
                    <input
                        required
                        className={inputClass}
                        value={form.name}
                        onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Your name"
                    />
                </label>

                <label className="block text-sm font-medium text-foreground">
                    Email
                    <input
                        required
                        type="email"
                        className={inputClass}
                        value={form.email}
                        onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                        }
                        placeholder="Your email"
                    />
                </label>

                <label className="block text-sm font-medium text-foreground">
                    Subject
                    <input
                        required
                        className={inputClass}
                        value={form.subject}
                        onChange={(e) =>
                            setForm({ ...form, subject: e.target.value })
                        }
                        placeholder="Enquiry subject"
                    />
                </label>

                <label className="block text-sm font-medium text-foreground">
                    Message
                    <textarea
                        required
                        rows={5}
                        className={inputClass}
                        value={form.message}
                        onChange={(e) =>
                            setForm({ ...form, message: e.target.value })
                        }
                        placeholder="Write your message"
                    />
                </label>
            </div>

            <button
                type="submit"
                className="mt-7 h-12 w-full rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground"
            >
                Save demo message
            </button>
        </form>
    );
}