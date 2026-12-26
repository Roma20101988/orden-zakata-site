// Категории доски объявлений — общие для фронта и бэкенда.

export const ANNOUNCEMENT_CATEGORIES = [
  { id: "team", label: "Ищу команду / друзей" },
  { id: "trade", label: "Обмен предметами" },
  { id: "market", label: "Куплю / продам" },
  { id: "other", label: "Другое" },
] as const;

export type AnnouncementCategoryId =
  (typeof ANNOUNCEMENT_CATEGORIES)[number]["id"];

export const CATEGORY_IDS = ANNOUNCEMENT_CATEGORIES.map((c) => c.id) as [
  AnnouncementCategoryId,
  ...AnnouncementCategoryId[],
];

export function categoryLabel(id: string): string {
  return ANNOUNCEMENT_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}
