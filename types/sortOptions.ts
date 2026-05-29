export const SORT_OPTIONS = {
    popular: "Популярные",
    rating: "Рейтинг",
    newest: "Новинки",
}as const

export type SortOption = keyof typeof SORT_OPTIONS;