"use client"

import useLocalStorage from "@/hooks/useLocalStorage";
import { Movie } from "@/types/movie";
import { Status } from "@/types/status";
import { useState } from "react";
import MovieCard from "./MovieCard";
import MovieList from "./MovieList";
import SearchBar from "./SearchBar";

export default function MovieSearch(){
    const [query, setQuery] = useState<string>("");
    const [status, setStatus] = useState<Status>("idle");
    const [favoriteFilms, setFavoriteFilms] = useLocalStorage<Movie[]>("favorites", []);

    const films:Movie[] = [
        {id: 1, title: "Inception", year: 2010, rating: 8.8, poster: ""},
        {id: 2, title: "Ball for Judy", year: 2010, rating: 8.8, poster: ""},
        {id: 3, title: "Ballet", year: 2010, rating: 8.8, poster: ""},
        {id: 4, title: "Amazing adventure", year: 2010, rating: 8.8, poster: ""},
        {id: 5, title: "Glass", year: 2010, rating: 8.8, poster: ""},
    ]

    const filterMovies = (query : string) => {
        return films.filter(film => film.title.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
    }

    const filteredFilms = filterMovies(query);

    const handleAddToFavorites = (film: Movie) => {
        if(!favoriteFilms.find(f => f.id === film.id)){
            setFavoriteFilms([...favoriteFilms, film])
        }
    }

    return (
        <div>
            <SearchBar query={query} onChange={(e)=>setQuery(e.target.value)}/>
            {filteredFilms.length>0 && (
                <MovieList>
                    {filteredFilms.map(film => (
                        <MovieCard key={film.id} movie={film} onClick={() => handleAddToFavorites(film)}/>
                    ))}
                </MovieList>
            )}
            
            {status === "error" && (
                <div>
                    <h1>ERROR</h1>
                    <p>Something went wrong!</p>
                </div>
            )}

            {status === "loading" && (
                <div>
                    <h1>Loading....</h1>
                    <p>Wait a minute....</p>
                </div>
            )}

            {status === "success" && (
                <div>
                    <h1>You successfully logged in!</h1>
                </div>
            )}
        </div>
    );
}