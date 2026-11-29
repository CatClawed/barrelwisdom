import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';
import path from 'node:path';
import { gameData } from './consts';

const blog = defineCollection({
	loader: glob({ base: './src/_content/posts', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
  z.object({
  		title: z.string(),
      description: z.string(),
  		author: z.string().optional(),
  		pubDate: z.coerce.date(),
  		updatedDate: z.coerce.date().optional(),
      heroImage: z.string().optional(),
      tags: z.array(z.string()).default([]),
      mainClass: z.string().optional(),
  }),
});

const collections: any = { blog };

for (const collectionData of gameData) {
  const { game, type, schema } = collectionData;
  const file = ('file' in collectionData && collectionData.file) || `${game}/${type}.json`;
  const rootObject = 'rootObject' in collectionData && collectionData.rootObject;
  collections[`${game}_${type}`] = defineCollection({
    loader: glob({
      pattern: file,
      base: './src/_content/data',
      generateId: ({ entry }) => path.parse(entry).name,
    }),
    schema: rootObject ? schema : z.array(schema),
  });
}

export { collections };
