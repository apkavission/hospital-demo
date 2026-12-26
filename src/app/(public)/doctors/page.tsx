import Link from "next/link";
import { InnerPage } from "@/components/public/inner-page";
import { ArrowUpRight, Stethoscope } from "lucide-react";

export default function DoctorsPage() {
    return (
        <InnerPage
            eyebrow="Healthcare Professionals"
            title="Meet the people behind patient care"
            description="Find verified information about healthcare professionals, their roles and professional backgrounds."
            notice="Doctor profiles, names, qualifications, specialisations and availability will only be displayed after official verification."
            sections={[
                {
                    title: "Verified professional profiles",
                    description:
                        "Professional profiles will include approved names, qualifications, areas of practice and other verified information.",
                },
                {
                    title: "Finding the right information",
                    description:
                        "Patients should confirm consultation availability and relevant healthcare arrangements directly with the hospital.",
                },
            ]}
        />
    );
}