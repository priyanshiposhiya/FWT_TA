function Display(){
    const isDisplay=true
    return(
        <>
        {isDisplay && <h1 className="text-success text-center p-3">Display Successfully.</h1>}
        {!isDisplay && <h1 className="text-danger text-center p-3">Display not Successfully.</h1>}
        </>
    )
}

// function Display(){
//     const isDisplay=true
//     if(isDisplay){
//         return(
//             <h1 className="text-success text-center p-3">Display Successfully.</h1>
//         )
//     }
//     else{
//         return(
//             <h1 className="text-danger text-center p-3">Display not Successfully.</h1>
//         )
//     }
// }

// function Display(){
//     const isDisplay=true
//     return(
//         (isDisplay)? 
//         (<h1 className="text-success text-center p-3">Display Successfully.</h1>) 
//         : 
//         (<h1 className="text-danger text-center p-3">Display not Successfully.</h1>)
//     )
// }

export {Display}