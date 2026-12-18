import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import Products from './components/Products'
import ProductDetails from './components/ProductDetails'
import HomeProductDetails from './components/HomeProductDetails'
import { Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <>
            <h1 className="text-center">My Store</h1>
            <Outlet />
        </>
    )
}

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Products />
            },
            {
                path: '/products/:id',
                element: <ProductDetails />
            },
            {
                 path: '/home',
                element: <Home />
            },
            {
                path: '/homeProducts/:id',
                element: <HomeProductDetails />
            },
        ]
    }
])

function App() {
    return <RouterProvider router={router} />
}

export default App