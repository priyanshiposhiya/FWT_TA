function Button() {

  const onclick = () => {
    alert("On Click event apply successfully.");
  };

  const onmouseenter = () => {
    alert("On Mouse Enter event apply successfully.");
  };

  const ondoubleclick = () => {
    alert("On Double Click event apply successfully.");
  };

  return (
    <>
      <div className="container mt-5">
        
        <div className="card p-4 shadow text-center mx-auto" style={{width:"350px"}}>

          <h2 className="mb-4">Event Demo</h2>

          <button
            onClick={onclick}
            className="btn btn-primary w-100 mb-3"
          >
            On Click
          </button>

          <button
            onMouseEnter={onmouseenter}
            className="btn btn-success w-100 mb-3"
          >
            On Mouse Enter
          </button>

          <button
            onDoubleClick={ondoubleclick}
            className="btn btn-danger w-100"
          >
            On Double Click
          </button>

        </div>

      </div>
    </>
  );
}

export { Button };