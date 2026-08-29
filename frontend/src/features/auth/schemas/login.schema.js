import zod from "zod";

let loginSchema = zod.object({
  email: zod.email("Please provide an email."),
  password: zod
    .string("Please provide a password.")
    .min(8, "Password must be greather than 8 chars.")
    .max(255, "Password must be less than 255 char"),
});

export { loginSchema };
