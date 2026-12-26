import { InnerPage } from "@/components/public/inner-page";
import { patientInformationData } from "@/data/inner-pages";

export default function PatientInformationPage() {
    return <InnerPage {...patientInformationData} />;
}