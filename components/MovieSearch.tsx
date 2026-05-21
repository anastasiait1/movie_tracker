"use client"

import useLocalStorage from "@/hooks/useLocalStorage";
import { Movie } from "@/types/movie";
import { useState } from "react";
import MovieCard from "./MovieCard";
import MovieList from "./MovieList";
import SearchBar from "./SearchBar";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchSearch, fetchTrending } from "@/app/lib/api";
import { MovieDetail } from "@/types/movieDetail";
import QueryWrapper from "./QueryWrapper";

export default function MovieSearch(){
    const queryClient = useQueryClient();
    const [query, setQuery] = useState<string>("");
    const [favoriteFilms, setFavoriteFilms] = useLocalStorage<Movie[]>("favorites", []);
    
    const {isLoading, isError, data} = useQuery({
        queryKey: ["trending"],
        queryFn: fetchTrending
    });

    const {data: searchData} = useQuery({
        queryKey: ["search", query],
        queryFn: () => fetchSearch(query),
        enabled: query.length>2,
        staleTime: 1000 * 60
    })

    const moviesToShow = query.length >2 ? searchData ?? [] : data ?? [];

    const addToWatchlist = (film: Movie) => {
        if(!favoriteFilms.find(f => f.id === film.id)){
            setFavoriteFilms([...favoriteFilms, film])
        }
        return Promise.resolve();
    }

    const {mutate} =  useMutation({
        mutationFn: (film: Movie) => addToWatchlist(film),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["watchlist"]})
    })

    return (
        <div>
            <SearchBar query={query} onChange={(e)=>setQuery(e.target.value)}/>
            
            <QueryWrapper isLoading={isLoading} isError={isError} isEmpty={moviesToShow.length===0}>
                <MovieList>
                    {moviesToShow.map(film => (
                        <MovieCard key={film.id} movie={film} onClick={() => mutate(film)}/>
                    ))}
                </MovieList>
            </QueryWrapper>

        </div>
    );
}