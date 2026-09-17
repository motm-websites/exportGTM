import { z } from "zod";
import { revenueRangeOptions } from "./LeadForm.schema";

export const popupLeadFormSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  company: z.string().min(2, "Enter your company name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  industry: z.string().min(2, "Tell us your industry"),
  productCategory: z.string().min(2, "Tell us your product category"),
  targetRegion: z.string().min(2, "Tell us your target region"),
  currentExportRevenueRange: z.enum(revenueRangeOptions, {
    message: "Select your current export revenue range",
  }),
  biggestGrowthChallenge: z.string().min(2, "Tell us your biggest international growth challenge"),
  message: z.string().optional().or(z.literal("")),
});

export type PopupLeadFormValues = z.infer<typeof popupLeadFormSchema>;
