import type { NavItem } from "@app/localization/localization"
import {
  item_translation,
  trait_translation,
  effect_translation,
  monster_translation,
} from "../translations/common-strings";
import {
  reinforce_effect_translation,
  ev_effect_translation,
  shop_develop_translation,
} from "../translations/ryza";

export const en: NavItem[] = [
  {
    name: "Ryza 2",
    svg: "main.svg?v=1#ryza",
    expand: true,
    children: [
      {
        name: "FAQ",
        url: "/ryza2/faq"
      },
      {
        name: "Puni Raising",
        url: "/ryza2/puni-raising"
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
        url: "/ryza2/items/en"
      },
      {
        name: trait_translation["en"],
        url: "/ryza2/traits/en"
      },
      {
        name: effect_translation["en"],
        url: "/ryza2/effects/en"
      },
      {
        name: reinforce_effect_translation["en"],
        url: "/ryza2/forge-effects/en"
      },
      {
        name: ev_effect_translation["en"],
        url: "/ryza2/ev-effects/en"
      },
      {
        name: monster_translation["en"],
        url: "/ryza2/monsters/en"
      },
      {
        name: shop_develop_translation["en"],
        url: "/ryza2/shopdevelop/en"
      }
    ]
  }
];

export const fr: NavItem[] = [
  {
    name: item_translation["fr"],
    url: "/ryza2/items/fr",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: trait_translation["fr"],
    url: "/ryza2/traits/fr"
  },
  {
    name: effect_translation["fr"],
    url: "/ryza2/effects/fr"
  },
  {
    name: reinforce_effect_translation["fr"],
    url: "/ryza2/forge-effects/fr"
  },
  {
    name: ev_effect_translation["fr"],
    url: "/ryza2/ev-effects/fr"
  },
  {
    name: monster_translation["fr"],
    url: "/ryza2/monsters/fr"
  },
  {
    name: shop_develop_translation["fr"],
    url: "/ryza2/shopdevelop/fr"
  }
];

export const ja: NavItem[] = [
  {
    name: item_translation["ja"],
    url: "/ryza2/items/ja",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: trait_translation["ja"],
    url: "/ryza2/traits/ja"
  },
  {
    name: effect_translation["ja"],
    url: "/ryza2/effects/ja"
  },
  {
    name: reinforce_effect_translation["ja"],
    url: "/ryza2/forge-effects/ja"
  },
  {
    name: ev_effect_translation["ja"],
    url: "/ryza2/ev-effects/ja"
  },
  {
    name: monster_translation["ja"],
    url: "/ryza2/monsters/ja"
  },
  {
    name: shop_develop_translation["ja"],
    url: "/ryza2/shopdevelop/ja"
  }
];

export const ko: NavItem[] = [
  {
    name: item_translation["ko"],
    url: "/ryza2/items/ko",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: trait_translation["ko"],
    url: "/ryza2/traits/ko"
  },
  {
    name: effect_translation["ko"],
    url: "/ryza2/effects/ko"
  },
  {
    name: reinforce_effect_translation["ko"],
    url: "/ryza2/forge-effects/ko"
  },
  {
    name: ev_effect_translation["ko"],
    url: "/ryza2/ev-effects/ko"
  },
  {
    name: monster_translation["ko"],
    url: "/ryza2/monsters/ko"
  },
  {
    name: shop_develop_translation["ko"],
    url: "/ryza2/shopdevelop/ko"
  }
];

export const sc: NavItem[] = [
  {
    name: item_translation["sc"],
    url: "/ryza2/items/sc",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: trait_translation["sc"],
    url: "/ryza2/traits/sc"
  },
  {
    name: effect_translation["sc"],
    url: "/ryza2/effects/sc"
  },
  {
    name: reinforce_effect_translation["sc"],
    url: "/ryza2/forge-effects/sc"
  },
  {
    name: ev_effect_translation["sc"],
    url: "/ryza2/ev-effects/sc"
  },
  {
    name: monster_translation["sc"],
    url: "/ryza2/monsters/sc"
  },
  {
    name: shop_develop_translation["sc"],
    url: "/ryza2/shopdevelop/sc"
  }
];

export const tc: NavItem[] = [
  {
    name: item_translation["tc"],
    url: "/ryza2/items/tc",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: trait_translation["tc"],
    url: "/ryza2/traits/tc"
  },
  {
    name: effect_translation["tc"],
    url: "/ryza2/effects/tc"
  },
  {
    name: reinforce_effect_translation["tc"],
    url: "/ryza2/forge-effects/tc"
  },
  {
    name: ev_effect_translation["tc"],
    url: "/ryza2/ev-effects/tc"
  },
  {
    name: monster_translation["tc"],
    url: "/ryza2/monsters/tc"
  },
  {
    name: shop_develop_translation["tc"],
    url: "/ryza2/shopdevelop/tc"
  }
];

export const languages = {en, fr, ja, ko, sc, tc};