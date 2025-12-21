import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X, Snowflake } from "lucide-react";
import { AuthContext } from "../Context/AuthContext";

export default function Navbar() {
  const { user, logOut } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogOut = async () => {
    try {
      await logOut();
    } catch (err) {
      console.error(err);
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "My Profile", path: "/profile" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-sky-400 to-blue-600 rounded-xl shadow-lg">
              <Snowflake className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-sky-600 to-blue-700 bg-clip-text text-transparent">
              CozyPaws
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `font-medium transition-colors ${
                    isActive
                      ? "text-sky-600"
                      : "text-slate-600 hover:text-sky-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Auth Section (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
              <div className="relative group">
  <div className="w-9 h-9 rounded-full overflow-hidden bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center">
    {user?.photoURL ? (
      <img
        src={user.photoURL}
        alt="User avatar"
        className="w-full h-full object-cover rounded-full"
      />
    ) : (
      <span className="text-sm font-bold text-white">
        {user?.displayName?.charAt(0) || "U"}
      </span>
    )}
  </div>

  {/* Hover Tooltip */}
  <div className="absolute top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition bg-slate-800 text-white text-xs px-3 py-1 rounded-lg shadow-lg whitespace-nowrap">
    {user?.displayName || "User"}
  </div>
</div>

                <button
                  onClick={handleLogOut}
                  className="px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                to="/loginRegister"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:from-sky-600 hover:to-blue-700 transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
         


          {/* Mobile Menu Button */}
         <div className="md:hidden flex items-center gap-2">
  {/* Avatar */}
  <div className=" relative group">
    <div className="w-9 h-9 rounded-full overflow-hidden bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center">
      {user?.photoURL ? (
        <img
          src={user.photoURL}
          alt="User avatar"
          className="w-full h-full object-cover rounded-full"
        />
      ) : (
        <span className="text-sm font-bold text-white">
          {user?.displayName?.charAt(0) || "U"}
        </span>
      )}
    </div>

    {/* Tooltip */}
    <div className="absolute top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition bg-slate-800 text-white text-xs px-3 py-1 rounded-lg shadow-lg whitespace-nowrap">
      {user?.displayName || "User"}
    </div>
  </div>

  {/* Menu Button */}
  <button
    className="md:hidden p-2 rounded-lg hover:bg-slate-100"
    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
  >
    {mobileMenuOpen ? <X /> : <Menu />}
  </button>
</div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className="block py-2 px-3 rounded-lg text-slate-600 hover:bg-sky-50 hover:text-sky-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <div className="pt-3 border-t">
            {user ? (
              <button
                onClick={handleLogOut}
                className="w-full text-left py-2 px-3 rounded-lg text-red-600 hover:bg-red-50"
              >
                Sign out
              </button>
            ) : (
              <Link
                to="/loginRegister"
                className="block py-2 px-3 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 text-white text-center"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
