import { z } from "zod";

// Mirrors com.commande.gestion.dto.client.ClientRequestDto
const clientSchema = z.object({
  // Champs Utilisateur
  nom: z.string().trim().min(1, "Le nom est requis"),
  prenom: z.string().trim().min(1, "Le prénom est requis"),
  email: z.string().trim().min(1, "L'email est requis").email("Email invalide"),
  password: z.string().min(8, "8 caractères minimum"),

  // Champs Client (optionnels côté backend)
  nomSociete: z.string().trim().optional().or(z.literal("")),
  telephone: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || /^[0-9+\s-]{6,20}$/.test(val), {
      message: "Numéro de téléphone invalide",
    }),
  ville: z.string().trim().optional().or(z.literal("")),
  adresse: z.string().trim().optional().or(z.literal("")),
});

let updateClientSchema = clientSchema.omit({
  email: true,
  password: true,
});

export { clientSchema, updateClientSchema };
