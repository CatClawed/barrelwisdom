import type { NavItem } from "@app/localization/localization"
import {
  recipe_ideas_translation,
  item_translation,
  monster_translation,
  trait_translation,
  effect_translation,
  catalyst_translation,
  shop_translation,
} from "@app/localization/translations/common-strings";

export const en: NavItem[] = [
  {
    name: "Firis Guide",
    svg: "main.svg?v=1#fa-book",
    expand: true,
    children: [
      {
        name: "Ultimate Setups",
        url: "/firis/ultimate-setups"
      },
      {
        name: "Endgame Farming",
        url: "/firis/endgame-farming"
      }
    ]
  },
  {
    name: "Encyclopedia",
    svg: "main.svg?v=1#ryza2-material",
    expand: true,
    children: [
      {
        name: recipe_ideas_translation['en'],
        url: "/firis/recipe-ideas/en"
      },
      {
        name: item_translation['en'],
        url: "/firis/items/en"
      },
      {
        name: monster_translation['en'],
        url: "/firis/monsters/en"
      },
      {
        name: trait_translation['en'],
        url: "/firis/traits/en"
      },
      {
        name: effect_translation['en'],
        url: "/firis/effects/en"
      },
      {
        name: catalyst_translation['en'],
        url: "/firis/catalysts/en"
      },
      {
        name: shop_translation['en'],
        url: "/firis/shops/en"
      }
    ]
  }
];

export const ja: NavItem[] = [
  {
    name: recipe_ideas_translation['ja'],
    url: "/firis/recipe-ideas/ja"
  },
  {
    name: item_translation['ja'],
    url: "/firis/items/ja"
  },
  {
    name: monster_translation['ja'],
    url: "/firis/monsters/ja"
  },
  {
    name: trait_translation['ja'],
    url: "/firis/traits/ja"
  },
  {
    name: effect_translation['ja'],
    url: "/firis/effects/ja"
  },
  {
    name: catalyst_translation['ja'],
    url: "/firis/catalysts/ja"
  },
  {
    name: shop_translation['ja'],
    url: "/firis/shops/ja"
  }
];

export const sc: NavItem[] = [
  {
    name: recipe_ideas_translation['sc'],
    url: "/firis/recipe-ideas/sc"
  },
  {
    name: item_translation['sc'],
    url: "/firis/items/sc"
  },
  {
    name: monster_translation['sc'],
    url: "/firis/monsters/sc"
  },
  {
    name: trait_translation['sc'],
    url: "/firis/traits/sc"
  },
  {
    name: effect_translation['sc'],
    url: "/firis/effects/sc"
  },
  {
    name: catalyst_translation['sc'],
    url: "/firis/catalysts/sc"
  },
  {
    name: shop_translation['sc'],
    url: "/firis/shops/sc"
  }
];

export const tc: NavItem[] = [
  {
    name: recipe_ideas_translation['tc'],
    url: "/firis/recipe-ideas/tc"
  },
  {
    name: item_translation['tc'],
    url: "/firis/items/tc"
  },
  {
    name: monster_translation['tc'],
    url: "/firis/monsters/tc"
  },
  {
    name: trait_translation['tc'],
    url: "/firis/traits/tc"
  },
  {
    name: effect_translation['tc'],
    url: "/firis/effects/tc"
  },
  {
    name: catalyst_translation['tc'],
    url: "/firis/catalysts/tc"
  },
  {
    name: shop_translation['tc'],
    url: "/firis/shops/tc"
  }
];

export const languages = {en, ja, sc, tc};