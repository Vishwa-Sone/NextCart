import { NavLink } from 'react-router-dom';
import AdminNavbar from '../Admin/AdminNavbar';

const Navbar = () => {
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
        <AdminNavbar/>

      </div>
    </>
  )
}

export default Navbar