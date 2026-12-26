"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
    Activity,
    ArrowDownRight,
    ArrowUpRight,
    Bell,
    Building2,
    CalendarDays,
    Check,
    ChevronRight,
    ClipboardList,
    FileText,
    HeartPulse,
    LayoutDashboard,
    Mail,
    Pencil,
    Plus,
    Search,
    Settings,
    Stethoscope,
    Trash2,
    Users,
    X,
} from "lucide-react";
import { toast } from "react-hot-toast";

import { ADMIN_SECTIONS } from "@/lib/admin/admin-config";
import { ADMIN_EXTRA_SEEDS } from "@/data/admin-demo-data";
import { AdminStatCard } from "./admin-stat-card";
import { hospitalInfo } from "@/data/public-content";

type RecordItem = Record<string, unknown> & {
    id: string;
};

const navigation = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "patients", label: "Patients", icon: Users },
    { id: "staff", label: "Staff", icon: Stethoscope },
    { id: "doctors", label: "Doctors", icon: HeartPulse },
    { id: "departments", label: "Departments", icon: Building2 },
    { id: "services", label: "Services", icon: Activity },
    { id: "appointments", label: "Appointments", icon: CalendarDays },
    { id: "news", label: "News & Updates", icon: FileText },
    { id: "facilities", label: "Facilities", icon: ClipboardList },
    { id: "messages", label: "Contact Messages", icon: Mail },
    { id: "settings", label: "Website Settings", icon: Settings },
];

function safeRead(key: string): Record<string, unknown>[] {
    try {
        const value = localStorage.getItem(key);
        if (!value) return [];
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function safeWrite(key: string, records: Record<string, unknown>[]) {
    localStorage.setItem(key, JSON.stringify(records));
}

function formatDate(value: unknown) {
    if (!value) return "—";

    const date = new Date(String(value));
    if (Number.isNaN(date.getTime())) return String(value);

    return date.toLocaleDateString(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function displayValue(value: unknown) {
    if (value === undefined || value === null || value === "") return "—";

    if (typeof value === "boolean") return value ? "Yes" : "No";

    if (typeof value === "object") return JSON.stringify(value);

    return String(value);
}

function statusClass(value: unknown) {
    const status = String(value || "").toLowerCase();

    if (
        status.includes("active") ||
        status.includes("published") ||
        status.includes("verified") ||
        status.includes("contacted")
    ) {
        return "bg-emerald-500/10 text-emerald-600";
    }

    if (
        status.includes("pending") ||
        status.includes("review") ||
        status.includes("draft") ||
        status.includes("new")
    ) {
        return "bg-amber-500/10 text-amber-600";
    }

    if (
        status.includes("inactive") ||
        status.includes("closed") ||
        status.includes("no")
    ) {
        return "bg-rose-500/10 text-rose-600";
    }

    return "bg-surface-secondary text-muted";
}

export function AdminConsole({ section = "overview" }: { section?: string }) {
    const [records, setRecords] = useState<RecordItem[]>([]);
    const [search, setSearch] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<RecordItem | null>(null);
    const [formValues, setFormValues] = useState<Record<string, string>>({});
    const [ready, setReady] = useState(false);

    const currentConfig = ADMIN_SECTIONS[section];

    useEffect(() => {
        Object.entries(ADMIN_EXTRA_SEEDS).forEach(([key, seed]) => {
            if (localStorage.getItem(key) === null) {
                safeWrite(key, seed);
            }
        });

        setReady(true);
    }, []);

    useEffect(() => {
        if (!ready || !currentConfig) return;

        const collection = safeRead(currentConfig.storageKey);

        if (section === "appointments") {
            const websiteRequests = safeRead("oda_demo_appointment_requests");
            const combined = [...collection, ...websiteRequests];
            const unique = Array.from(
                new Map(combined.map((item) => [String(item.id), item])).values()
            );
            setRecords(unique as RecordItem[]);
        } else {
            setRecords(collection as RecordItem[]);
        }

        setSearch("");
    }, [ready, section, currentConfig]);

    const filteredRecords = useMemo(() => {
        const term = search.trim().toLowerCase();
        if (!term) return records;

        return records.filter((record) =>
            Object.values(record).some((value) =>
                displayValue(value).toLowerCase().includes(term)
            )
        );
    }, [records, search]);

    function openCreate() {
        if (!currentConfig) return;

        const initial: Record<string, string> = {};
        currentConfig.fields.forEach((field) => {
            initial[field.name] = "";
        });

        setEditing(null);
        setFormValues(initial);
        setModalOpen(true);
    }

    function openEdit(record: RecordItem) {
        if (!currentConfig) return;

        const initial: Record<string, string> = {};
        currentConfig.fields.forEach((field) => {
            initial[field.name] = displayValue(record[field.name]) === "—"
                ? ""
                : displayValue(record[field.name]);
        });

        setEditing(record);
        setFormValues(initial);
        setModalOpen(true);
    }

    function saveRecord(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!currentConfig) return;

        const requiredMissing = currentConfig.fields.some(
            (field) => field.required && !formValues[field.name]?.trim()
        );

        if (requiredMissing) {
            toast.error("Please complete the required fields.");
            return;
        }

        const updatedRecord: RecordItem = {
            ...(editing || {}),
            ...formValues,
            id: editing?.id || `demo-${Date.now()}`,
            updatedAt: new Date().toISOString(),
        };

        const nextRecords = editing
            ? records.map((item) =>
                item.id === editing.id ? updatedRecord : item
            )
            : [updatedRecord, ...records];

        try {
            safeWrite(currentConfig.storageKey, nextRecords);
            setRecords(nextRecords);
            setModalOpen(false);
            setEditing(null);
            toast.success(editing ? "Record updated." : "Record created.");
        } catch {
            toast.error("Unable to save. Browser storage may be full.");
        }
    }

    function deleteRecord(record: RecordItem) {
        if (!currentConfig) return;

        const confirmed = window.confirm(
            `Delete this ${currentConfig.singular.toLowerCase()} from demo data?`
        );

        if (!confirmed) return;

        const nextRecords = records.filter((item) => item.id !== record.id);

        try {
            safeWrite(currentConfig.storageKey, nextRecords);
            setRecords(nextRecords);
            toast.success("Demo record deleted.");
        } catch {
            toast.error("Unable to delete this record.");
        }
    }

    function updateSetting(key: string, value: string) {
        try {
            const existing = JSON.parse(
                localStorage.getItem("oda_demo_hospital_settings") || "{}"
            );

            localStorage.setItem(
                "oda_demo_hospital_settings",
                JSON.stringify({ ...existing, [key]: value })
            );

            toast.success("Demo setting saved.");
        } catch {
            toast.error("Unable to save this setting.");
        }
    }

    if (!navigation.some((item) => item.id === section)) {
        return (
            <div className="rounded-2xl border border-border bg-surface p-10 text-center">
                <h2 className="text-xl font-semibold text-foreground">
                    Section not found
                </h2>
                <Link href="/admin" className="mt-4 inline-block text-sm font-semibold text-primary">
                    Return to dashboard
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-7">
            {/* PAGE HEADING */}
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                <div>
                    <div className="flex items-center gap-2 text-xs text-muted">
                        <span>Admin</span>
                        <ChevronRight size={13} />
                        <span className="text-primary">
                            {navigation.find((item) => item.id === section)?.label}
                        </span>
                    </div>

                    <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
                        {section === "overview"
                            ? "Hospital Overview"
                            : section === "settings"
                                ? "Website Settings"
                                : currentConfig?.title}
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-muted">
                        {section === "overview"
                            ? "Monitor your demonstration website and manage local demo records."
                            : section === "settings"
                                ? "Manage basic website display preferences in this browser."
                                : currentConfig?.description}
                    </p>
                </div>

                {currentConfig && section !== "settings" && (
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:opacity-90"
                    >
                        <Plus size={18} />
                        Add {currentConfig.singular}
                    </button>
                )}
            </div>

            {/* QUICK NAVIGATION */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                {navigation.map((item) => {
                    const Icon = item.icon;
                    const active = item.id === section;

                    return (
                        <Link
                            key={item.id}
                            href={item.id === "overview" ? "/admin" : `/admin/${item.id}`}
                            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition ${active
                                    ? "bg-primary text-primary-foreground"
                                    : "border border-border bg-surface text-muted hover:text-foreground"
                                }`}
                        >
                            <Icon size={15} />
                            {item.label}
                        </Link>
                    );
                })}
            </div>

            {section === "overview" && (
                <AdminOverview />
            )}

            {section === "settings" && (
                <SettingsPanel onSave={updateSetting} />
            )}

            {currentConfig && section !== "settings" && (
                <>
                    {/* RECORD TABLE */}
                    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                        <div className="flex flex-col justify-between gap-4 border-b border-border p-5 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="font-semibold text-foreground">
                                    {currentConfig.title}
                                </h2>
                                <p className="mt-1 text-xs text-muted">
                                    {filteredRecords.length} records shown · Local demo data
                                </p>
                            </div>

                            <div className="relative w-full sm:max-w-xs">
                                <Search
                                    size={17}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                                />
                                <input
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Search records..."
                                    className="h-10 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm text-foreground outline-none focus:border-primary"
                                />
                            </div>
                        </div>

                        {filteredRecords.length === 0 ? (
                            <div className="px-6 py-16 text-center">
                                <ClipboardList size={35} className="mx-auto text-muted" />
                                <h3 className="mt-4 font-semibold text-foreground">
                                    No records found
                                </h3>
                                <p className="mt-2 text-sm text-muted">
                                    Add a new demo record or try another search.
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[680px] text-left">
                                    <thead className="bg-background">
                                        <tr>
                                            {currentConfig.columns.map((column) => (
                                                <th
                                                    key={column}
                                                    className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-muted"
                                                >
                                                    {column.replace(/([A-Z])/g, " $1")}
                                                </th>
                                            ))}
                                            <th className="px-5 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-muted">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-border">
                                        {filteredRecords.map((record) => (
                                            <tr key={record.id} className="transition hover:bg-background/70">
                                                {currentConfig.columns.map((column) => {
                                                    const value = record[column];
                                                    const isStatus = /status|published|verified/i.test(column);

                                                    return (
                                                        <td
                                                            key={column}
                                                            className="max-w-[240px] px-5 py-4 text-sm text-foreground"
                                                        >
                                                            {isStatus ? (
                                                                <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${statusClass(value)}`}>
                                                                    {displayValue(value)}
                                                                </span>
                                                            ) : (
                                                                <span className="block truncate">
                                                                    {column.toLowerCase().includes("date")
                                                                        ? formatDate(value)
                                                                        : displayValue(value)}
                                                                </span>
                                                            )}
                                                        </td>
                                                    );
                                                })}

                                                <td className="px-5 py-4">
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => openEdit(record)}
                                                            aria-label="Edit record"
                                                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition hover:border-primary hover:text-primary"
                                                        >
                                                            <Pencil size={15} />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => deleteRecord(record)}
                                                            aria-label="Delete record"
                                                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition hover:border-rose-500 hover:text-rose-500"
                                                        >
                                                            <Trash2 size={15} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    {section === "appointments" || section === "messages" ? (
                        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 text-xs leading-6 text-muted">
                            These entries are browser-based demonstration submissions.
                            They are not delivered to the hospital and must not be treated
                            as real patient enquiries or confirmed appointments.
                        </div>
                    ) : null}
                </>
            )}

            {/* EDIT / CREATE MODAL */}
            {modalOpen && currentConfig && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm">
                    <div className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-border bg-background shadow-2xl">
                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background p-6">
                            <div>
                                <h2 className="text-xl font-bold text-foreground">
                                    {editing ? "Edit" : "Add"} {currentConfig.singular}
                                </h2>
                                <p className="mt-1 text-xs text-muted">
                                    Changes are saved in this browser only.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted hover:text-foreground"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <form onSubmit={saveRecord} className="space-y-5 p-6">
                            <div className="grid gap-5 sm:grid-cols-2">
                                {currentConfig.fields.map((field) => (
                                    <label
                                        key={field.name}
                                        className={`block text-sm font-medium text-foreground ${field.type === "textarea" ? "sm:col-span-2" : ""
                                            }`}
                                    >
                                        {field.label}
                                        {field.required && <span className="text-rose-500"> *</span>}

                                        {field.type === "textarea" ? (
                                            <textarea
                                                required={field.required}
                                                rows={4}
                                                value={formValues[field.name] || ""}
                                                onChange={(event) =>
                                                    setFormValues({
                                                        ...formValues,
                                                        [field.name]: event.target.value,
                                                    })
                                                }
                                                placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                                                className="mt-2 w-full rounded-xl border border-border bg-surface p-4 text-sm text-foreground outline-none focus:border-primary"
                                            />
                                        ) : field.type === "select" ? (
                                            <select
                                                required={field.required}
                                                value={formValues[field.name] || ""}
                                                onChange={(event) =>
                                                    setFormValues({
                                                        ...formValues,
                                                        [field.name]: event.target.value,
                                                    })
                                                }
                                                className="mt-2 h-12 w-full rounded-xl border border-border bg-surface px-4 text-sm text-foreground outline-none focus:border-primary"
                                            >
                                                <option value="">Select {field.label}</option>
                                                {field.options?.map((option) => (
                                                    <option key={option} value={option}>
                                                        {option}
                                                    </option>
                                                ))}
                                            </select>
                                        ) : (
                                            <input
                                                required={field.required}
                                                type={field.type || "text"}
                                                value={formValues[field.name] || ""}
                                                onChange={(event) =>
                                                    setFormValues({
                                                        ...formValues,
                                                        [field.name]: event.target.value,
                                                    })
                                                }
                                                placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                                                className="mt-2 h-12 w-full rounded-xl border border-border bg-surface px-4 text-sm text-foreground outline-none focus:border-primary"
                                            />
                                        )}
                                    </label>
                                ))}
                            </div>

                            <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={() => setModalOpen(false)}
                                    className="h-11 rounded-full border border-border px-6 text-sm font-semibold text-foreground"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground"
                                >
                                    <Check size={17} />
                                    Save record
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

function AdminOverview() {
    const [counts, setCounts] = useState({
        patients: 0,
        staff: 0,
        doctors: 0,
        departments: 0,
        appointments: 0,
        messages: 0,
    });

    useEffect(() => {
        const count = (key: string) => {
            try {
                const data = JSON.parse(localStorage.getItem(key) || "[]");
                return Array.isArray(data) ? data.length : 0;
            } catch {
                return 0;
            }
        };

        setCounts({
            patients: count("patients"),
            staff: count("staff"),
            doctors: count("doctors"),
            departments: count("departments"),
            appointments: count("oda_demo_appointment_requests"),
            messages: count("oda_demo_contact_messages"),
        });
    }, []);

    const cards = [
        {
            title: "Demo Patients",
            value: counts.patients,
            description: "Local patient records",
            icon: Users,
        },
        {
            title: "Demo Staff",
            value: counts.staff,
            description: "Local staff records",
            icon: Stethoscope,
        },
        {
            title: "Doctor Profiles",
            value: counts.doctors,
            description: "Directory records",
            icon: HeartPulse,
        },
        {
            title: "Departments",
            value: counts.departments,
            description: "Department records",
            icon: Building2,
        },
        {
            title: "Appointment Enquiries",
            value: counts.appointments,
            description: "Browser demo submissions",
            icon: CalendarDays,
        },
        {
            title: "Contact Messages",
            value: counts.messages,
            description: "Browser demo submissions",
            icon: Mail,
        },
    ];

    return (
        <div className="space-y-7">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => (
                    <AdminStatCard key={card.title} {...card} />
                ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
                <div className="rounded-2xl border border-border bg-surface p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="font-semibold text-foreground">
                                Management Overview
                            </h2>
                            <p className="mt-1 text-xs text-muted">
                                Demo workspace sections
                            </p>
                        </div>
                        <Activity size={20} className="text-primary" />
                    </div>

                    <div className="mt-7 space-y-5">
                        {[
                            ["Patient records", counts.patients, "/admin/patients"],
                            ["Staff records", counts.staff, "/admin/staff"],
                            ["Doctor directory", counts.doctors, "/admin/doctors"],
                            ["Departments", counts.departments, "/admin/departments"],
                        ].map(([label, value, href]) => (
                            <Link
                                key={String(label)}
                                href={String(href)}
                                className="group flex items-center justify-between gap-4"
                            >
                                <div>
                                    <p className="text-sm font-medium text-foreground">
                                        {label}
                                    </p>
                                    <div className="mt-2 h-2 w-44 overflow-hidden rounded-full bg-background sm:w-64">
                                        <div
                                            className="h-full rounded-full bg-primary"
                                            style={{
                                                width: `${Math.min(Number(value) * 10, 100)}%`,
                                            }}
                                        />
                                    </div>
                                </div>
                                <span className="flex items-center gap-2 text-sm font-semibold text-muted group-hover:text-primary">
                                    {value}
                                    <ArrowUpRight size={16} />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border border-border bg-surface p-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Bell size={20} />
                        </div>
                        <div>
                            <h2 className="font-semibold text-foreground">
                                Demo Workspace
                            </h2>
                            <p className="text-xs text-muted">
                                Project information
                            </p>
                        </div>
                    </div>

                    <div className="mt-7 space-y-4">
                        <div>
                            <p className="text-xs text-muted">Website</p>
                            <p className="mt-1 font-semibold text-foreground">
                                {hospitalInfo.name}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-muted">Location label</p>
                            <p className="mt-1 font-semibold text-foreground">
                                {hospitalInfo.location}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-muted">Data mode</p>
                            <span className="mt-2 inline-flex rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
                                LocalStorage Demo
                            </span>
                        </div>
                        <div className="rounded-xl bg-amber-500/10 p-4 text-xs leading-6 text-muted">
                            This dashboard is a frontend prototype. It does not provide
                            real hospital administration, medical record security or
                            multi-user synchronisation.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function SettingsPanel({
    onSave,
}: {
    onSave: (key: string, value: string) => void;
}) {
    const [settings, setSettings] = useState({
        siteName: hospitalInfo.name,
        tagline: hospitalInfo.tagline,
        location: hospitalInfo.location,
        announcement: "",
    });

    useEffect(() => {
        try {
            const saved = JSON.parse(
                localStorage.getItem("oda_demo_hospital_settings") || "{}"
            );

            setSettings((current) => ({ ...current, ...saved }));
        } catch {
            // Keep default demo values.
        }
    }, []);

    function saveAll(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        Object.entries(settings).forEach(([key, value]) => {
            onSave(key, value);
        });
    }

    return (
        <form
            onSubmit={saveAll}
            className="max-w-3xl rounded-2xl border border-border bg-surface p-6 sm:p-8"
        >
            <h2 className="text-xl font-semibold text-foreground">
                Website configuration
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
                These settings are stored locally for demonstration. They do not
                automatically update the public website yet.
            </p>

            <div className="mt-8 space-y-5">
                {[
                    ["siteName", "Website name"],
                    ["tagline", "Website tagline"],
                    ["location", "Location label"],
                ].map(([key, label]) => (
                    <label key={key} className="block text-sm font-medium text-foreground">
                        {label}
                        <input
                            value={settings[key as keyof typeof settings]}
                            onChange={(event) =>
                                setSettings({ ...settings, [key]: event.target.value })
                            }
                            className="mt-2 h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground outline-none focus:border-primary"
                        />
                    </label>
                ))}

                <label className="block text-sm font-medium text-foreground">
                    Website announcement
                    <textarea
                        rows={4}
                        value={settings.announcement}
                        onChange={(event) =>
                            setSettings({ ...settings, announcement: event.target.value })
                        }
                        className="mt-2 w-full rounded-xl border border-border bg-background p-4 text-sm text-foreground outline-none focus:border-primary"
                        placeholder="Enter a draft announcement..."
                    />
                </label>
            </div>

            <button
                type="submit"
                className="mt-7 h-12 rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground"
            >
                Save demo settings
            </button>
        </form>
    );
}