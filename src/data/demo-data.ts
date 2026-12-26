
import type { DemoAccount } from "@/types/auth";
import { STORAGE_KEYS, setStorage, getStorage } from "@/lib/storage";

export const DEMO_USERS: DemoAccount[] = [
    {
        id: "admin_001",
        name: "Hospital Administrator",
        email: "admin@oda-demo.test",
        phone: "+233200000001",
        password: "Admin@123",
        role: "admin",
        status: "active",
        createdAt: "2026-01-01T08:00:00.000Z",
    },
    {
        id: "staff_001",
        name: "Dr. Demo",
        email: "doctor@oda-demo.test",
        phone: "+233200000002",
        password: "Doctor@123",
        role: "staff",
        staffRole: "doctor",
        departmentId: "dept_001",
        status: "active",
        createdAt: "2026-01-02T08:00:00.000Z",
    },
    {
        id: "staff_002",
        name: "Nurse Demo",
        email: "nurse@oda-demo.test",
        phone: "+233200000003",
        password: "Nurse@123",
        role: "staff",
        staffRole: "nurse",
        departmentId: "dept_001",
        status: "active",
        createdAt: "2026-01-02T08:00:00.000Z",
    },
    {
        id: "staff_003",
        name: "Reception Demo",
        email: "reception@oda-demo.test",
        phone: "+233200000004",
        password: "Reception@123",
        role: "staff",
        staffRole: "receptionist",
        status: "active",
        createdAt: "2026-01-02T08:00:00.000Z",
    },
    {
        id: "patient_001",
        name: "Kwame Mensah",
        email: "patient@oda-demo.test",
        phone: "+233200000005",
        password: "Patient@123",
        role: "patient",
        status: "active",
        createdAt: "2026-01-03T08:00:00.000Z",
    },
];

export const DEMO_DEPARTMENTS = [
    {
        id: "dept_001",
        name: "General Medicine",
        description: "Synthetic demonstration department.",
        status: "active",
    },
    {
        id: "dept_002",
        name: "Laboratory",
        description: "Synthetic demonstration department.",
        status: "active",
    },
    {
        id: "dept_003",
        name: "Maternity",
        description: "Synthetic demonstration department.",
        status: "active",
    },
    {
        id: "dept_004",
        name: "Outpatient",
        description: "Synthetic demonstration department.",
        status: "active",
    },
];

export const DEMO_PATIENTS = [
    {
        id: "patient_001",
        userId: "patient_001",
        patientNumber: "ODA-DEMO-001",
        name: "Kwame Mensah",
        email: "patient@oda-demo.test",
        phone: "+233200000005",
        gender: "Male",
        dateOfBirth: "1995-04-12",
        status: "active",
    },
    {
        id: "patient_002",
        userId: "patient_002",
        patientNumber: "ODA-DEMO-002",
        name: "Ama Boateng",
        email: "ama@example.test",
        phone: "+233200000006",
        gender: "Female",
        dateOfBirth: "1992-08-21",
        status: "active",
    },
    {
        id: "patient_003",
        userId: "patient_003",
        patientNumber: "ODA-DEMO-003",
        name: "Kofi Asare",
        email: "kofi@example.test",
        phone: "+233200000007",
        gender: "Male",
        dateOfBirth: "1988-11-09",
        status: "active",
    },
];

export const DEMO_APPOINTMENTS = [
    {
        id: "apt_001",
        patientId: "patient_001",
        departmentId: "dept_001",
        doctorId: "staff_001",
        date: "2026-12-28",
        time: "09:00",
        reason: "Routine consultation",
        status: "confirmed",
    },
    {
        id: "apt_002",
        patientId: "patient_002",
        departmentId: "dept_004",
        doctorId: "staff_001",
        date: "2026-12-29",
        time: "10:30",
        reason: "General check-up",
        status: "requested",
    },
];

export const DEMO_NOTIFICATIONS = [
    {
        id: "notification_001",
        userId: "patient_001",
        title: "Welcome to ODA Healthcare",
        message: "This is a demonstration patient notification.",
        type: "system",
        read: false,
        createdAt: "2026-12-20T09:00:00.000Z",
    },
];

export function initializeDemoData() {
    if (typeof window === "undefined") return;

    const initialized = localStorage.getItem(
        STORAGE_KEYS.initialized
    );

    if (initialized === "true") return;

    setStorage(STORAGE_KEYS.users, DEMO_USERS);
    setStorage(STORAGE_KEYS.departments, DEMO_DEPARTMENTS);
    setStorage(STORAGE_KEYS.patients, DEMO_PATIENTS);
    setStorage(STORAGE_KEYS.appointments, DEMO_APPOINTMENTS);
    setStorage(STORAGE_KEYS.notifications, DEMO_NOTIFICATIONS);

    setStorage(
        STORAGE_KEYS.staff,
        DEMO_USERS
            .filter((user) => user.role === "staff")
            .map(({ password, ...staff }) => staff)
    );

    setStorage(STORAGE_KEYS.doctors, [
        {
            id: "staff_001",
            userId: "staff_001",
            name: "Dr. Demo",
            departmentId: "dept_001",
            designation: "Demonstration Doctor",
            status: "active",
        },
    ]);

    const emptyCollections = [
        STORAGE_KEYS.medicalRecords,
        STORAGE_KEYS.prescriptions,
        STORAGE_KEYS.labRequests,
        STORAGE_KEYS.labResults,
        STORAGE_KEYS.admissions,
        STORAGE_KEYS.invoices,
        STORAGE_KEYS.payments,
        STORAGE_KEYS.auditLogs,
    ];

    emptyCollections.forEach((key) => {
        setStorage(key, []);
    });

    setStorage(STORAGE_KEYS.hospitalSettings, {
        currency: "GHS",
        location: "Akim Oda, Ghana",
        demoMode: true,
    });

    setStorage(STORAGE_KEYS.websiteContent, {
        heroTitle: "Compassionate Care. Healthier Communities.",
        publicationStatus: "draft",
        demoMode: true,
    });

    localStorage.setItem(STORAGE_KEYS.initialized, "true");

    // Confirm existing seed data was written.
    getStorage(STORAGE_KEYS.users, []);
}
