import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="bg-black text-white p-4 flex justify-between items-center">

      {/* Logo */}
      <Link to="/" className="text-xl font-bold">
        CineMagic 🎬
      </Link>

      {/* Menu */}
      <div className="space-x-4">

        <Link to="/">Movies</Link>

        {!token ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            {/* ✅ SHOW THIS AFTER LOGIN */}
            <Link to="/my-bookings">My Tickets 🎟</Link>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

      </div>
    </div>
  );
}

export default Navbar;