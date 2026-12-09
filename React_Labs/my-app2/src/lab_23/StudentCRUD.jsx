import React from "react";
import { useState } from "react";
import "./StudentCRUD.css";

function StudentCRUD() {
  const [student, setStudent] = useState({
    name: "",
    rollno: "",
    division: "",
    batch: "",
    cpi: "",
  });
  const [studentList, setStudentList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleAddEdit = () => {
    if (
      !student.name ||
      !student.rollno ||
      !student.division ||
      !student.batch ||
      !student.cpi
    ) {
      alert("All fiels are required.");
    } else {
      if (editIndex == null) {
        setStudentList([...studentList, { ...student }]);
      } else {
        const updatedList = [...studentList];
        updatedList[editIndex] = student;
        setStudentList(updatedList);
        setEditIndex(null);
      }
      setStudent({ name: "", rollno: "", division: "", batch: "", cpi: "" });
    }
  };

  // const handleDelete=(idx)=>{
  //     const list1=studentList.slice(0,idx)
  //     const list2=studentList.slice(idx+1)
  //     setStudentList([...list1,...list2])
  //     setStudent({name : '',rollno : '',division : '',batch : '',cpi : ''})
  // }

  const handleDelete = (index) => {
    const newList = [...studentList];
    newList.splice(index, 1);
    setStudentList(newList);
  };

  const handleClear = () => {
    setStudent({ name: "", rollno: "", division: "", batch: "", cpi: "" });
  };

  return (
    <>
      <div class="login-container ">
        <h3 class="h3">Student Data</h3>
        <table className="form-table">
          <tr>
            <td>
              {" "}
              <label className="form-label">Name : </label>
            </td>
            <td>
              <label className="form-label">Roll No. : </label>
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
                  setStudent({ ...student, name: e.target.value })
                }
              />
            </td>
            <td>
              <input
                className="form-control"
                type="text"
                placeholder="Enter your roll no."
                value={student.rollno}
                onChange={(e) =>
                  setStudent({ ...student, rollno: e.target.value })
                }
              />
            </td>
          </tr>
          <tr>
            <td>
              <label className="form-label">Divison : </label>
            </td>
            <td>
              <label className="form-label"> Batch : </label>
            </td>
          </tr>
          <tr>
            <td>
              <input
                className="form-control"
                type="text"
                placeholder="Enter your divison"
                value={student.division}
                onChange={(e) =>
                  setStudent({ ...student, division: e.target.value })
                }
              />
            </td>
            <td>
              <input
                className="form-control"
                type="text"
                placeholder="Enter your batch"
                value={student.batch}
                onChange={(e) =>
                  setStudent({ ...student, batch: e.target.value })
                }
              />
            </td>
          </tr>
          <tr>
            <td>
              <label className="form-label">CPI : </label>
            </td>
            {/* <td></td> */}
          </tr>
          <tr>
            <td>
              <input
                className="form-control"
                type="text"
                placeholder="Enter your cpi"
                value={student.cpi}
                onChange={(e) =>
                  setStudent({ ...student, cpi: e.target.value })
                }
              />
            </td>
            {/* <td></td> */}
          </tr>
        </table>
        <button
          type="submit"
          className="btn btn-primary me-3"
          onClick={handleAddEdit}
        >
          {editIndex == null ? "Add" : "Edit"}
        </button>
        <button type="submit" className="btn btn-primary" onClick={handleClear}>
          Clear
        </button>
      </div>

      <table
        className="table table-striped mt-3"
        style={{ textAlign: "center" }}
      >
        <thead>
          <th>ID</th>
          <th>Name</th>
          <th>Roll No.</th>
          <th>Divison</th>
          <th>Batch</th>
          <th>CPI</th>
          <th>Action</th>
        </thead>
        <tbody>
          {studentList.map((student, index) => {
            return (
              <tr>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.rollno}</td>
                <td>{student.division}</td>
                <td>{student.batch}</td>
                <td>{student.cpi}</td>
                <td>
                  <button
                    type="submit"
                    className="btn btn-success me-3"
                    onClick={() => {
                      setEditIndex(index);
                      setStudent(student);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="submit"
                    className="btn btn-danger"
                    onClick={() => {
                      handleDelete(index);
                    }}
                  >
                    Delete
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

export default StudentCRUD;
