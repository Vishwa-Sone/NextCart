import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { formatPriceInRupees } from '../utils/currency'

const Products = () => {
  let [products,setProducts] = useState([])
  let fetchApi = async () => {
    let apidata = await axios.get(`http://localhost:4000/products`)
    setProducts(apidata.data)
  };

  useEffect(()=>{
    fetchApi()

  },[]);

  
  const navigate = useNavigate()
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/adminportal')
  let handleViewmorebtn = (id) => {
    navigate(`${isAdmin ? '/adminportal' : '/usersportal'}/viewmore/${id}`)
    
  }

  return (
    <>
     <main className='products'>
      <header className="head">
        <div>
          <p className="products-eyebrow">The NextCart collection</p>
          <h1>Find your next favorite.</h1>
        </div>
        {isAdmin && (
          <button type="button" onClick={()=>navigate('/adminportal/addproducts')}>
            <span aria-hidden="true">+</span> Add product
          </button>
        )}
      </header>

      <section className='container' aria-label="Product collection">
        {products.map((elem)=>{
          let {id,title,category,price,currency,rating,image} = elem;
          return(
            <article className='card' key={id}>
              <button
                className="products-image"
                type="button"
                onClick={()=>handleViewmorebtn(id)}
                aria-label={`View ${title}`}
              >
                <img src={image} alt={title} loading="lazy" />
              </button>
              <div className='category'>{category}</div>
              <h2 className="title">{title}</h2>
              <div className='box'>
                <div className='rating' aria-label={`${rating?.rate} out of 5 stars`}>
                  ★ <strong>{rating?.rate}</strong>
                </div>
                <div className='rating'>{rating?.count} reviews</div>
              </div>
              <div className='price'>{formatPriceInRupees(price, currency)}</div>
              <div className="btn">
                <button type='button' onClick={()=>handleViewmorebtn(id)}>
                  View more <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          )
        })}
      </section>
     </main>
    </>
  )
}

export default Products


