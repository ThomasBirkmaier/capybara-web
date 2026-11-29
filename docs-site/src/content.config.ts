import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    // `spec` names the specification area a page belongs to; the right column links it.
    schema: docsSchema({ extend: z.object({ spec: z.string().optional() }) }),
  }),
};
