import React from "react";
import { createBrowserRouter, RouterProvider, Outlet, Link } from "react-router-dom";
import ListAll from "./pages/ListAll";
import AddNew from "./components/AddNew";
import Edit from "./components/Edit";

// 1. Layout Component (App.jsx ni andar j)
const Layout = () => {
  return (
    <div>
      {/* Common Header / Navbar */}
      <nav style={{ padding: "15px", backgroundColor: "#333", color: "#fff" }}>
        <Link to="/list" style={{ color: "#fff", marginRight: "15px", textDecoration: "none" }}>
          Employee List
        </Link>
        <Link to="/add" style={{ color: "#fff", textDecoration: "none" }}>
          + Add New Employee
        </Link>
      </nav>

      {/* Child Routes ahiya render thase */}
      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
};

// 2. Router Setup
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true, // Default "/" par EmployeeList khulse
        element: <ListAll />,
      },
      {
        path: "/add", // "/add" par AddNew khulse
        element: <AddNew />,
      },
      {
        path: "/list", // "/add" par AddNew khulse
        element: <ListAll />,
      },
      {
        path: "/edit/:id", // "/add" par AddNew khulse
        element: <Edit/>,
      },
    ],
  },
]);

// 3. Main App Component
function App() {
  return <RouterProvider router={router} />;
}

export default App;
