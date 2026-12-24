import { describe, expect, it } from "vitest";
import * as XLSX from "xlsx";

describe("xlsx workbook round-trip (SheetJS 0.20.3)", () => {
    it("writes a workbook to a buffer and reads back rows with a date and decimal amount", () => {
        const inputRows = [
            {
                type: "INCOME",
                amount: 1234.56,
                reference: "INV-100",
                transactionDate: "2026-03-15",
                currency: "USD",
            },
            {
                type: "EXPENSE",
                amount: 98.75,
                reference: "EXP-200",
                transactionDate: "2026-03-16",
                currency: "USD",
            },
        ];

        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.json_to_sheet(inputRows);
        XLSX.utils.book_append_sheet(wb, ws, "Template");

        const buffer = XLSX.write(wb, { type: "buffer", bookType: "xlsx" }) as Buffer;
        expect(Buffer.isBuffer(buffer)).toBe(true);
        expect(buffer.length).toBeGreaterThan(0);

        const parsed = XLSX.read(buffer, { type: "buffer" });
        expect(parsed.SheetNames).toContain("Template");

        const parsedSheet = parsed.Sheets[parsed.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(parsedSheet);

        expect(rows).toHaveLength(2);
        expect(rows[0]).toEqual(inputRows[0]);
        expect(rows[1]).toEqual(inputRows[1]);
        expect(rows[0].transactionDate).toBe("2026-03-15");
        expect(rows[0].amount).toBe(1234.56);
        expect(rows[1].amount).toBe(98.75);
    });
});
