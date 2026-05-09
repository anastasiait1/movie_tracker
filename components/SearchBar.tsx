"use client"

import { Dispatch, SetStateAction, useState } from "react";
import { Movie } from "@/types/movie";

type SearchBarProps = {
    query: string,
    onChange(e: React.ChangeEvent<HTMLInputElement>): void
}

export default function SearchBar({query, onChange}:SearchBarProps){

    function handleChange(event: React.ChangeEvent<HTMLInputElement>){
        onChange(event);
    }

    return (
       <div>
            <input value={query} onChange={handleChange} placeholder="Enter the film"/>
       </div>
    )
}