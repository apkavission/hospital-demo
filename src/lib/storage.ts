
export const STORAGE_KEYS = {
    initialized: "oda_initialized",
    users: "oda_users",
    session: "oda_session",

    patients: "oda_patients",
    staff: "oda_staff",
    doctors: "oda_doctors",
    departments: "oda_departments",

    appointments: "oda_appointments",
    medicalRecords: "oda_medical_records",
    prescriptions: "oda_prescriptions",
    labRequests: "oda_lab_requests",
    labResults: "oda_lab_results",

    admissions: "oda_admissions",
    invoices: "oda_invoices",
    payments: "oda_payments",
    notifications: "oda_notifications",

    hospitalSettings: "oda_hospital_settings",
    websiteContent: "oda_website_content",
    auditLogs: "oda_audit_logs",
} as const;

export type StorageKey =
    (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export function getStorage<T>(
    key: StorageKey,
    fallback: T
): T {
    if (typeof window === "undefined") return fallback;

    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
}

export function setStorage<T>(
    key: StorageKey,
    value: T
): void {
    if (typeof window === "undefined") return;

    localStorage.setItem(key, JSON.stringify(value));
}

export function removeStorage(key: StorageKey): void {
    if (typeof window === "undefined") return;

    localStorage.removeItem(key);
}

export function generateId(prefix = "oda"): string {
    return `${prefix}_${crypto.randomUUID()}`;
}

export function clearDemoSession(): void {
    removeStorage(STORAGE_KEYS.session);
}
