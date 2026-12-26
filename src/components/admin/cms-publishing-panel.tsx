"use client";

import { useEffect, useMemo, useState } from "react";
import {
    Activity,
    Check,
    CheckCircle2,
    Eye,
    EyeOff,
    Globe,
    Megaphone,
    RotateCcw,
    Save,
    ShieldCheck,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import {
    addAdminActivity,
    CMS_KEYS,
    CmsRecord,
    readCmsCollection,
    readHospitalSettings,
    writeCmsCollection,
} from "@/lib/public-cms";
import { cn } from "@/lib/utils";

type ContentTab = "news" | "doctors" | "services" | "departments" | "facilities";

const CONTENT_TABS: {
    id: ContentTab;
    label: string;
    key: string;
}[] = [
        { id: "news", label: "News", key: CMS_KEYS.news },
        { id: "doctors", label: "Doctors", key: CMS_KEYS.doctors },
        { id: "services", label: "Services", key: CMS_KEYS.services },
        { id: "departments", label: "Departments", key: CMS_KEYS.departments },
        { id: "facilities", label: "Facilities", key: CMS_KEYS.facilities },
    ];

function recordName(record: CmsRecord) {
    return (
        (typeof record.title === "string" && record.title) ||
        (typeof record.name === "string" && record.name) ||
        "Untitled record"
    );
}

function isPublished(record: CmsRecord) {
    return (
        record.isPublished === true ||
        record.published === true ||
        String(record.published ?? "").toLowerCase() === "yes" ||
        String(record.status ?? "").toLowerCase() === "published"
    );
}

function isVerified(record: CmsRecord) {
    return (
        record.verified === true ||
        String(record.verified ?? "").toLowerCase() === "yes" ||
        String(record.verificationStatus ?? "").toLowerCase() === "verified"
    );
}

export function CmsPublishingPanel() {
    const [activeTab, setActiveTab] = useState<ContentTab>("news");
    const [records, setRecords] = useState<CmsRecord[]>([]);
    const [settings, setSettings] = useState<Record<string, string>>({});
    const [savingSettings, setSavingSettings] = useState(false);

    const activeConfig = useMemo(
        () => CONTENT_TABS.find((tab) => tab.id === activeTab)!,
        [activeTab]
    );

    const loadRecords = () => {
        setRecords(readCmsCollection<CmsRecord>(activeConfig.key));
    };

    useEffect(() => {
        loadRecords();

        const saved = readHospitalSettings();
        setSettings({
            heroTitle: String(saved.heroTitle ?? ""),
            heroDescription: String(saved.heroDescription ?? ""),
            tagline: String(saved.tagline ?? ""),
            announcement: String(saved.announcement ?? ""),
            announcementEnabled:
                saved.announcementEnabled === true ||
                    String(saved.announcementEnabled).toLowerCase() === "yes"
                    ? "yes"
                    : "no",
            openingInfo: String(saved.openingInfo ?? ""),
        });
        // Load the selected tab's records when the tab changes.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeConfig.key]);

    const updateRecord = (id: string, patch: Partial<CmsRecord>) => {
        const updated = records.map((record) =>
            record.id === id ? { ...record, ...patch } : record
        );

        setRecords(updated);
        writeCmsCollection(activeConfig.key, updated);

        addAdminActivity(
            "Content updated",
            activeTab,
            `Updated ${recordName(records.find((record) => record.id === id) ?? {})}.`
        );
    };

    const togglePublish = (record: CmsRecord) => {
        if (!record.id) return;

        const nextPublished = !isPublished(record);

        updateRecord(record.id, {
            status: nextPublished ? "Published" : "Draft",
            published: nextPublished,
            isPublished: nextPublished,
        });

        toast.success(
            nextPublished
                ? "Content published on the demo website."
                : "Content unpublished."
        );
    };

    const toggleVerification = (record: CmsRecord) => {
        if (!record.id) return;

        const nextVerified = !isVerified(record);

        updateRecord(record.id, {
            verified: nextVerified,
            verificationStatus: nextVerified ? "Verified" : "Pending",
        });

        toast.success(
            nextVerified
                ? "Doctor profile verified."
                : "Doctor verification removed."
        );
    };

    const saveSettings = () => {
        setSavingSettings(true);

        try {
            const current = readHospitalSettings();

            const next = {
                ...current,
                ...settings,
                announcementEnabled: settings.announcementEnabled === "yes",
                updatedAt: new Date().toISOString(),
            };

            // Keep settings in the same key used by the public website.
            const { setStorage } = requireStorageHelpers();
            setStorage(CMS_KEYS.hospitalSettings, next);

            addAdminActivity(
                "Website settings updated",
                "Homepage",
                "Updated homepage content and announcement settings."
            );

            toast.success("Website content settings saved.");
        } catch {
            toast.error("Unable to save website settings.");
        } finally {
            setSavingSettings(false);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <p className="text-sm font-medium text-primary">Website management</p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                    Content publishing
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
                    Manage what appears on the public demo website. Only published
                    content is visible to website visitors.
                </p>
            </div>

            <section className="rounded-3xl border border-border bg-surface p-5 md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <Globe className="text-primary" size={20} />
                            <h2 className="text-lg font-semibold text-foreground">
                                Content library
                            </h2>
                        </div>
                        <p className="mt-1 text-sm text-muted">
                            Publish or unpublish content on the public website.
                        </p>
                    </div>

                    <Button
                        variant="outline"
                        size="sm"
                        icon={<RotateCcw size={15} />}
                        onClick={loadRecords}
                    >
                        Refresh
                    </Button>
                </div>

                <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
                    {CONTENT_TABS.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                                "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition",
                                activeTab === tab.id
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-surface-secondary text-muted hover:text-foreground"
                            )}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="mt-5 space-y-3">
                    {!records.length ? (
                        <div className="rounded-2xl border border-dashed border-border px-5 py-12 text-center">
                            <p className="font-medium text-foreground">
                                No {activeTab} records found
                            </p>
                            <p className="mt-2 text-sm text-muted">
                                Add records from the relevant section in the Admin Panel first.
                            </p>
                        </div>
                    ) : (
                        records.map((record) => (
                            <div
                                key={record.id}
                                className="flex flex-col gap-4 rounded-2xl border border-border p-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="min-w-0">
                                    <p className="font-semibold text-foreground">
                                        {recordName(record)}
                                    </p>
                                    <div className="mt-2 flex flex-wrap items-center gap-2">
                                        <span
                                            className={cn(
                                                "rounded-full px-2.5 py-1 text-xs font-medium",
                                                isPublished(record)
                                                    ? "bg-emerald-500/10 text-emerald-600"
                                                    : "bg-surface-secondary text-muted"
                                            )}
                                        >
                                            {isPublished(record) ? "Published" : "Draft"}
                                        </span>

                                        {activeTab === "doctors" && (
                                            <span
                                                className={cn(
                                                    "rounded-full px-2.5 py-1 text-xs font-medium",
                                                    isVerified(record)
                                                        ? "bg-emerald-500/10 text-emerald-600"
                                                        : "bg-amber-500/10 text-amber-600"
                                                )}
                                            >
                                                {isVerified(record) ? "Verified" : "Pending verification"}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {activeTab === "doctors" && (
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            icon={<ShieldCheck size={15} />}
                                            onClick={() => toggleVerification(record)}
                                        >
                                            {isVerified(record) ? "Unverify" : "Verify"}
                                        </Button>
                                    )}

                                    <Button
                                        size="sm"
                                        variant={isPublished(record) ? "outline" : "primary"}
                                        icon={
                                            isPublished(record) ? (
                                                <EyeOff size={15} />
                                            ) : (
                                                <Eye size={15} />
                                            )
                                        }
                                        disabled={activeTab === "doctors" && !isVerified(record)}
                                        onClick={() => togglePublish(record)}
                                    >
                                        {isPublished(record) ? "Unpublish" : "Publish"}
                                    </Button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </section>

            <section className="rounded-3xl border border-border bg-surface p-5 md:p-7">
                <div className="flex items-center gap-2">
                    <Megaphone className="text-primary" size={20} />
                    <h2 className="text-lg font-semibold text-foreground">
                        Homepage content
                    </h2>
                </div>
                <p className="mt-1 text-sm text-muted">
                    These fields are used by the public homepage components.
                </p>

                <div className="mt-6 grid gap-5">
                    <SettingsField
                        label="Homepage tagline"
                        value={settings.tagline ?? ""}
                        onChange={(value) =>
                            setSettings((prev) => ({ ...prev, tagline: value }))
                        }
                        placeholder="A caring community, a healthier future"
                    />

                    <SettingsField
                        label="Hero heading"
                        value={settings.heroTitle ?? ""}
                        onChange={(value) =>
                            setSettings((prev) => ({ ...prev, heroTitle: value }))
                        }
                        placeholder="Your health. Our priority."
                    />

                    <SettingsField
                        label="Hero description"
                        value={settings.heroDescription ?? ""}
                        onChange={(value) =>
                            setSettings((prev) => ({ ...prev, heroDescription: value }))
                        }
                        multiline
                        placeholder="Write a short introduction for the hospital website."
                    />

                    <SettingsField
                        label="Announcement"
                        value={settings.announcement ?? ""}
                        onChange={(value) =>
                            setSettings((prev) => ({ ...prev, announcement: value }))
                        }
                        multiline
                        placeholder="Enter an announcement for website visitors."
                    />

                    <div>
                        <label className="mb-2 block text-sm font-medium text-foreground">
                            Show announcement
                        </label>
                        <select
                            value={settings.announcementEnabled ?? "no"}
                            onChange={(event) =>
                                setSettings((prev) => ({
                                    ...prev,
                                    announcementEnabled: event.target.value,
                                }))
                            }
                            className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary"
                        >
                            <option value="yes">Enabled</option>
                            <option value="no">Disabled</option>
                        </select>
                    </div>

                    <SettingsField
                        label="Opening information"
                        value={settings.openingInfo ?? ""}
                        onChange={(value) =>
                            setSettings((prev) => ({ ...prev, openingInfo: value }))
                        }
                        multiline
                        placeholder="Optional visitor information. Only enter confirmed details."
                    />

                    <div>
                        <Button
                            onClick={saveSettings}
                            disabled={savingSettings}
                            icon={<Save size={16} />}
                        >
                            {savingSettings ? "Saving..." : "Save homepage settings"}
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}

function SettingsField({
    label,
    value,
    onChange,
    placeholder,
    multiline = false,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    multiline?: boolean;
}) {
    const common =
        "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary";

    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
                {label}
            </label>
            {multiline ? (
                <textarea
                    rows={3}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder={placeholder}
                    className={common}
                />
            ) : (
                <input
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder={placeholder}
                    className={cn(common, "h-11")}
                />
            )}
        </div>
    );
}

// Keeping the storage import in a small helper avoids duplicating storage logic.
function requireStorageHelpers() {
    return {
        setStorage: (key: string, value: unknown) => {
            if (typeof window !== "undefined") {
                window.localStorage.setItem(key, JSON.stringify(value));
                window.dispatchEvent(new Event("oda-demo-data-updated"));
            }
        },
    };
}