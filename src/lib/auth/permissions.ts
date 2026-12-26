
import type { StaffRole, UserRole } from "@/types/auth";

export type Permission =
    | "dashboard.view"
    | "patients.view"
    | "patients.create"
    | "patients.edit"
    | "appointments.view"
    | "appointments.manage"
    | "clinical.view"
    | "clinical.create"
    | "prescriptions.manage"
    | "laboratory.view"
    | "laboratory.manage"
    | "pharmacy.view"
    | "pharmacy.manage"
    | "admissions.manage"
    | "billing.view"
    | "billing.manage"
    | "inventory.manage"
    | "staff.manage"
    | "website.manage"
    | "reports.view"
    | "settings.manage";

const STAFF_PERMISSIONS: Record<StaffRole, Permission[]> = {
    doctor: [
        "dashboard.view",
        "patients.view",
        "appointments.view",
        "appointments.manage",
        "clinical.view",
        "clinical.create",
        "prescriptions.manage",
        "laboratory.view",
        "admissions.manage",
    ],

    nurse: [
        "dashboard.view",
        "patients.view",
        "appointments.view",
        "clinical.view",
        "clinical.create",
        "admissions.manage",
    ],

    midwife: [
        "dashboard.view",
        "patients.view",
        "appointments.view",
        "clinical.view",
        "clinical.create",
        "admissions.manage",
    ],

    laboratory_technician: [
        "dashboard.view",
        "patients.view",
        "laboratory.view",
        "laboratory.manage",
    ],

    pharmacist: [
        "dashboard.view",
        "prescriptions.manage",
        "pharmacy.view",
        "pharmacy.manage",
    ],

    receptionist: [
        "dashboard.view",
        "patients.view",
        "patients.create",
        "patients.edit",
        "appointments.view",
        "appointments.manage",
    ],

    medical_records_officer: [
        "dashboard.view",
        "patients.view",
        "clinical.view",
    ],

    billing_officer: [
        "dashboard.view",
        "patients.view",
        "billing.view",
        "billing.manage",
    ],

    department_manager: [
        "dashboard.view",
        "patients.view",
        "appointments.view",
        "appointments.manage",
        "reports.view",
    ],

    hospital_administrator: [
        "dashboard.view",
        "reports.view",
        "appointments.view",
        "patients.view",
    ],
};

export function hasPermission(
    role: UserRole,
    staffRole: StaffRole | undefined,
    permission: Permission
): boolean {
    if (role === "admin") return true;

    if (role === "patient") {
        return permission === "dashboard.view";
    }

    if (!staffRole) return false;

    return STAFF_PERMISSIONS[staffRole].includes(permission);
}

export function getRoleHome(role: UserRole): string {
    switch (role) {
        case "patient":
            return "/patient";
        case "staff":
            return "/staff";
        case "admin":
            return "/admin";
    }
}
