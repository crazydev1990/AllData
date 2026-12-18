
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { getProducts } from '../reducer/productSlice'

const ProductDetails = () => {

    const { id } = useParams()

    const dispatch = useDispatch()

    const data = useSelector((state) => state.products?.data || [])

    useEffect(() => {
        if (data.length === 0) {
            dispatch(getProducts())
        }
    }, [dispatch, data.length])

    const item = data.find((product) => product.id === Number(id))

    if (data.length === 0) {
        return <h3>Loading...</h3>
    }

    if (!item) {
        return <h3>Product Not Found</h3>
    }

    return (
        <div className="container mt-4">

            <div className="card p-4">

                <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '250px', height: '250px', objectFit: 'contain' }}
                />

                <h2>{item.title}</h2>

                <h4>Price: ${item.price}</h4>

                <p><b>Description:</b> {item.description}</p>

                <p><b>Category:</b> {item.category}</p>

                <p><b>Rating:</b> {item.rating?.rate}</p>

                <p><b>Reviews:</b> {item.rating?.count}</p>

                <Link to="/" className="btn btn-primary">
                    Back to Products
                </Link>

            </div>

        </div>
    )
}

export default ProductDetails
