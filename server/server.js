const express = require("express");
const dotenv = require("dotenv");
const dns = require("dns");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes")
const teacherRoutes = require("./routes/teacherRoutes")
const departmentRoutes = require("./routes/departmentRoutes");
const authRoutes = require("./routes/authRoutes");
const cors = require("cors")
const attendanceRoutes = require("./routes/attendanceRoutes")


dns.setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

connectDB();

const app = express();

app.use(cors())

app.use(express.json());

app.use("/api/students",studentRoutes)
app.use("/api/teachers",teacherRoutes)
app.use("/api/departments", departmentRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/attendance",attendanceRoutes)

app.get("/", (req, res) => {
  res.send("College Management System API");
});

app.listen(process.env.PORT || 5000, () => {
  console.log("Server running on port 5000");
});