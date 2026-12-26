import { InnerPage } from "@/components/public/inner-page";
import { newsPageData } from "@/data/inner-pages";

export default function NewsPage() {
    return <InnerPage {...newsPageData} />;
}