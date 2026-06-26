import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import API from "../services/api";

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    hod: "",
    block: "",
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/departments", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setDepartments(res.data.data);
    } catch (error) {
      console.log(error);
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
        await API.put(
          `/departments/${editId}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        alert("Department Updated Successfully");
      } else {
        await API.post(
          "/departments",
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        alert("Department Added Successfully");
      }

      setFormData({
        name: "",
        hod: "",
        block: "",
      });

      setEditId(null);
      setShowForm(false);
      fetchDepartments();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Operation Failed"
      );
    }
  };

  const handleEdit = (department) => {
    setEditId(department._id);

    setFormData({
      name: department.name,
      hod: department.hod,
      block: department.block,
    });

    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this department?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/departments/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Department Deleted Successfully");
      fetchDepartments();
    } catch (error) {
      alert("Failed to delete department");
    }
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">
          Departments
        </h1>

        <button
          onClick={() => {
            setShowForm(!showForm);

            if (showForm) {
              setEditId(null);

              setFormData({
                name: "",
                hod: "",
                block: "",
              });
            }
          }}
          className="w-full md:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {showForm
            ? "Close Form"
            : "+ Add Department"}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 md:p-6 rounded-lg shadow mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Department Name"
              value={formData.name}
              onChange={handleChange}
              className="border p-3 rounded w-full"
              required
            />

            <input
              type="text"
              name="hod"
              placeholder="HOD Name"
              value={formData.hod}
              onChange={handleChange}
              className="border p-3 rounded w-full"
              required
            />

            <input
              type="text"
              name="block"
              placeholder="Block"
              value={formData.block}
              onChange={handleChange}
              className="border p-3 rounded w-full md:col-span-2"
              required
            />
          </div>

          <button
            type="submit"
            className="mt-5 w-full md:w-auto bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
          >
            {editId
              ? "Update Department"
              : "Save Department"}
          </button>
        </form>
      )}

      {/* Mobile Cards */}
      <div className="block md:hidden space-y-4">
        {departments.map((department) => (
          <div
            key={department._id}
            className="bg-white p-4 rounded-lg shadow"
          >
            <p>
              <strong>Name:</strong>{" "}
              {department.name}
            </p>

            <p>
              <strong>HOD:</strong>{" "}
              {department.hod}
            </p>

            <p>
              <strong>Block:</strong>{" "}
              {department.block}
            </p>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() =>
                  handleEdit(department)
                }
                className="flex-1 bg-yellow-500 text-white py-2 rounded"
              >
                Edit
              </button>

              <button
                onClick={() =>
                  handleDelete(department._id)
                }
                className="flex-1 bg-red-600 text-white py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">
                Department Name
              </th>
              <th className="p-4 text-left">
                HOD
              </th>
              <th className="p-4 text-left">
                Block
              </th>
              <th className="p-4 text-left">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {departments.length > 0 ? (
              departments.map((department) => (
                <tr
                  key={department._id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-4">
                    {department.name}
                  </td>

                  <td className="p-4">
                    {department.hod}
                  </td>

                  <td className="p-4">
                    {department.block}
                  </td>

                  <td className="p-4 flex gap-2">
                    <button
                      onClick={() =>
                        handleEdit(department)
                      }
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(
                          department._id
                        )
                      }
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="p-6 text-center text-gray-500"
                >
                  No Departments Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

export default Departments;
