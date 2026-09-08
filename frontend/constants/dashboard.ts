import {
    workspaceQuickActions,
    workspaceUserQuickActions,
} from "./workspace-navigation";

/**
 * Re-exporting from workspace-navigation as the single source of truth.
 */
export const quickActions = workspaceQuickActions;
export const userQuickActions = workspaceUserQuickActions;