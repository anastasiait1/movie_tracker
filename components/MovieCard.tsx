import { Movie } from "@/types/movie";
import Image from "next/image";

type MovieCardProps = {
    movie: Pick<Movie, "id" | "title" | "poster_path" | "vote_average" | "release_date">
    onClick():void 
}

export default function MovieCard({movie, onClick}: MovieCardProps){
    return (
        <div>
            <h1>{movie.title}</h1>
            <p>{movie.release_date}</p>
            <p>{movie.vote_average}</p>
            {movie.poster_path && <Image width={50} height={50} alt="movie image" src={`${movie.poster_path}`} priority/>}

            <button onClick={onClick}>Add to favorites</button>
        </div>
    )
}