import { z } from "zod";
import { BLOOD_GROUPS } from "../../utils/constants.js";

export const validateUser = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .refine((val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: "Invalid email address",
    }),
  avatar: z
    .string()
    .optional()
    .refine((val) => !val || /^https?:\/\/.+\..+/.test(val), {
      message: "Avatar must be a valid URL",
    }),
  bloodGroup: z.enum(BLOOD_GROUPS, {
    required_error: "Blood group is required",
  }),
  division: z.string().min(1, "Division is required"),
  district: z.string().min(1, "District is required"),
  upazila: z.string().min(1, "Upazila is required"),
  phone: z.string(),
  DOB: z.coerce.date({
    required_error: "Date of birth is required",
    invalid_type_error: "Invalid date format",
  }),
  role: z.enum(["donor", "volunteer", "admin"]).optional(),
  status: z.enum(["active", "blocked"]).optional(),
});
