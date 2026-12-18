import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";
import TaskDetails from "./pages/TaskDetails";
import Register from "./components/Register";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,

    children: [
      // HOME
      {
        index: true,
        element: (
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        )
      },

      // ADD TASK
      {
        path: "add",
        element: (
          <ProtectedRoute>
            <AddTask />
          </ProtectedRoute>
        )
      },

      // EDIT TASK
      {
        path: "edit/:id",
        element: (
          <ProtectedRoute>
            <EditTask />
          </ProtectedRoute>
        )
      },

      // TASK DETAILS
      {
        path: "task/:id",
        element: (
          <ProtectedRoute>
            <TaskDetails />
          </ProtectedRoute>
        )
      },

      // REGISTER
      {
        path: "register",
        element: (
          <PublicRoute>
            <Register />
          </PublicRoute>
        )
      },

      // LOGIN
      {
        path: "login",
        element: (
          <PublicRoute>
            <Login />
          </PublicRoute>
        )
      }
    ]
  }
]);

export default router;
