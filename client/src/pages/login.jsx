import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../services/api"
import useAuth from "../hooks/useAuth"

function Login() {

  const [formData, setFormData] = useState({
    email:"",
    password:"",
  })

  const {login} = useAuth()
  const navigate = useNavigate()

  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSumbit = async (e) =>{
    e.preventDefault()

    try{
      const res = await API.post(
        "/auth/login",
        formData
      )

      login(res.data.user, res.data.token);

      alert("Login Successful!")

      navigate("/dashboard")
    } catch (error){
      console.log(error)
      console.log(error.response?.data)

      alert(
        error.response?.data?.message ||
        error.message ||
        "Login Failed"
      )
    }
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Colleage Management System
        </h1>

        <form 
        onSubmit={handleSumbit}
        className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg p-3  focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Password</label>
            <input 
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button 
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-5">
            Don't have an account?{""}
            <Link
            to="/register"
            className="text-blue-600 font-semibold">
                Register
            </Link>
        </p>
      </div>
    </div>
  );
}
export default Login;
