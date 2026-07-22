"use client"

import { Movie } from "@/types/movie";
import { useQuery } from "@tanstack/react-query"

export default function WatchList(){
    const {data, isLoading, isError} = useQuery<Movie[]>({
        queryKey: ["watchlist"],
        queryFn: () => {
            const item = localStorage.getItem("favorites");
            return item ? JSON.parse(item) : []
        }
    })


    switch(true){
        case isLoading: return (
            <div className="text-center py-20">
                <p className="text-gray-400">Loading...</p>
            </div>
        )
        case isError: return (
            <div className="text-center py-20">
                <h1 className="text-2xl font-bold text-red-500">Something went wrong!</h1>
            </div>
        )
        case !data?.length: return (
            <div className="text-center py-20">
                <h1 className="text-2xl font-bold text-gray-400 mb-2">No favorites yet</h1>
                <p className="text-gray-500">Add movies to your watchlist</p>
            </div>
        )
        default: return (
            <div>
                <h1 className="text-3xl font-bold mb-8">My Watchlist</h1>
                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {data?.map(d => (
                        <li key={d.id} className="bg-gray-900 rounded-lg p-3">
                            <p className="font-semibold truncate">{d.title}</p>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }
}