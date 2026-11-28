import axios from 'axios';
import { useEffect, useState } from 'react'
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
                <div>
                    <p className="users-eyebrow">Administration</p>
                    <h1>User accounts</h1>
                    <p className="users-intro">Manage account details and access from one place.</p>
                </div>
                <button className="users-add-button" type="button" onClick={()=>navigate('/adminportal/addusers')}>
                    <span aria-hidden="true">+</span> Add user
                </button>
            </div>
            <div className="display-user">
                <table aria-label="User accounts">
                    <thead>
                        <tr>
                            <th>User Name </th>
                            <th>Contact </th>
                            <th>Email </th>
                            <th>Password</th>
                            <th>Place </th>
                            <th>Date of Birth </th>
                            <th>Age </th>
                            <th>Actions</th>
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
                                <tr key={id || index}>
                                    <td>{firstname} {lastname}</td>
                                    <td>{contact}</td>
                                    <td>{email}</td>
                                    <td onClick={()=>alert(password)}>
                                        <b>*****</b>
                                    </td>
                                    <td>{place}</td>
                                    <td>{dateofbirth}</td>
                                    <td>{new Date().getFullYear() - dateofbirth.slice(0, 4)} Years</td>
                                    <td className="users-action-cell">
                                        <button
                                            className="users-delete-button"
                                            type="button"
                                            aria-label={`Delete ${firstname}'s account`}
                                            onClick={() => handledelete(id, firstname)}
                                        >
                                            <DeleteIcon className='dlt' />
                                        </button>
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