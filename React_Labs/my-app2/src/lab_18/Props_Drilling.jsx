import { useState } from "react";

function A(props) {
  const [input, setInput] = useState("");

  const handleChange = (event) => {
    setInput(event.target.value);
  };

  return (
    <div className="border rounded p-3">
      <h5 className="text-secondary">Component A</h5>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Enter your name"
        value={input}
        onChange={handleChange}
      />

      <B
        input={input}
        name={props.name}
        setName={props.setName}
      />
    </div>
  );
}

function B(props) {
  const handleClick = () => {
    props.setName(props.input);
  };

  return (
    <div className="border rounded p-3 mt-3">
      <h5 className="text-secondary">Component B</h5>

      <button
        className="btn btn-primary"
        onClick={handleClick}
      >
        Set Name
      </button>

      <C name={props.name} />
    </div>
  );
}

function C(props) {
  return (
    <div className="border rounded p-3 mt-3">
      <h5 className="text-secondary">Component C</h5>

      <D name={props.name} />
    </div>
  );
}

function D(props) {
  return (
    <div className="border rounded p-3 mt-3">
      <h5 className="text-secondary">Component D</h5>

      <E name={props.name} />
    </div>
  );
}

function E(props) {
  return (
    <div className="border rounded p-3 mt-3">
      <h5 className="text-secondary">Component E</h5>

      <F name={props.name} />
    </div>
  );
}

function F(props) {
  return (
    <div className="alert alert-success mt-3">
      <h5 className="mb-0">
        Name: {props.name || "No name entered"}
      </h5>
    </div>
  );
}

export default A;