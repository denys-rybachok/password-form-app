import { z } from "zod";
import { validationErrors } from "../../constants/validationErrors";
import { validationRegex } from "../../constants/validationRegex";

export const schema = z
  .object({
    password: z
      .string()
      .min(12, validationErrors.password.minLength)
      .regex(validationRegex.number, validationErrors.password.number)
      .regex(
        validationRegex.specialChar,
        validationErrors.password.specialChar
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: validationErrors.confirmPassword.mismatch,
    path: ["confirmPassword"],
  });
