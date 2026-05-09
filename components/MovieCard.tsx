import { Movie } from "@/types/movie";
import Image from "next/image";

type MovieCardProps = {
    movie: Movie
    onClick():void 
}

export default function MovieCard({movie, onClick}: MovieCardProps){
    return (
        <div>
            <h1>{movie.title}</h1>
            <p>{movie.year}</p>
            <p>{movie.rating}</p>
            {movie.poster && <Image width={50} height={50} alt="movie image" src={`${movie.poster}`} priority/>}

            <button onClick={onClick}>Add to favorites</button>
        </div>
    )
}