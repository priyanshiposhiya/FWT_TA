import E from "./E";

function D(props) {
  return (
    <div className="border rounded p-3 mt-3">
      <h5 className="text-secondary">Component D</h5>

      <E name={props.name} />
    </div>
  );
}

export default D;