import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const apiUrl = "https://6881bbfa66a7eb81224bb260.mockapi.io/student";

  const [student, setStudent] = useState({});

  useEffect(() => {
    fetch(apiUrl + "/" + id)
      .then((res) => res.json())
      .then((res) => {
        setStudent(res);
      });
  }, [id]);

  const handleDelete = () => {
    fetch(apiUrl + "/" + id, {
      method: "DELETE",
    })
      .then((res) => {
        res.json();
      })
      .then(() => {
        alert("Student deleted successfully.");
        navigate("/");
      });
  };

  return (
    <>
      <div className="container mt-4">
        <div className="card p-4 shadow">
          <h2 className="mb-4 text-center">Student Details</h2>

          <div className="text-center mb-3">
            <img
              src={student.image}
              alt={student.name}
              style={{
                width: "150px",
                height: "150px",
                borderRadius: "50%",
              }}
            />
          </div>

          <h4>ID : {student.id}</h4>

          <h4>Name : {student.name}</h4>

          <h4>Email : {student.email}</h4>

          <div className="mt-4 text-center">
            {/* EDIT */}
            <button
              className="btn btn-success me-3"
              onClick={() => navigate("/edit/" + student.id)}
            >
              Edit
            </button>

            {/* DELETE */}
            <button className="btn btn-danger me-3" onClick={handleDelete}>
              Delete
            </button>

            {/* BACK */}
            <button className="btn btn-secondary" onClick={() => navigate("/")}>
              Back
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default StudentDetail;
