import type { NavItem } from "@app/localization/localization"
import { reinforce_effect_translation } from "../translations/ryza";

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
        name: "Items",
        url: "/ryza2/items/en"
      },
      {
        name: "Traits",
        url: "/ryza2/traits/en"
      },
      {
        name: "Effects",
        url: "/ryza2/effects/en"
      },
      {
        name: reinforce_effect_translation["en"],
        url: "/ryza2/forge-effects/en"
      },
      {
        name: "EV Effects",
        url: "/ryza2/ev-effects/en"
      },
      {
        name: "Monsters",
        url: "/ryza2/monsters/en"
      },
      {
        name: "Shop Development",
        url: "/ryza2/shopdevelop/en"
      }
    ]
  }
];

export const fr: NavItem[] = [
  {
    name: "Objets",
    url: "/ryza2/items/fr",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: "Caractéristiques",
    url: "/ryza2/traits/fr"
  },
  {
    name: "Effets",
    url: "/ryza2/effects/fr"
  },
  {
    name: reinforce_effect_translation["fr"],
    url: "/ryza2/forge-effects/fr"
  },
  {
    name: "Effets EV",
    url: "/ryza2/ev-effects/fr"
  },
  {
    name: "Monstres",
    url: "/ryza2/monsters/fr"
  },
  {
    name: "Développement",
    url: "/ryza2/shopdevelop/fr"
  }
];

export const ja: NavItem[] = [
  {
    name: "アイテム",
    url: "/ryza2/items/ja",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: "特性",
    url: "/ryza2/traits/ja"
  },
  {
    name: "効果",
    url: "/ryza2/effects/ja"
  },
  {
    name: reinforce_effect_translation["ja"],
    url: "/ryza2/forge-effects/ja"
  },
  {
    name: "EV効果",
    url: "/ryza2/ev-effects/ja"
  },
  {
    name: "モンスター",
    url: "/ryza2/monsters/ja"
  },
  {
    name: "開発",
    url: "/ryza2/shopdevelop/ja"
  }
];

export const ko: NavItem[] = [
  {
    name: "아이템",
    url: "/ryza2/items/ko",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: "특성",
    url: "/ryza2/traits/ko"
  },
  {
    name: "효과",
    url: "/ryza2/effects/ko"
  },
  {
    name: reinforce_effect_translation["ko"],
    url: "/ryza2/forge-effects/ko"
  },
  {
    name: "EV효과",
    url: "/ryza2/ev-effects/ko"
  },
  {
    name: "몬스터",
    url: "/ryza2/monsters/ko"
  },
  {
    name: "개발",
    url: "/ryza2/shopdevelop/ko"
  }
];

export const sc: NavItem[] = [
  {
    name: "道具",
    url: "/ryza2/items/sc",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: "特性",
    url: "/ryza2/traits/sc"
  },
  {
    name: "效果",
    url: "/ryza2/effects/sc"
  },
  {
    name: reinforce_effect_translation["sc"],
    url: "/ryza2/forge-effects/sc"
  },
  {
    name: "EV效果",
    url: "/ryza2/ev-effects/sc"
  },
  {
    name: "魔物",
    url: "/ryza2/monsters/sc"
  },
  {
    name: "开发",
    url: "/ryza2/shopdevelop/sc"
  }
];

export const tc: NavItem[] = [
  {
    name: "道具",
    url: "/ryza2/items/tc",
    svg: "main.svg?v=1#ryza"
  },
  {
    name: "特性",
    url: "/ryza2/traits/tc"
  },
  {
    name: "效果",
    url: "/ryza2/effects/tc"
  },
  {
    name: reinforce_effect_translation["en"],
    url: "/ryza2/forge-effects/tc"
  },
  {
    name: "EV效果",
    url: "/ryza2/ev-effects/tc"
  },
  {
    name: "魔物",
    url: "/ryza2/monsters/tc"
  },
  {
    name: "開發",
    url: "/ryza2/shopdevelop/tc"
  }
];

export const languages = {en, fr, ja, ko, sc, tc};
