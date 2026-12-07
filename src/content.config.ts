import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const journalCategories = [
  'Learning',
  'Web Development',
  'Backend Development',
  'Frontend Development',
  'SEO',
  'System Testing',
  'Project Development',
  'Evaluation',
] as const;

const journal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    day: z.number().int().min(1).max(16),
    date: z.string(),
    category: z.enum(journalCategories),
    thumbnail: z.string(),
    thumbnailAlt: z.string(),
    tags: z.array(z.string()),
    tools: z.array(z.string()),
    featured: z.boolean().optional().default(false),
  }),
});

export const collections = { journal };
export { journalCategories };
