import { useEffect, useState } from "react";

export default function useFetch<T>(url: string) : {data: T | null, loading: boolean, error: string | null} {
    const [data, setData] = useState<T | null>(null)
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    useEffect( () => {
        async function startFetching(){
            setLoading(true);
            setError(null);
            try {
                const result = await fetch(url);
                if(!result.ok){
                    throw new Error("have no data");
                }
                const dataRes = await result.json();
                setData(dataRes);
            } catch (e) {
                setError(e instanceof Error ? e.message : "Unknown error");
            }finally{
                setLoading(false);
            }
        }

        startFetching();
    }, [url]);

    return {data, loading, error}
}