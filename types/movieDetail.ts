import { Genre } from "./genre"

export type MovieDetail = {
    id: number,
    title: string,
    release_date: number,
    vote_average: number,
    poster_path: string,
    overview?: string,
    backdrop_path?: string,
    genres: Genre[],
    runtime: number,
    tagline: string,
    adult: boolean
}