"use server"

export async function addToWatchlist(movieId: number){
    await fetch("http://localhost:3000/api/watchlist", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({id: movieId})
    });
    
}

export async function removeFromWatchlist(movieId: number){
    await fetch(`http://localhost:3000/api/watchlist/${movieId}`, {
        method: "DELETE",
    })
}