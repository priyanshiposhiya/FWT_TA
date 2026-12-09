import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function StudentList() {
  const apiUrl = "https://6881bbfa66a7eb81224bb260.mockapi.io/Student";
  const navigate = useNavigate();

  const [studentList, setStudentList] = useState([]);

  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((res) => setStudentList(res));
  }, []);

  return (
    <>
      <div style={{ textAlign: "center" }}>
        <h1 className="h1 mt-2">Student Data</h1>

        <button className="btn btn-primary" onClick={() => navigate("/add")}>
          Add
        </button>

      </div>

      <table
        className="table table-striped mt-3"
        style={{ textAlign: "center" }}
      >
        <thead>
          <tr>
            <th>Sr No.</th>
            <th>Name</th>
            <th>Email</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {studentList.map((stu , index) => {
            return (
              <tr key={stu.id}>
                <td>{index + 1}</td>

                <td>{stu.name}</td>

                <td>{stu.email}</td>

                <td>
                  <img
                    src={stu.image}
                    alt={stu.name}
                    style={{
                      height: "100px",
                      width: "100px",
                    }}
                  />
                </td>

                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate("/detail/" + stu.id)}
                  >
                    Details
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

export default StudentList;
