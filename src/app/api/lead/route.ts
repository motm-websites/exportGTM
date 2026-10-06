import { NextResponse, after } from "next/server";
import { resend } from "@/lib/resend";
import { forwardLeadToCrm } from "@/lib/crm";
import { leadFormSchema } from "@/components/forms/LeadForm.schema";
import { popupLeadFormSchema } from "@/components/forms/PopupLeadForm.schema";

const TO_EMAIL = process.env.LEAD_EMAIL_TO ?? "hello@motm.tech";
const FROM_EMAIL = process.env.LEAD_EMAIL_FROM ?? "ExportGTM Website <onboarding@resend.dev>";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const fullParsed = leadFormSchema.safeParse(body);
  const parsed = fullParsed.success ? fullParsed : popupLeadFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  const values = parsed.data;

  const rows: [string, string][] = [
    ["Name", values.name],
    ["Company", values.company],
    ...("role" in values ? ([["Role", values.role]] as [string, string][]) : []),
    ["Email", values.email],
    ["Phone", values.phone],
    ["Industry", values.industry],
    ["Product Category", values.productCategory],
    ...("currentExportRegions" in values
      ? ([["Current Export Regions", values.currentExportRegions || "—"]] as [string, string][])
      : []),
    ["Target Region", values.targetRegion],
    ["Current Export Revenue Range", values.currentExportRevenueRange],
    ["Biggest International Growth Challenge", values.biggestGrowthChallenge],
    ["Message", values.message || "—"],
  ];

  // CRM runs after the response is sent, so it never delays or fails the form.
  // Fields beyond the CRM's name/email/phone/company go into its message.
  const crmDetails = rows
    .filter(([label]) => !["Name", "Company", "Email", "Phone", "Message"].includes(label))
    .map(([label, value]) => `${label}: ${value}`);
  const crmMessage = [
    `Source: ExportGTM website (${fullParsed.success ? "contact form" : "proposal popup form"})`,
    ...crmDetails,
    ...(values.message ? ["", "Message:", values.message] : []),
  ].join("\n");
  after(() =>
    forwardLeadToCrm({
      name: values.name,
      email: values.email,
      phone: values.phone,
      company: values.company,
      message: crmMessage,
    })
  );

  const html = `
    <h2>New lead from the ExportGTM website</h2>
    <table cellpadding="0" cellspacing="0">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="padding:4px 12px 4px 0;font-weight:600;">${escapeHtml(label)}</td><td style="padding:4px 0;">${escapeHtml(value)}</td></tr>`
        )
        .join("")}
    </table>
  `;

  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: [TO_EMAIL],
    replyTo: values.email,
    subject: `New lead: ${values.name} (${values.company})`,
    html,
  });

  if (error) {
    console.error("[Resend API Error]:", JSON.stringify(error));
    return NextResponse.json({ error: "Failed to send email" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
