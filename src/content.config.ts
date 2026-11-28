import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    cover: z.string().optional(),
    slug: z.string(),
    readingMinutes: z.number().default(5),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { blog };
