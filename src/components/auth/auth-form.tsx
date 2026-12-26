
"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

import { useAuth } from "@/context/auth-context";
import { getRoleHome } from "@/lib/auth/permissions";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const loginSchema = Yup.object({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
});

const registerSchema = Yup.object({
    name: Yup.string().min(2).required("Full name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().matches(/^\+?[0-9\s-]{7,18}$/, "Enter a valid phone number").required("Phone is required"),
    password: Yup.string().min(8, "Minimum 8 characters").required("Password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Confirm your password"),
});

type Props = {
    mode: "login" | "register";
};

export function AuthForm({ mode }: Props) {
    const { login, register } = useAuth();
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

    const isLogin = mode === "login";

    const initialValues = {
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
    };

    const inputClass =
        "w-full rounded-xl border border-border bg-surface-secondary px-4 py-3.5 text-sm text-foreground outline-none transition focus:border-primary placeholder:text-muted";

    const labelClass = "mb-2 block text-xs font-medium text-muted";

    return (
        <main className="min-h-screen bg-background">
            <div className="flex min-h-screen">
                <section className="relative hidden w-[46%] overflow-hidden bg-[#091512] p-12 text-white lg:flex lg:flex-col lg:justify-between">
                    <div className="absolute -right-40 top-20 size-[450px] rounded-full bg-primary/20 blur-[120px]" />
                    <div className="absolute -bottom-40 -left-20 size-[450px] rounded-full bg-primary/10 blur-[100px]" />

                    <div className="relative">
                        <Logo />
                    </div>

                    <div className="relative max-w-lg">
                        <p className="text-xs uppercase tracking-[0.25em] text-primary">
                            ODA HEALTHCARE
                        </p>

                        <h1 className="mt-6 text-5xl font-semibold leading-tight">
                            Healthcare begins with people.
                        </h1>

                        <p className="mt-6 max-w-md text-sm leading-8 text-white/60">
                            A unified demonstration platform for patient access,
                            hospital teams and administrative workflows.
                        </p>
                    </div>

                    <p className="relative text-xs text-white/40">
                        Oda Government Hospital · Akim Oda, Ghana
                    </p>
                </section>

                <section className="flex flex-1 flex-col p-6 sm:p-10 lg:p-14">
                    <div className="flex items-center justify-between">
                        <div className="lg:hidden">
                            <Logo />
                        </div>
                        <div className="hidden lg:block" />
                        <ThemeToggle />
                    </div>

                    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                            {isLogin ? "Welcome Back" : "Create Account"}
                        </p>

                        <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                            {isLogin ? "Sign in to your account" : "Join ODA Healthcare"}
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-muted">
                            {isLogin
                                ? "Enter your demo account details to continue."
                                : "Create a demonstration patient account."}
                        </p>

                        <Formik
                            initialValues={initialValues}
                            validationSchema={isLogin ? loginSchema : registerSchema}
                            onSubmit={async (values, { setSubmitting }) => {
                                try {
                                    if (isLogin) {
                                        const result = await login(
                                            values.email,
                                            values.password
                                        );
                                        toast.success("Welcome back!");
                                        router.replace(getRoleHome(result.role));
                                    } else {
                                        const result = await register({
                                            name: values.name,
                                            email: values.email,
                                            phone: values.phone,
                                            password: values.password,
                                        });
                                        toast.success("Demo account created!");
                                        router.replace(getRoleHome(result.role));
                                    }
                                } catch (error) {
                                    toast.error(
                                        error instanceof Error
                                            ? error.message
                                            : "Something went wrong."
                                    );
                                } finally {
                                    setSubmitting(false);
                                }
                            }}
                        >
                            {({ isSubmitting }) => (
                                <Form className="mt-9 space-y-5">
                                    {!isLogin && (
                                        <>
                                            <div>
                                                <label className={labelClass}>Full name</label>
                                                <Field
                                                    name="name"
                                                    placeholder="Your full name"
                                                    className={inputClass}
                                                />
                                                <ErrorMessage
                                                    name="name"
                                                    component="p"
                                                    className="mt-1 text-xs text-danger"
                                                />
                                            </div>

                                            <div>
                                                <label className={labelClass}>Phone number</label>
                                                <Field
                                                    name="phone"
                                                    placeholder="+233..."
                                                    className={inputClass}
                                                />
                                                <ErrorMessage
                                                    name="phone"
                                                    component="p"
                                                    className="mt-1 text-xs text-danger"
                                                />
                                            </div>
                                        </>
                                    )}

                                    <div>
                                        <label className={labelClass}>Email address</label>
                                        <div className="relative">
                                            <Mail
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                                size={17}
                                            />
                                            <Field
                                                name="email"
                                                type="email"
                                                placeholder="you@example.com"
                                                className={`${inputClass} pl-11`}
                                            />
                                        </div>
                                        <ErrorMessage
                                            name="email"
                                            component="p"
                                            className="mt-1 text-xs text-danger"
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>Password</label>
                                        <div className="relative">
                                            <LockKeyhole
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                                size={17}
                                            />
                                            <Field
                                                name="password"
                                                type={showPassword ? "text" : "password"}
                                                placeholder="Enter password"
                                                className={`${inputClass} pl-11 pr-12`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted"
                                            >
                                                {showPassword ? (
                                                    <EyeOff size={18} />
                                                ) : (
                                                    <Eye size={18} />
                                                )}
                                            </button>
                                        </div>
                                        <ErrorMessage
                                            name="password"
                                            component="p"
                                            className="mt-1 text-xs text-danger"
                                        />
                                    </div>

                                    {!isLogin && (
                                        <div>
                                            <label className={labelClass}>
                                                Confirm password
                                            </label>
                                            <Field
                                                name="confirmPassword"
                                                type="password"
                                                placeholder="Confirm password"
                                                className={inputClass}
                                            />
                                            <ErrorMessage
                                                name="confirmPassword"
                                                component="p"
                                                className="mt-1 text-xs text-danger"
                                            />
                                        </div>
                                    )}

                                    <Button
                                        type="submit"
                                        block
                                        size="lg"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting
                                            ? "Please wait..."
                                            : isLogin
                                                ? "Sign In"
                                                : "Create Demo Account"}
                                    </Button>
                                </Form>
                            )}
                        </Formik>

                        <p className="mt-8 text-center text-sm text-muted">
                            {isLogin
                                ? "Don't have an account?"
                                : "Already have an account?"}{" "}
                            <Link
                                href={isLogin ? "/auth/register" : "/auth/login"}
                                className="font-semibold text-primary hover:underline"
                            >
                                {isLogin ? "Create account" : "Sign in"}
                            </Link>
                        </p>

                        <p className="mt-10 text-center text-[11px] leading-5 text-muted">
                            Demonstration environment only. Do not enter real
                            patient information or sensitive medical data.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
