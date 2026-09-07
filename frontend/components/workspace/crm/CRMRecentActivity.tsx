import {
    Activity,
    ArrowRight,
    CheckCircle,
    CheckSquare,
    FileText,
    Mail,
    Phone,
    UserPlus,
    Users,
} from "lucide-react";

import {
    WorkspaceCard,
    WorkspaceEmptyState,
    WorkspaceSectionHeader,
} from "@/components/workspace/ui";

export interface CRMRecentActivityItem {
    id: string;
    type: string;
    title: string;
    description: string;
    time: string;
}

interface CRMRecentActivityProps {
    activities?: CRMRecentActivityItem[];
}

function getIconForActivityType(type: string) {
    switch (type.toUpperCase()) {
        case "CALL":
            return Phone;
        case "EMAIL":
            return Mail;
        case "MEETING":
            return Users;
        case "FOLLOW_UP":
            return CheckCircle;
        case "NOTE":
            return FileText;
        case "TASK":
            return CheckSquare;
        case "CONTACT":
            return UserPlus;
        case "DEAL":
            return ArrowRight;
        default:
            return Activity;
    }
}

export default function CRMRecentActivity({ activities = [] }: CRMRecentActivityProps) {
    return (
        <WorkspaceCard className="p-5">
            <WorkspaceSectionHeader
                title="Recent Activity"
                description="Stay up to date with recent CRM activity."
            />

            {activities.length === 0 ? (
                <div className="mt-5">
                    <WorkspaceEmptyState
                        title="No recent activity"
                        description="Logged calls, emails, meetings, and notes will appear here."
                    />
                </div>
            ) : (
                <div className="mt-5 space-y-1">
                    {activities.map((activity) => {
                        const Icon = getIconForActivityType(activity.type);

                        return (
                            <div
                                key={activity.id}
                                className="
                                    flex
                                    items-center
                                    gap-3
                                    rounded-lg
                                    px-2
                                    py-2.5
                                    transition-colors
                                    hover:bg-[var(--workspace-background)]
                                "
                            >
                                <div
                                    className="
                                        flex
                                        h-8
                                        w-8
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-lg
                                        bg-[var(--workspace-primary-soft)]
                                        text-[var(--workspace-primary)]
                                    "
                                >
                                    <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-xs font-medium text-[var(--workspace-text)]">
                                        {activity.title}
                                    </p>

                                    <p className="mt-0.5 truncate text-[11px] text-[var(--workspace-text-subtle)]">
                                        {activity.description}
                                    </p>
                                </div>

                                <span className="shrink-0 text-[10px] text-[var(--workspace-text-subtle)]">
                                    {activity.time}
                                </span>
                            </div>
                        );
                    })}
                </div>
            )}
        </WorkspaceCard>
    );
}