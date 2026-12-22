import type { NavItem } from "@app/localization/localization"
import {
  item_translation,
  recipebook_translation,
  properties_translation,
  effect_translation,
  monster_translation,
  location_translation,
} from "@app/localization/translations/common-strings";

export const en: NavItem[] = [
  {
    name: "Escha & Logy Guide",
    svg: "main.svg?v=1#fa-faq",
    expand: true,
    children: [
      {
        name: "FAQ",
        url: "/escha/faq"
      },
      {
        name: "Lithograph Locations",
        url: "/escha/lithograph-locations"
      },
      {
        name: "Documents",
        url: "/escha/documents"
      },
      {
        name: "Achievements",
        url: "/escha/achievements"
      },
      {
        name: "Beat Final Boss",
        url: "/escha/beating-the-final-boss"
      },
      {
        name: "Ultimate Builds",
        url: "/escha/ultimate-item-guide"
      },
      {
        name: "Money",
        url: "/escha/money"
      }
    ]
  },
  {
    name: "Assignments",
    svg: "main.svg?v=1#fa-book",
    children: [
      {
        name: "Assignment 1",
        url: "/escha/assignment-1"
      },
      {
        name: "Assignment 2",
        url: "/escha/assignment-2"
      },
      {
        name: "Assignment 3",
        url: "/escha/assignment-3"
      },
      {
        name: "Assignment 4",
        url: "/escha/assignment-4"
      },
      {
        name: "Assignment 5",
        url: "/escha/assignment-5"
      },
      {
        name: "Assignment 6",
        url: "/escha/assignment-6"
      },
      {
        name: "Assignment 7",
        url: "/escha/assignment-7"
      },
      {
        name: "Assignment 8",
        url: "/escha/assignment-8"
      },
      {
        name: "Assignment 9",
        url: "/escha/assignment-9"
      },
      {
        name: "Endgame",
        url: "/escha/end-game"
      }
    ]
  },
  {
    name: "Encyclopedia",
    svg: "main.svg?v=1#ryza2-material",
    expand: true,
    children: [
      {
        name: item_translation['en'],
        url: "/escha/items/en"
      },
      {
        name: recipebook_translation['en'],
        url: "/escha/recipe-books/en"
      },
      {
        name: properties_translation['en'],
        url: "/escha/properties/en"
      },
      {
        name: effect_translation['en'],
        url: "/escha/effects/en"
      },
      {
        name: monster_translation['en'],
        url: "/escha/monsters/en"
      }
    ]
  },
  {
    name: location_translation['en'],
    svg: "main.svg?v=1#fa-location",
    children: [
      {
        name: "Twilight Forest",
        url: "/escha/locations/twilight-forest/en"
      },
      {
        name: "Old Highway",
        url: "/escha/locations/old-highway/en"
      },
      {
        name: "Southern Ruins",
        url: "/escha/locations/southern-ruins/en"
      },
      {
        name: "Upland Forest",
        url: "/escha/locations/upland-forest/en"
      },
      {
        name: "Withering Plains",
        url: "/escha/locations/withering-plains/en"
      },
      {
        name: "Abandoned River",
        url: "/escha/locations/abandoned-river/en"
      },
      {
        name: "Slag Graveyard",
        url: "/escha/locations/slag-graveyard/en"
      },
      {
        name: "Searing Wastes",
        url: "/escha/locations/searing-wastes/en"
      },
      {
        name: "Dragon's Nest",
        url: "/escha/locations/dragon-s-nest/en"
      },
      {
        name: "Lab of Eternity",
        url: "/escha/locations/lab-of-eternity/en"
      },
      {
        name: "Ends of the Earth",
        url: "/escha/locations/ends-of-the-earth/en"
      },
      {
        name: "Fallen Ruins",
        url: "/escha/locations/fallen-ruins/en"
      }
    ]
  }
];

export const ja: NavItem[] = [
  {
    name: item_translation['ja'],
    url: "/escha/items/ja",
    svg: "escha.svg?v=1#category-book"
  },
  {
    name: recipebook_translation['ja'],
    url: "/escha/recipe-books/ja"
  },
  {
    name: properties_translation['ja'],
    url: "/escha/properties/ja"
  },
  {
    name: effect_translation['ja'],
    url: "/escha/effects/ja"
  },
  {
    name: monster_translation['ja'],
    url: "/escha/monsters/ja"
  }
];

export const languages = {en, ja};