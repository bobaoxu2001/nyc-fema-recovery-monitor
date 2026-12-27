import { expect, it } from "vitest";
import { csvEscape, projectsToCsv } from "@/lib/csv";

it("protects spreadsheet text while keeping refunds and zeros numeric", () => {
  expect(csvEscape(" =A1")).toBe("' =A1");
  expect(csvEscape("\t@A2")).toBe("'\t@A2");
  expect(csvEscape(-3)).toBe("-3");
  expect(csvEscape(0)).toBe("0");
  expect(csvEscape(null)).toBe("");
  expect(csvEscape(NaN)).toBe("");
});

it("quotes bare carriage returns, commas and double quotes", () => {
  expect(csvEscape('A\r"B", C')).toBe('"A\r""B"", C"');
  expect(projectsToCsv([], {}).split(",")).toHaveLength(16);
});
