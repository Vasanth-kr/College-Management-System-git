import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/login"
import Register from "../pages/Register"
import Dashboard from "../pages/Dashboard"
import Students from "../pages/Students"
import Teachers from "../pages/Teachers"
import Departments from "../pages/Departments"
import ProtectedRoute from "../components/ProtectedRoute";
import Attendance from "../pages/Attendance"

function AppRoutes(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />}></Route>
                <Route path="register" element={<Register />}></Route>
                <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}></Route>
                <Route path="students" element={<ProtectedRoute><Students /></ProtectedRoute>}></Route>
                <Route path="teachers" element={<ProtectedRoute><Teachers /></ProtectedRoute>}></Route>
                <Route path="departments" element={<ProtectedRoute><Departments /></ProtectedRoute>}></Route>
                <Route path="/attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>}></Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes