export type Movie = {
    id: number,
    title: string,
    release_date: number,
    vote_average: number,
    poster_path: string,
    overview?: string,
    backdrop_path?: string
}

export type MovieEditForm = Partial<Movie>