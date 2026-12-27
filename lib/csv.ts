import { projectDisplayId } from "./expand";
import type { Project, ProjectFlag } from "./types";

// Spreadsheet consumers interpret formulas even inside quoted CSV text.
// Keep genuine negative amounts numeric and distinguish null from zero.
export function csvEscape(value: number | string | null): string {
  if (value == null) return "";
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : "";
  const text = /^\s*[=+@-]/.test(value) ? "'" + value : value;
  return /[",\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
}

export function projectsToCsv(
  projects: Project[],
  flagsById: Record<string, ProjectFlag[]>,
): string {
  const header = [
    "record_id",
    "gm_project_id",
    "pw_number",
    "project_title",
    "applicant_id",
    "applicant_name",
    "disaster_number",
    "disaster_title",
    "work_category",
    "county",
    "federal_share_obligated",
    "project_amount",
    "total_obligated",
    "declaration_date",
    "nyc_related",
    "review_flags",
  ];
  const lines = [header.join(",")];
  for (const project of projects) {
    const flags = (flagsById[project.id] || []).map((flag) => flag.label).join("; ");
    const row = [
      projectDisplayId(project),
      project.gmProjectId,
      project.pwNumber,
      project.title,
      project.applicantId,
      project.applicantName,
      project.disasterNumber,
      project.disasterTitle,
      project.category,
      project.county,
      project.federalShare,
      project.projectAmount,
      project.totalObligated,
      project.declarationDate || "",
      project.nycRelated ? "yes" : "no",
      flags,
    ];
    lines.push(row.map(csvEscape).join(","));
  }
  return lines.join("\n");
}
