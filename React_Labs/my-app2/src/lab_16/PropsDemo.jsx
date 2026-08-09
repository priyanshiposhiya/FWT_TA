// function Parent(){
//   return(
//     <>
//       <Child name="Priyanshi" age={19}/>
//     </>
//   )
// }

// function Child(props){
//   return(
//     <>
//       <GrandChild name={props.name} age={props.age} branch="CSE" sem="3"/>
//     </>
//   )
// }

// function GrandChild(props){
//   return(
//     <>
//       <h1>Name : {props.name}</h1>
//       <h1>Age : {props.age}</h1>
//       <h1>Branch : {props.branch}</h1>
//       <h1>Sem : {props.sem}</h1>
//     </>
//   )
// }

// export {Parent}

import React from "react";

// Child Component
function MovieCard(props) {
  return (
    <div className="card m-3" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">{props.title}</h5>
        <p className="card-text">
          <strong>Genre:</strong> {props.genre}
        </p>
        <p className="card-text">
          <strong>Year:</strong> {props.year}
        </p>
        <p className="card-text">
          <strong>Rating:</strong> {props.rating}
        </p>
      </div>
    </div>
  );
}

export default function PropsUsingCard() {
  const movie1 = {
    title: "3 Idiots",
    genre: "Comedy / Drama",
    year: 2009,
    rating: 8.4,
  };

  const movie2 = {
    title: "KGF: Chapter 2",
    genre: "Action",
    year: 2022,
    rating: 8.2,
  };

  const movie3 = {
    title: "Dangal",
    genre: "Sports / Drama",
    year: 2016,
    rating: 8.3,
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Props Demo</h2>

      <div className="d-flex flex-wrap justify-content-center">
        <MovieCard
          title={movie1.title}
          genre={movie1.genre}
          year={movie1.year}
          rating={movie1.rating}
        />

        <MovieCard
          title={movie2.title}
          genre={movie2.genre}
          year={movie2.year}
          rating={movie2.rating}
        />

        <MovieCard
          title={movie3.title}
          genre={movie3.genre}
          year={movie3.year}
          rating={movie3.rating}
        />
      </div>
    </div>
  );
}