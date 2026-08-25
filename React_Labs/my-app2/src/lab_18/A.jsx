import B from "./B";

function A(props) {
  return (
    <div className="border rounded p-3">
      <h5 className="text-secondary">Component A</h5>

      <B
        name={props.name}
        setName={props.setName}
      />
    </div>
  );
}

export default A;