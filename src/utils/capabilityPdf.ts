import { COMPANY_INFO, SERVICE_PRACTICES } from "../data/consultingData";

function escapePdfText(input: string): string {
  return input
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x20-\x7E]/g, "-");
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length <= maxChars) {
      current = (current + " " + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function generateCapabilityStatementPdfBlob(): Blob {
  const ops: string[] = [];

  // Header band in Primary Navy (#0B1F3A)
  ops.push("0.043 0.122 0.227 rg");
  ops.push("0 705 612 87 re f");

  // Gold rule line (#C89B3C)
  ops.push("0.784 0.608 0.235 rg");
  ops.push("0 701 612 4 re f");

  // Company Title & Tagline in header
  ops.push("BT");
  ops.push("/F2 18 Tf");
  ops.push("1 1 1 rg");
  ops.push("48 756 Td");
  ops.push(`(${escapePdfText(COMPANY_INFO.legalName.toUpperCase())}) Tj`);
  ops.push("0 -19 Td");
  ops.push("/F1 10 Tf");
  ops.push("0.85 0.89 0.94 rg");
  ops.push(`(${escapePdfText(`${COMPANY_INFO.tagline} | ${COMPANY_INFO.designation}`)}) Tj`);
  ops.push("0 -14 Td");
  ops.push(`(${escapePdfText("CAPABILITY STATEMENT")}) Tj`);
  ops.push("ET");

  let cursorY = 674;

  const drawSectionHeading = (title: string) => {
    ops.push("BT");
    ops.push("/F2 11 Tf");
    ops.push("0.000 0.306 0.573 rg");
    ops.push(`48 ${cursorY} Td`);
    ops.push(`(${escapePdfText(title.toUpperCase())}) Tj`);
    ops.push("ET");
    cursorY -= 5;
    ops.push("0.85 0.88 0.91 RG 0.8 w");
    ops.push(`48 ${cursorY} m 564 ${cursorY} l S`);
    cursorY -= 15;
  };

  const drawBodyLine = (text: string, boldPrefix?: string) => {
    const full = boldPrefix ? `${boldPrefix} ${text}` : text;
    const lines = wrapText(full, 88);
    for (const line of lines) {
      ops.push("BT");
      ops.push("/F1 9.5 Tf");
      ops.push("0.08 0.14 0.22 rg");
      ops.push(`48 ${cursorY} Td`);
      ops.push(`(${escapePdfText(line)}) Tj`);
      ops.push("ET");
      cursorY -= 13;
    }
  };

  drawSectionHeading("Company Overview");
  drawBodyLine(
    "Sesson Strategic Solutions LLC is a Veteran-Owned Small Business (VOSB) providing high-reliability consulting across military training, Section 508 accessibility compliance, workforce readiness, and executive leadership seminars for Federal Agencies, Department of Defense commands, prime contractors, and enterprise organizations."
  );
  cursorY -= 8;

  drawSectionHeading("Core Competencies");
  for (const practice of SERVICE_PRACTICES) {
    const names = practice.offerings.map((o) => o.title).join(", ");
    drawBodyLine(`${names}.`, `${practice.indexNumber}. ${practice.title}:`);
    cursorY -= 3;
  }
  cursorY -= 6;

  drawSectionHeading("Key Differentiators");
  drawBodyLine("- Veteran-owned leadership rooted in operational readiness, accountability, and federal mission standards.");
  drawBodyLine("- Dual-capability integration bridging human performance training with technical Section 508 compliance.");
  drawBodyLine("- Rapid mobilization and tailored instructional design for DoD, civilian federal, state, and commercial teams.");
  drawBodyLine("- Documented outcomes: 100% WCAG 2.1 AA / Section 508 verification across 1,400+ federal deliverables.");
  cursorY -= 8;

  drawSectionHeading("NAICS Codes & Contracting Profile");
  for (const item of COMPANY_INFO.naicsCodes) {
    drawBodyLine(`${item.code} - ${item.label}`);
  }
  cursorY -= 8;

  drawSectionHeading("Point of Contact");
  drawBodyLine(`Organization: ${COMPANY_INFO.legalName} (${COMPANY_INFO.designation})`);
  drawBodyLine(`Location: ${COMPANY_INFO.headquarters}`);
  drawBodyLine(`Phone: ${COMPANY_INFO.phone}  |  Email: ${COMPANY_INFO.email}`);

  const contentStream = ops.join("\n");

  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj",
    `4 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj",
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + "\n";
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${offsets[i].toString().padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

export function triggerCapabilityStatementDownload(): void {
  const blob = generateCapabilityStatementPdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Sesson-Strategic-Solutions-Capability-Statement.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
