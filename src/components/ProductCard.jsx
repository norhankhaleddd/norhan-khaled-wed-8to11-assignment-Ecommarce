import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { shortTitle, formatPrice } from "../utils/helpers";

function ProductCard({ product }) {
  const { addToCart, addingId } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const inWishlist = isInWishlist(product._id);
  const hasDiscount = product.priceAfterDiscount && product.priceAfterDiscount < product.price;

  return (
    <div className="card product-card h-100 border-0 shadow-sm">
      <Link to={"/products/" + product._id} className="text-reset">
        <img src={product.imageCover} className="card-img-top" alt={product.title} />
        <div className="card-body pb-0">
          <small className="text-main">{product.category && product.category.name}</small>
          <h6 className="mt-1 mb-2">{shortTitle(product.title, 2)}</h6>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              {hasDiscount ? (
                <>
                  <span className="text-decoration-line-through text-muted me-2">{product.price}</span>
                  <span className="fw-semibold">{formatPrice(product.priceAfterDiscount)}</span>
                </>
              ) : (
                <span className="fw-semibold">{formatPrice(product.price)}</span>
              )}
            </div>
            <span>
              <i className="fa-solid fa-star text-warning me-1"></i>
              {product.ratingsAverage}
            </span>
          </div>
        </div>
      </Link>

      <div className="card-footer bg-transparent border-0 d-flex align-items-center gap-2">
        <button
          className="btn btn-main flex-grow-1"
          disabled={addingId === product._id}
          onClick={() => addToCart(product._id)}
        >
          {addingId === product._id ? (
            <span className="spinner-border spinner-border-sm"></span>
          ) : (
            "+ Add to cart"
          )}
        </button>
        <button
          className={"heart-btn" + (inWishlist ? " active" : "")}
          onClick={() => toggleWishlist(product._id)}
          title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <i className={inWishlist ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
