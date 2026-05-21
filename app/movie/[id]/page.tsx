"use client"

import { fetchMovie } from "@/app/lib/api";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useParams } from "next/navigation";

export default function GetMovie(){
    const {id} = useParams<{id: string}>();

    const {data} = useQuery({
        queryKey: ["getMovie", id],
        queryFn: () => fetchMovie(id)
    })

    return (
        <div>
            <h1>Movie</h1>
            {data?.poster_path && <Image width={50} height={50} alt="movie image" src={`https://image.tmdb.org/t/p/w500${data?.poster_path}`} priority/>}
            <h2>{data?.title}</h2>
            <p>{data?.tagline}</p>
            {data?.genres.map(g => (
                <p key={g.id}>{g.name}</p>
            ))}
            <h3>{data?.vote_average}</h3>

            <button>Add to favorites</button>
        </div>
    )
}