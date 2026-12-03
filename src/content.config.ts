import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const projects=defineCollection({
  loader:glob({pattern:'**/*.md',base:'./src/content/projects'}),
  schema:z.object({
    title:z.string(),subtitle:z.string(),category:z.enum(['Personal','School','Client demo']),
    status:z.enum(['Frontend demo','Full-stack prototype','Staging pilot','School demo','Desktop prototype']),
    year:z.number().int(),role:z.string(),stack:z.array(z.string()).min(1),summary:z.string(),
    image:z.string(),cardImage:z.string().optional(),alt:z.string(),mediaType:z.enum(['Screenshot','Architecture diagram']).default('Screenshot'),
    rank:z.number().int(),featured:z.boolean().default(false),
    demo:z.url().optional(),repository:z.url().optional()
  })
});
export const collections={projects};
