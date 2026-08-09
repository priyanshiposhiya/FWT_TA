function Parent(){
  return(
    <>
      <Child name="Priyanshi" age={19}/>
    </>
  )
}

function Child(props){
  return(
    <>
      <GrandChild name={props.name} age={props.age} branch="CSE" sem="3"/>
    </>
  )
}

function GrandChild(props){
  return(
    <>
      <h1>Name : {props.name}</h1>
      <h1>Age : {props.age}</h1>
      <h1>Branch : {props.branch}</h1>
      <h1>Sem : {props.sem}</h1>
    </>
  )
}

export {Parent}