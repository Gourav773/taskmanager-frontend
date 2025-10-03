// // src/components/Navbar.js
// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import "../styles.css";

// const Navbar = ({ user, logout }) => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <Link to="/" className="logo">TaskManager</Link>

//         <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
//           {user ? (
//             <>
//               <li><span className="welcome">Hi, {user.name}</span></li>
//               <li><Link to="/tasks">Tasks</Link></li>
//               <li><Link to="/create">Create Task</Link></li>
//               <li><button onClick={logout} className="logout-btn">Logout</button></li>
//             </>
//           ) : (
//             <>
//               <li><Link to="/login">Login</Link></li>
//               <li><Link to="/register">Register</Link></li>
//             </>
//           )}
//         </ul>

//         <div className={`hamburger ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
//           <span></span><span></span><span></span>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";


export default function Navbar({ user, logout }) {
  return (
    <header className="navbar">
      <div className="logo">
        <Link to="/">Task Manager</Link>
      </div>

      <nav>
        {user ? (
          <>
            <span className="welcome">Hello, {user.name}</span>
            <Link to="/">Dashboard</Link>
            <Link to="/tasks">All Tasks</Link>
            <Link to="/create">Create Task</Link>
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
