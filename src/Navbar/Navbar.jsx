import React, { use, useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X, Snowflake } from "lucide-react";
import { AuthContext } from "../Context/AuthContext";

export default function Navbar() {
  const {user,logOut} =use(AuthContext)
  const [menuOpen, setMenuOpen] = useState(false);
  const handleLogOut = () => {
    logOut()
      .then(() => console.log("Logged out"))
      .catch(console.error);
  };

const links =<>
<li><NavLink to="/">Home</NavLink></li>
<li><NavLink to="/services">Services</NavLink></li>
<li><NavLink to="/profile">My Profile</NavLink></li>
</>
  return (
  <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
{links}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
     {links}
    </ul>
  </div>
<div className="navbar-end">
        {user ? (
          <button onClick={handleLogOut} className="btn">
            Sign out
          </button>
        ) : (
          <Link to="/loginRegister">
            <button className="btn">Sign in</button>
          </Link>
        )}
      </div>
</div>
  );
}
