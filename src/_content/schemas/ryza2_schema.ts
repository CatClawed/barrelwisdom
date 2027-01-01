import { z } from 'astro/zod';
import { languageSchema, nameLinkSchema } from './common_schema';

// Matches the output of build_ryza2_json.py (the "jsons" folder).
//
// Conventions:
//  - Every `id` is coerced to a string, like nameLinkSchema does.
//  - Fields the builder only writes when set are optional. Flags are written as
//    `true` or left out.
//  - z.object() silently drops keys it doesn't know. If you add a field in the
//    Python script, add it here too.

const flag = () => z.boolean().optional();
const num = () => z.number().optional();
const str = () => z.string().optional();

// --- Shared pieces ---------------------------------------------------------

// Link to an item or category: { id, name }. Items-with-element links add the
// fields below.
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

// Raw effect parameters copied from effects.tsv (build_advanced_data).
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
  min_0: traitValueSchema.optional(),
  max_0: traitValueSchema.optional(),
  lv99_max_0: str(), // holds lv99_max when present, otherwise lv99_min
  subTag_0: str(),
  min_1: traitValueSchema.optional(),
  max_1: traitValueSchema.optional(),
  lv99_max_1: str(),
  subTag_1: str(),
});

// --- races.json ------------------------------------------------------------

export const raceSchema = z.object({
  id: z.coerce.string().optional(), // not written today; harmless if you add it
  enum: z.string(),
  name: languageSchema,
  icon: z.string(), // "race-<slug>"
});

// --- categories.json -------------------------------------------------------

export const categorySchema = z.object({
  id: z.coerce.string(),
  enum: z.string(),
  name: languageSchema,
  icon: z.string(), // "category-<slug>"
  used: z.array(itemElementLinkSchema), // items whose recipes take this category
  in_cat: z.array(itemElementLinkSchema), // items belonging to this category
});

// --- monsters.json ---------------------------------------------------------

export const resistanceSchema = z.enum(['noeffect', 'half', 'weak']);

// Only attack types with a resistance are present. An object with optional keys
// works the same in Zod 3 and 4, unlike z.record with enum keys.
export const attackResistanceSchema = z.object({
  phys: resistanceSchema.optional(),
  magic: resistanceSchema.optional(),
  fire: resistanceSchema.optional(),
  ice: resistanceSchema.optional(),
  bolt: resistanceSchema.optional(),
  air: resistanceSchema.optional(),
});

export const monsterSchema = z.object({
  id: z.coerce.string(),
  enum: z.string(),
  name: languageSchema,
  desc: languageSchema,
  locations: z.array(languageSchema), // field area names
  drops: z.array(nameLinkSchema),
  att: attackResistanceSchema,
  hp: z.number(),
  atk: z.number(),
  def: z.number(),
  spd: z.number(),
  raceIcon: z.string(),
  size: z.string(), // e.g. "large", "extra-large"
  boss: flag(),
  isDLC: flag(),
});

// --- effects.json ----------------------------------------------------------

export const evTypeSchema = z.enum(['bomb', 'heal', 'accessory']);

export const effectSchema = z.object({
  id: z.coerce.string(),
  enum: z.string(),
  name: languageSchema,
  desc: languageSchema,
  advanced: effectAdvancedSchema.optional(),
  ev: z.array(nameLinkSchema.extend({ type: evTypeSchema })).optional(),
  forgeType: str(),
  forgeParent: z.array(nameLinkSchema).optional(),
  forgeChildren: z.array(nameLinkSchema).optional(),
  items: z.array(nameLinkSchema).optional(), // items that carry this effect
});

// --- ev_effect.json --------------------------------------------------------

export const evEffectSchema = z.object({
  id: z.coerce.string(),
  order: z.number(),
  enum: z.string(),
  name: languageSchema,
  type: evTypeSchema,
  effects: z.array(
    nameLinkSchema.extend({
      id: z.coerce.string().optional(), // missing when the effect has no order
      advanced: effectAdvancedSchema.optional(),
    }),
  ),
  parents: z.array(nameLinkSchema).optional(),
  isDlc: flag(), // note the spelling: isDlc here, isDLC elsewhere
});

// --- traits.json -----------------------------------------------------------

export const traitSchema = z.object({
  id: z.coerce.string(),
  enum: z.string(),
  name: languageSchema,
  desc: languageSchema,
  item: nameLinkSchema.optional(), // the item that grants it
  grade: num(),
  max_level: num(),
  atk: flag(),
  heal: flag(),
  buff: flag(),
  debuff: flag(),
  wep: flag(),
  arm: flag(),
  acc: flag(),
  advanced: traitAdvancedSchema.optional(),
});

// --- shopdevelop.json ------------------------------------------------------

export const shopDevelopSchema = z.object({
  item: nameLinkSchema,
  categories: z.array(nameLinkSchema),
  // Bonus unlocks: an item, or a category when `cat` is true.
  bonus: z.array(nameLinkSchema.extend({ cat: flag() })).optional(),
});

// --- items.json ------------------------------------------------------------

// One gathering spot. These are raw world coordinates, not 0-1 fractions.
export const itemPositionSchema = z.object({
  x: z.number(),
  z: z.number(),
  tool: str(), // e.g. "CHEST", "DIG", or a gathering tool
  index: num(), // slot within the gather table; not set for CHEST/DIG
});

export const itemCoordinatesSchema = z.object({
  map: z.string(), // map/data-area identifier, such as "005"
  name: languageSchema, // localized map or area name
  area: languageSchema.optional(),
  positions: z.array(itemPositionSchema),
});

// One effect in a recipe line: either a blank slot (`none`) or a named effect.
const effectLineEffectSchema = z.object({
  none: flag(),
  name: languageSchema.optional(),
  id: z.coerce.string().optional(),
  desc: languageSchema.optional(),
  default: flag(), // the recipe's guaranteed effect
});

export const effectLineSchema = z.object({
  id: z.coerce.string(),
  effects: z.array(effectLineEffectSchema),
});

// A synthesis (alchemy) node.
export const synthNodeSchema = z.object({
  material: nameLinkSchema.extend({ cat: flag() }), // item, or category when cat
  element: z.string(), // may be empty
  type: z.string(), // "recipe" or another node type
  recipe: nameLinkSchema.optional(), // only for type "recipe"
  ev: flag(),
  values: z
    .array(
      z.object({
        vValue: str(),
        eValue: str(),
        nValue: str(),
        effect: languageSchema.optional(),
      }),
    )
    .optional(),
});

// Links between an EV base item, its ingredient, and the EV result. An entry
// holds the other items, never the item it's attached to.
export const evDataSchema = z.object({
  ev_base: nameLinkSchema.optional(),
  ev_ingredient: nameLinkSchema.optional(),
  ev_result: nameLinkSchema.optional(),
});

const itemCategoryLinkSchema = nameLinkSchema.extend({
  icon: z.string(),
  add: flag(),
});

const statSchema = z.object({
  atk: z.number(),
  def: z.number(),
  spd: z.number(),
  hp: z.number(),
})

export const itemSchema = z.object({
  id: z.coerce.string(),
  pc: z.array(z.string()).optional(),
  enum: z.string(),
  name: languageSchema,
  desc: languageSchema,
  stats: statSchema.optional(),
  isEvExtended: flag(),
  skilltree: flag(),
  coordinates: z.array(itemCoordinatesSchema).optional(),
  lv: num(),
  elemValue: num(),
  ...elementFlags,
  WtCost: num(),
  Stun: num(),
  CCCost: num(),
  CoolTime: num(),
  traits: z.array(nameLinkSchema).optional(),
  categories: z.array(itemCategoryLinkSchema).optional(),
  monsters: z.array(nameLinkSchema).optional(), // monsters that drop it
  effectLines: z.array(effectLineSchema).optional(),
  synthdata: z.array(synthNodeSchema).optional(),
  ev_data: z.array(evDataSchema).optional(),
  isDX: flag(),
  recipeChain: z.array(nameLinkSchema).optional(),
  effect: nameLinkSchema.optional(), // for material items
});

// --- skilltree.json --------------------------------------------------------

// A skill's name is one of: "ROOT", a single item link, several item links, or
// a plain localized name. nameLinkSchema must come before languageSchema: every
// languageSchema field is optional, so it would accept an item link and drop
// everything in it.
const skillNameSchema = z.union([
  z.string(),
  nameLinkSchema,
  z.array(nameLinkSchema),
  languageSchema,
]);

export const skillNodeSchema = z.object({
  column: z.number(),
  skill: z.object({
    name: skillNameSchema,
    desc: languageSchema.optional(),
    costSP: num(),
  }),
  right: flag(), // connector to the next column
  down: flag(), // connector to the next row
});

export const skillTreeRowSchema = z.object({
  no: z.number(),
  nodes: z.array(skillNodeSchema),
});

// --- Types -----------------------------------------------------------------

export type Item = z.infer<typeof itemSchema>;
export type Monster = z.infer<typeof monsterSchema>;
export type Effect = z.infer<typeof effectSchema>;
export type EvEffect = z.infer<typeof evEffectSchema>;
export type Trait = z.infer<typeof traitSchema>;
export type Category = z.infer<typeof categorySchema>;
export type Race = z.infer<typeof raceSchema>;
export type ShopDevelop = z.infer<typeof shopDevelopSchema>;
export type SkillTreeRow = z.infer<typeof skillTreeRowSchema>;

export const ryza2Data = [
  { game: 'ryza2', type: 'categories', schema: categorySchema },
  { game: 'ryza2', type: 'items', schema: itemSchema },
  { game: 'ryza2', type: 'effects', schema: effectSchema },
  { game: 'ryza2', type: 'ev_effect', schema: evEffectSchema },
  { game: 'ryza2', type: 'traits', schema: traitSchema },
  { game: 'ryza2', type: 'shopdevelop', schema: shopDevelopSchema },
  { game: 'ryza2', type: 'races', schema: raceSchema },
  { game: 'ryza2', type: 'monsters', schema: monsterSchema },
  //{ game: 'ryza2', type: 'skilltree', schema: skillTreeRowSchema },
];