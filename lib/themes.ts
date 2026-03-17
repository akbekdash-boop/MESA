export type Theme = 'adventure' | 'kindness' | 'islamic' | 'animals'

export const THEMES: Record<Theme, { ar: string; en: string; emoji: string; description_ar: string }> = {
  adventure: {
    ar: 'مغامرة',
    en: 'Adventure',
    emoji: '🌟',
    description_ar: 'رحلات واستكشاف عوالم جديدة',
  },
  kindness: {
    ar: 'لطف',
    en: 'Kindness',
    emoji: '💛',
    description_ar: 'قصص عن التعاطف والمحبة',
  },
  islamic: {
    ar: 'إسلامية',
    en: 'Islamic Values',
    emoji: '🌙',
    description_ar: 'قيم الشكر والأمانة والخير',
  },
  animals: {
    ar: 'حيوانات',
    en: 'Animals',
    emoji: '🦁',
    description_ar: 'أصدقاء من عالم الحيوان',
  },
}

export const THEME_LIST = Object.entries(THEMES).map(([key, val]) => ({
  key: key as Theme,
  ...val,
}))

export const FALLBACK_IMAGES: Record<Theme, string> = {
  adventure: 'https://placehold.co/800x600/08091F/F4C842?text=مغامرة',
  kindness: 'https://placehold.co/800x600/08091F/F4C842?text=لطف',
  islamic: 'https://placehold.co/800x600/08091F/F4C842?text=قيم',
  animals: 'https://placehold.co/800x600/08091F/F4C842?text=حيوانات',
}
