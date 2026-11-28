import { useNavigate } from 'react-router-dom'
import './AddUser.css'
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddUser = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    
    firstname: "",
    lastname: "",
    contact: "",
    email: "",
    password: "",
    dateofbirth: "",
    place: "",
  })
  const [confirmPassword, setConfirmPassword] = useState("")

  const handleInput = (e) => {
    let key = e.target.name
    let val = e.target.value
    setFormData((currentData) => ({
      ...currentData,
      [key]: val,
    }))
  }

  let handleSubmit = (e) => {
    e.preventDefault()

    if (formData.password !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    console.log(formData);

    try{
        axios.post(`http://localhost:4000/users`,formData)
        toast.success(`User is registerd`)
        navigate(`/adminportal/users`)

        setFormData({
            firstname: "",
            lastname: "",
            contact: "",
            email: "",
            password: "",
            dateofbirth: "",
            place: "",

        });
        setConfirmPassword("")

    }catch(error){
        toast.error(`Network issue ${error}`)

    }finally{
        console.log(`Done!`);
    }

  }


  return (
     <main className="add-users">
        <div className="add-users-header">
          <div>
            <p className="add-users-eyebrow">Account management</p>
            <h1>Add a user</h1>
            <p className="add-users-intro">
              Create an account and add the user's contact details to your workspace.
            </p>
          </div>
          <button
            className="add-users-close"
            type="button"
            aria-label="Close and return to users"
            onClick={() => navigate('/adminportal/users')}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        
        <div className="add-users-form">
            <form onSubmit={handleSubmit}>
                <label htmlFor="first-name">
                    First Name
                    <input id="first-name" name="firstname" type='text' placeholder='Enter First Name' value={formData.firstname} onChange={handleInput} required></input>
                </label>

                <label htmlFor="surname">
                    Surname
                    <input id="surname" name="lastname" type='text' placeholder='Enter Surname' value={formData.lastname} onChange={handleInput} required></input>
                </label>

                <label htmlFor="contact-number">
                    Contact Number
                    <input id="contact-number" name="contact" type='tel' placeholder='Enter Contact Number'
                    pattern="[6-9][0-9]{9}" value={formData.contact} onChange={handleInput} required></input>
                </label>

                <label htmlFor="email-address">
                    Email Address
                    <input id="email-address" name="email" type='email' placeholder='Enter Email' value={formData.email} onChange={handleInput} required></input>
                </label>

                <label htmlFor="password">
                    Password
                    <input id="password" name="password" type='password' placeholder='Enter Password' value={formData.password} onChange={handleInput} required></input>
                </label>

                <label htmlFor="confirm-password">
                    Confirm Password
                    <input id="confirm-password" type='password' placeholder='Confirm Password' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required></input>
                </label>

                <label htmlFor="date-of-birth">
                    Date of Birth
                    <input id="date-of-birth" name="dateofbirth" type='date' value={formData.dateofbirth} onChange={handleInput} required></input>
                </label>

                <label htmlFor="place">
                    Place
                    <input id="place" name="place" type='text' placeholder='Enter Place' value={formData.place} onChange={handleInput} required></input>
                </label>

                <button type="submit">
                    Add user <span aria-hidden="true">→</span>
                </button>
            </form>
        </div>
     </main>
  )
}

export default AddUser