"use client"

export default function Error({error, reset}:{error: Error, reset: ()=> void}){
    return(
        <div className="text-center py-20">
            <h1 className="text-2xl font-bold text-red-500 mb-4">Something went wrong</h1>
            <p className="text-gray-400 mb-8">{error.message}</p>
            <button 
                onClick={reset}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition-colors"
            >
                Try again
            </button>
        </div>
    )
}