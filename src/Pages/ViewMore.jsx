
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import './viewmore.css'
import { toast } from 'react-toastify';
import { formatPriceInRupees } from '../utils/currency'
const ViewMore = () => {
    let params = useParams()
    const navigate = useNavigate()
    let productId = params.id
    // alert(productId);

    const locationObj = useLocation()
    let bool = locationObj.pathname.startsWith(`/adminportal`)

    
    let [onePrdouct,setOneProduct] = useState({})
    let fetchSingleProduct = async () => {
      let singleData = await axios.get(`http://localhost:4000/products/${productId}`)
      setOneProduct(singleData.data)
    }

    useEffect(()=>{
      fetchSingleProduct()
    },[])
    let {id,title,price,currency,description,category,image,rating} = onePrdouct
      
    let handleDelete = async () => {
      let bool = window.confirm(`Do want to delete this product`)
      if(bool){
        await axios.delete(`http://localhost:4000/products/${productId}`)
        toast.info('Product is Deleted')
        navigate(`/adminportal/products`)
      }else{
        toast.warn(`Product is Not Deleted`)
      }

    }

    let handleClose = () =>{
      if(bool){
        navigate(`/adminportal/products`)
      }else{
        navigate(`/usersportal/products`)
      }

    }

    let handleAddToCart = async () => {
      try{
        await axios.post(`http://localhost:4000/carts`,{productId:id,title,price,currency:currency || 'USD',image,quantity:1,})
        toast.success(`${title}added to cart`)
      }catch{
        toast.error(`Could not add product to cart`)
      }

    }
  return (
    <>
    <div className='viewmore'>

      <div className="card">
        <div className="close">
          <button type="button" onClick={handleClose} aria-label="Close product details">
            ❌

          </button>
        </div>
        <div className="left">
          <div className="category">{category}</div>
          <div className="image">
            <img src={image} alt=''></img>
          </div>
        </div>

        <div className="right">
          <div className="title">{title}</div>
          <div className="desc">{description}</div>
          <div className="box">
            <div className="rating">
              <div className="rate">{rating?.rate}</div>
              <div className="count">{rating?.count}</div>
            </div>
          </div>
          <div className="price">{formatPriceInRupees(price, currency)}</div>
          {bool ? 
          <button className="cart-btn" onClick={handleDelete}>Delete</button> : 
          <button className="cart-btn" onClick={handleAddToCart}>Add to cart</button>}
        </div>
      </div>
      

    </div>
    </>
  )
}

export default ViewMore
