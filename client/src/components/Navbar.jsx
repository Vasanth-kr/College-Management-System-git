import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="bg-white shadow px-4 py-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
      <h1 className="text-lg md:text-2xl font-bold text-center md:text-left">
        College Management System
      </h1>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <span className="text-sm md:text-base text-center">
          Welcome, {user?.name}
        </span>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded w-full sm:w-auto"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;