export type Movie = {
    id: number,
    title: string,
    release_date: string,
    vote_average: number,
    poster_path: string,
    overview?: string,
    backdrop_path?: string
    genre_ids: number[]
}

export type MovieEditForm = Partial<Movie>