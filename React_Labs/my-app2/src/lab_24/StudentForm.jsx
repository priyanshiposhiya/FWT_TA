import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./StudentCRUD.css";

function StudentForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const apiUrl = "https://6881bbfa66a7eb81224bb260.mockapi.io/student";

  const [student, setStudent] = useState({
    name: "",
    email: "",
    image: "",
  });

  // Get student data only when editing
  useEffect(() => {
    if (id) {
      fetch(apiUrl + "/" + id)
        .then((res) => res.json())
        .then((res) => {
          setStudent(res);
        });
    }
  }, [id]);

  const handleAddEdit = () => {
    // EDIT
    if (id) {
      fetch(apiUrl + "/" + id, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(student),
      })
        .then((res) => {
          res.json();
        })
        .then(() => {
          alert("Student updated successfully.");
          navigate("/");
        });
    }

    // ADD
    else {
      fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(student),
      })
        .then((res) => {
          res.json();
        })
        .then(() => {
          alert("Student added successfully.");
          navigate("/");
        });
    }
  };

  return (
    <>
      <div className="login-container">
        <h3 className="h3">{id ? "Edit Student" : "Add Student"}</h3>

        <table className="form-table">
          <tbody>
            <tr>
              <td>
                <label className="form-label">Name :</label>
              </td>

              <td>
                <label className="form-label">Email :</label>
              </td>
            </tr>

            <tr>
              <td>
                <input
                  className="form-control"
                  type="text"
                  placeholder="Enter your name"
                  value={student.name}
                  onChange={(e) =>
                    setStudent({
                      ...student,
                      name: e.target.value,
                    })
                  }
                />
              </td>

              <td>
                <input
                  className="form-control"
                  type="email"
                  placeholder="Enter your email"
                  value={student.email}
                  onChange={(e) =>
                    setStudent({
                      ...student,
                      email: e.target.value,
                    })
                  }
                />
              </td>
            </tr>

            <tr>
              <td>
                <label className="form-label">Image :</label>
              </td>
            </tr>

            <tr>
              <td>
                <input
                  className="form-control"
                  type="text"
                  placeholder="Enter image URL"
                  value={student.image}
                  onChange={(e) =>
                    setStudent({
                      ...student,
                      image: e.target.value,
                    })
                  }
                />
              </td>
            </tr>
          </tbody>
        </table>

        <button
          type="button"
          className="btn btn-primary me-3"
          onClick={handleAddEdit}
        >
          {id ? "Edit" : "Add"}
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate("/")}
        >
          Back
        </button>
      </div>
    </>
  );
}

export default StudentForm;
