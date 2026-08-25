import { useState } from "react";
import C from "./C";

function B(props) {
  const [input, setInput] = useState("");

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  const handleClick = () => {
    props.setName(input);
  };

  return (
    <div className="border rounded p-3 mt-3">
      <h5 className="text-secondary">Component B</h5>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Enter your name"
        value={input}
        onChange={handleChange}
      />

      <button
        className="btn btn-primary mb-3"
        onClick={handleClick}
      >
        Set Name
      </button>

      <C name={props.name} />
    </div>
  );
}

export default B;