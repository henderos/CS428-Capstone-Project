import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
  const location = useLocation();
  const currentPath = location.pathname;

  // Function to determine if a link is active
  const isActive = (path) => {
    return currentPath === path ? 'active' : '';
  };

  return (
    <header>
      <div className="header-content">
        <h1>NIST CSF 2.0 Gap Assessment</h1>
        <nav className="main-nav">
          <ul>
            <li className={isActive('/')}><Link to="/">Home</Link></li>
            <li className={isActive('/govern')}><Link to="/govern">Govern</Link></li>
            <li className={isActive('/identify')}><Link to="/identify">Identify</Link></li>
            <li className={isActive('/protect')}><Link to="/protect">Protect</Link></li>
            <li className={isActive('/detect')}><Link to="/detect">Detect</Link></li>
            <li className={isActive('/respond')}><Link to="/respond">Respond</Link></li>
            <li className={isActive('/recover')}><Link to="/recover">Recover</Link></li>
            <li className={isActive('/overall')}><Link to="/overall">Overall</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
