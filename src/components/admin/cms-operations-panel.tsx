"use client";

import { useEffect, useState } from "react";
import {
    Activity,
    CalendarCheck,
    Mail,
    RotateCcw,
    ShieldAlert,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import {
    addAdminActivity,
    CMS_KEYS,
    readCmsCollection,
    updateEnquiryStatus,
} from "@/lib/public-cms";
import { STORAGE_KEYS } from "@/lib/storage";

type Enquiry = {
    id?: string;
    name?: string;
    fullName?: string;
    email?: string;
    phone?: string;
    subject?: string;
    message?: string;
    service?: string;
    preferredDate?: string;
    status?: string;
    createdAt?: string;
    [key: string]: unknown;
};

type ActivityRecord = {
    id?: string;
    action?: string;
    entity?: string;
    description?: string;
    actor?: string;
    createdAt?: string;
};

function displayName(record: Enquiry) {
    return record.fullName || record.name || "Website visitor";
}

function dateLabel(value?: string) {
    if (!value) return "Date not provided";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleString();
}

export function CmsOperationsPanel() {
    const [activeTab, setActiveTab] = useState<"appointments" | "messages">(
        "appointments"
    );
    const [appointments, setAppointments] = useState<Enquiry[]>([]);
    const [messages, setMessages] = useState<Enquiry[]>([]);
    const [activities, setActivities] = useState<ActivityRecord[]>([]);

    const refresh = () => {
        setAppointments(
            readCmsCollection<Enquiry>(CMS_KEYS.appointments)
        );
        setMessages(readCmsCollection<Enquiry>(CMS_KEYS.messages));
        setActivities(
            readCmsCollection<ActivityRecord>(CMS_KEYS.activityLogs)
        );
    };

    useEffect(() => {
        refresh();

        window.addEventListener("oda-demo-data-updated", refresh);
        window.addEventListener("storage", refresh);

        return () => {
            window.removeEventListener("oda-demo-data-updated", refresh);
            window.removeEventListener("storage", refresh);
        };
    }, []);

    const records = activeTab === "appointments" ? appointments : messages;
    const storageKey =
        activeTab === "appointments"
            ? CMS_KEYS.appointments
            : CMS_KEYS.messages;

    const changeStatus = (record: Enquiry, status: string) => {
        if (!record.id) return;

        updateEnquiryStatus(storageKey, record.id, status);
        refresh();
        toast.success("Enquiry status updated.");
    };

    const resetDemoData = async () => {
        const confirmed = window.confirm(
            "Reset all Oda Hospital demo data? This will remove demo records and restore the original sample data."
        );

        if (!confirmed) return;

        try {
            const session = localStorage.getItem(STORAGE_KEYS.session);

            // Remove only this project's demo data, not unrelated browser data.
            Object.values(STORAGE_KEYS).forEach((key) => {
                if (key !== STORAGE_KEYS.session) {
                    localStorage.removeItem(key);
                }
            });

            Object.values(CMS_KEYS).forEach((key) => {
                if (key !== CMS_KEYS.activityLogs) {
                    localStorage.removeItem(key);
                }
            });

            // Restore the current demo session so the admin does not get logged out.
            if (session) {
                localStorage.setItem(STORAGE_KEYS.session, session);
            }

            const { initializeDemoData } = await import("@/data/demo-data");
            initializeDemoData();

            addAdminActivity(
                "Demo data reset",
                "System",
                "Demo data was restored to its initial sample state."
            );

            toast.success("Demo data has been reset.");
            window.location.reload();
        } catch {
            toast.error("Could not reset demo data.");
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <p className="text-sm font-medium text-primary">Operations</p>
                <h2 className="mt-2 text-2xl font-semibold text-foreground">
                    Website enquiries
                </h2>
                <p className="mt-2 text-sm text-muted">
                    Review appointment requests and contact messages submitted through
                    the public demo website.
                </p>
            </div>

            <section className="rounded-3xl border border-border bg-surface p-5 md:p-7">
                <div className="flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setActiveTab("appointments")}
                        className={`rounded-full px-4 py-2 text-sm font-medium ${activeTab === "appointments"
                                ? "bg-primary text-primary-foreground"
                                : "bg-surface-secondary text-muted"
                            }`}
                    >
                        <span className="inline-flex items-center gap-2">
                            <CalendarCheck size={15} /> Appointment requests
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("messages")}
                        className={`rounded-full px-4 py-2 text-sm font-medium ${activeTab === "messages"
                                ? "bg-primary text-primary-foreground"
                                : "bg-surface-secondary text-muted"
                            }`}
                    >
                        <span className="inline-flex items-center gap-2">
                            <Mail size={15} /> Contact messages
                        </span>
                    </button>
                </div>

                <div className="mt-6 space-y-3">
                    {records.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-border p-10 text-center">
                            <p className="font-medium text-foreground">No enquiries yet</p>
                            <p className="mt-2 text-sm text-muted">
                                Website submissions will appear here.
                            </p>
                        </div>
                    ) : (
                        records.map((record, index) => (
                            <article
                                key={record.id ?? index}
                                className="rounded-2xl border border-border p-4"
                            >
                                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                                    <div className="min-w-0">
                                        <h3 className="font-semibold text-foreground">
                                            {displayName(record)}
                                        </h3>

                                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                                            {record.email && <span>{record.email}</span>}
                                            {record.phone && <span>{record.phone}</span>}
                                            <span>{dateLabel(record.createdAt)}</span>
                                        </div>

                                        {(record.subject || record.service) && (
                                            <p className="mt-3 text-sm font-medium text-foreground">
                                                {record.subject || record.service}
                                            </p>
                                        )}

                                        {record.message && (
                                            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted">
                                                {record.message}
                                            </p>
                                        )}

                                        {record.preferredDate && (
                                            <p className="mt-2 text-xs text-muted">
                                                Requested date: {record.preferredDate}
                                            </p>
                                        )}
                                    </div>

                                    <div className="w-full shrink-0 lg:w-44">
                                        <label className="mb-2 block text-xs font-medium text-muted">
                                            Enquiry status
                                        </label>
                                        <select
                                            value={record.status || "New"}
                                            onChange={(event) =>
                                                changeStatus(record, event.target.value)
                                            }
                                            className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary"
                                        >
                                            <option value="New">New</option>
                                            <option value="In progress">In progress</option>
                                            <option value="Contacted">Contacted</option>
                                            <option value="Resolved">Resolved</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </div>
                                </div>
                            </article>
                        ))
                    )}
                </div>
            </section>

            <section className="rounded-3xl border border-border bg-surface p-5 md:p-7">
                <div className="flex items-center gap-2">
                    <Activity className="text-primary" size={20} />
                    <h2 className="text-lg font-semibold text-foreground">
                        Recent activity
                    </h2>
                </div>

                <div className="mt-5 space-y-4">
                    {activities.length === 0 ? (
                        <p className="text-sm text-muted">
                            Admin actions will appear here as they happen.
                        </p>
                    ) : (
                        activities.slice(0, 12).map((item, index) => (
                            <div
                                key={item.id ?? index}
                                className="flex gap-3 border-b border-border pb-4 last:border-0"
                            >
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <Activity size={16} />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-semibold text-foreground">
                                        {item.action || "Admin activity"}
                                    </p>
                                    <p className="mt-1 text-sm text-muted">
                                        {item.description}
                                    </p>
                                    <p className="mt-1 text-xs text-muted">
                                        {item.actor || "Administrator"} ·{" "}
                                        {dateLabel(item.createdAt)}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </section>

            <section className="rounded-3xl border border-amber-500/20 bg-amber-500/5 p-5 md:p-7">
                <div className="flex items-start gap-3">
                    <ShieldAlert className="mt-1 shrink-0 text-amber-600" size={21} />
                    <div className="flex-1">
                        <h2 className="font-semibold text-foreground">
                            Demo environment controls
                        </h2>
                        <p className="mt-2 text-sm leading-7 text-muted">
                            Reset restores the original sample data for this browser. It
                            does not affect a real hospital system or any other website data.
                        </p>
                        <div className="mt-4">
                            <Button
                                variant="outline"
                                color="danger"
                                icon={<RotateCcw size={15} />}
                                onClick={resetDemoData}
                            >
                                Reset demo data
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}