import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "bun:test";

const migrationPath = fileURLToPath(
  new URL("../drizzle/migrations/0000_validate_public_lead_submissions.sql", import.meta.url),
);
const migration = readFileSync(migrationPath, "utf8");

describe("public lead insert policy", () => {
  it("keeps public enquiries open while validating required contact fields", () => {
    expect(migration).toContain("FOR INSERT TO anon, authenticated");
    expect(migration).toContain("btrim(name) <> ''");
    expect(migration).toContain("mobile ~ '^[0-9+ ]{10,15}$'");
    expect(migration).toContain("email ~* '^[^[:space:]@]+@[^[:space:]@]+\\.[^[:space:]@]+$'");
    expect(migration).not.toContain("WITH CHECK (true)");
  });

  it("accepts only loan and optional form selections", () => {
    for (const loanType of [
      "Personal Loan",
      "Business Loan",
      "Home Loan",
      "Car Loan",
      "Loan Against Property",
    ]) {
      expect(migration).toContain(`'${loanType}'`);
    }
    for (const employment of ["Salaried", "Self Employed", "Business Owner", "Other"]) {
      expect(migration).toContain(`'${employment}'`);
    }
    for (const location of [
      "Goregaon West, Mumbai",
      "Nalasopara East, Palghar",
      "Online / Phone Consultation",
    ]) {
      expect(migration).toContain(`'${location}'`);
    }
  });

  it("prevents public submissions from setting staff-managed lead fields", () => {
    expect(migration).toContain("status = 'new'::public.lead_status");
    expect(migration).toContain("notes IS NULL");
    expect(migration).toContain("assigned_to IS NULL");
  });
});