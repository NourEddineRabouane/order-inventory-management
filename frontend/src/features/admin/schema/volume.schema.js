import { z } from "zod";

export const volumeSchema = z.object({
  value: z
    .number({
      message: "La valeur est obligatoire",
    })
    .min(0, "La valeur doit être supérieure à 0"),

  unitee: z
    .string()
    .trim()
    .min(1, "L'unité est obligatoire")
    .max(20, "L'unité est trop longue"),
});
