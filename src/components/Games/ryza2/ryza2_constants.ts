import { effect_translation } from "@app/localization/translations/common-strings";
import { ev_effect_translation, reinforce_effect_translation, shop_develop_translation } from "@app/localization/translations/ryza";

export const element_map: Record<string, string> = {
  fire: '#f03a01',
  ice: '#00b5db',
  bolt: '#e4ba07',
  air: '#57991a',
  physical: '#c88400',
  magic: '#5d49ed',
};

export const forge_effect_types = [
  { filterKey: 'wep', icon: 'type-weapon' },
  { filterKey: 'arm', icon: 'type-armor' },
  { filterKey: 'acc', icon: 'type-accessory' },
];

export const ev_effect_types = [
  { filterKey: 'bomb', icon: 'category-bombs' },
  { filterKey: 'heal', icon: 'type-heal' },
  { filterKey: 'accessory', icon: 'type-accessory' },
];

export const ryza2_section_translation: Record<string, Record<string, string>> = {
  shopdevelop: shop_develop_translation,
  effects: effect_translation,
  'forge-effects': reinforce_effect_translation,
  'ev-effects': ev_effect_translation
};
