export default async function GetMovie({params} : {params : Promise<{id:string}>}){
    const {id} = await params;
    return (
        <h1>Movie page for film with ID: {id}</h1>
    )
}