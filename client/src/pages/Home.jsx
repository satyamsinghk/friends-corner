import { useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="home-container">
      <div className="hero-content">
        <h1 className="hero-title">Connect with your<br/>Friends Corner</h1>
        <p className="hero-subtitle">
          The best place to share moments, plan events, and stay in touch with your social circle in real-time.
        </p>
        <div className="hero-buttons">
          {user ? (
            <Link to="/friends" className="hero-btn primary">Find Friends</Link>
          ) : (
            <>
              <Link to="/signup" className="hero-btn primary">Get Started</Link>
              <Link to="/login" className="hero-btn secondary">Login</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
