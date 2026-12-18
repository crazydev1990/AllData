import './App.css'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Login from './auth/Login'
import Register from './auth/Register'
import Header from './common/Header'
import Footer from './common/Footer'
import { createBrowserRouter,Outlet,RouterProvider } from 'react-router-dom'

const Layout=()=>{
  return(
    <>
     <Header/>
     <Outlet/>
     <Footer/>
    </>
  )
  
}
function App() {
 const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children:[
      {
        path: '/home',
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
  },
  {
    path: '/',
    index: true,
    element: <Login />
  },
  {
    path: '/register',
    element: <Register />
  }
 ])

  return (
    <>
    <RouterProvider router={router}/>
    {/* <Home/> */}
    {/* <About/> */}
    {/* <Contact/> */}
    {/* <Login/> */}
    {/* <Register/> */}
    </>
  )
}

export default App
