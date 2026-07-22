
type SearchBarProps = {
    query: string,
    onChange(e: React.ChangeEvent<HTMLInputElement>): void
}

export default function SearchBar({query, onChange}:SearchBarProps){

    function handleChange(event: React.ChangeEvent<HTMLInputElement>){
        onChange(event);
    }

    return (
       <div className="mb-6">
            <input value={query} onChange={handleChange} placeholder="Enter the film" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"/>
       </div>
    )
}