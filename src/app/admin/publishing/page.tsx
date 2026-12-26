import { CmsPublishingPanel } from "@/components/admin/cms-publishing-panel";
import { CmsOperationsPanel } from "@/components/admin/cms-operations-panel";

export default function AdminPublishingPage() {
    return (
        <div className="space-y-12">
            <CmsPublishingPanel />
            <CmsOperationsPanel />
        </div>
    );
}