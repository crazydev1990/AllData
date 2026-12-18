
import './App.css'
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Navigate
} from 'react-router-dom'

import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'

import Header from './common/Header'
import Footer from './common/Footer'

import Login from './auth/Login'
import Register from './auth/Register'

// Common Layout
const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

// Protected Routes
const ProtectedRoute = () => {
  const isAuth = localStorage.getItem('isLoggedIn') === 'true'
  return isAuth ? <Outlet /> : <Navigate to="/login" replace />
}

// Public Routes
const PublicRoutes = () => {
  const isAuth = localStorage.getItem('isLoggedIn') === 'true'
  return isAuth ? <Navigate to="/" replace /> : <Outlet />
}

// Router
const router = createBrowserRouter([
  {
    element: <PublicRoutes />,
    children: [
      {
        path: '/login',
        element: <Login />
      },
      {
        path: '/register',
        element: <Register />
      }
    ]
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <Layout />,
        children: [
          {
            path: '/',
            element: <Home />
          },
          {
            path: '/about',
            element: <About />
          },
          {
            path: '/contact',
            element: <Contact />
          }
        ]
      }
    ]
  },

  // Unknown URL
  {
    path: '*',
    element: <Navigate to="/" replace />
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App
