import D from "./D";

function C(props) {
  return (
    <div className="border rounded p-3 mt-3">
      <h5 className="text-secondary">Component C</h5>

      <D name={props.name} />
    </div>
  );
}

export default C;