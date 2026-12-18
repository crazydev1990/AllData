import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ListAll = () => {
  const [employees, setEmployees] = useState([]);

  const navigate = useNavigate();

  const API = "http://localhost:3000/api/user";

  // Get All Employees
  const getEmployees = async () => {
    const res = await fetch(`${API}/list`);
    const data = await res.json();

    setEmployees(data);
  };

  // Load Employees
  useEffect(() => {
    getEmployees();
  }, []);

  // Delete Employee
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {
      const res = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      const result = await res.json();

      if (res.ok) 
      {
          alert(result.message);
          getEmployees();
      } 
      else 
      {
           alert(result.message);
      }
    }
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "20px auto" }}>

      <h2>Employee List</h2>

      <button onClick={() => navigate("/add")}>
        + Add Employee
      </button>

      <br /><br />

      <table border="1" cellPadding="10" width="100%">

        <thead>
          <tr>
            <th>#</th>
            <th>Photo</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Hobbies</th>
            <th>Country</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="9" align="center">
                No Employees Found
              </td>
            </tr>
          ) : (
            employees.map((emp, index) => (
              <tr key={emp._id}>

                <td>{index + 1}</td>

                <td>
                  {emp.profilePic && (
                    <img
                      src={`http://localhost:3000/uploads/${emp.profilePic}`}
                      alt={emp.firstName}
                      width="45"
                      height="45"
                      style={{
                        borderRadius: "50%",
                        objectFit: "cover",
                      }}
                    />
                  )}
                </td>

                <td>{emp.firstName} {emp.lastName}</td>
                <td>{emp.email}</td>
                <td>{emp.gender}</td>
                <td>{emp.hobbies?.join(", ")}</td>
                <td>{emp.country}</td>
                <td>{emp.address}</td>

                <td>
                  <button
                    onClick={() => navigate(`/edit/${emp._id}`)}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(emp._id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>
  );
};

export default ListAll;
