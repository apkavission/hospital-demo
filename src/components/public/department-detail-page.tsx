import { InnerPage } from "@/components/public/inner-page";

const departmentDetails: Record<
    string,
    {
        title: string;
        description: string;
        sections: {
            title: string;
            description: string;
        }[];
    }
> = {
    emergency: {
        title: "Emergency Department",
        description:
            "General emergency care information and guidance for people seeking urgent medical attention.",
        sections: [
            {
                title: "Urgent medical concerns",
                description:
                    "For a medical emergency, seek immediate assistance through the locally recognised emergency service or nearest appropriate emergency facility.",
            },
            {
                title: "Emergency preparedness",
                description:
                    "Keep relevant health information accessible and follow instructions from qualified emergency personnel.",
            },
        ],
    },
    maternity: {
        title: "Maternity Department",
        description:
            "General information about maternal and newborn healthcare.",
        sections: [
            {
                title: "Maternal health",
                description:
                    "Pregnancy-related concerns should be discussed with a qualified healthcare professional.",
            },
            {
                title: "Newborn wellbeing",
                description:
                    "Parents and caregivers can seek professional guidance about newborn health and care.",
            },
        ],
    },
    laboratory: {
        title: "Laboratory Department",
        description:
            "General information about medical laboratory investigations and patient preparation.",
        sections: [
            {
                title: "Laboratory investigations",
                description:
                    "Healthcare professionals may request tests to support diagnosis and treatment decisions.",
            },
            {
                title: "Patient preparation",
                description:
                    "Follow the preparation instructions provided for each specific test.",
            },
        ],
    },
    outpatient: {
        title: "Outpatient Department",
        description:
            "General information about outpatient consultations and patient visits.",
        sections: [
            {
                title: "Consultation information",
                description:
                    "Outpatient consultations allow patients to discuss health concerns with healthcare professionals.",
            },
            {
                title: "Patient guidance",
                description:
                    "Confirm registration procedures, service availability and any required documentation with the hospital.",
            },
        ],
    },
};

export function DepartmentDetailPage({ slug }: { slug: string }) {
    const data = departmentDetails[slug];

    if (!data) return null;

    return (
        <InnerPage
            eyebrow="Hospital Departments"
            title={data.title}
            description={data.description}
            notice="This department description is general demonstration content. Its official name, availability, staffing and operating arrangements must be verified with the hospital."
            sections={data.sections}
        />
    );
}