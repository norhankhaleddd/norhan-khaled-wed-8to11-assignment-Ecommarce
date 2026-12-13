import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Navbar() {
  const { token, userName, logout } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate("/login");
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/" onClick={closeMenu}>
          <i className="fa-solid fa-cart-shopping text-main me-2"></i>
          FreshCart
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={"collapse navbar-collapse" + (menuOpen ? " show" : "")}>
          {/* Main links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0" onClick={closeMenu}>
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/products">Products</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/categories">Categories</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/brands">Brands</NavLink>
            </li>
            {token && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/wishlist">
                    Wishlist
                    {wishlist.length > 0 && (
                      <span className="badge rounded-pill bg-danger ms-1">{wishlist.length}</span>
                    )}
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/orders">Orders</NavLink>
                </li>
              </>
            )}
          </ul>

          {/* Right side: cart + user */}
          <ul className="navbar-nav align-items-lg-center" onClick={closeMenu}>
            {token ? (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link position-relative" to="/cart">
                    <i className="fa-solid fa-cart-shopping fa-lg"></i>
                    {cart.count > 0 && (
                      <span className="badge rounded-pill bg-main position-absolute top-0 start-100 translate-middle">
                        {cart.count}
                      </span>
                    )}
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/account">
                    <i className="fa-regular fa-user me-1"></i>
                    {userName || "Account"}
                  </NavLink>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-main btn-sm ms-lg-2" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login">Login</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/register">Register</NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
