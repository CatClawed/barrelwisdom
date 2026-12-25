import { z } from 'astro/zod';
import { languageSchema, nameLinkSchema } from './common_schema';

export const nameOnlySchema = z.object({
  name: languageSchema,
});

export const demonSimpleSchema = z.object({
  id: z.string(),
  index: z.number().optional(),
  name: languageSchema,
  race: languageSchema,
});

export const ingredientSetSchema = z.object({
  item: nameLinkSchema,
  num: z.number(),
});

export const demonSchema = z.object({
  id: z.string(),
  index: z.number().optional(),
  name: languageSchema,
  race: languageSchema,
  flavor: languageSchema,
  hp: z.number(),
  atk: z.number(),
  dfn: z.number(),
  agi: z.number(),
  luk: z.number(),
  locations: z.array(nameOnlySchema).optional(),
  item_set: z.array(nameLinkSchema).optional(),
  slash: z.string().optional(),
  impact: z.string().optional(),
  pierce: z.string().optional(),
  heart: z.string().optional(),
});

export const itemSchema = z.object({
  id: z.string(),
  index: z.number().optional(),
  name: languageSchema,
  desc: languageSchema,
  effect: languageSchema.optional(),
  acquisition: languageSchema.optional(),
  kind: z.string(),
  ingredient_set: z.array(ingredientSetSchema).optional(),
  missions: z.array(nameLinkSchema).optional(),
  locations: z.array(nameOnlySchema).optional(),
  demons: z.array(demonSimpleSchema).optional(),
});

export const missionSchema = z.object({
  id: z.string(),
  name: languageSchema,
  character: languageSchema,
  points: z.number(),
  reward: languageSchema.optional(),
  kind: languageSchema.optional(),
  details: languageSchema,
  chapter: z.number(),
  location: languageSchema.optional(),
});

export const fragmentEffectSchema = z.object({
  id: z.string(),
  name: languageSchema,
  effect: languageSchema,
  upgrades: z.array(ingredientSetSchema).optional(),
});

export const skillSchema = z.object({
  index: z.number(),
  name: languageSchema,
  effect: languageSchema,
  character: languageSchema,
  rng: languageSchema,
  lvl: z.number().optional(),
  wt: z.number(),
  mp: z.number(),
  slots: z.number(),
  isRankUp: z.boolean(),
  atk: z.number().optional(),
  dfn: z.number().optional(),
  sup: z.number().optional(),
  tec: z.number().optional(),
});

export const skillCharacterSchema = z.object({
  levelUp: z.array(skillSchema),
  adst: z.array(skillSchema),
});

export const skillsSchema = z.record(z.string(), skillCharacterSchema);

// --- Types -----------------------------------------------------------------

export type Demon = z.infer<typeof demonSchema>;
export type Item = z.infer<typeof itemSchema>;
export type Mission = z.infer<typeof missionSchema>;
export type FragmentEffect = z.infer<typeof fragmentEffectSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type SkillCharacter = z.infer<typeof skillCharacterSchema>;
export type Skills = z.infer<typeof skillsSchema>;

export const blueReflectionData = [
  { game: 'bluereflection', type: 'demons', schema: demonSchema },
  { game: 'bluereflection', type: 'items', schema: itemSchema },
  { game: 'bluereflection', type: 'missions', schema: missionSchema },
  { game: 'bluereflection', type: 'fragment-effects', file: 'bluereflection/fragments.json', schema: fragmentEffectSchema },
  { game: 'bluereflection', type: 'skills', schema: skillsSchema, rootObject: true },
];
