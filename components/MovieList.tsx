
type MovieListProps = {
    children: React.ReactNode
}
export default function MovieList({children}:MovieListProps){
    return (
        <ul>
            {children}
        </ul>
    )
}