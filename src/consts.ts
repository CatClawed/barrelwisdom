import { eschaData } from '@app/_content/schemas/escha_schema';
import { blueReflectionData } from '@app/_content/schemas/bluereflection_schema';
import { firisData } from '@app/_content/schemas/firis_schema';
import { reslerianaRWData } from '@app/_content/schemas/resleriana-red-white_schema';
import { secondLightData } from '@app/_content/schemas/second-light_schema';
import { shallieData } from '@app/_content/schemas/shallie_schema';
import { sophie2Data } from '@app/_content/schemas/sophie2_schema';
import { totoriData } from '@app/_content/schemas/totori_schema';
import { yumiaData } from '@app/_content/schemas/yumia_schema';
import { ryza1Data } from './_content/schemas/ryza1_schema';
import { ryza2Data } from './_content/schemas/ryza2_schema';

export const SITE_TITLE = 'Barrel Wisdom';
export const SITE_DESCRIPTION = 'The source for all things Atelier.';
export const POSTS_PER_PAGE = 10;

export const gameData = [
  ...totoriData,
  ...eschaData,
  ...shallieData,
  ...firisData,
  ...sophie2Data,
  ...ryza1Data,
  ...ryza2Data,
  ...reslerianaRWData,
  ...yumiaData,
  // Blue Reflection
  ...blueReflectionData,
  ...secondLightData,
]

export interface PathConfig {
  game: string;
  section: string;
  listPath?: boolean;
  detailPath?: boolean;
  mainClass?: string;
  collection?: string;
  filter?: (item: any) => boolean;
  image?: boolean | string | ((item: any) => boolean | string | undefined);
}

export const pathData: PathConfig[] = [
  { game: 'totori', section: 'locations', listPath: false, },
  { game: 'totori', section: 'recipe-books', image: 'items' },
  { game: 'totori', section: 'items', image: true },
  { game: 'totori', section: 'traits' },
  { game: 'totori', section: 'monsters', image: true },
  { game: 'totori', section: 'effects' },

  { game: 'escha', section: 'items', image: true },
  { game: 'escha', section: 'properties' },
  { game: 'escha', section: 'monsters', image: true },
  { game: 'escha', section: 'effects' },
  { game: 'escha', section: 'recipe-books', image: 'items' },
  { game: 'escha', section: 'locations', listPath: false },

  { game: 'shallie', section: 'items', image: true },
  { game: 'shallie', section: 'recipe-books', image: 'items' },
  { game: 'shallie', section: 'properties' },
  { game: 'shallie', section: 'monsters', image: true },
  { game: 'shallie', section: 'effects' },
  { game: 'shallie', section: 'locations', listPath: false },

  { game: 'firis', section: 'items', image: true },
  { game: 'firis', section: 'traits' },
  { game: 'firis', section: 'monsters', image: true },
  { game: 'firis', section: 'effects' },
  { game: 'firis', section: 'shops', detailPath: false, mainClass: "medium-page" },
  { game: 'firis', section: 'catalysts', detailPath: false, collection: 'items' },
  { game: 'firis', section: 'recipe-ideas', detailPath: false, collection: 'items' },

  { game: 'sophie2', section: 'items', image: true },
  { game: 'sophie2', section: 'traits' },
  { game: 'sophie2', section: 'monsters', image: true },
  { game: 'sophie2', section: 'effects' },
  { game: 'sophie2', section: 'recipe-ideas', detailPath: false },
  { game: 'sophie2', section: 'major-gathering', detailPath: false, mainClass: "medium-page" },
  { game: 'sophie2', section: 'seeds', detailPath: false, mainClass: "medium-page" },
  { game: 'sophie2', section: 'locations', listPath: false },

  { game: 'ryza', section: 'monsters', image: true },
  { game: 'ryza', section: 'traits' },
  { game: 'ryza', section: 'effects' },
  { game: 'ryza', section: 'items', image: true },

  { game: 'ryza2', section: 'items', image: true },
  { game: 'ryza2', section: 'traits' },
  { game: 'ryza2', section: 'monsters', image: true },
  { game: 'ryza2', section: 'shopdevelop', detailPath: false, collection: 'shopdevelop', mainClass: 'medium-page' },
  {
    game: 'ryza2',
    section: 'effects',
    collection: 'effects',
    filter: (effect) => !effect.forgeType,
  },
  {
    game: 'ryza2',
    section: 'forge-effects',
    collection: 'effects',
    filter: (effect) => Boolean(effect.forgeType),
  },
  { game: 'ryza2', section: 'ev-effects', collection: 'ev_effect' },

  { game: 'resleriana-red-white', section: 'items', image: true },
  { game: 'resleriana-red-white', section: 'traits' },
  { game: 'resleriana-red-white', section: 'monsters', image: true },
  { game: 'resleriana-red-white', section: 'effects' },
  { game: 'resleriana-red-white', section: 'recipe-trees', detailPath: false, mainClass: "medium-page" },
  { game: 'resleriana-red-white', section: 'shops', detailPath: false, mainClass: "medium-page" },

  { game: 'yumia', section: 'items', image: (item) => item.cats?.[0]?.id != 38 },
  { game: 'yumia', section: 'traits' },
  { game: 'yumia', section: 'monsters', image: true },
  { game: 'yumia', section: 'effects' },

  { game: 'bluereflection', section: 'missions', collection: 'missions', detailPath: false, mainClass: "medium-page" },
  { game: 'bluereflection', section: 'items' },
  { game: 'bluereflection', section: 'demons' },
  { game: 'bluereflection', section: 'fragment-effects', collection: 'fragment-effects', detailPath: false, mainClass: "medium-page" },
  { game: 'bluereflection', section: 'skills', collection: 'skills', detailPath: false, mainClass: "medium-page" },

  { game: 'second-light', section: 'fragments-and-dates', detailPath: false },
  { game: 'second-light', section: 'skills', detailPath: false, collection: 'characters', mainClass: "medium-page" },
  { game: 'second-light', section: 'items', image: true },
  { game: 'second-light', section: 'demons', image: true },
  { game: 'second-light', section: 'facilities', image: true },
  { game: 'second-light', section: 'units', detailPath: false, mainClass: "medium-page" },
  {
    game: 'second-light',
    section: 'locations',
    listPath: false,
    filter: (item) => Array.isArray(item.areas),
  },
]


export const generateCategories: string[] = [
  'totori',
  'escha',
  'shallie',
  'firis',
  'sophie2',
  'ryza',
  'ryza2',
  'resleriana-red-white',
  'yumia',
];
