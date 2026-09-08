import { WorkspacePageHeader } from "@/components/workspace/ui";
import FinanceSkeleton from "@/components/workspace/finance/FinanceSkeleton";

export default function FinanceLoading() {
    return (
        <div className="space-y-6">
            <WorkspacePageHeader
                title="Finance"
                description="Track income, expenses, transactions, and financial health."
            />
            <FinanceSkeleton />
        </div>
    );
}
