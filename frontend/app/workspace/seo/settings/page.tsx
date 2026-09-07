import { redirect } from "next/navigation";

import { requireAdmin, isAuthorizationError } from "@/lib/auth/authorization";
import { AccessRestricted } from "@/components/workspace/ui";

import WorkspacePageHeader from "@/components/workspace/ui/WorkspacePageHeader";

import { getSEOSettings } from "@/lib/services/seo/settings";
import {
    robotsBooleansToValues,
    type SEOSettingsInput,
} from "@/lib/validations/seo";

import SEOSettingsClient from "@/components/workspace/seo/settings/SEOSettingsClient";

export default async function SEOSettingsPage() {
    try {
        await requireAdmin();
    } catch (error) {
        if (isAuthorizationError(error)) {
            if (error.status === 401) redirect("/login");
            return (
                <AccessRestricted
                    title="SEO Settings"
                    description="Configure global SEO defaults and search engine directives."
                    message="Only administrators can access SEO settings."
                />
            );
        }
        throw error;
    }

    const settings = await getSEOSettings();

    // getSEOSettings() returns defaultRobotsIndex/defaultRobotsFollow as the
    // raw Prisma booleans, but the settings form (and PATCH payload) work
    // with the "INDEX"/"NOINDEX" and "FOLLOW"/"NOFOLLOW" enum strings —
    // converting with the existing helper rather than duplicating the logic.
    const robots = robotsBooleansToValues(
        settings?.defaultRobotsIndex ?? true,
        settings?.defaultRobotsFollow ?? true
    );

    const defaultValues: Partial<SEOSettingsInput> = {
        siteTitle: settings?.siteTitle ?? "",
        siteDescription: settings?.siteDescription ?? "",
        canonicalUrl: settings?.canonicalUrl ?? "",
        defaultOgImage: settings?.defaultOgImage ?? "",
        twitterHandle: settings?.twitterHandle ?? "",
        defaultRobotsIndex: robots.index,
        defaultRobotsFollow: robots.follow,
    };

    return (
        <div className="space-y-6">
            <WorkspacePageHeader
                title="SEO Settings"
                description="Site-wide defaults used when individual pages don't override them."
                breadcrumbs={[
                    { label: "SEO", href: "/workspace/seo" },
                    { label: "Settings" },
                ]}
            />

            <SEOSettingsClient
                defaultValues={defaultValues}
                isNew={!settings}
            />
        </div>
    );
}
