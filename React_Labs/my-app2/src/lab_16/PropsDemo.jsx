import React from 'react'

// Method-01 props with App.jsx (different file)

// export default function Student(props){
//     return(
//         <div>
//             <h1>Student Details</h1>
//             <h5>Name : {props.name}</h5>
//             <h5>Branch : {props.branch}</h5>
//             <h5>Semester : {props.semester}</h5>
//         </div>
//     )
// }

// Method-02 props with two components (Parent and Child) (Same file) 

export default function Parent(){
  return(
    <>
      <Child name="Priyanshi" age="19"/>
    </>
  )
}

function Child(props){
  return(
    <>
      <h1>Name : {props.name}</h1>
       <h1>Age : {props.age}</h1>
    </>
  )
}


// Method-03 Destructuring Props (Same file)

// export default function Parent(){
//   return(
//     <>
//       <Child name="Priyanshi" age="19"/>
//     </>
//   )
// }

// function Child({name , age}){
//   return(
//     <>
//       <h1>Name : {name}</h1>
//        <h1>Age : {age}</h1>
//     </>
//   )
// }

// Method-04 Default Props 

// export default function Parent(){
//   return(
//     <>
//       <Child age="19"/>
//     </>
//   )
// }

// function Child({name = "Priyanshi" , age}){
//   return(
//     <>
//       <h1>Name : {name}</h1>
//        <h1>Age : {age}</h1>
//     </>
//   )
// }


// Method-05 Passing object as props 

// export default function Parent(){
//     const data = { name: "Priyanshi", branch: "CSE" };
//     return(
//         <Child student={data} />
//     )
// }

// function Child({ student }) {
//   return (
//     <div>
//       <h1>Name : {student.name}</h1>
//       <h1>Branch : {student.branch}</h1>
//     </div>
//   );
// }


// Method-06 Props Using Card

// Child Component
// function MovieCard(props) {
//   return (
//     <div className="card m-3" style={{ width: "18rem" }}>
//       <div className="card-body">
//         <h5 className="card-title">{props.title}</h5>
//         <p className="card-text">
//           <strong>Genre:</strong> {props.genre}
//         </p>
//         <p className="card-text">
//           <strong>Year:</strong> {props.year}
//         </p>
//         <p className="card-text">
//           <strong>Rating:</strong> {props.rating}
//         </p>
//       </div>
//     </div>
//   );
// }

// export default function PropsUsingCard() {
//   const movie1 = {
//     title: "3 Idiots",
//     genre: "Comedy / Drama",
//     year: 2009,
//     rating: 8.4,
//   };

//   const movie2 = {
//     title: "KGF: Chapter 2",
//     genre: "Action",
//     year: 2022,
//     rating: 8.2,
//   };

//   const movie3 = {
//     title: "Dangal",
//     genre: "Sports / Drama",
//     year: 2016,
//     rating: 8.3,
//   };

//   return (
//     <div className="container mt-4">
//       <h2 className="text-center mb-4">Props Demo</h2>

//       <div className="d-flex flex-wrap justify-content-center">
//         <MovieCard
//           title={movie1.title}
//           genre={movie1.genre}
//           year={movie1.year}
//           rating={movie1.rating}
//         />

//         <MovieCard
//           title={movie2.title}
//           genre={movie2.genre}
//           year={movie2.year}
//           rating={movie2.rating}
//         />

//         <MovieCard
//           title={movie3.title}
//           genre={movie3.genre}
//           year={movie3.year}
//           rating={movie3.rating}
//         />
//       </div>
//     </div>
//   );
// }