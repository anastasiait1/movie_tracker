"use client"

import { Movie } from "@/types/movie";
import { useState } from "react";
import MovieCard from "./MovieCard";
import MovieList from "./MovieList";
import SearchBar from "./SearchBar";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchGenres, fetchSearch, fetchTrending } from "@/app/lib/api";
import QueryWrapper from "./QueryWrapper";
import { SORT_OPTIONS, SortOption } from "@/types/sortOptions";
import { addToWatchlist } from "@/app/actions/watchlist";

export default function MovieSearch(){
    const queryClient = useQueryClient()
    const [query, setQuery] = useState<string>("");
    const [sort, setSort] = useState<SortOption>("popular");
    const [selectedGenre, setSelectedGenre] = useState<number | null>(null);

    const {isLoading, isError, data, fetchNextPage, hasNextPage} = useInfiniteQuery({
        queryKey: ["trending"],
        queryFn: ({pageParam}) => fetchTrending(pageParam),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            if(lastPage.page < lastPage.total_pages) return lastPage.page + 1
            return undefined
        }
    });

    const {mutate} = useMutation({
        mutationFn: (film: Movie) => addToWatchlist(film.id),
        onMutate: async (film) => {
            await queryClient.cancelQueries({queryKey: ["watchlist"]})
            const previous = queryClient.getQueryData(["watchlist"])
            queryClient.setQueryData(["watchlist"], (old: Movie[]) => [...(old ?? []), film])
            return {previous}
        },
        onError: (err, film, context) => {
            queryClient.setQueryData(["watchlist"], context?.previous)
        },
        onSettled: () => {
            queryClient.invalidateQueries({queryKey: ["watchlist"]})
        }
    })

    const {data: searchData} = useQuery({
        queryKey: ["search", query],
        queryFn: () => fetchSearch(query),
        enabled: query.length>2,
        staleTime: 1000 * 60
    })

    const {data: genres} = useQuery({
        queryKey: ["genres"],
        queryFn: fetchGenres
    })

    const moviesToShow = query.length > 2 ? searchData?.results ?? [] : data?.pages.flatMap(page => page.results) ?? [];

    const sortedMovies = [...moviesToShow].sort((a,b) => {
        if(sort === "rating") return b.vote_average - a.vote_average
        if(sort === "newest") return b.release_date.localeCompare(a.release_date)
        return 0
    })

    const filteredMovies = selectedGenre ? sortedMovies.filter(film => film.genre_ids.includes(selectedGenre)) : sortedMovies


    return (
        <div>
            <SearchBar query={query} onChange={(e)=>setQuery(e.target.value)}/>
            
            <div className="flex gap-4 mb-6">
                <div>
                    <label htmlFor="sort_option" className="block text-gray-400 text-sm mb-1">Choose a sort option</label>
                    <select value={sort} onChange={(e) => setSort(e.target.value as SortOption)} name="sort" id="sort_option" className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500">
                        <option value="">--choose an option--</option>
                        {Object.entries(SORT_OPTIONS).map(([key, label]) => (
                            <option key={key} value={key}>{label}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="selected_genre" className="block text-gray-400 text-sm mb-1">Choose a genre</label>
                    <select onChange={(e) => setSelectedGenre(Number(e.target.value) || null)} name="genre" id="selected_genre" className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500">
                        <option value="">All genres</option>
                        {genres?.map(genre => (
                            <option key={genre.id} value={genre.id}>{genre.name}</option>
                        ))}
                    </select>
                </div>
            </div>
            <QueryWrapper isLoading={isLoading} isError={isError} isEmpty={filteredMovies.length===0}>
                <MovieList>
                    {filteredMovies.map(film => (
                        <MovieCard key={film.id} movie={film} onClick={() => mutate(film)}/>
                    ))}
                </MovieList>
            </QueryWrapper>

            {hasNextPage && (
                <button onClick={() => fetchNextPage()} className="mt-8 mx-auto block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition-colors">Load more</button>
            )}

        </div>
    );
}