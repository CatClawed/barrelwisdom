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

export const effect_section_translation: Record<string, Record<string, string>> = {
  shopdevelop: {
    en: 'Shop Development',
    fr: 'Développement',
    ja: '開発',
    ko: '개발',
    sc: '开发',
    tc: '開發',
  },
  effects: {
    en: 'Effects',
    fr: 'Effets',
    ja: '効果',
    ko: '효과',
    sc: '效果',
    tc: '效果',
  },
  'forge-effects': {
    en: 'Forge Effects',
    fr: 'Effets de forge',
    ja: '効果 (Forge)',
    ko: '효과 (Forge)',
    sc: '锻冶效果',
    tc: '鍛冶效果',
  },
  'ev-effects': {
    en: 'EV Effects',
    fr: 'Effets EV',
    ja: 'EV効果',
    ko: 'EV 효과',
    sc: 'EV效果',
    tc: 'EV效果',
  },
};

export const shop_develop_bonus_translation: Record<string, string> = {
  en: 'Bonus',
  fr: 'Bonus',
  ja: 'ボーナス',
  ko: '보너스',
  sc: '奖励',
  tc: '獎勵',
};
