import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="navbar">
      {isLoggedIn ? (
        <button onClick={handleLogout}>
          Logout
        </button>
      ) : (
        <Link to="/register">
          Register
        </Link>
      )}
    </nav>
  );
};

export default Navbar;
