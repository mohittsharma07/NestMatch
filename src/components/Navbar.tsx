import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

const Navbar = () => {
  const user = auth.currentUser;

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("user");
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "text-purple-400 font-semibold"
      : "text-gray-300 hover:text-white transition";

  return (
    <nav className="sticky top-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo */}

        <Link to="/" className="text-2xl sm:text-3xl font-bold text-purple-500">
          NestMatch
        </Link>

        {/* Desktop Menu */}

        <div className="hidden lg:flex items-center gap-8">
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>

          <NavLink to="/rooms" className={navClass}>
            Rooms
          </NavLink>

          <NavLink to="/roommates" className={navClass}>
            Roommates
          </NavLink>

          <NavLink to="/match-finder" className={navClass}>
            Match Finder
          </NavLink>

          <NavLink to="/about" className={navClass}>
            About
          </NavLink>

          <NavLink to="/dashboard" className={navClass}>
            Dashboard
          </NavLink>

          {/* Profile Dropdown */}

          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 bg-[#181818] px-4 py-2 rounded-xl hover:bg-[#222] transition"
            >
              <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center font-bold">
                {user?.email?.charAt(0).toUpperCase()}
              </div>

              <span>Profile</span>

              <span>{profileOpen ? "▲" : "▼"}</span>
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-[#151515] border border-gray-700 rounded-2xl shadow-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-700">
                  <p className="text-sm text-gray-400">Signed in as</p>

                  <p className="text-sm font-semibold break-all">
                    {user?.email}
                  </p>
                </div>

                <NavLink
                  to="/profile"
                  className="block px-5 py-3 hover:bg-[#222]"
                >
                  👤 My Profile
                </NavLink>

                <NavLink
                  to="/add-room"
                  className="block px-5 py-3 hover:bg-[#222]"
                >
                  ➕ Add Room
                </NavLink>

                <NavLink
                  to="/add-roommate"
                  className="block px-5 py-3 hover:bg-[#222]"
                >
                  👥 Need Roommate
                </NavLink>

                <NavLink
                  to="/saved-rooms"
                  className="block px-5 py-3 hover:bg-[#222]"
                >
                  ❤️ Saved Rooms
                </NavLink>

                <NavLink
                  to="/saved-roommates"
                  className="block px-5 py-3 hover:bg-[#222]"
                >
                  💜 Saved Roommates
                </NavLink>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-5 py-3 hover:bg-red-600 transition"
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-3xl p-2"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="lg:hidden bg-[#111] border-t border-gray-800">
          <div className="flex flex-col p-4 space-y-3">
            <NavLink
              to="/"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              🏠 Home
            </NavLink>

            <NavLink
              to="/rooms"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              🏘️ Rooms
            </NavLink>

            <NavLink
              to="/roommates"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              👥 Roommates
            </NavLink>

            <NavLink
              to="/match-finder"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              ❤️ Match Finder
            </NavLink>

            <NavLink
              to="/about"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              ℹ️ About
            </NavLink>

            <NavLink
              to="/dashboard"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              📊 Dashboard
            </NavLink>

            <hr className="border-gray-700" />

            <NavLink
              to="/profile"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              👤 My Profile
            </NavLink>

            <NavLink
              to="/add-room"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              ➕ Add Room
            </NavLink>

            <NavLink
              to="/add-roommate"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              👥 Need Roommate
            </NavLink>

            <NavLink
              to="/saved-rooms"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              ❤️ Saved Rooms
            </NavLink>

            <NavLink
              to="/saved-roommates"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              💜 Saved Roommates
            </NavLink>

            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 py-3 rounded-xl font-semibold transition"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
