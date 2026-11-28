
import { useNavigate } from 'react-router-dom';
import './AddProducts.css'
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddProducts = () => {
   const navigate = useNavigate()

   let [formData,setFormData] = useState({
      title:"",
      price : "",
      description : "",
      category : "",
      image : "",
      rating: {
        rate : "",
        count : ""
      }
   })



  const handleInput = (e) => {
  let key = e.target.name
  let value = e.target.value

  if (key === 'rate' || key === 'count') {
    setFormData(  {
      ...formData,
      rating: { 
        ...formData.rating, 
        [key]: value }
    });
  } else {
    setFormData( { 
      ...formData, 
      [key]: value });
  }
};





   let handleSubmit = async(e) => {
    e.preventDefault()
    try{
        let finalObjects = {
        ...formData,
        currency: 'INR',
        price : Number(formData.price),
        rating : {
          rate : Number(formData.rating.rate),
          count : Number(formData.rating.count)

      }
    }
    await axios.post(`http://localhost:4000/products`,finalObjects)
    toast.success(`Product is added`)
    setFormData({
      title:"",
      price : "",
      description : "",
      category : "",
      image : "",
      rating: {
        rate : "",
        count : ""
      }
      
    })
    navigate(`/adminportal/products`)
    }catch {
      toast.error('Could not add product. Please try again.')
    }
  }

    
  return (
      <main className='add-products'>
        <div className="head">
          <div>
            <p className="add-products-eyebrow">Manage your collection</p>
            <h1>Add a product</h1>
            <p className="add-products-intro">
              Share the details and give your next favorite a place in the collection.
            </p>
          </div>
          <button
            className="add-products-close"
            type="button"
            onClick={()=>navigate('/adminportal/products')}
            aria-label="Close and return to products"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="formbox">
          <form onSubmit={handleSubmit}>
            <label htmlFor="product-title">
              Product name
              <input type='text' placeholder='Enter the title' onChange={handleInput}
              id="product-title"
              name="title"
              value={formData.title}
              required></input>
            </label>

            <label htmlFor="product-price">
              Price (₹)
              <input type='number' min="0" step="0.01" placeholder='0.00' onChange={handleInput}
              id="product-price"
              name="price"
              value={formData.price}
              required></input>
            </label>

            <label className="add-products-wide" htmlFor="product-description">
              Description
              <textarea placeholder='Describe what makes this product special' onChange={handleInput}
              id="product-description"
              name="description"
              value={formData.description}
              required></textarea>
            </label>

            <label htmlFor="product-category">
              Category
              <select id="product-category" name="category" onChange={handleInput} value={formData.category} required>
                <option value="">Choose a category</option>
                <option value="men's clothing">Men's clothing</option>
                <option value="jewelery">Jewelry</option>
                <option value="electronics">Electronics</option>
                <option value="women's clothing">Women's clothing</option>
                

              </select>
            </label>

            <label className="add-products-wide" htmlFor="product-image">
              Image URL
              <input type='url' placeholder='https://example.com/image.jpg' onChange={handleInput}
              id="product-image"
              name="image"
              value={formData.image}
              required></input>
            </label>

            <label htmlFor="product-rating">
              Customer rating
              <input type='number' min="0" max="5" step="0.1" placeholder='0.0' onChange={handleInput}
              id="product-rating"
              name="rate"
              value={formData.rating.rate}
              required/>
            </label>

            <label htmlFor="product-rating-count">
              Number of reviews
              <input type='number' min="0" step="1" placeholder='0' onChange={handleInput}
              id="product-rating-count"
              name="count"
              value={formData.rating.count}
              required></input>
            </label>

            <button type="submit" className="add-btn add-products-wide">
              Add product <span aria-hidden="true">→</span>
            </button>

          </form>
        </div>
      </main>
  )
}

export default AddProducts
