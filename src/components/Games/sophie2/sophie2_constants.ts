export const filterButtons = [
  { filterKey: 'attack', icon: 'type-attack' },
  { filterKey: 'heal', icon: 'type-heal' },
  { filterKey: 'debuffer', icon: 'type-debuff' },
  { filterKey: 'buffer', icon: 'type-buff' },
  { filterKey: 'weapon', icon: 'type-weapon' },
  { filterKey: 'armor', icon: 'type-armor' },
  { filterKey: 'accessory', icon: 'type-accessory' },
  { filterKey: 'amulet', icon: 'category-talismans' },
  { filterKey: 'field', icon: 'type-exploration' },
  { filterKey: 'mix', icon: 'type-synthesis' },
  { filterKey: 'material', icon: 'ryza2-material', diffsvg: 'main.svg?v=1' },
  { filterKey: 'important', icon: 'category-key-items' },
];

export const effectColors: Record<string, string> = {
  '1': '00B5DB',
  '2': '57991B',
  '3': 'E5BB08',
  '4': 'EE3D07',
  '5': 'BF99C6',
};
export const effectIcons: Record<string, string> = {
  '1': 'ice',
  '2': 'wind',
  '3': 'lightning',
  '4': 'fire',
  '5': 'light',
};

export const weatherIcons: Record<string, { icon: string; label: string }> = {
  sun: { icon: 'fa-sun', label: 'Sun' },
  rain: { icon: 'fa-rain', label: 'Rain' },
  snow: { icon: 'fa-snow', label: 'Snow' },
  thunder: { icon: 'fa-lightning', label: 'Thunder' },
};