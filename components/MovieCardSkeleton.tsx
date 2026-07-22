export default function MovieCardSkeleton(){
    return (
        <div className="animate-pulse bg-gray-900 rounded-lg overflow-hidden">
            <div className="bg-gray-800 h-64 w-full"/>
            <div className="p-3">
                <div className="bg-gray-800 h-4 w-3/4 mt-2 rounded"/>
                <div className="bg-gray-800 h-4 w-1/2 mt-1 rounded"/>
            </div>
        </div>
    )
}