
export type UserRole = "patient" | "staff" | "admin";

export type StaffRole =
    | "doctor"
    | "nurse"
    | "midwife"
    | "laboratory_technician"
    | "pharmacist"
    | "receptionist"
    | "medical_records_officer"
    | "billing_officer"
    | "department_manager"
    | "hospital_administrator";

export type AccountStatus = "active" | "inactive";

export interface AuthUser {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: UserRole;
    staffRole?: StaffRole;
    departmentId?: string;
    avatar?: string;
    status: AccountStatus;
    createdAt: string;
}

export interface DemoAccount extends AuthUser {
    password: string;
}

export interface AuthContextType {
    user: AuthUser | null;
    loading: boolean;
    login: (
        email: string,
        password: string
    ) => Promise<AuthUser>;
    register: (data: {
        name: string;
        email: string;
        phone: string;
        password: string;
    }) => Promise<AuthUser>;
    logout: () => void;
}
