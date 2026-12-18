import React, { useState } from 'react';
import { createBrowserRouter, RouterProvider, Outlet, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from '../src/components/Login';
import AuthCheck from '../src/components/AuthCheck';

// Alag Pages Import
import Home from '../src/components/Home';
import About from '../src/components/About';
import Contact from '../src/components/Contact';
import Dashboard from '../src/components/Dashboard';
import Profile from '../src/components/Profile';
import ChangePassword from '../src/components/ChangePassword';

function MainLayout() {
  const [isLogin, setIsLogin] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLogin(false);
    navigate('/login');
  };

  return (
    <div>
      <AuthCheck setIsLogin={setIsLogin} />

      <header>
        <h2>My Website</h2>
        <Navbar isLogin={isLogin} handleLogout={handleLogout} />
        <hr />
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <hr />
        <p>© 2026 My Website</p>
      </footer>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      { path: '/login', element: <Login /> },
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/profile', element: <Profile /> },
      { path: '/change-password', element: <ChangePassword /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
