import nodemailer from "nodemailer";

export interface SmtpConfig {
    host: string;
    port: number;
    secure: boolean;
    auth?: {
        user: string;
        pass: string;
    };
    fromEmail: string;
    fromName: string;
}

export function getSmtpConfig(): SmtpConfig | null {
    const host = process.env.SMTP_HOST;
    const portStr = process.env.SMTP_PORT;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASSWORD;
    const fromEmail = process.env.SMTP_FROM_EMAIL || "notifications@aformix.com";
    const fromName = process.env.SMTP_FROM_NAME || "Aformix";

    if (!host || !portStr || !pass || pass.startsWith("YOUR_")) {
        return null;
    }

    const port = parseInt(portStr, 10) || 587;
    const secure = port === 465;

    return {
        host,
        port,
        secure,
        auth: user && pass ? { user, pass } : undefined,
        fromEmail,
        fromName,
    };
}

let transporterInstance: nodemailer.Transporter | null = null;

export function getEmailTransporter(): nodemailer.Transporter | null {
    const config = getSmtpConfig();
    if (!config) {
        return null;
    }

    if (!transporterInstance) {
        transporterInstance = nodemailer.createTransport({
            host: config.host,
            port: config.port,
            secure: config.secure,
            auth: config.auth,
        });
    }

    return transporterInstance;
}

export interface SendEmailPayload {
    to: string;
    subject: string;
    html: string;
    text: string;
    replyTo?: string;
}

export function resetEmailTransporter(): void {
    transporterInstance = null;
}

export function isProductionEnvironment(): boolean {
    return process.env.NODE_ENV === "production";
}

/**
 * Sanitizes email transport errors to ensure passwords, secrets, connection URIs,
 * and tokens are never leaked to logs or API responses.
 */
export function sanitizeEmailErrorMessage(error: unknown): string {
    if (!error) return "Unknown SMTP error";
    let message = error instanceof Error ? error.message : String(error);

    message = message.replace(/(password|pass|secret|token|auth)=[^&;\s]+/gi, "$1=[REDACTED]");
    message = message.replace(/Bearer\s+[A-Za-z0-9._~+/-]+/gi, "Bearer [REDACTED]");
    message = message.replace(/(smtp|smtps|postgres|postgresql|http|https):\/\/[^:]+:[^@]+@/gi, "$1://[REDACTED]:[REDACTED]@");
    message = message.replace(/\/\/[^@]+@/gi, "//[REDACTED]@");
    message = message.replace(/:([^:@\s]{4,})@/gi, ":[REDACTED]@");

    return message.slice(0, 500).trim();
}

/**
 * Checks whether an email address is a non-routable test domain per RFC 2606 / RFC 6761
 * or internal test address to prevent accidental delivery attempts through real SMTP relays.
 */
export function isNonRoutableEmail(email: string): boolean {
    if (!email) return true;
    const cleanEmail = email.trim().toLowerCase();

    const nonRoutablePatterns = [
        /\.local$/i,
        /\.test$/i,
        /\.example$/i,
        /\.invalid$/i,
        /\.localhost$/i,
        /@example\.(com|org|net)$/i,
        /@aformix-test\.local$/i,
        /@test\./i,
    ];

    return nonRoutablePatterns.some((pattern) => pattern.test(cleanEmail));
}

/**
 * Checks if the current execution environment is a test runner (e.g. Vitest, Jest).
 */
export function isTestEnvironment(): boolean {
    return (
        process.env.NODE_ENV === "test" ||
        process.env.VITEST === "true" ||
        process.env.JEST_WORKER_ID !== undefined ||
        Boolean(process.env.CI_TEST)
    );
}

export async function sendEmail(payload: SendEmailPayload): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
        const isProd = isProductionEnvironment();

        // 1. In production, never simulate success for non-routable addresses or missing configurations.
        if (isProd) {
            if (isNonRoutableEmail(payload.to)) {
                return {
                    success: false,
                    error: "Cannot send email to a non-routable or test domain in production.",
                };
            }
        } else {
            // In non-production environments (test/development), simulate dispatch for test runners or non-routable domains
            // to prevent bouncing real SMTP relays.
            if (isTestEnvironment() || isNonRoutableEmail(payload.to)) {
                console.log(
                    `[Aformix Email Notice] Non-routable or test email detected (${payload.to}). Simulating dispatch to prevent SMTP bounce.`
                );
                return {
                    success: true,
                    messageId: `simulated-test-${Date.now()}`,
                };
            }
        }

        const config = getSmtpConfig();
        const transporter = getEmailTransporter();

        if (!transporter || !config) {
            if (isProd) {
                console.error("[Aformix Email Error] Missing SMTP configuration in production.");
                return {
                    success: false,
                    error: "SMTP configuration is missing or incomplete in production.",
                };
            }

            // In development or when SMTP is not configured, log a clean notification to console
            // without leaking sensitive credentials or failing silent workflows.
            console.warn(
                `[Aformix Email Dev Notice] SMTP not configured. Simulating email send to: ${payload.to} | Subject: "${payload.subject}"`
            );
            return {
                success: true,
                messageId: `dev-simulated-${Date.now()}`,
            };
        }

        const info = await transporter.sendMail({
            from: `"${config.fromName}" <${config.fromEmail}>`,
            to: payload.to,
            replyTo: payload.replyTo,
            subject: payload.subject,
            html: payload.html,
            text: payload.text,
        });

        if (!info || !info.messageId) {
            return {
                success: false,
                error: "SMTP transport completed without returning a message identifier.",
            };
        }

        return {
            success: true,
            messageId: info.messageId,
        };
    } catch (error: unknown) {
        const sanitizedErr = sanitizeEmailErrorMessage(error);
        console.error(`[Aformix Email Error] Failed to send email to ${payload.to}: ${sanitizedErr}`);
        return {
            success: false,
            error: sanitizedErr,
        };
    }
}
