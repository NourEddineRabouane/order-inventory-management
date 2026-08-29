import zod from "zod";

const articleSchema = zod.object({
  reference: zod.string().nonempty("Donner une référence"),
  libelle: zod.string().nonempty("Donner une lib"),
  prix: zod.number().positive("Le prix doit être supérieur à 0"),
  stock: zod.number().positive("Le stock doit être supérieur à 0"),
  stockAlerte: zod
    .number()
    .positive("La quantité d'alerte doit être supérieure à 0"),
  categorieId: zod
    .number("La catégorie est obligatoire")
    .nonoptional("La catégorie est obligatoire"),
  packagingId: zod
    .number("Le packaging est obligatoire")
    .nonoptional("Le packaging est obligatoire"),
  volumeId: zod
    .number("Le volume est obligatoire")
    .nonoptional("Le volume est obligatoire"),
  status: zod
    .string("Le statut est obligatoire")
    .nonempty("Le statut est obligatoire"),
});

export { articleSchema };
