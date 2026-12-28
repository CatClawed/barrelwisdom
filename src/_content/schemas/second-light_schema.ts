import { z } from 'astro/zod';
import { languageSchema, nameLinkSchema } from './common_schema';

// Categories

export const categorySchema = z.object({
  id: z.string(),
  name: languageSchema,
});

// Fragments + Dates

export const choiceSchema = z.object({
  index: z.number().optional(),
  choice: languageSchema.optional(),
});

export const fragmentSchema = z.object({
  index: z.number().optional(),
  size: z.number().optional(),
  gear: z.number().optional(),
  name: languageSchema.optional(),
  eff: languageSchema.optional(),
  desc: languageSchema.optional(),
  actTag0: z.string().optional(),
  min1_0: z.string().optional(),
  max1_0: z.string().optional(),
  min2_0: z.string().optional(),
  max2_0: z.string().optional(),
  actTag1: z.string().optional(),
  min1_1: z.string().optional(),
  max1_1: z.string().optional(),
});

export const eventSchema = z.object({
  index: z.number().optional(),
  fragment: z.array(fragmentSchema).optional(),
  isDLC: z.boolean().optional(),
  location: languageSchema.optional(),
  character: nameLinkSchema.extend({ index: z.number().optional() }).optional(),
  choices: z.array(choiceSchema).optional(),
  expand: z.boolean().optional(),
});

// Demons

export const demonSchema = z.object({
  id: z.string(),
  index: z.number().optional(),
  name: languageSchema.optional(),
  desc: languageSchema.optional(),
  char: z.string().optional(),
  region_set: z.array(nameLinkSchema).optional(),
  isDLC: z.boolean().optional(),
  vit: z.number().optional(),
  atk: z.number().optional(),
  dfn: z.number().optional(),
  slash: z.string().optional(),
  pierce: z.string().optional(),
  shock: z.string().optional(),
  tremor: z.string().optional(),
  warp: z.string().optional(),
  drops: z.array(nameLinkSchema).optional(),
});

// Items

export const effectSchema = z.object({
  id: z.string().optional(),
  name: languageSchema.optional(),
  desc: languageSchema.optional(),
  attTag0: z.string().optional(),
  actTag0: z.string().optional(),
  min_1_0: z.string().optional(),
  max_1_0: z.string().optional(),
  min_2_0: z.string().optional(),
  max_2_0: z.string().optional(),
  actTag1: z.string().optional(),
  attTag1: z.string().optional(),
  min_1_1: z.string().optional(),
  max_1_1: z.string().optional(),
});

export const effDataSchema = z.object({
  effect: effectSchema.optional(),
  number: z.number().optional(),
});

export const effectLineSchema = z.object({
  effectdata: z.array(effDataSchema).optional(),
  line: nameLinkSchema.optional(),
});

export const skillLineSchema = z.object({
  effect1: effectSchema.optional(),
  effect2: effectSchema.optional(),
  effect3: effectSchema.optional(),
  line: nameLinkSchema.optional(),
});

export const ingredientSchema = z.object({
  num: z.number().optional(),
  item: nameLinkSchema.optional(),
  category: nameLinkSchema.optional(),
});

export const itemSchema = z.object({
  id: z.string(),
  index: z.number().optional(),
  name: languageSchema.optional(),
  desc: languageSchema.optional(),
  char: z.string().optional(),
  note: z.string().optional(),
  itemtype: z.string().optional(),
  isDLC: z.boolean().optional(),
  category: z.array(nameLinkSchema).optional(),
  region_set: z.array(nameLinkSchema).optional(),
  effline_set: z.array(effectLineSchema).optional(),
  skillline_set: z.array(skillLineSchema).optional(),
  ingredient_set: z.array(ingredientSchema).optional(),
  demon_set: z.array(nameLinkSchema).optional(),
});

// Units

export const unitSchema = z.object({
  id: z.string(),
  index: z.number().optional(),
  name: languageSchema.optional(),
  desc: languageSchema.optional(),
  char1: z.string().optional(),
  char2: z.string().optional(),
  char3: z.string().optional(),
  char4: z.string().optional(),
});

// Facilities

export const facilityEffectSchema = z.object({
  name: languageSchema.optional(),
  desc: languageSchema.optional(),
});

export const facilityDataSchema = z.object({
  num: z.number().optional(),
  item: nameLinkSchema.optional(),
  category: nameLinkSchema.optional(),
  effect: facilityEffectSchema.optional(),
});

export const facilityIngredientSchema = z.object({
  level: z.number().optional(),
  data: z.array(facilityDataSchema).optional(),
});

export const facilityEffDataSchema = z.object({
  effect: facilityEffectSchema.optional(),
});

export const facilityEffectLineSchema = z.object({
  effectdata: z.array(facilityEffDataSchema).optional(),
  line: z.union([z.number(), z.string()]).optional(),
});

export const facilitySchema = z.object({
  id: z.string(),
  index: z.number().optional(),
  name: languageSchema.optional(),
  desc: languageSchema.optional(),
  char: z.string().optional(),
  size: z.number().optional(),
  isDLC: z.boolean().optional(),
  facilityeffline_set: z.array(facilityEffectLineSchema).optional(),
  facilitying_set: z.array(facilityIngredientSchema).optional(),
});

// Facility Sets

export const facilitySetSchema = z.object({
  index: z.number().optional(),
  effect: facilityEffectSchema.optional(),
  facilities: z
    .array(nameLinkSchema.extend({ index: z.number().optional() }))
    .optional(),
});

// Characters / Skills

export const skillDataSchema = z.object({
  name: languageSchema.optional(),
  desc: languageSchema.optional(),
  level: z.string().optional(),
  ether: z.number().optional(),
  ether_rec: z.number().optional(),
  knockback: z.number().optional(),
  range: z.string().optional(),
  actTag0: z.string().optional(),
  attTag0: z.string().optional(),
  min_1_0: z.string().optional(),
  max_1_0: z.string().optional(),
  min_1_1: z.string().optional(),
  max_1_1: z.string().optional(),
  actTag1: z.string().optional(),
  attTag1: z.string().optional(),
  min_2_0: z.string().optional(),
  max_2_0: z.string().optional(),
});

export const characterSchema = z.object({
  id: z.string(),
  index: z.number().optional(),
  name: languageSchema.optional(),
  skill_set: z.array(skillDataSchema).optional(),
});

// Locations / Regions

export const demonDataSchema = z.object({
  demon: nameLinkSchema.optional(),
  once: z.boolean().optional(),
});

export const areaSchema = z.object({
  id: z.string().optional(),
  name: languageSchema.optional(),
  map: z.string().optional(),
  items: z.array(nameLinkSchema).optional(),
  demons: z.array(demonDataSchema).optional(),
});

export const regionSchema = z.object({
  id: z.string(),
  name: languageSchema.optional(),
  areas: z.array(areaSchema).optional(),
});

export const locationSchema = z.union([regionSchema, languageSchema]);

// --- Types -----------------------------------------------------------------

export type Category = z.infer<typeof categorySchema>;
export type Fragment = z.infer<typeof fragmentSchema>;
export type Event = z.infer<typeof eventSchema>;
export type Demon = z.infer<typeof demonSchema>;
export type Effect = z.infer<typeof effectSchema>;
export type Facility = z.infer<typeof facilitySchema>;
export type FacilitySet = z.infer<typeof facilitySetSchema>;
export type Character = z.infer<typeof characterSchema>;
export type SkillData = z.infer<typeof skillDataSchema>;
export type Item = z.infer<typeof itemSchema>;
export type Region = z.infer<typeof regionSchema>;
export type Area = z.infer<typeof areaSchema>;
export type Location = z.infer<typeof locationSchema>;
export type Unit = z.infer<typeof unitSchema>;

export const secondLightData = [
  { game: 'second-light', type: 'categories', schema: categorySchema },
  { game: 'second-light', type: 'characters', schema: characterSchema },
  { game: 'second-light', type: 'demons', schema: demonSchema },
  { game: 'second-light', type: 'facilities', schema: facilitySchema },
  { game: 'second-light', type: 'facility-sets', schema: facilitySetSchema },
  { game: 'second-light', type: 'fragments-and-dates', schema: eventSchema },
  { game: 'second-light', type: 'items', schema: itemSchema },
  { game: 'second-light', type: 'locations', schema: locationSchema },
  { game: 'second-light', type: 'units', schema: unitSchema },
];
