import { Movie } from "@/types/movie";
import { MovieDetail } from "@/types/movieDetail";


export const fetchTrending  = async () : Promise<Movie[]> => {
    const response = await fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`)
    if(!response.ok){
        throw new Error(`error with status: ${response.status}`);
    }
    const data = await response.json();
    return data.results;
}

export const fetchSearch = async (query: string) : Promise<Movie[]> => {
    if(!(query.trim() === "")){
        const response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&query=${query}`);
        if(!response.ok){
            throw new Error(`error with status: ${response.status}`);
        }
        const data = await response.json();
        return data.results;
    }
    return fetchTrending();
}

export const fetchMovie = async (id: string) : Promise<MovieDetail> => {
    const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`)
    if(!response.ok){
        throw new Error(`error with status: ${response.status}`);
    }
    const data = await response.json();
    return data;
}