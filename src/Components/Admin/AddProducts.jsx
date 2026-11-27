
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
    }catch (error){
      toast.error(`Network error`)

    }finally{
      console.log(`Done...!!`);
    }
  }

    
  return (
    <>
      <div className='add-products'>
        <div className="head">
          <h1>Add Products</h1>
          <div className="close">
            <button onClick={()=>navigate(`/adminportal/products`)}>
              ❌
            </button>
          </div>
        </div>

        <div className="formbox">
          <form onSubmit={handleSubmit}>
            <label>
              title:
              <input type='text' placeholder='Enter the title' onChange={handleInput}
              name="title"
              value={formData.title}
              required></input>
            </label>

            <label>
              price:
              <input type='text' placeholder='Enter the price'onChange={handleInput} 
              name="price"
              value={formData.price}
              required></input>
            </label>

            <label>
              description:
              <textarea type='text' placeholder='Enter the description' onChange={handleInput}
              name="description"
              value={formData.description}
              required></textarea>
            </label>

            <label>
              category:
              <select name="category" onChange={handleInput} value={formData.category} required>
                <option value="">--Select Category--</option>
                <option value="men's clothing">MENS</option>
                <option value="jewelery">JEWELERY</option>
                <option value="electronics">ELECTRONICS</option>
                <option value="women's clothing">WOMEN's CLOTHING</option>
                

              </select>
            </label>

            <label>
              image:
              <input type='text' placeholder='Enter image URL' onChange={handleInput}
              name="image"
              value={formData.image}
              required></input>
            </label>

            <label>
              rating:
              <input type='text' placeholder='Enter the rating' onChange={handleInput} 
              name="rate"
              value={formData.rating.rate}
              required/>
            </label>

            <label>
              Enter Count:
              <input type='text' placeholder='Enter the count' onChange={handleInput}
              name="count"
              value={formData.rating.count}
              required></input>
            </label>

            <button type="submit" className="add-btn">
              Add Product
            </button>

          </form>
        </div>
      </div>
    </>
  )
}

export default AddProducts
