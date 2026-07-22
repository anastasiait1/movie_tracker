import MovieListSkeleton from "./MovieListSkeleton"

type QueryWrapperProps = {
    isLoading: boolean,
    isError: boolean, 
    isEmpty: boolean,
    children: React.ReactNode
}

export default function QueryWrapper({isLoading, isError, isEmpty, children}:QueryWrapperProps){
    return(
        <div>
            {isLoading && (
                <MovieListSkeleton/>
            )}

            {isError && (
                <div className="text-center py-20">
                    <h1 className="text-2xl font-bold text-red-500 mb-2">Something went wrong!</h1>
                    <p className="text-gray-400">Please try again later</p>
                </div>
            )}

            {isEmpty && !isLoading && (
                <div className="text-center py-20">
                   <h1 className="text-2xl font-bold text-gray-400 mb-2">Nothing fount</h1>
                    <p className="text-gray-500">Try a different search of filter</p>
                </div>
            )}

            {!isLoading && !isError && !isEmpty && children}
        </div>
    )
}