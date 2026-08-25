function F(props) {
  return (
    <div className="alert alert-success mt-3">
      <h5 className="mb-0">
        Name: {props.name || "No name entered"}
      </h5>
    </div>
  );
}

export default F;