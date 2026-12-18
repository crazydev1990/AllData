
import './App.css'
import ListCard from './components/ListCard'
import Navbar from './common/Navbar'
import Moredetail from './components/Moredetail'
import ChartJs from './components/ChartJs'
import Count from './components/Count'
import ProductChart from './components/ProductChart'
import Register from './auth/Register'
import Login from './auth/Login'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

function App() {

  const router = createBrowserRouter([{
    path: '/',
    element: <Layout />,
    children: [{
      path: '/',
      element: <ListCard />
    },

      {
        path: '/moredetail',
        element: <Moredetail />
      },
      {
        path: '/login',
        element: <Login />
      },
      {
        path: '/register',
        element: <Register />
      },
      // {
      //   path: '/chart',
      //   element: <ChartJs />
      // },
      // {
      //   path: '/productchart',
      //   element: <ProductChart />
      // },
      // {
      //   path: '/count',
      //   element: <Count />
      // },
    ]
  }])

  return (
    <>
      <RouterProvider router={router} />


    </>
  )
}

export default App


// https://api.github.com/users/pankajcorextrime-design

// https://api.github.com/users