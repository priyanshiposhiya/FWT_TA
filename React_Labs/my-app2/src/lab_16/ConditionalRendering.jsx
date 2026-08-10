// Method 1: Using Logical && Operator

// function Display(){
//     const isDisplay=true
//     return(
//         <>
//             {isDisplay && <h1 className="text-success text-center p-3">Display Successfully.</h1>}
//             {!isDisplay && <h1 className="text-danger text-center p-3">Display not Successfully.</h1>}
//         </>
//     )
// }


// Method 2: Using if else condition (multiple return )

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


// Method 3: Using if else condition (Single return )

// function Display(){
//     const isDisplay=true
//     let message = " "
//     if(isDisplay){
//         message = <h1 className="text-success text-center p-3">Display Successfully.</h1>
//     }
//     else{
//         message = <h1 className="text-danger text-center p-3">Display not Successfully.</h1>
//     }

//     return(
//         <>
//             {message}
//         </>
//     )
// }

// Method 4: Using Ternary Operator

function Display(){
    const isDisplay=true
    return(
        <>
            {
                isDisplay? 
                <h1 className="text-success text-center p-3">Display Successfully.</h1>
                : 
                <h1 className="text-danger text-center p-3">Display not Successfully.</h1>
            }        
        </>

        // or 

        // (isDisplay)? 
        // (<h1 className="text-success text-center p-3">Display Successfully.</h1>) 
        // : 
        // (<h1 className="text-danger text-center p-3">Display not Successfully.</h1>) 
    )
}

export default Display