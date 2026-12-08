import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const journalCategories = [
  'Learning',
  'Digital Marketing',
  'WordPress',
  'System Testing',
  'Backend Development',
  'Web Development',
  'Fullstack Development',
] as const;

const journal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    week: z.number().int().min(1).max(19),
    dateRange: z.string(),
    category: z.enum(journalCategories),
    status: z.enum(['published', 'upcoming']).default('published'),
    thumbnail: z.string(),
    thumbnailAlt: z.string(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          caption: z.string().optional(),
        })
      )
      .optional(),
    tags: z.array(z.string()),
    tools: z.array(z.string()),
    featured: z.boolean().optional().default(false),
  }),
});

export const collections = { journal };
export { journalCategories };
