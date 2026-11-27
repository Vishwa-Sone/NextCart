import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import './Users.css'
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';


const Users = () => {
    const navigate = useNavigate()
    let [users,setUsers] = useState([]);

    let fetchDataApi = async () => {
        let userApi = await axios.get(`http://localhost:4000/users`)
        setUsers(userApi.data)
    } 

    useEffect(()=>{
        fetchDataApi();


    },[])

    console.log(users);

    let handledelete = async (userId, fnm) => {
        let bool = window.confirm(`Do you want to delete ${fnm}'s data `)
        if (!bool) {
            toast.info(`User's data is not deleted`)
            return
        }

        try {
            await axios.delete(`http://localhost:4000/users/${userId}`)
            setUsers((currentUsers) => currentUsers.filter((user) => user.id !== userId))
            toast.success(`${fnm} Data is deleted`)
        } catch (error) {
            toast.error(`Could not delete ${fnm}'s data: ${error.message}`)
        }
    }


  return (
    <>
        <div className='users'>
            <div className="head">
                <h1>User</h1>
                <button type="button" onClick={()=>navigate('/adminportal/addusers')}>
                    Add users
                </button>
            </div>
            <div className="display-user">
                <table>
                    <thead>
                        <tr>
                            <th>User Name </th>
                            <th>Contact </th>
                            <th>Email </th>
                            <th>Password</th>
                            <th>Place </th>
                            <th>Date of Birth </th>
                            <th>Age </th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length === 0 ? (
                            <tr>
                                <td className="empty-users" colSpan={8}>No users found</td>
                            </tr>
                        ) : users.map((elem, index) => {
                            let { id, firstname, lastname, contact, email,password, place, dateofbirth } = elem
                            return (
                                <tr key={index}>
                                    <td>{firstname} {lastname}</td>
                                    <td>{contact}</td>
                                    <td>{email}</td>
                                    <td onClick={()=>alert(password)}>
                                        <b>*****</b>
                                    </td>
                                    <td>{place}</td>
                                    <td>{dateofbirth}</td>
                                    <td>{new Date().getFullYear() - dateofbirth.slice(0, 4)} Years</td>
                                    <td>
                                        <DeleteIcon className='dlt' onClick={() => handledelete(id, firstname)} />
                                    </td>

                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>

    </>




  )
}

export default Users