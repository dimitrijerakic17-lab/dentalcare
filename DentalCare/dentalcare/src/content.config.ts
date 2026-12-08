import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Polja su tolerantna (nullish) jer CMS ponekad upiše prazno polje kao null.
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    short: z.string(),
    icon: z.string().nullish(),
    image: z.string().nullish(),
    price: z.string().nullish(),
    order: z.number().nullish(),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    photo: z.string().nullish(),
    bio: z.string().nullish(),
    order: z.number().nullish(),
  }),
});

export const collections = { services, team };
