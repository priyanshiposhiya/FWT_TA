function StudentDemo() {
  const students = [
    {
      name: "Priyanshi",
      branch: "B.Tech",
      enrollment: 24010101223,
      city: "Dhoraji",
      spi: 9.4,
    },
    {
      name: "Dhruvi",
      branch: "IT",
      enrollment: 24010101208,
      city: "Jetpur",
      spi: 8.6,
    },
    {
      name: "Diya",
      branch: "BBA",
      enrollment: 24010101115,
      city: "Rajkot",
      spi: 9.0,
    },
    {
      name: "Pari",
      branch: "BCA",
      enrollment: 24010101201,
      city: "Dhoraji",
      spi: 8.7,
    },
    {
      name: "Khushi",
      branch: "B.Com",
      enrollment: 24010101185,
      city: "Ahmdabad",
      spi: 8.9,
    },
  ];
  return (
    <>
    <h2 className='text-center mt-3'>Display Student Data</h2>
    <table className="table table-striped mt-3" style={{ textAlign: "center" }}>
      <thead>
        <th>Name</th>
        <th>Branch</th>
        <th>Enrollment</th>
        <th>City</th>
        <th>SPI</th>
      </thead>
      <tbody>
        {students.length > 0 ? (
          students.map((stu) => {
            return (
              <tr>
                <td>{stu.name}</td>
                <td>{stu.branch}</td>
                <td>{stu.enrollment}</td>
                <td>{stu.city}</td>
                <td>{stu.spi}</td>
              </tr>
            );
          })
        ) : (
          <h1>Data not found</h1>
        )}
      </tbody>
    </table>
    </>
  );
}

export default StudentDemo ;
