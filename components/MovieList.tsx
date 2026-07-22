
type MovieListProps = {
    children: React.ReactNode
}
export default function MovieList({children}:MovieListProps){
    return (
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {children}
        </ul>
    )
}