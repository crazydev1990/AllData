import React from 'react'
import { useState,useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getProducts } from '../reducer/productSlice'
const Products = () => {
    const dispatch=useDispatch()
    const data = useSelector((state) => state.products?.data || [])
    useEffect(() => {
  dispatch(getProducts()); 
}, [dispatch]);

  return (
    <>
       <h1 align='center'>Fetch API With RTK</h1>
      <div className="d-flex flex-wrap gap-3 container">
        {data.map((item) => (
          <section className="card d-flex g-25" style={{ maxWidth: '320px' }} key={item.id}>
            <img src={item.image} className="card-img-top" alt={item.title} />
            <div className="card-body">
              <h4 className="card-title">{item.title}</h4>
              <p className="card-text">{item.description}</p>
              <a href={`/products/${item.id}`} className="btn btn-primary theme-primary">
                Go somewhere
              </a>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

export default Products
