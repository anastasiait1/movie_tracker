"use client"

import { ApiState } from "@/types/apiState";
import { Movie } from "@/types/movie";
import { useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react";

export default function WatchList(){
    const {data, isLoading, isError} = useQuery<Movie[]>({
        queryKey: ["watchlist"],
        queryFn: () => {
            const item = localStorage.getItem("favorites");
            return item ? JSON.parse(item) : []
        }
    })


    switch(true){
        case !data?.length: return <div><h1>WatchList</h1>No favorites yet...</div>
        case isLoading: return <div><h1>WatchList</h1>Loading data...</div>
        case isError: return <div><h1>WatchList</h1>Something went wrong!</div>
        default : return <div><h1>WatchList</h1><ul>
                    {data?.map(d => (
                        <li key={d.id}>{d?.title}</li>
                    ))}
                </ul>
            </div>
    }
}