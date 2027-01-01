import type { NavItem } from "@app/localization/localization"
import {
  effect_translation,
  item_translation,
  monster_translation,
  trait_translation,
} from "../translations/common-strings";

export const en: NavItem[] = [
  {
    name: "Ryza Guide",
    svg: "main.svg?v=1#fa-faq",
    expand: true,
    children: [
      {
        name: "FAQ",
        url: "/ryza/faq"
      },
      {
        name: "Synthesis Basics",
        url: "/ryza/synthesis-basics"
      },
      {
        name: "Battle Basics",
        url: "/ryza/battle-system-basics"
      },
      {
        name: "Boss Help",
        url: "/ryza/boss-help"
      },
      {
        name: "Ultimate Builds",
        url: "/ryza/ultimate-builds"
      },
      {
        name: "Gem Farming",
        url: "/ryza/gem-farming"
      },
      {
        name: "Quests",
        url: "/ryza/quests"
      },
      {
        name: "Puni Raising",
        url: "/ryza/puni-raising"
      },
      {
        name: "Seeds",
        url: "/ryza/seeds"
      }
    ]
  },
  {
    name: "Encyclopedia",
    svg: "main.svg?v=1#ryza2-material",
    expand: true,
    children: [
      {
        name: item_translation["en"],
        url: "/ryza/items/en"
      },
      {
        name: trait_translation["en"],
        url: "/ryza/traits/en"
      },
      {
        name: effect_translation["en"],
        url: "/ryza/effects/en"
      },
      {
        name: monster_translation["en"],
        url: "/ryza/monsters/en"
      }
    ]
  }
];

export const ja: NavItem[] = [
  {
    name: item_translation["ja"],
    url: "/ryza/items/ja",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: trait_translation["ja"],
    url: "/ryza/traits/ja"
  },
  {
    name: effect_translation["ja"],
    url: "/ryza/effects/ja"
  },
  {
    name: monster_translation["ja"],
    url: "/ryza/monsters/ja"
  }
];

export const ko: NavItem[] = [
  {
    name: item_translation["ko"],
    url: "/ryza/items/ko",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: trait_translation["ko"],
    url: "/ryza/traits/ko"
  },
  {
    name: effect_translation["ko"],
    url: "/ryza/effects/ko"
  },
  {
    name: monster_translation["ko"],
    url: "/ryza/monsters/ko"
  }
];

export const sc: NavItem[] = [
  {
    name: item_translation["sc"],
    url: "/ryza/items/sc",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: trait_translation["sc"],
    url: "/ryza/traits/sc"
  },
  {
    name: effect_translation["sc"],
    url: "/ryza/effects/sc"
  },
  {
    name: monster_translation["sc"],
    url: "/ryza/monsters/sc"
  }
];

export const tc: NavItem[] = [
  {
    name: item_translation["tc"],
    url: "/ryza/items/tc",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: trait_translation["tc"],
    url: "/ryza/traits/tc"
  },
  {
    name: effect_translation["tc"],
    url: "/ryza/effects/tc"
  },
  {
    name: monster_translation["tc"],
    url: "/ryza/monsters/tc"
  }
];

export const languages = {en, ja, ko, sc, tc};
