import { Genre } from "@/types/genre";
import { Movie } from "@/types/movie";
import { MovieDetail } from "@/types/movieDetail";
import { TMDBResponse } from "@/types/tmdb";


export const fetchTrending  = async (page: number = 1) : Promise<TMDBResponse<Movie>> => {
    console.log("API KEY:", process.env.NEXT_PUBLIC_TMDB_API_KEY)
    const response = await fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&page=${page}`)
    if(!response.ok){
        throw new Error(`error with status: ${response.status}`);
    }
    const data = await response.json();
    return data;
}

export const fetchSearch = async (query: string) : Promise<TMDBResponse<Movie>> => {
    if(!(query.trim() === "")){
        const response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&query=${query}`);
        if(!response.ok){
            throw new Error(`error with status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    }
    return fetchTrending();
}

export const fetchMovie = async (id: string) : Promise<Omit<MovieDetail, "adult">> => {
    const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`)
    if(!response.ok){
        throw new Error(`error with status: ${response.status}`);
    }
    const data = await response.json();
    return data;
}

export const fetchSimilar = async (id: string) : Promise<Movie[]> => {
    const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/similar?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`)
    if(!response.ok){
        throw new Error(`error with status: ${response.status}`);
    }
    const data = await response.json();
    return data;
}

export const fetchGenres = async () : Promise<Genre[]> => {
    const response = await fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`)
    if(!response.ok){
        throw new Error(`error with status: ${response.status}`);
    }
    const data = await response.json();
    return data.genres;
}