import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Normalize numbered book directories like `01-MySQL/01-server-and-engine.md`
 * to stable canonical IDs `mysql/01-server-and-engine` so URLs and mastery
 * progress remain unbroken even if book folders are renumbered.
 */
function stripBookPrefix(entry: string, extRegex: RegExp): string {
  return entry
    .replace(extRegex, '')
    .replace(/^\d+-([^/]+)\//, '$1/')
    .toLowerCase();
}

const notes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/notes',
    generateId: ({ entry }) => stripBookPrefix(entry, /\.md$/i),
  }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    volume: z
      .enum(['mysql', 'rag', 'redis', 'agent', 'agent-basic', 'juc', 'es', 'elasticsearch', 'jvm', 'game-theory'])
      .transform((v) => (v === 'agent' ? 'agent-basic' : v === 'es' ? 'elasticsearch' : v)),
    chapter: z.string().default('核心专题'),
    chapterOrder: z.number().optional(),
    order: z.number().default(99),
    tags: z.array(z.string()).default([]),
    updatedAt: z
      .union([z.string(), z.date()])
      .transform((val) => (val instanceof Date ? val.toISOString().slice(0, 10) : val))
      .optional(),
  }),
});

const chapterEntrySchema = z.union([
  z.string().transform((title) => ({ title: title.trim(), subtitle: undefined })),
  z.object({
    title: z.string().transform((t) => t.trim()),
    subtitle: z.string().optional(),
  }),
]);

const chapterConfigs = defineCollection({
  loader: glob({
    pattern: '*/_chapters.{yaml,yml,json}',
    base: './src/content/notes',
    generateId: ({ entry }) => stripBookPrefix(entry, /\.(yaml|yml|json)$/i),
  }),
  schema: z.object({
    chapters: z
      .array(chapterEntrySchema)
      .nullable()
      .optional()
      .transform((val) => val ?? []),
  }),
});

export const collections = { notes, chapterConfigs };
