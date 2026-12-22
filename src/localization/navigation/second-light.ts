import type { NavItem } from "@app/localization/localization"
import {
  item_translation,
  location_translation,
} from "@app/localization/translations/common-strings";
import {
  fragments_dates_translation,
  demons_translation,
  facilities_translation,
  facility_sets_translation,
  units_translation,
  skills_translation,
} from "@app/localization/translations/br";

export const en: NavItem[] = [
  {
    name: "Blue Reflection Second Light",
    svg: "main.svg?v=1#fa-school",
    expand: true,
    children: [
      {
        name: "FAQ",
        url: "/second-light/faq"
      },
      {
        name: "Get True End",
        url: "/second-light/how-to-get-true-end"
      },
      {
        name: "Ether Mechanics",
        url: "/second-light/ether-mechanics"
      },
      {
        name: fragments_dates_translation['en'],
        url: "/second-light/fragments-and-dates/en"
      },
      {
        name: "Location Guide",
        url: "/second-light/location-guide"
      }
    ]
  },
  {
    name: "Encyclopedia",
    svg: "main.svg?v=1#fa-book",
    expand: true,
    children: [
      {
        name: item_translation['en'],
        url: "/second-light/items/en"
      },
      {
        name: demons_translation['en'],
        url: "/second-light/demons/en"
      },
      {
        name: facilities_translation['en'],
        url: "/second-light/facilities/en"
      },
      {
        name: facility_sets_translation['en'],
        url: "/second-light/facilities/sets/en"
      },
      {
        name: units_translation['en'],
        url: "/second-light/units/en"
      },
      {
        name: skills_translation['en'],
        url: "/second-light/skills/en"
      }
    ]
  },
  {
    name: location_translation['en'],
    svg: "main.svg?v=1#fa-location",
    url: "/second-light/locations",
    children: [
      {
        name: "Kokoro's Heartscape",
        url: "/second-light/locations/kokoro-s-heartscape/en"
      },
      {
        name: "Shiho's Heartscape",
        url: "/second-light/locations/shiho-s-heartscape/en"
      },
      {
        name: "Hinako's Heartscape",
        url: "/second-light/locations/hinako-s-heartscape/en"
      },
      {
        name: "Rena's Heartscape",
        url: "/second-light/locations/rena-s-heartscape/en"
      },
      {
        name: "Kirara's Heartscape",
        url: "/second-light/locations/kirara-s-heartscape/en"
      },
      {
        name: "Hirahara Sisters' Heartscape",
        url: "/second-light/locations/hirahara-sisters-heartscape/en"
      },
      {
        name: "Uta's Heartscape",
        url: "/second-light/locations/uta-s-heartscape/en"
      },
      {
        name: "Yuki's Heartscape",
        url: "/second-light/locations/yuki-s-heartscape/en"
      },
      {
        name: "Yuzu and Lime's Heartscape",
        url: "/second-light/locations/yuzulime-heartscape/en"
      },
      {
        name: "Origin Route",
        url: "/second-light/locations/origin-route/en"
      }
    ]
  }
];

export const ja: NavItem[] = [
  {
    name: fragments_dates_translation['ja'],
    url: "/second-light/fragments-and-dates/ja"
  },
  {
    name: item_translation['ja'],
    url: "/second-light/items/ja"
  },
  {
    name: demons_translation['ja'],
    url: "/second-light/demons/ja"
  },
  {
    name: facilities_translation['ja'],
    url: "/second-light/facilities/ja"
  },
  {
    name: facility_sets_translation['ja'],
    url: "/second-light/facilities/sets/ja"
  },
  {
    name: units_translation['ja'],
    url: "/second-light/units/ja"
  },
  {
    name: skills_translation['ja'],
    url: "/second-light/skills/ja"
  }
];

export const sc: NavItem[] = [
  {
    name: fragments_dates_translation['sc'],
    url: "/second-light/fragments-and-dates/sc"
  },
  {
    name: item_translation['sc'],
    url: "/second-light/items/sc"
  },
  {
    name: demons_translation['sc'],
    url: "/second-light/demons/sc"
  },
  {
    name: facilities_translation['sc'],
    url: "/second-light/facilities/sc"
  },
  {
    name: facility_sets_translation['sc'],
    url: "/second-light/facilities/sets/sc"
  },
  {
    name: units_translation['sc'],
    url: "/second-light/units/sc"
  },
  {
    name: skills_translation['sc'],
    url: "/second-light/skills/sc"
  }
];

export const tc: NavItem[] = [
  {
    name: fragments_dates_translation['tc'],
    url: "/second-light/fragments-and-dates/tc"
  },
  {
    name: item_translation['tc'],
    url: "/second-light/items/tc"
  },
  {
    name: demons_translation['tc'],
    url: "/second-light/demons/tc"
  },
  {
    name: facilities_translation['tc'],
    url: "/second-light/facilities/tc"
  },
  {
    name: facility_sets_translation['tc'],
    url: "/second-light/facilities/sets/tc"
  },
  {
    name: units_translation['tc'],
    url: "/second-light/units/tc"
  },
  {
    name: skills_translation['tc'],
    url: "/second-light/skills/tc"
  }
];

export const languages = {en, ja, sc, tc};