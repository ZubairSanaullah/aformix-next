import WorkspaceAlert from "./WorkspaceAlert";
import WorkspacePageHeader from "./WorkspacePageHeader";

interface AccessRestrictedProps {
    title: string;
    description?: string;
    message?: string;
}

export default function AccessRestricted({
    title,
    description,
    message = "Only administrators can access this module.",
}: AccessRestrictedProps) {
    return (
        <div className="space-y-6">
            <WorkspacePageHeader
                title={title}
                description={description}
            />

            <WorkspaceAlert variant="danger" title="Access restricted">
                {message}
            </WorkspaceAlert>
        </div>
    );
}
