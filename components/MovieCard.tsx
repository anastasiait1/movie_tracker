import { Movie } from "@/types/movie";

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

            <button onClick={onClick}>Add to favorites</button>
        </div>
    )
}