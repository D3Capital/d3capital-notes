import { defineCollection, z } from "astro:content";

const baseSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  date: z.coerce.date(),
  draft: z.boolean().default(false),

  // 可选：做系列用（比如 copper A/B/C）
  series: z.string().optional(),         // e.g. "copper"
  part: z.number().int().positive().optional(), // 1,2,3
  tags: z.array(z.string()).default([]),
});

const research = defineCollection({
  type: "content",
  schema: baseSchema,
});

const drafts = defineCollection({
  type: "content",
  schema: baseSchema,
});

export const collections = { research, drafts };