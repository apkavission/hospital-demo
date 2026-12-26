export const ADMIN_EXTRA_SEEDS: Record<string, Record<string, unknown>[]> = {
    oda_admin_services: [
        {
            id: "service-1",
            name: "General Medicine",
            description: "Draft service information. Availability not verified.",
            status: "Draft",
            verified: "No",
        },
        {
            id: "service-2",
            name: "Outpatient Care",
            description: "Draft outpatient service information.",
            status: "Draft",
            verified: "No",
        },
        {
            id: "service-3",
            name: "Maternity Care",
            description: "Draft maternity information.",
            status: "Draft",
            verified: "No",
        },
    ],

    oda_admin_news: [],

    oda_admin_facilities: [
        {
            id: "facility-1",
            title: "Illustrative Healthcare Environment",
            imageUrl: "",
            description: "Placeholder gallery record. Not an actual hospital photograph.",
            verified: "No",
            status: "Draft",
        },
    ],
};