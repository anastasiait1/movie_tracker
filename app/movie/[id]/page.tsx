import { fetchMovie, fetchSimilar } from "@/app/lib/api";
import Image from "next/image";

export async function generateMetadata({params}:{params: Promise<{id: string}>}){
    const {id} = await params;
    const movie = await fetchMovie(id);
    return{
        title: movie.title,
        description: movie.overview
    }
}

export default async function GetMovie({params}:{params: Promise<{id: string}>}){
    const {id} = await params;

    const [movie, similar] = await Promise.all([
        fetchMovie(id),
        fetchSimilar(id)
    ])

    return (
        <>
            <div>
                <h1>Movie</h1>
                {movie?.poster_path && <Image width={50} height={50} alt="movie image" src={`https://image.tmdb.org/t/p/w500${movie?.poster_path}`} priority/>}
                <h2>{movie?.title}</h2>
                <p>{movie?.tagline}</p>
                {movie?.genres.map(g => (
                    <p key={g.id}>{g.name}</p>
                ))}
                <h3>{movie?.vote_average}</h3>

                <button>Add to favorites</button>
            </div>
            <div>
                <h2>Similar films</h2>
                {similar.map(s => (
                    <p key={s.id}>{s.title}</p>
                ))}
            </div>
        </>
    )
}