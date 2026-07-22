import { Movie } from "@/types/movie";
import Image from "next/image";
import Link from "next/link";

type MovieCardProps = {
    movie: Pick<Movie, "id" | "title" | "poster_path" | "vote_average" | "release_date">
    onClick():void 
}

export default function MovieCard({movie, onClick}: MovieCardProps){
    return (
        <div className="bg-gray-900 rounded-lg overflow-hidden hover:scale-105 transition-transform cursor-pointer">
            <Link href={`/movie/${movie.id}`}>
                {movie.poster_path 
                    ? <img 
                        width={300} 
                        height={450} 
                        alt={movie.title} 
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        className="w-full object-cover"
                        
                      />
                    : <div className="bg-gray-800 h-64 flex items-center justify-center text-gray-500">No image</div>
                }
            </Link>
            <div className="p-3">
                <h2 className="font-semibold text-sm truncate">{movie.title}</h2>
                <p className="text-gray-400 text-xs mt-1">{movie.release_date?.slice(0, 4)}</p>
                <div className="flex items-center justify-between mt-2">
                    <span className="text-yellow-400 text-xs">★ {movie.vote_average?.toFixed(1)}</span>
                    <button 
                        onClick={onClick}
                        className="text-xs bg-blue-600 hover:bg-blue-700 px-2 py-1 rounded transition-colors"
                    >
                        + Watchlist
                    </button>
                </div>
            </div>
        </div>
    )
}