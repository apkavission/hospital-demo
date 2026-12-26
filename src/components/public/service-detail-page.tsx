import { InnerPage } from "@/components/public/inner-page";

const serviceDetails: Record<
    string,
    {
        title: string;
        description: string;
        sections: {
            title: string;
            description: string;
            bullets?: string[];
        }[];
    }
> = {
    "general-medicine": {
        title: "General Medicine",
        description:
            "General information about medical consultation, common health concerns and patient care.",
        sections: [
            {
                title: "Medical consultation",
                description:
                    "A healthcare professional can assess health concerns and advise on appropriate care.",
            },
            {
                title: "Health assessment",
                description:
                    "Health assessments may involve discussing symptoms, medical history and relevant examinations.",
            },
        ],
    },
    outpatient: {
        title: "Outpatient Care",
        description:
            "General information for patients seeking healthcare without hospital admission.",
        sections: [
            {
                title: "Outpatient visits",
                description:
                    "Outpatient care generally involves consultation, assessment and treatment without an overnight hospital stay.",
            },
            {
                title: "Preparing for consultation",
                description:
                    "Patients can prepare relevant medical information and follow the hospital's confirmed registration instructions.",
            },
        ],
    },
    inpatient: {
        title: "Inpatient Care",
        description:
            "General information about hospital admission and care for patients who require a hospital stay.",
        sections: [
            {
                title: "Admission information",
                description:
                    "Admission decisions and arrangements are made by authorised healthcare professionals according to clinical needs.",
            },
            {
                title: "During a hospital stay",
                description:
                    "Patients and families should follow the care team's instructions and ask questions about the treatment plan.",
            },
        ],
    },
    maternity: {
        title: "Maternity Care",
        description:
            "General maternal health education and information about pregnancy-related care.",
        sections: [
            {
                title: "Maternal wellbeing",
                description:
                    "Qualified healthcare professionals can provide guidance about pregnancy, maternal health and appropriate care.",
            },
            {
                title: "Newborn care",
                description:
                    "Newborn care information may include feeding guidance, hygiene and recommended health assessments.",
            },
        ],
    },
    "child-welfare": {
        title: "Child Welfare",
        description:
            "General information about children's health, development and family wellbeing.",
        sections: [
            {
                title: "Child health education",
                description:
                    "Families can seek professional guidance about children's health and age-appropriate care.",
            },
            {
                title: "Growth and development",
                description:
                    "Parents and caregivers should discuss developmental concerns with qualified healthcare professionals.",
            },
        ],
    },
    "family-planning": {
        title: "Family Planning",
        description:
            "General reproductive health education and information about family planning.",
        sections: [
            {
                title: "Informed choices",
                description:
                    "Individuals can discuss reproductive health questions and available options with qualified professionals.",
            },
            {
                title: "Confidential guidance",
                description:
                    "Personal reproductive health decisions should be supported by respectful and confidential professional guidance.",
            },
        ],
    },
    laboratory: {
        title: "Laboratory Services",
        description:
            "General information about medical laboratory tests and diagnostic processes.",
        sections: [
            {
                title: "Laboratory testing",
                description:
                    "Laboratory investigations may support clinical assessment when requested by a healthcare professional.",
            },
            {
                title: "Test preparation",
                description:
                    "Preparation requirements vary by test. Patients should follow the specific instructions provided by the healthcare team.",
            },
        ],
    },
    diagnostics: {
        title: "Diagnostic Services",
        description:
            "General information about diagnostic investigations used in healthcare.",
        sections: [
            {
                title: "Diagnostic assessment",
                description:
                    "Healthcare professionals determine which investigations may be appropriate based on individual clinical needs.",
            },
            {
                title: "Understanding results",
                description:
                    "Diagnostic results should be interpreted by an appropriately qualified healthcare professional.",
            },
        ],
    },
};

export function ServiceDetailPage({ slug }: { slug: string }) {
    const data = serviceDetails[slug];

    if (!data) return null;

    return (
        <InnerPage
            eyebrow="Healthcare Services"
            title={data.title}
            description={data.description}
            notice="This page contains general educational information. It does not confirm that this service is currently provided at Oda Government Hospital. Please verify service availability directly."
            sections={data.sections}
        />
    );
}