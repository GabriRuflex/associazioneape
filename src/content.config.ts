import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Il pannello salva i campi lasciati vuoti come '' o null: qui diventano "assenti"
const facoltativo = <T extends z.ZodTypeAny>(tipo: T) => z.preprocess((v) => (v === '' || v === null ? undefined : v), tipo.optional());

// I campi corrispondono a quelli del pannello del presidente (.pages.yml)
const notizie = defineCollection({
  loader: glob({ base: './src/content/notizie', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      titolo: z.string(),
      data: z.coerce.date(),
      riassunto: z.string(),
      foto: facoltativo(image()),
      descrizioneFoto: facoltativo(z.string()),
      pubblicata: z.boolean().default(false),
      // Segnaposto: spariscono da soli con la prima notizia vera
      esempio: z.boolean().default(false),
    }),
});

export const collections = { notizie };
