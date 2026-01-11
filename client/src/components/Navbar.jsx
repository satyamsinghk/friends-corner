import { useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">Friends Corner</Link>
        <div className="navbar-links">
          {user ? (
            <>
              <Link to="/profile" className="nav-link">Profile</Link>
              <Link to="/friends" className="nav-link">Friends</Link>
              <Link to="/chat" className="nav-link">Chat</Link>
              <Link to="/events" className="nav-link">Events</Link>
              <button onClick={logout} className="nav-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="nav-link">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
