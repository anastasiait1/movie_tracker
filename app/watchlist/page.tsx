"use client"

import { Movie } from "@/types/movie";
import { useQuery } from "@tanstack/react-query"

export default function WatchList(){
    const {data} = useQuery<Movie[]>({
        queryKey: ["watchlist"],
        queryFn: () => {
            const item = localStorage.getItem("favorites");
            return item ? JSON.parse(item) : []
        }
    })
    return (
        <div>
            <h1>WatchList</h1>
            <ul>
                {data?.map(d => (
                    <li key={d.id}>{d?.title}</li>
                ))}
            </ul>
        </div>

    )
}