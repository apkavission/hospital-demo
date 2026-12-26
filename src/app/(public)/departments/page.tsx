import { InnerPage } from "@/components/public/inner-page";
import { departmentPageData } from "@/data/inner-pages";

export default function DepartmentsPage() {
    return <InnerPage {...departmentPageData} />;
}