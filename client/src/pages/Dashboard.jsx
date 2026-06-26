import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import API from "../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    departments: 0,
  });

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const [students, teachers, departments] =
        await Promise.all([
          API.get("/students", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          API.get("/teachers", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          API.get("/departments", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

      setStats({
        students: students.data.count,
        teachers: teachers.data.count,
        departments: departments.data.count,
      });

      const studentList = students.data.data || [];

      const departmentCount = {};

      studentList.forEach((student) => {
        const dept =
          student.department || "Unknown";

        departmentCount[dept] =
          (departmentCount[dept] || 0) + 1;
      });

      const chartArray = Object.keys(
        departmentCount
      ).map((dept) => ({
        department: dept,
        students: departmentCount[dept],
      }));

      setChartData(chartArray);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">
        Dashboard
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-blue-600 text-white p-5 md:p-6 rounded-xl shadow">
          <h2 className="text-base md:text-lg">
            Total Students
          </h2>

          <p className="text-3xl md:text-4xl font-bold mt-4">
            {stats.students}
          </p>
        </div>

        <div className="bg-green-600 text-white p-5 md:p-6 rounded-xl shadow">
          <h2 className="text-base md:text-lg">
            Total Teachers
          </h2>

          <p className="text-3xl md:text-4xl font-bold mt-4">
            {stats.teachers}
          </p>
        </div>

        <div className="bg-purple-600 text-white p-5 md:p-6 rounded-xl shadow">
          <h2 className="text-base md:text-lg">
            Total Departments
          </h2>

          <p className="text-3xl md:text-4xl font-bold mt-4">
            {stats.departments}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-4 md:p-6 rounded-xl shadow mt-6 md:mt-8 overflow-x-auto">
        <h2 className="text-xl md:text-2xl font-bold mb-6">
          Students Per Department
        </h2>

        <div className="w-full h-[300px]">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart data={chartData}>
              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis dataKey="department" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="students"
                radius={[10, 10, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;

