import { InnerPage } from "@/components/public/inner-page";
import { AppointmentForm } from "@/components/public/appointment-form";

export default function AppointmentsPage() {
    return (
        <>
            <InnerPage
                eyebrow="Appointments"
                title="Plan your healthcare visit"
                description="Explore general appointment preparation information and use the demonstration form to preview a possible online enquiry experience."
                notice="This is not an official appointment booking service. No appointment is created, confirmed or transmitted to the hospital."
                sections={[
                    {
                        title: "Before making an enquiry",
                        description:
                            "Confirm the relevant department, current availability and appointment procedures directly with the hospital.",
                    },
                    {
                        title: "What to prepare",
                        description:
                            "For an actual hospital visit, follow the hospital's instructions about identification, medical documents and other requirements.",
                    },
                ]}
            />

            <section className="px-5 pb-24 sm:px-8 lg:px-12">
                <div className="mx-auto max-w-4xl">
                    <AppointmentForm />
                </div>
            </section>
        </>
    );
}