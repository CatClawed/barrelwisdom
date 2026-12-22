import type { NavItem } from "@app/localization/localization"
import { item_translation } from "@app/localization/translations/common-strings";
import {
  demons_translation,
  fragment_effects_translation,
  missions_translation,
  skills_translation,
} from "@app/localization/translations/br";

export const en: NavItem[] = [
  {
    name: "Blue Reflection",
    svg: "main.svg?v=1#fa-school",
    expand: true,
    children: [
      {
        name: "Fragment Episodes",
        url: "/bluereflection/fragment-episodes"
      },
      {
        name: "Dark Cave",
        url: "/bluereflection/dark-cave"
      },
      {
        name: "Table Chat",
        url: "/bluereflection/table-chat-topics"
      },
      {
        name: "Farming Materials",
        url: "/bluereflection/farming-materials"
      },
      {
        name: item_translation['en'],
        url: "/bluereflection/items/en"
      },
      {
        name: demons_translation['en'],
        url: "/bluereflection/demons/en"
      },
      {
        name: fragment_effects_translation['en'],
        url: "/bluereflection/fragment-effects/en"
      },
      {
        name: missions_translation['en'],
        url: "/bluereflection/missions/en"
      },
      {
        name: skills_translation['en'],
        url: "/bluereflection/skills/en"
      }
    ]
  }
];

export const languages = {en};