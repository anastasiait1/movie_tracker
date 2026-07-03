import { Movie } from "@/types/movie";
import { NextRequest, NextResponse } from "next/server";

let watchlist: Movie[] = [];

export async function GET() {
    return NextResponse.json(watchlist);
}

export async function POST(request: NextRequest){
    const film = await request.json();
    watchlist.push(film);
    return NextResponse.json(watchlist);
}