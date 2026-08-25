import F from "./F";

function E(props) {
  return (
    <div className="border rounded p-3 mt-3">
      <h5 className="text-secondary">Component E</h5>

      <F name={props.name} />
    </div>
  );
}

export default E;