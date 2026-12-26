"use client";

import { useParams } from "next/navigation";
import { AdminConsole } from "@/components/admin/admin-console";

export default function AdminSectionPage() {
    const params = useParams<{ section: string }>();

    return <AdminConsole section={params.section} />;
}