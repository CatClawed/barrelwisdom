import { z } from 'astro/zod';
import { languageSchema, nameLinkSchema } from './common_schema';

// Matches the output in src/_content/data/ryza.
//
// Conventions:
//  - Every `id` is coerced to a string, like nameLinkSchema does.
//  - Fields the builder only writes when set are optional. Flags are written as
//    `true` or left out.
//  - z.object() silently drops keys it doesn't know.

const flag = () => z.boolean().optional();
const num = () => z.number().optional();
const str = () => z.string().optional();

// --- Shared pieces ---------------------------------------------------------

const elementFlags = {
  ice: flag(),
  fire: flag(),
  air: flag(),
  bolt: flag(),
  isDLC: flag(),
  isDX: flag(),
};

const itemElementLinkSchema = nameLinkSchema.extend({
  elemValue: z.number(),
  add: flag(),
  ...elementFlags,
});

// Map coordinates are shared by item gathering spots and monster locations.
export const itemPositionSchema = z.object({
  x: z.number(),
  z: z.number(),
  tool: str(),
  unique: z.literal('night').optional(),
});

export const itemCoordinatesSchema = z.object({
  map: z.string(),
  name: languageSchema,
  area: languageSchema.optional(),
  positions: z.array(itemPositionSchema),
});

// Raw effect parameters copied from effects.tsv.
export const effectAdvancedSchema = z.object({
  attTag_0: str(),
  actTag_0: str(),
  min_1_0: str(),
  max_1_0: str(),
  min_2_0: str(),
  max_2_0: str(),
  attTag_1: str(),
  actTag_1: str(),
  min_1_1: str(),
  max_1_1: str(),
  min_2_1: str(),
  max_2_1: str(),
});

// A trait value that names an effect is expanded to { tag, advanced }.
const embeddedEffectSchema = z.object({
  tag: z.string(),
  advanced: effectAdvancedSchema.optional(),
});
const traitValueSchema = z.union([z.string(), embeddedEffectSchema]);

export const traitAdvancedSchema = z.object({
  min_0: traitValueSchema,
  lv99_max_0: z.string(),
  subTag_0: z.string(),
  min_1: traitValueSchema.optional(),
  lv99_max_1: str(),
  subTag_1: str(),
});

// --- races.json ------------------------------------------------------------

export const raceSchema = z.object({
  id: z.coerce.string(),
  enum: z.string(),
  name: languageSchema,
});

// --- categories.json -------------------------------------------------------

export const categorySchema = z.object({
  id: z.coerce.string(),
  enum: z.string(),
  name: languageSchema,
  used: z.array(itemElementLinkSchema),
  in_cat: z.array(itemElementLinkSchema),
});

// --- monsters.json ---------------------------------------------------------

const monsterResistanceSchema = z.enum(['WEAK', 'HALF', 'NOEFFECT']).optional();

export const monsterSchema = z.object({
  id: z.coerce.string(),
  enum: z.string(),
  name: languageSchema,
  desc: languageSchema,
  drops: z.array(nameLinkSchema),
  exp: z.number(),
  money: z.number(),
  lv: z.number(),
  hp: z.number(),
  atk: z.number(),
  def: z.number(),
  spd: z.number(),
  isDLC: flag(),
  race: z.number(),
  size: z.string(),
  boss: flag(),
  coordinates: z.array(itemCoordinatesSchema).optional(),
  physical: monsterResistanceSchema,
  magic: monsterResistanceSchema,
  fire: monsterResistanceSchema,
  ice: monsterResistanceSchema,
  thunder: monsterResistanceSchema,
  wind: monsterResistanceSchema,
});

// --- effects.json ----------------------------------------------------------

export const effectSchema = z.object({
  id: z.coerce.string(),
  enum: z.string(),
  name: languageSchema,
  desc: languageSchema,
  advanced: effectAdvancedSchema.optional(),
  forge: flag(),
  forge_child: z.array(nameLinkSchema).optional(),
  parents: z.array(nameLinkSchema).optional(),
  items: z.array(nameLinkSchema).optional(),
});

// --- traits.json -----------------------------------------------------------

export const traitSchema = z.object({
  id: z.coerce.string(),
  enum: z.string(),
  name: languageSchema,
  desc: languageSchema,
  item: nameLinkSchema.optional(),
  grade: z.number(),
  max_level: num(),
  atk: flag(),
  heal: flag(),
  buff: flag(),
  debuff: flag(),
  wep: flag(),
  arm: flag(),
  acc: flag(),
  advanced: traitAdvancedSchema,
});

// --- items.json ------------------------------------------------------------

// One effect in a recipe line: either a blank slot (`none`) or a named effect.
const effectLineEffectSchema = z.object({
  none: flag(),
  name: languageSchema.optional(),
  id: z.coerce.string().optional(),
  desc: languageSchema.optional(),
  default: flag(),
});

export const effectLineSchema = z.object({
  id: z.coerce.string(),
  effects: z.array(effectLineEffectSchema),
});

export const ingredientSchema = nameLinkSchema.extend({
  cat: flag(),
  num: num(),
});

const bottleCodeSchema = z.object({
  code: z.string(),
  primary: flag(),
});

// A synthesis (alchemy) node.
export const synthNodeSchema = z.object({
  element: z.string(),
  type: z.string(),
  material: nameLinkSchema.extend({ cat: flag() }).optional(),
  recipe: nameLinkSchema.optional(),
  values: z
    .array(
      z.object({
        vValue: str(),
        eValue: z.string(),
        effect: languageSchema.optional(),
      }),
    )
    .optional(),
});

const itemCategoryLinkSchema = nameLinkSchema.extend({
  add: flag(),
});

const recipeBookSchema = z.object({
  enum: z.string(),
  name: languageSchema,
  acquisition: z.discriminatedUnion('type', [
    z.object({
      type: z.literal('shop'),
      name: languageSchema,
    }),
    z.object({
      type: z.literal('quest'),
      giver: languageSchema,
      title: languageSchema,
    }),
  ]),
});

export const itemSchema = z.object({
  id: z.coerce.string(),
  pc: z.array(z.string()).optional(),
  enum: z.string(),
  name: languageSchema,
  desc: languageSchema,
  lv: num(),
  atk: num(),
  def: num(),
  spd: num(),
  hp: num(),
  coordinates: z.array(itemCoordinatesSchema).optional(),
  evalue: z.number(),
  ...elementFlags,
  wtcost: num(),
  stun: num(),
  cccost: num(),
  cooltime: num(),
  dmgMin: num(),
  dmgMax: num(),
  effrange: str(),
  categories: z.array(itemCategoryLinkSchema),
  recipeBooks: z.array(recipeBookSchema).optional(),
  traits: z.array(nameLinkSchema).optional(),
  bottle_codes: z
    .object({
      '1': z.array(bottleCodeSchema).optional(),
      '2': z.array(bottleCodeSchema).optional(),
      '3': z.array(bottleCodeSchema).optional(),
      '4': z.array(bottleCodeSchema).optional(),
      '5': z.array(bottleCodeSchema).optional(),
    })
    .optional(),
  monsters: z.array(nameLinkSchema).optional(),
  effectLines: z.array(effectLineSchema).optional(),
  ingredients: z.array(ingredientSchema).optional(),
  synthdata: z.array(synthNodeSchema).optional(),
  recipeChain: z.array(nameLinkSchema).optional(),
  effect: nameLinkSchema.optional(),
});

// --- Types -----------------------------------------------------------------

export type Item = z.infer<typeof itemSchema>;
export type Monster = z.infer<typeof monsterSchema>;
export type Effect = z.infer<typeof effectSchema>;
export type Trait = z.infer<typeof traitSchema>;
export type Category = z.infer<typeof categorySchema>;
export type Race = z.infer<typeof raceSchema>;

export const ryza1Data = [
  { game: 'ryza', type: 'categories', schema: categorySchema },
  { game: 'ryza', type: 'items', schema: itemSchema },
  { game: 'ryza', type: 'effects', schema: effectSchema },
  { game: 'ryza', type: 'traits', schema: traitSchema },
  { game: 'ryza', type: 'races', schema: raceSchema },
  { game: 'ryza', type: 'monsters', schema: monsterSchema },
];
