import { z } from "zod";
import { BLOOD_GROUPS, DONATION_REQ_STATUS } from "../../utils/constants.js";

export const validateDonationRequest = z.object({
  bloodGroup: z.enum([...BLOOD_GROUPS], {
    required_error: "Blood group is required",
  }),
  patientName: z.string().min(1, "Patient name is required").trim(),
  age: z
    .number({
      required_error: "Age is required",
      invalid_type_error: "Age must be a number",
    })
    .int("Age must be an integer")
    .min(0, "Age cannot be negative")
    .max(120, "Age cannot be more than 120"),
  reasonOfDonation: z
    .string()
    .min(10, "Reason must be at least 10 characters")
    .trim(),
  division: z.string().min(1, "District is required").trim(),
  district: z.string().min(1, "District is required").trim(),
  upazila: z.string().min(1, "Upazila is required").trim(),
  date: z.coerce.date({
    required_error: "Donation date is required",
    invalid_type_error: "Invalid date format",
  }),
  time: z.string().min(1, "Donation time is required"),
  phone: z.string().regex(/^01[3-9]\d{8}$/, "Invalid Bangladeshi phone number"),
  hospitalName: z.string().min(1, "Hospital name is required").trim(),
  status: z.enum([...DONATION_REQ_STATUS]).optional(),
  requester: z.string().min(1, "Requester id is required"),
  donor: z.string().nullable().optional(),
});
