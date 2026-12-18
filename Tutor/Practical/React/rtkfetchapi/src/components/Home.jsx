import React, { useState, useEffect } from 'react';

const Home = () => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch('https://dummyjson.com/products');
      const result = await response.json();
      setData(result.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  // Call fetchData when the component mounts
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1 align='center'>Fetch API Normal Case Without RTK</h1>
      <div className="d-flex flex-wrap gap-3 container">
        {data.map((item) => (
          <section className="card d-flex g-25" style={{ maxWidth: '320px' }} key={item.id}>
            <img src={item.thumbnail} className="card-img-top" alt={item.title} />
            <div className="card-body">
              <h4 className="card-title">{item.title}</h4>
              <p className="card-text">{item.description}</p>
              <a href={`/homeProducts/${item.id}`} className="btn btn-primary theme-primary">
                Go somewhere
              </a>
            </div>
          </section>
        ))}
      </div>
    </>
  );
};

export default Home;
