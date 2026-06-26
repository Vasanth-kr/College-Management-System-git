import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import API from "../services/api";

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    department: "",
    email: "",
    subject: "",
  });

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/teachers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTeachers(res.data.data);
    } catch (error) {
      console.log("Error fetching teachers:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (editId) {
        await API.put(`/teachers/${editId}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Teacher Updated Successfully");
      } else {
        await API.post("/teachers", formData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Teacher Added Successfully");
      }

      setFormData({
        name: "",
        employeeId: "",
        department: "",
        email: "",
        subject: "",
      });

      setEditId(null);
      setShowForm(false);
      fetchTeachers();
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Operation Failed");
    }
  };

  const handleEdit = (teacher) => {
    setEditId(teacher._id);

    setFormData({
      name: teacher.name,
      employeeId: teacher.employeeId,
      department: teacher.department,
      email: teacher.email,
      subject: teacher.subject,
    });

    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this teacher?",
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/teachers/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Teacher Deleted Successfully");
      fetchTeachers();
    } catch (error) {
      console.log(error);
      alert("Failed to delete teacher");
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Teachers</h1>

        <button
          onClick={() => {
            setShowForm(!showForm);

            if (showForm) {
              setEditId(null);
              setFormData({
                name: "",
                employeeId: "",
                department: "",
                email: "",
                subject: "",
              });
            }
          }}
          className="w-full md:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {showForm ? "Close Form" : "+ Add Teacher"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 md:p-6 rounded-lg shadow mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Inputs same as your code */}
          </div>

          <button
            type="submit"
            className="mt-5 w-full md:w-auto bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
          >
            {editId ? "Update Teacher" : "Save Teacher"}
          </button>
        </form>
      )}

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-100">{/* Same headers */}</thead>

          <tbody>
            {teachers.length > 0 ? (
              teachers.map((teacher) => (
                <tr key={teacher._id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{teacher.name}</td>

                  <td className="p-4">{teacher.employeeId}</td>

                  <td className="p-4">{teacher.department}</td>

                  <td className="p-4">{teacher.email}</td>

                  <td className="p-4">{teacher.subject}</td>

                  <td className="p-4">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        onClick={() => handleEdit(teacher)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(teacher._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  No Teachers Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

export default Teachers;
