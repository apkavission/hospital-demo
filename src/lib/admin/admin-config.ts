import { STORAGE_KEYS } from "@/lib/storage";

export type AdminField = {
    name: string;
    label: string;
    type?: "text" | "email" | "tel" | "date" | "textarea" | "select";
    required?: boolean;
    options?: string[];
    placeholder?: string;
};

export type AdminSectionConfig = {
    title: string;
    description: string;
    storageKey: string;
    singular: string;
    fields: AdminField[];
    columns: string[];
};

export const ADMIN_SECTIONS: Record<string, AdminSectionConfig> = {
    patients: {
        title: "Patient Management",
        description: "Manage synthetic patient records in this demo.",
        singular: "Patient",
        storageKey: STORAGE_KEYS.patients,
        fields: [
            { name: "name", label: "Full name", required: true },
            { name: "email", label: "Email", type: "email" },
            { name: "phone", label: "Phone", type: "tel" },
            { name: "gender", label: "Gender", type: "select", options: ["Female", "Male", "Other", "Not specified"] },
            { name: "dateOfBirth", label: "Date of birth", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["Active", "Inactive"] },
        ],
        columns: ["name", "email", "phone", "status"],
    },

    staff: {
        title: "Staff Management",
        description: "Manage demonstration staff records and roles.",
        singular: "Staff member",
        storageKey: STORAGE_KEYS.staff,
        fields: [
            { name: "name", label: "Full name", required: true },
            { name: "email", label: "Email", type: "email" },
            { name: "phone", label: "Phone", type: "tel" },
            {
                name: "role",
                label: "Role",
                type: "select",
                required: true,
                options: ["Doctor", "Nurse", "Midwife", "Lab Technician", "Pharmacist", "Receptionist", "Medical Records Officer", "Billing Officer", "Department Manager", "Hospital Administrator"],
            },
            { name: "department", label: "Department" },
            { name: "status", label: "Status", type: "select", options: ["Active", "Inactive", "On leave"] },
        ],
        columns: ["name", "role", "department", "status"],
    },

    doctors: {
        title: "Doctor Directory",
        description: "Manage placeholder doctor directory entries. Verify every profile before publication.",
        singular: "Doctor profile",
        storageKey: STORAGE_KEYS.doctors,
        fields: [
            { name: "name", label: "Doctor name", required: true },
            { name: "specialty", label: "Specialisation" },
            { name: "qualification", label: "Qualification" },
            { name: "department", label: "Department" },
            { name: "profileStatus", label: "Verification", type: "select", options: ["Draft", "Pending verification", "Verified"] },
            { name: "published", label: "Publication status", type: "select", options: ["No", "Yes"] },
        ],
        columns: ["name", "specialty", "department", "profileStatus", "published"],
    },

    departments: {
        title: "Department Management",
        description: "Manage department information displayed in the demo.",
        singular: "Department",
        storageKey: STORAGE_KEYS.departments,
        fields: [
            { name: "name", label: "Department name", required: true },
            { name: "description", label: "Description", type: "textarea" },
            { name: "head", label: "Department head" },
            { name: "status", label: "Status", type: "select", options: ["Draft", "Active", "Inactive"] },
        ],
        columns: ["name", "head", "status"],
    },

    appointments: {
        title: "Appointment Enquiries",
        description: "Review locally saved appointment demonstration requests.",
        singular: "Appointment enquiry",
        storageKey: "oda_demo_appointment_requests",
        fields: [
            { name: "name", label: "Patient name", required: true },
            { name: "phone", label: "Phone", type: "tel" },
            { name: "email", label: "Email", type: "email" },
            { name: "department", label: "Department" },
            { name: "preferredDate", label: "Preferred date", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["New", "Under review", "Contacted", "Closed", "Demo submission"] },
        ],
        columns: ["name", "department", "preferredDate", "status"],
    },

    services: {
        title: "Services Management",
        description: "Manage website service descriptions and publication status.",
        singular: "Service",
        storageKey: "oda_admin_services",
        fields: [
            { name: "name", label: "Service name", required: true },
            { name: "description", label: "Description", type: "textarea" },
            { name: "status", label: "Status", type: "select", options: ["Draft", "Active", "Inactive"] },
            { name: "verified", label: "Officially verified", type: "select", options: ["No", "Yes"] },
        ],
        columns: ["name", "status", "verified"],
    },

    news: {
        title: "News & Announcements",
        description: "Create and manage draft website news content.",
        singular: "News article",
        storageKey: "oda_admin_news",
        fields: [
            { name: "title", label: "Article title", required: true },
            { name: "category", label: "Category" },
            { name: "summary", label: "Summary", type: "textarea" },
            { name: "status", label: "Status", type: "select", options: ["Draft", "Pending approval", "Published"] },
            { name: "verified", label: "Content verified", type: "select", options: ["No", "Yes"] },
        ],
        columns: ["title", "category", "status", "verified"],
    },

    facilities: {
        title: "Facilities & Gallery",
        description: "Manage illustrative gallery entries and verification status.",
        singular: "Gallery entry",
        storageKey: "oda_admin_facilities",
        fields: [
            { name: "title", label: "Image title", required: true },
            { name: "imageUrl", label: "Image URL" },
            { name: "description", label: "Description", type: "textarea" },
            { name: "verified", label: "Actual hospital image verified", type: "select", options: ["No", "Yes"] },
            { name: "status", label: "Status", type: "select", options: ["Draft", "Published"] },
        ],
        columns: ["title", "verified", "status"],
    },

    messages: {
        title: "Contact Enquiries",
        description: "Review locally stored contact form demonstration submissions.",
        singular: "Contact enquiry",
        storageKey: "oda_demo_contact_messages",
        fields: [
            { name: "name", label: "Name", required: true },
            { name: "email", label: "Email", type: "email" },
            { name: "subject", label: "Subject" },
            { name: "message", label: "Message", type: "textarea" },
            { name: "status", label: "Status", type: "select", options: ["New", "Reviewed", "Closed"] },
        ],
        columns: ["name", "email", "subject", "status"],
    },
};