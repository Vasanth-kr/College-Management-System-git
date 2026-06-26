import { Link } from "react-router-dom";
import { useState } from "react";

function Sidebar() {
  const [isOpen, setIsOpen] =
    useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() =>
          setIsOpen(!isOpen)
        }
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-900 text-white p-2 rounded"
      >
        ☰
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() =>
            setIsOpen(false)
          }
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed md:static top-0 left-0 z-40
          w-64 min-h-screen bg-gray-900 text-white p-5
          transform transition-transform duration-300
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
          md:translate-x-0
        `}
      >
        <h1 className="text-2xl font-bold mb-10">
          CMS
        </h1>

        <ul className="space-y-4">
          <li>
            <Link
              to="/dashboard"
              onClick={() =>
                setIsOpen(false)
              }
              className="block p-2 rounded hover:bg-gray-700"
            >
              📊 Dashboard
            </Link>
          </li>

          <li>
            <Link
              to="/students"
              onClick={() =>
                setIsOpen(false)
              }
              className="block p-2 rounded hover:bg-gray-700"
            >
              👨‍🎓 Students
            </Link>
          </li>

          <li>
            <Link
              to="/teachers"
              onClick={() =>
                setIsOpen(false)
              }
              className="block p-2 rounded hover:bg-gray-700"
            >
              👨‍🏫 Teachers
            </Link>
          </li>

          <li>
            <Link
              to="/departments"
              onClick={() =>
                setIsOpen(false)
              }
              className="block p-2 rounded hover:bg-gray-700"
            >
              🏢 Departments
            </Link>
          </li>

          <li>
            <Link
              to="/attendance"
              onClick={() =>
                setIsOpen(false)
              }
              className="block p-2 rounded hover:bg-gray-700"
            >
              📅 Attendance
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Sidebar;