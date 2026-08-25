import { z } from "zod";

export const roleOptions = ["CEO", "MD", "Founder", "Other"] as const;
export const lookingForOptions = [
  "Market Selection",
  "Buyer Development",
  "Export Sales",
  "Not sure yet",
] as const;

export const leadFormSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  company: z.string().min(2, "Enter your company name"),
  role: z.enum(roleOptions, { message: "Select your role" }),
  companyWebsite: z
    .string()
    .trim()
    .refine((val) => val === "" || /^https?:\/\/.+\..+/.test(val), {
      message: "Enter a valid website URL",
    })
    .optional()
    .or(z.literal("")),
  productCategory: z.string().min(2, "Tell us your product category"),
  targetCountries: z.string().optional().or(z.literal("")),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  lookingFor: z.enum(lookingForOptions, { message: "Select what you're looking for" }),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;
