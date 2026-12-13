import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";

function Wishlist() {
  const { wishlist, wishlistLoading, removeFromWishlist } = useWishlist();
  const { addToCart, addingId } = useCart();

  if (wishlistLoading && wishlist.length === 0) return <Loader />;

  if (wishlist.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="fa-regular fa-heart fa-4x text-muted mb-3"></i>
        <h3>Your wishlist is empty</h3>
        <Link to="/products" className="btn btn-main mt-3">Browse Products</Link>
      </div>
    );
  }

  return (
    <>
      <h2 className="mb-4">My Wishlist</h2>

      {wishlist.map(function (product) {
        return (
          <div key={product._id} className="row g-3 align-items-center border-bottom py-3">
            <div className="col-4 col-md-2">
              <img src={product.imageCover} alt={product.title} className="img-fluid" style={{ maxHeight: "130px", objectFit: "contain" }} />
            </div>
            <div className="col-8 col-md-6">
              <Link to={"/products/" + product._id} className="text-reset">
                <h5>{product.title}</h5>
              </Link>
              <p className="text-main fw-semibold mb-2">{formatPrice(product.price)}</p>
              <button className="btn btn-link text-danger p-0" onClick={() => removeFromWishlist(product._id)}>
                <i className="fa-solid fa-trash me-1"></i> Remove
              </button>
            </div>
            <div className="col-12 col-md-4 text-md-end">
              <button
                className="btn btn-outline-main"
                disabled={addingId === product._id}
                onClick={() => addToCart(product._id)}
              >
                {addingId === product._id ? <span className="spinner-border spinner-border-sm"></span> : "Add to cart"}
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default Wishlist;
