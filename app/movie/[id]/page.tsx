import { fetchMovie, fetchSimilar } from "@/app/lib/api";
import Image from "next/image";
import Link from "next/link";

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
        <div>
            <div className="flex gap-8 mb-12">
                {movie?.poster_path && (
                    <Image 
                        width={300} 
                        height={450} 
                        alt={movie.title} 
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                        priority
                        className="rounded-lg flex-shrink-0"
                    />
                )}
                <div className="flex flex-col gap-4">
                    <h1 className="text-4xl font-bold">{movie?.title}</h1>
                    {movie?.tagline && (
                        <p className="text-gray-400 italic text-lg">{movie.tagline}</p>
                    )}
                    <div className="flex gap-2 flex-wrap">
                        {movie?.genres.map(g => (
                            <span key={g.id} className="bg-gray-800 px-3 py-1 rounded-full text-sm">
                                {g.name}
                            </span>
                        ))}
                    </div>
                    <p className="text-yellow-400 text-xl">★ {movie?.vote_average?.toFixed(1)}</p>
                    {movie?.overview && (
                        <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
                    )}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-6">Similar Movies</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {similar.map(s => (
                        <Link 
                            key={s.id} 
                            href={`/movie/${s.id}`}
                            className="bg-gray-900 rounded-lg p-3 hover:bg-gray-800 transition-colors"
                        >
                            {s.poster_path && (
                                <Image
                                    width={300}
                                    height={450}
                                    alt={s.title}
                                    src={`https://image.tmdb.org/t/p/w500${s.poster_path}`}
                                    className="w-full rounded mb-2"
                                />
                            )}
                            <p className="text-sm font-semibold truncate">{s.title}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}