import { gameData } from './consts';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';
import path from 'path';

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
  const folder = 'folder' in collectionData ? collectionData.folder : type;
  const singleFile = 'singleFile' in collectionData && collectionData.singleFile;
  collections[`${game}_${type}`] = defineCollection({
    loader: glob({
      pattern: singleFile ? `${game}/${type}.json` : `${game}/${folder}/**/*.json`,
      base: './src/_content/data',
      generateId: ({entry}) => path.parse(entry).name
    }),
    schema: schema
  })
}

export { collections };
