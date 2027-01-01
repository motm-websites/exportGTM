import { z } from "zod";

export const revenueRangeOptions = [
  "Pre-export / $0",
  "Under $100K",
  "$100K – $500K",
  "$500K – $2M",
  "$2M – $10M",
  "$10M+",
] as const;

// 7–15 digits, optionally separated by spaces, + - ( ) or dots. Shared by every lead form and the API.
export const phoneSchema = z
  .string()
  .max(30, "Enter a valid phone number")
  .regex(/^(?:[\s+().-]*\d){7,15}[\s+().-]*$/, "Enter a valid phone number");

export const leadFormSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  company: z.string().min(2, "Enter your company name"),
  role: z.string().min(2, "Enter your role"),
  email: z.string().email("Enter a valid email"),
  phone: phoneSchema,
  industry: z.string().min(2, "Tell us your industry"),
  productCategory: z.string().min(2, "Tell us your product category"),
  currentExportRegions: z.string().optional().or(z.literal("")),
  targetRegion: z.string().min(2, "Tell us your target region"),
  currentExportRevenueRange: z.enum(revenueRangeOptions, {
    message: "Select your current export revenue range",
  }),
  biggestGrowthChallenge: z.string().min(2, "Tell us your biggest international growth challenge"),
  message: z.string().optional().or(z.literal("")),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;

// CTA modal variant: same form without these four fields.
export const ctaLeadFormSchema = leadFormSchema.omit({
  role: true,
  productCategory: true,
  currentExportRevenueRange: true,
  biggestGrowthChallenge: true,
});
