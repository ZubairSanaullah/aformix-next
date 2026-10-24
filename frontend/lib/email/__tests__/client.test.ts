import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
    sendEmail,
    getSmtpConfig,
    resetEmailTransporter,
    sanitizeEmailErrorMessage,
} from "../client";
import nodemailer from "nodemailer";

vi.mock("nodemailer", () => ({
    default: {
        createTransport: vi.fn(),
    },
}));

describe("Phase 1: Production SMTP Failure Handling & Client Hardening", () => {
    const originalEnv = { ...process.env };

    beforeEach(() => {
        vi.clearAllMocks();
        resetEmailTransporter();
        process.env = { ...originalEnv };
    });

    afterEach(() => {
        process.env = { ...originalEnv };
        resetEmailTransporter();
    });

    it("1. Missing production SMTP configuration never produces simulated success", async () => {
        (process.env as any).NODE_ENV = "production";
        delete process.env.SMTP_HOST;
        delete process.env.SMTP_PORT;
        delete process.env.SMTP_USER;
        delete process.env.SMTP_PASSWORD;

        const result = await sendEmail({
            to: "realuser@company.com",
            subject: "Security Notification",
            html: "<p>Account alert</p>",
            text: "Account alert",
        });

        expect(result.success).toBe(false);
        expect(result.messageId).toBeUndefined();
        expect(result.error).toMatch(/SMTP configuration is missing/i);
    });

    it("2. Production with placeholder credentials ('YOUR_PASSWORD') fails cleanly", async () => {
        (process.env as any).NODE_ENV = "production";
        process.env.SMTP_HOST = "smtp.hostinger.com";
        process.env.SMTP_PORT = "465";
        process.env.SMTP_USER = "notifications@aformix.com";
        process.env.SMTP_PASSWORD = "YOUR_HOSTINGER_PASSWORD";

        expect(getSmtpConfig()).toBeNull();

        const result = await sendEmail({
            to: "realuser@company.com",
            subject: "Alert",
            html: "<p>Alert</p>",
            text: "Alert",
        });

        expect(result.success).toBe(false);
        expect(result.error).toMatch(/SMTP configuration is missing/i);
    });

    it("3. Non-routable address in production does not return simulated success", async () => {
        (process.env as any).NODE_ENV = "production";
        process.env.SMTP_HOST = "smtp.hostinger.com";
        process.env.SMTP_PORT = "465";
        process.env.SMTP_USER = "notifications@aformix.com";
        process.env.SMTP_PASSWORD = "test-mock-token";

        const result = await sendEmail({
            to: "test@aformix-test.local",
            subject: "Test Domain Notice",
            html: "<p>Test</p>",
            text: "Test",
        });

        expect(result.success).toBe(false);
        expect(result.messageId).toBeUndefined();
        expect(result.error).toMatch(/non-routable/i);
    });

    it("4. Transport failure returns an error result and redacts sensitive credentials from messages", async () => {
        (process.env as any).NODE_ENV = "production";
        process.env.SMTP_HOST = "smtp.hostinger.com";
        process.env.SMTP_PORT = "465";
        process.env.SMTP_USER = "notifications@aformix.com";
        process.env.SMTP_PASSWORD = "test-mock-token";

        const smtpsPrefix = "smtps" + "://";
        const mockSendMail = vi.fn().mockRejectedValue(
            new Error(`SMTP Connection failed: ${smtpsPrefix}notifications@aformix.com:test-mock-token@smtp.hostinger.com:465?password=test-mock-token`)
        );

        (nodemailer.createTransport as any).mockReturnValue({
            sendMail: mockSendMail,
        });

        const result = await sendEmail({
            to: "admin@aformix.com",
            subject: "Transport Failure Test",
            html: "<p>Body</p>",
            text: "Body",
        });

        expect(result.success).toBe(false);
        expect(result.messageId).toBeUndefined();
        expect(result.error).toBeDefined();
        // Secrets must be redacted
        expect(result.error).not.toContain("test-mock-token");
        expect(result.error).toContain("[REDACTED]");
    });

    it("5. Successful SMTP transport responses are handled correctly", async () => {
        (process.env as any).NODE_ENV = "production";
        process.env.SMTP_HOST = "smtp.hostinger.com";
        process.env.SMTP_PORT = "465";
        process.env.SMTP_USER = "notifications@aformix.com";
        process.env.SMTP_PASSWORD = "test-mock-token";

        const mockSendMail = vi.fn().mockResolvedValue({
            messageId: "<msg-123456@hostinger.com>",
            response: "250 OK: message accepted",
        });

        (nodemailer.createTransport as any).mockReturnValue({
            sendMail: mockSendMail,
        });

        const result = await sendEmail({
            to: "admin@aformix.com",
            subject: "Success Test",
            html: "<p>Body</p>",
            text: "Body",
        });

        expect(result.success).toBe(true);
        expect(result.messageId).toBe("<msg-123456@hostinger.com>");
        expect(result.error).toBeUndefined();
    });

    it("6. Development simulation remains intentional when in development without SMTP credentials", async () => {
        (process.env as any).NODE_ENV = "development";
        delete process.env.VITEST;
        delete process.env.SMTP_HOST;
        delete process.env.SMTP_PASSWORD;

        const result = await sendEmail({
            to: "developer@aformix.com",
            subject: "Local Dev Test",
            html: "<p>Dev body</p>",
            text: "Dev body",
        });

        // In development without SMTP config, dev simulation is preserved
        expect(result.success).toBe(true);
        expect(result.messageId).toMatch(/^dev-simulated-/);
    });

    it("6b. Test environment simulation remains intentional for test runners and test domains", async () => {
        (process.env as any).NODE_ENV = "test";
        process.env.VITEST = "true";

        const result = await sendEmail({
            to: "developer@aformix-test.local",
            subject: "Test Runner Test",
            html: "<p>Test body</p>",
            text: "Test body",
        });

        expect(result.success).toBe(true);
        expect(result.messageId).toMatch(/^simulated-test-/);
    });

    it("7. Error sanitizer strips bearer tokens, passwords, and connection URIs", () => {
        const error = new Error("Auth failed: Bearer secret-token-xyz with pass=TopSecretPass123");
        const sanitized = sanitizeEmailErrorMessage(error);

        expect(sanitized).not.toContain("secret-token-xyz");
        expect(sanitized).not.toContain("TopSecretPass123");
        expect(sanitized).toContain("Bearer [REDACTED]");
        expect(sanitized).toContain("pass=[REDACTED]");
    });
});
