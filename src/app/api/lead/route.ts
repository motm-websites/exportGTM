import { NextResponse, after } from "next/server";
import { resend } from "@/lib/resend";
import { forwardLeadToCrm } from "@/lib/crm";
import { ctaLeadFormSchema, leadFormSchema } from "@/components/forms/LeadForm.schema";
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
  const popupParsed = popupLeadFormSchema.safeParse(body);
  // CTA modal sends the contact form minus four fields; try it last since popup payloads also satisfy it.
  const parsed = fullParsed.success
    ? fullParsed
    : popupParsed.success
      ? popupParsed
      : ctaLeadFormSchema.safeParse(body);
  const isContactForm = fullParsed.success || !popupParsed.success;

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
    ...("productCategory" in values
      ? ([["Product Category", values.productCategory]] as [string, string][])
      : []),
    ...("currentExportRegions" in values
      ? ([["Current Export Regions", values.currentExportRegions || "—"]] as [string, string][])
      : []),
    ["Target Region", values.targetRegion],
    ...("currentExportRevenueRange" in values
      ? ([["Current Export Revenue Range", values.currentExportRevenueRange]] as [string, string][])
      : []),
    ...("biggestGrowthChallenge" in values
      ? ([["Biggest International Growth Challenge", values.biggestGrowthChallenge]] as [string, string][])
      : []),
    ["Message", values.message || "—"],
  ];

  // CRM runs after the response is sent, so it never delays or fails the form.
  // Fields beyond the CRM's name/email/phone/company go into it's message.
  const crmDetails = rows
    .filter(([label]) => !["Name", "Company", "Email", "Phone", "Message"].includes(label))
    .map(([label, value]) => `${label}: ${value}`);
  const crmMessage = [
    `Source: ExportGTM website (${isContactForm ? "contact form" : "proposal popup form"})`,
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

  // Email skips empty optional fields ("—" is the CRM placeholder for those).
  const emailRows = rows.filter(([, value]) => value.trim() !== "" && value !== "—");

  const html = `
    <div style="margin:0;padding:24px 12px;background:#f4f5f7;font-family:Arial,Helvetica,sans-serif;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-collapse:collapse;">
        <tr>
          <td colspan="2" style="background:#0B1622;color:#ffffff;padding:20px 24px;font-size:20px;font-weight:700;">
            New Website Enquiry – ExportGTM
          </td>
        </tr>
        ${emailRows
          .map(
            ([label, value]) =>
              `<tr>
                <td style="padding:12px 16px 12px 24px;border-bottom:1px solid #e5e7eb;font-weight:700;color:#0B1622;font-size:14px;vertical-align:top;width:38%;">${escapeHtml(label)}</td>
                <td style="padding:12px 24px 12px 16px;border-bottom:1px solid #e5e7eb;color:#333333;font-size:14px;vertical-align:top;white-space:pre-wrap;">${escapeHtml(value)}</td>
              </tr>`
          )
          .join("")}
        <tr>
          <td colspan="2" style="padding:16px 24px;color:#6b7280;font-size:12px;">
            Submitted via the ExportGTM website.
          </td>
        </tr>
      </table>
    </div>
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
