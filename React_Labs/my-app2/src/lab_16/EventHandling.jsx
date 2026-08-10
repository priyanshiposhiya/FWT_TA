function handleChange(event) {
  console.log("Input:", event.target.value);
}

function Button() {
  const onMouseLeave= () => {
    alert("On Mouse Leave event apply successfully.");
  };

  function onDoubleClick(){
    alert("On Double Click event apply successfully.");
  };

  return (
    <>
      <div className="container mt-5">
        <div className="card p-4 shadow text-center mx-auto" style={{ width: "350px" }}>
          <h2 className="mb-4">Event Demo</h2>

          <button onClick={() => {alert("On Click event apply successfully.")}} className="btn btn-primary w-100 mb-3">
            On Click
          </button>

          <button onMouseEnter={function() { alert("On Mouse Enter event apply successfully."); }} className="btn btn-success w-100 mb-3">
            On Mouse Enter
          </button>

          <button onMouseLeave={onMouseLeave} className="btn btn-warning w-100 mb-3">
            On Mouse Leave
          </button>

          <button onDoubleClick={onDoubleClick} className="btn btn-danger w-100 mb-3">
            On Double Click
          </button>

          <input type="text" placeholder="Enter Name" onChange={handleChange} className="form-control mb-3"/>
        </div>
      </div>
    </>
  );
}

export default Button;
