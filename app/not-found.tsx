import Link from "next/link";

export default function NotFound(){
    return (
        <div className="text-center py-20">
            <h1 className="text-6xl font-bold text-gray-700 mb-4">404</h1>
            <p className="text-xl text-gray-400 mb-8">Page not found</p>
            <Link 
                href="/" 
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition-colors"
            >
                Go home
            </Link>
        </div>
    )
}