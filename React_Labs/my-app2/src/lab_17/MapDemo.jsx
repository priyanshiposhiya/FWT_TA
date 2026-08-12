function MapDemo() {

  // Array
  const students = ["Priyanshi", "Rahul", "Amit", "Neha", "Karan"];

  return (
    <>
    <div className="container mt-3">
       
      <h2>Display Array using map() Method</h2>

      <ul>
        {
          students.map((student, index) => (
            <li key={index}>
              {student}
            </li>
          ))
        }
      </ul>
      </div>
   
    </>
  );
}

export default MapDemo;