
import { STORAGE_KEYS } from "@/lib/storage";

export type CmsRecord = {
    id?: string;
    title?: string;
    name?: string;
    slug?: string;
    description?: string;
    summary?: string;
    content?: string;
    image?: string;
    imageUrl?: string;
    photo?: string;
    status?: string;
    published?: string | boolean;
    isPublished?: boolean;
    verificationStatus?: string;
    verified?: string | boolean;
    [key: string]: unknown;
};

export const CMS_KEYS = {
    services: "oda_admin_services",
    news: "oda_admin_news",
    facilities: "oda_admin_facilities",
    departments: STORAGE_KEYS.departments,
    doctors: STORAGE_KEYS.doctors,
    patients: STORAGE_KEYS.patients,
    staff: STORAGE_KEYS.staff,
    appointments: "oda_demo_appointment_requests",
    messages: "oda_demo_contact_messages",
    activityLogs: "oda_demo_activity_logs",
    hospitalSettings: "oda_demo_hospital_settings",
};

export const CMS_EVENT = "oda-demo-data-updated";

// Safely read any CMS LocalStorage collection.
export function readCmsCollection<T = CmsRecord>(key: string): T[] {
    if (typeof window === "undefined") return [];

    try {
        const value = window.localStorage.getItem(key);

        if (!value) return [];

        const parsed: unknown = JSON.parse(value);

        return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch (error) {
        console.error(`Failed to read CMS collection: ${key}`, error);
        return [];
    }
}

// Safely write any CMS LocalStorage collection.
export function writeCmsCollection<T>(key: string, records: T[]) {
    if (typeof window === "undefined") return;

    try {
        window.localStorage.setItem(key, JSON.stringify(records));
        notifyCmsUpdate();
    } catch (error) {
        console.error(`Failed to save CMS collection: ${key}`, error);
        throw error;
    }
}

export function notifyCmsUpdate() {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new Event(CMS_EVENT));
    }
}

// Read homepage and hospital settings.
export function readHospitalSettings(): Record<string, unknown> {
    if (typeof window === "undefined") return {};

    try {
        const value = window.localStorage.getItem(CMS_KEYS.hospitalSettings);

        if (!value) return {};

        const parsed: unknown = JSON.parse(value);

        if (
            parsed &&
            typeof parsed === "object" &&
            !Array.isArray(parsed)
        ) {
            return parsed as Record<string, unknown>;
        }

        return {};
    } catch (error) {
        console.error("Failed to read hospital settings", error);
        return {};
    }
}

function isPublished(record: CmsRecord) {
    return (
        record.isPublished === true ||
        record.published === true ||
        String(record.published ?? "").toLowerCase() === "yes" ||
        String(record.status ?? "").toLowerCase() === "published"
    );
}

export function getPublishedRecords(
    records: CmsRecord[],
    section: "default" | "doctors" = "default"
) {
    return records.filter((record) => {
        if (!isPublished(record)) return false;

        if (section === "doctors") {
            const verification = String(
                record.verificationStatus ?? ""
            ).toLowerCase();

            const verified =
                record.verified === true ||
                String(record.verified ?? "").toLowerCase() === "yes" ||
                verification === "verified";

            return verified;
        }

        return true;
    });
}

// Record admin activity.
export function addAdminActivity(
    action: string,
    entity: string,
    description: string
) {
    if (typeof window === "undefined") return;

    const current = readCmsCollection<Record<string, unknown>>(
        CMS_KEYS.activityLogs
    );

    const next = [
        {
            id: `activity_${Date.now()}`,
            action,
            entity,
            description,
            actor: "Demo Administrator",
            createdAt: new Date().toISOString(),
        },
        ...current,
    ].slice(0, 200);

    writeCmsCollection(CMS_KEYS.activityLogs, next);
}

// Update appointment/contact enquiry status.
export function updateEnquiryStatus(
    key: string,
    id: string,
    status: string
) {
    const records = readCmsCollection<Record<string, unknown>>(key);

    const updated = records.map((record) =>
        record.id === id
            ? {
                ...record,
                status,
                updatedAt: new Date().toISOString(),
            }
            : record
    );

    writeCmsCollection(key, updated);

    addAdminActivity(
        "Status updated",
        key,
        `Enquiry status changed to ${status}.`
    );
}
