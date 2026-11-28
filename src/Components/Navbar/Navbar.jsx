import { NavLink, useLocation } from 'react-router-dom';
import AdminNavbar from '../Admin/AdminNavbar';
import UsersNavbar from '../Users/UsersNavbar';

const Navbar = () => {
  const location = useLocation()
  let path = location.pathname
  let bool = path.startsWith(`/adminportal`)
  return (
    <>
      <div className='navbar'>
        <div className="portal-brand" aria-label="Admin Portal">
          <span className="portal-brand-icon" aria-hidden="true">A</span>
          <span className="portal-brand-copy">
            <strong>Admin Portal</strong>
            <small>Management workspace</small>
          </span>
        </div>
        <>
         {bool ? <AdminNavbar/> : <UsersNavbar/> }
        </>


      </div>
    </>
  )
}

export default Navbar