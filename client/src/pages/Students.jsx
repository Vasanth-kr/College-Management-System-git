import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import API from "../services/api";

function Students() {
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 5;

  const [formData, setFormData] = useState({
    name: "",
    rollNo: "",
    department: "",
    year: "",
    email: "",
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/students", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStudents(res.data.data);
      setCurrentPage(1);
    } catch (error) {
      console.log("Error fetching students:", error);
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
        await API.put(`/students/${editId}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Student Updated Successfully");
      } else {
        await API.post("/students", formData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Student Added Successfully");
      }

      setFormData({
        name: "",
        rollNo: "",
        department: "",
        year: "",
        email: "",
      });

      setEditId(null);
      setShowForm(false);
      fetchStudents();
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Operation Failed");
    }
  };

  const handleEdit = (student) => {
    setEditId(student._id);

    setFormData({
      name: student.name,
      rollNo: student.rollNo,
      department: student.department,
      year: student.year,
      email: student.email,
    });

    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/students/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Student Deleted Successfully");
      fetchStudents();
    } catch (error) {
      console.log(error);
      alert("Failed to delete student");
    }
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(search.toLowerCase()) ||
      student.department.toLowerCase().includes(search.toLowerCase()),
  );

  const indexOfLastStudent = currentPage * studentsPerPage;

  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;

  const currentStudents = filteredStudents.slice(
    indexOfFirstStudent,
    indexOfLastStudent,
  );

  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Students</h1>

        <button
          onClick={() => {
            setShowForm(!showForm);

            if (showForm) {
              setEditId(null);
              setFormData({
                name: "",
                rollNo: "",
                department: "",
                year: "",
                email: "",
              });
            }
          }}
          className="w-full md:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {showForm ? "Close Form" : "+ Add Student"}
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by Name, Roll No or Department..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full md:max-w-md border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 md:p-6 rounded-lg shadow mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={formData.name}
              onChange={handleChange}
              className="border p-3 rounded w-full"
              required
            />

            <input
              type="text"
              name="rollNo"
              placeholder="Roll Number"
              value={formData.rollNo}
              onChange={handleChange}
              className="border p-3 rounded w-full"
              required
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              value={formData.department}
              onChange={handleChange}
              className="border p-3 rounded w-full"
              required
            />

            <input
              type="number"
              name="year"
              placeholder="Year"
              value={formData.year}
              onChange={handleChange}
              className="border p-3 rounded w-full"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="border p-3 rounded w-full md:col-span-2"
              required
            />
          </div>

          <button
            type="submit"
            className="mt-5 w-full md:w-auto bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
          >
            {editId ? "Update Student" : "Save Student"}
          </button>
        </form>
      )}

      <div className="bg-white rounded-lg shadow">
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Roll No</th>
                <th className="p-4 text-left">Department</th>
                <th className="p-4 text-left">Year</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentStudents.length > 0 ? (
                currentStudents.map((student) => (
                  <tr key={student._id} className="border-b hover:bg-gray-50">
                    <td className="p-4">{student.name}</td>
                    <td className="p-4">{student.rollNo}</td>
                    <td className="p-4">{student.department}</td>
                    <td className="p-4">{student.year}</td>
                    <td className="p-4">{student.email}</td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(student)}
                          className="bg-yellow-500 text-white px-3 py-1 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(student._id)}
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
                    No Students Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden p-4 space-y-4">
          {currentStudents.length > 0 ? (
            currentStudents.map((student) => (
              <div
                key={student._id}
                className="border rounded-lg p-4 shadow-sm bg-white"
              >
                <p>
                  <span className="font-semibold">Name:</span> {student.name}
                </p>

                <p>
                  <span className="font-semibold">Roll No:</span>{" "}
                  {student.rollNo}
                </p>

                <p>
                  <span className="font-semibold">Department:</span>{" "}
                  {student.department}
                </p>

                <p>
                  <span className="font-semibold">Year:</span> {student.year}
                </p>

                <p className="break-all">
                  <span className="font-semibold">Email:</span> {student.email}
                </p>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleEdit(student)}
                    className="flex-1 bg-yellow-500 text-white py-2 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(student._id)}
                    className="flex-1 bg-red-600 text-white py-2 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 py-6">No Students Found</p>
          )}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="w-full sm:w-auto px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Previous
        </button>

        <span className="font-semibold">
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="w-full sm:w-auto px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </DashboardLayout>
  );
}

export default Students;
