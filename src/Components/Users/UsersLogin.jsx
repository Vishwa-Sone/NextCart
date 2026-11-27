import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const UsersLogin = () => {
  const navigate =  useNavigate()
  let [userData ,setuserData ] = useState([])
  const fetchApi =  async () => { 
    try { 
      let fetchAPI = await axios.get(`http://localhost:4000/users`)
      setuserData(fetchAPI.data)
    }catch(error){
      toast.error(`Failed To Fetch:${error}` )

    }
  };


  useEffect(()=>{
    fetchApi()

  },[])

  //todo : collect email & passsword
  let allUserEmail = userData.map(elem => elem.email)
  let allUserPassword = userData.map(elem => elem.password)

  //todo: collect input values from the input field
  let [formData,setFormData]=useState({email : "" ,password : ""})
  let handleInput = (e) => {
    setFormData({
      ...formData,
      [e.target.name] : e.target.value
    })
  }
  

  let handleSubmit = (e) => {
    e.preventDefault()
    let {email,password} = formData

    //todo : check the email & password is present or not in database & target index value
    let emailIndex = allUserEmail.indexOf(email)

    if(emailIndex !== -1){
      //todo : target object based on email Index & collect password
      let userPassword = userData[emailIndex].password;
      if (password === userPassword){
        toast.success("Login Success")
        navigate(`/usersportal`)
        setFormData({email:"",password:""})
    
      }else{
        toast.error('Password is Invalid')
      }

    }else{
      toast.error('Invalid email Address')
    }
  }


  return (
    <>
    
        <form autoComplete="off" onSubmit={handleSubmit}>
            <input type='email' placeholder='User Email Address' autoComplete="off" onChange={handleInput} name='email' value={formData.email}></input>
            <input type='password' placeholder='Enter Password' autoComplete="off" onChange={handleInput} name='password' value={formData.password}></input>
            <button>User Login</button>
        </form>
    </>
  )
}

export default UsersLogin