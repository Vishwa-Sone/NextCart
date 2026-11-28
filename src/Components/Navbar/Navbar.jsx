import { useLocation } from 'react-router-dom';
import AdminNavbar from '../Admin/AdminNavbar';
import UsersNavbar from '../Users/UsersNavbar';
import nextCartLogo from '../../assets/Images/NextCart Speed Cart Logo.png';

const Navbar = () => {
  const location = useLocation()
  let path = location.pathname
  let bool = path.startsWith(`/adminportal`)
  return (
    <>
      <div className='navbar'>
        <div className="portal-brand" aria-label={bool ? "Admin Portal" : "NextCart"}>
          <img className="portal-brand-logo" src={nextCartLogo} alt="NextCart" />
          {bool && (
            <span className="portal-brand-copy">
              <strong>Admin Portal</strong>
              <small>Management workspace</small>
            </span>
          )}
        </div>
        <>
         {bool ? <AdminNavbar/> : <UsersNavbar/> }
        </>


      </div>
    </>
  )
}

export default Navbar