import { z } from "zod";
import { BLOOD_GROUPS } from "../../utils/constants";

export const userValidation = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters"),
  email: z.string().email("Invalid email address"),
  avatar: z.string().url("Avatar must be a valid URL").optional(),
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
});
