
"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import type {
    AuthContextType,
    AuthUser,
    DemoAccount,
} from "@/types/auth";

import {
    getStorage,
    setStorage,
    STORAGE_KEYS,
    generateId,
} from "@/lib/storage";

import { initializeDemoData } from "@/data/demo-data";

const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);

export function AuthProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        initializeDemoData();

        const session = getStorage<{ userId: string } | null>(
            STORAGE_KEYS.session,
            null
        );

        const users = getStorage<DemoAccount[]>(
            STORAGE_KEYS.users,
            []
        );

        if (session?.userId) {
            const account = users.find(
                (item) => item.id === session.userId
            );

            if (account && account.status === "active") {
                const { password: _password, ...safeUser } = account;
                setUser(safeUser);
            } else {
                localStorage.removeItem(STORAGE_KEYS.session);
            }
        }

        setLoading(false);
    }, []);

    const login = useCallback(
        async (email: string, password: string) => {
            const users = getStorage<DemoAccount[]>(
                STORAGE_KEYS.users,
                []
            );

            const account = users.find(
                (item) =>
                    item.email.toLowerCase() === email.trim().toLowerCase() &&
                    item.password === password
            );

            if (!account) {
                throw new Error("Invalid email or password.");
            }

            if (account.status !== "active") {
                throw new Error("This demo account is inactive.");
            }

            setStorage(STORAGE_KEYS.session, {
                userId: account.id,
            });

            const { password: _password, ...safeUser } = account;

            setUser(safeUser);

            return safeUser;
        },
        []
    );

    const register = useCallback(
        async (data: {
            name: string;
            email: string;
            phone: string;
            password: string;
        }) => {
            const users = getStorage<DemoAccount[]>(
                STORAGE_KEYS.users,
                []
            );

            const exists = users.some(
                (item) =>
                    item.email.toLowerCase() === data.email.trim().toLowerCase()
            );

            if (exists) {
                throw new Error("An account with this email already exists.");
            }

            const id = generateId("patient");

            const newAccount: DemoAccount = {
                id,
                name: data.name.trim(),
                email: data.email.trim().toLowerCase(),
                phone: data.phone.trim(),
                password: data.password,
                role: "patient",
                status: "active",
                createdAt: new Date().toISOString(),
            };

            setStorage(STORAGE_KEYS.users, [
                ...users,
                newAccount,
            ]);

            const patients = getStorage<
                Record<string, unknown>[]
            >(STORAGE_KEYS.patients, []);

            setStorage(STORAGE_KEYS.patients, [
                ...patients,
                {
                    id,
                    userId: id,
                    patientNumber: `ODA-${id.slice(-8).toUpperCase()}`,
                    name: newAccount.name,
                    email: newAccount.email,
                    phone: newAccount.phone,
                    gender: "Not specified",
                    dateOfBirth: "",
                    status: "active",
                },
            ]);

            setStorage(STORAGE_KEYS.session, {
                userId: id,
            });

            const { password: _password, ...safeUser } = newAccount;

            setUser(safeUser);

            return safeUser;
        },
        []
    );

    const logout = useCallback(() => {
        localStorage.removeItem(STORAGE_KEYS.session);
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider."
        );
    }

    return context;
}
