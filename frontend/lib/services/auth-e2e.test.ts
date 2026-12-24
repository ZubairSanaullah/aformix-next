import fs from "node:fs";
import path from "node:path";
import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import bcrypt from "bcryptjs";

// Mock email service to ensure integration tests run hermetically without triggering external SMTP relays
vi.mock("@/lib/email", () => ({
    sendVerificationEmail: vi.fn().mockResolvedValue({ success: true, messageId: "mock-verification-id" }),
    sendWelcomeEmail: vi.fn().mockResolvedValue({ success: true, messageId: "mock-welcome-id" }),
    sendPasswordResetEmail: vi.fn().mockResolvedValue({ success: true, messageId: "mock-reset-id" }),
    sendPasswordChangedEmail: vi.fn().mockResolvedValue({ success: true, messageId: "mock-changed-id" }),
}));

const ENV_TARGET_KEYS = ["DATABASE_URL", "DIRECT_URL", "NEXT_PUBLIC_SUPABASE_URL"] as const;

function readFrontendEnvTargets(): string[] {
    const targets: string[] = [];
    const seen = new Set<string>();

    const addTarget = (value: string | undefined) => {
        const trimmed = value?.trim();
        if (trimmed && !seen.has(trimmed)) {
            seen.add(trimmed);
            targets.push(trimmed);
        }
    };

    for (const key of ENV_TARGET_KEYS) {
        addTarget(process.env[key]);
    }

    const envPath = path.resolve(__dirname, "../../.env");
    if (!fs.existsSync(envPath)) {
        return targets;
    }

    const content = fs.readFileSync(envPath, "utf8");
    for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith("#")) continue;

        const match = line.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
        if (!match) continue;

        const [, key, rawValue] = match;
        if (!ENV_TARGET_KEYS.includes(key as (typeof ENV_TARGET_KEYS)[number])) continue;

        let value = rawValue.trim();
        if (
            (value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))
        ) {
            value = value.slice(1, -1);
        }

        addTarget(value);
    }

    return targets;
}

function extractSupabaseProjectRef(rawUrl: string): string | null {
    try {
        const parsed = new URL(rawUrl);
        const hostname = parsed.hostname.toLowerCase();

        // Direct Postgres URL: db.<project-ref>.supabase.co
        const directMatch = hostname.match(/^db\.([a-z0-9-]+)\.supabase\.co$/);
        if (directMatch) return directMatch[1];

        // Project API URL: <project-ref>.supabase.co
        const apiMatch = hostname.match(/^([a-z0-9-]+)\.supabase\.co$/);
        if (apiMatch) return apiMatch[1];

        // Pooler Postgres URL: <role>.<project-ref>@*.pooler.supabase.com
        if (hostname.endsWith(".pooler.supabase.com")) {
            const username = decodeURIComponent(parsed.username).toLowerCase();
            const dotIndex = username.lastIndexOf(".");
            if (dotIndex > 0 && dotIndex < username.length - 1) {
                return username.slice(dotIndex + 1);
            }
        }
    } catch {
        return null;
    }

    return null;
}

function extractDatabaseIdentity(rawUrl: string): string | null {
    try {
        const parsed = new URL(rawUrl);
        const hostname = parsed.hostname.toLowerCase();
        const dbName = decodeURIComponent(parsed.pathname).replace(/^\/+|\/+$/g, "").toLowerCase();
        if (!hostname) return null;
        return `${hostname}/${dbName}`;
    } catch {
        return null;
    }
}

function isSameProjectOrDatabase(testDbUrl: string, envTargets: string[]): boolean {
    const testRef = extractSupabaseProjectRef(testDbUrl);
    const testDbId = extractDatabaseIdentity(testDbUrl);

    // If the URL cannot be parsed safely, skip rather than risking an unknown target
    if (!testDbId) {
        return true;
    }

    for (const target of envTargets) {
        if (testDbUrl === target) {
            return true;
        }

        const targetRef = extractSupabaseProjectRef(target);
        if (testRef && targetRef && testRef === targetRef) {
            return true;
        }

        const targetDbId = extractDatabaseIdentity(target);
        if (targetDbId && testDbId === targetDbId) {
            return true;
        }
    }

    return false;
}

const testDatabaseUrl = process.env.TEST_DATABASE_URL?.trim() ?? "";
const normalEnvTargets = readFrontendEnvTargets();
const shouldSkipBecauseMatchesNormalDb =
    Boolean(testDatabaseUrl) && isSameProjectOrDatabase(testDatabaseUrl, normalEnvTargets);
const shouldRunAuthE2e = Boolean(testDatabaseUrl) && !shouldSkipBecauseMatchesNormalDb;

if (shouldRunAuthE2e) {
    process.env.DATABASE_URL = testDatabaseUrl;
    process.env.DIRECT_URL = testDatabaseUrl;
}

const describeAuthE2e = shouldRunAuthE2e ? describe : describe.skip;

type PrismaModule = typeof import("../prisma");
type AuthSecurityModule = typeof import("./auth-security");

describeAuthE2e("End-to-End Auth & Security Service Integration", () => {
    const testEmail = `test-user-${Date.now()}@aformix-test.local`;
    let testUserId: string | undefined;
    let prisma: PrismaModule["prisma"] | undefined;
    let createAndSendVerificationOtp: AuthSecurityModule["createAndSendVerificationOtp"];
    let verifyUserEmailOtp: AuthSecurityModule["verifyUserEmailOtp"];
    let resendVerificationOtp: AuthSecurityModule["resendVerificationOtp"];
    let requestPasswordReset: AuthSecurityModule["requestPasswordReset"];
    let executePasswordReset: AuthSecurityModule["executePasswordReset"];

    beforeAll(async () => {
        const prismaMod = await import("../prisma");
        prisma = prismaMod.prisma;

        const authSecurityMod = await import("./auth-security");
        createAndSendVerificationOtp = authSecurityMod.createAndSendVerificationOtp;
        verifyUserEmailOtp = authSecurityMod.verifyUserEmailOtp;
        resendVerificationOtp = authSecurityMod.resendVerificationOtp;
        requestPasswordReset = authSecurityMod.requestPasswordReset;
        executePasswordReset = authSecurityMod.executePasswordReset;

        const hashedPassword = await bcrypt.hash("InitialPassword123!", 10);
        const user = await prisma.user.create({
            data: {
                name: "Integration Test User",
                email: testEmail,
                password: hashedPassword,
                emailVerified: null,
            },
        });
        testUserId = user.id;
    });

    afterAll(async () => {
        if (!prisma) return;
        try {
            if (!testUserId) return;
            // Clean up only records created by this test run
            await prisma.emailVerificationOtp.deleteMany({
                where: { userId: testUserId, email: testEmail },
            });
            await prisma.passwordResetToken.deleteMany({
                where: { userId: testUserId, email: testEmail },
            });
            await prisma.user.delete({
                where: { id: testUserId, email: testEmail },
            });
        } finally {
            await prisma.$disconnect();
        }
    });

    it("1. Generates and stores verification OTP in database", async () => {
        if (!prisma || !testUserId) throw new Error("Test setup did not initialize");

        const sendResult = await createAndSendVerificationOtp({
            id: testUserId,
            email: testEmail,
            name: "Integration Test User",
        });
        expect(sendResult.success).toBe(true);

        const otpRecord = await prisma.emailVerificationOtp.findFirst({
            where: { userId: testUserId, usedAt: null },
        });

        expect(otpRecord).not.toBeNull();
        expect(otpRecord?.email).toBe(testEmail);
        expect(otpRecord?.otpHash).toBeDefined();
        expect(otpRecord?.attempts).toBe(0);
    });

    it("2. Fails verification on incorrect OTP and increments attempt counter", async () => {
        if (!prisma || !testUserId) throw new Error("Test setup did not initialize");

        const failResult = await verifyUserEmailOtp({
            email: testEmail,
            otp: "000000",
        });
        expect(failResult.success).toBe(false);

        const otpRecord = await prisma.emailVerificationOtp.findFirst({
            where: { userId: testUserId, usedAt: null },
        });
        expect(otpRecord?.attempts).toBe(1);
    });

    it("3. Resends a new OTP and invalidates previous active OTPs", async () => {
        if (!prisma || !testUserId) throw new Error("Test setup did not initialize");

        const resendResult = await resendVerificationOtp(testEmail);
        expect(resendResult.success).toBe(true);

        const activeOtps = await prisma.emailVerificationOtp.findMany({
            where: { userId: testUserId, usedAt: null },
        });
        // Exactly one active OTP should remain
        expect(activeOtps).toHaveLength(1);
    });

    it("4. Initiates password reset without leaking account existence", async () => {
        if (!prisma || !testUserId) throw new Error("Test setup did not initialize");

        const resetReq = await requestPasswordReset(testEmail);
        expect(resetReq.success).toBe(true);
        expect(resetReq.message).toContain("If an account exists");

        const tokenRecord = await prisma.passwordResetToken.findFirst({
            where: { userId: testUserId, usedAt: null },
        });
        expect(tokenRecord).not.toBeNull();
        expect(tokenRecord?.email).toBe(testEmail);
    });

    it("5. Rejects password reset with invalid token", async () => {
        const resetRes = await executePasswordReset({
            token: "invalid-token-xyz",
            newPassword: "BrandNewPassword123!",
        });
        expect(resetRes.success).toBe(false);
    });
});
