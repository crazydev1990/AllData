import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const HomeProductDetails = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);

    const fetchData = async () => {
        try {
            const response = await fetch(`https://dummyjson.com/products/${id}`);
            const result = await response.json();
            setData(result);
        } catch (error) {
            console.error('Error fetching product:', error);
        }
    };

    useEffect(() => {
        fetchData();
    }, [id]);

    if (!data) {
        return <h3>Loading...</h3>;
    }

    return (
        <div className="container mt-4">
            <div className="card p-4">
                <img
                    src={data.thumbnail}
                    alt={data.title}
                    style={{
                        width: '250px',
                        height: '250px',
                        objectFit: 'contain'
                    }}
                />
                <h2>{data.title}</h2>
                <h4>Price: ${data.price}</h4>
                <p><b>Description:</b> {data.description}</p>
                <p><b>Category:</b> {data.category}</p>
                <p><b>Brand:</b> {data.brand}</p>
                <p><b>Rating:</b> {data.rating}</p>
                <p><b>Stock:</b> {data.stock}</p>
                <Link to="/home" className="btn btn-primary">
                    Back to Products
                </Link>
            </div>
        </div>
    );
};

export default HomeProductDetails;
