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
                <div>
                    <h1>Loading....</h1>
                    <p>Wait a minute....</p>
                </div>
            )}

            {isError && (
                <div>
                    <h1>ERROR</h1>
                    <p>Something went wrong!</p>
                </div>
            )}

            {isEmpty && (
                <div>
                   <h1>Empty value</h1>
                    {<p>You're input is empty</p>}
                </div>
            )}

            {!isLoading && !isError && !isEmpty && children}
        </div>
    )
}