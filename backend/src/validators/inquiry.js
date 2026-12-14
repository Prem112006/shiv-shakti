import { z } from "zod";

export const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be under 100 characters."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(20, "Phone number is too long.")
    .regex(/^[+\d\s()-]{7,20}$/, "Please enter a valid phone number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  serviceRequired: z.string().trim().min(1, "Please select a service."),
  projectType: z.enum(["Residential", "Commercial"], {
    message: "Please select Residential or Commercial.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your requirement (at least 10 characters).")
    .max(2000, "Message must be under 2000 characters."),
  // Honeypot anti-spam field — must remain empty
  website: z.string().max(0).optional().or(z.literal("")),
});
