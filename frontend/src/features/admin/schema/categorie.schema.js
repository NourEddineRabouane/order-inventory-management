import { z } from "zod";

export const categorySchema = z.object({
  libelle: z
    .string()
    .trim()
    .min(1, "Le libellé est obligatoire")
    .max(100, "Le libellé est trop long"),
});
