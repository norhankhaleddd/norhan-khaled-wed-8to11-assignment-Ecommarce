import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import {
  getProductById,
  getAllProducts,
  getProductReviews,
  addProductReview,
  getErrorMessage,
} from "../api/api";
import { formatPrice } from "../utils/helpers";

function ProductDetails() {
  const { id } = useParams();
  const { token } = useAuth();
  const { addToCart, addingId } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [mainImage, setMainImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // review form
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);
  const [sendingReview, setSendingReview] = useState(false);

  async function loadReviews() {
    try {
      const res = await getProductReviews(id);
      setReviews(res.data.data || []);
    } catch (err) {
      setReviews([]);
    }
  }

  useEffect(
    function () {
      async function fetchData() {
        setLoading(true);
        setError("");
        try {
          const res = await getProductById(id);
          const data = res.data.data;
          setProduct(data);
          setMainImage(data.imageCover);

          // related products = same category
          const all = await getAllProducts();
          setRelated(
            all
              .filter((p) => p._id !== data._id && p.category && data.category && p.category._id === data.category._id)
              .slice(0, 4)
          );
        } catch (err) {
          setError(getErrorMessage(err));
        }
        setLoading(false);
        loadReviews();
      }
      fetchData();
    },
    [id]
  );

  async function handleAddReview(e) {
    e.preventDefault();
    if (!token) {
      toast.error("Please login to add a review");
      return;
    }
    if (reviewText.trim() === "") {
      toast.error("Please write your review");
      return;
    }
    setSendingReview(true);
    try {
      await addProductReview(id, { review: reviewText, rating: Number(rating) });
      toast.success("Review added");
      setReviewText("");
      loadReviews();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
    setSendingReview(false);
  }

  if (loading) return <Loader />;
  if (error || !product) return <div className="alert alert-danger">{error || "Product not found"}</div>;

  const images = product.images && product.images.length > 0 ? product.images : [product.imageCover];
  const inWishlist = isInWishlist(product._id);
  const hasDiscount = product.priceAfterDiscount && product.priceAfterDiscount < product.price;

  return (
    <>
      <div className="row g-4">
        {/* Images */}
        <div className="col-12 col-md-5">
          <img src={mainImage} alt={product.title} className="details-main-img mb-3" />
          <div className="d-flex gap-2 flex-wrap">
            {images.map(function (img, i) {
              return (
                <img
                  key={i}
                  src={img}
                  alt={"thumbnail " + (i + 1)}
                  className={"thumb-img" + (img === mainImage ? " active" : "")}
                  onClick={() => setMainImage(img)}
                />
              );
            })}
          </div>
        </div>

        {/* Info */}
        <div className="col-12 col-md-7">
          <h2>{product.title}</h2>
          <p className="text-muted">{product.description}</p>

          <p className="mb-1">
            Category:{" "}
            {product.category && (
              <Link to={"/categories/" + product.category._id} className="text-main">{product.category.name}</Link>
            )}
          </p>
          {product.subcategory && product.subcategory.length > 0 && (
            <p className="mb-1">Sub category: {product.subcategory[0].name}</p>
          )}
          <p className="mb-1">
            Brand:{" "}
            {product.brand && (
              <Link to={"/brands/" + product.brand._id} className="text-main">{product.brand.name}</Link>
            )}
          </p>
          <p className="mb-1">Sold: {product.sold} | In stock: {product.quantity}</p>

          <div className="d-flex justify-content-between align-items-center my-3">
            <h4 className="mb-0">
              {hasDiscount ? (
                <>
                  <span className="text-decoration-line-through text-muted fs-6 me-2">{product.price}</span>
                  {formatPrice(product.priceAfterDiscount)}
                </>
              ) : (
                formatPrice(product.price)
              )}
            </h4>
            <span>
              <i className="fa-solid fa-star text-warning me-1"></i>
              {product.ratingsAverage} ({product.ratingsQuantity} reviews)
            </span>
          </div>

          <div className="d-flex gap-2 align-items-center">
            <button
              className="btn btn-main flex-grow-1"
              disabled={addingId === product._id}
              onClick={() => addToCart(product._id)}
            >
              {addingId === product._id ? <span className="spinner-border spinner-border-sm"></span> : "+ Add to cart"}
            </button>
            <button
              className={"heart-btn" + (inWishlist ? " active" : "")}
              onClick={() => toggleWishlist(product._id)}
            >
              <i className={inWishlist ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-5">
        <h4 className="mb-3">Reviews</h4>

        <form className="mb-4" onSubmit={handleAddReview}>
          <div className="row g-2">
            <div className="col-12 col-md-8">
              <input
                type="text"
                className="form-control"
                placeholder="Write your review..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
              />
            </div>
            <div className="col-6 col-md-2">
              <select className="form-select" value={rating} onChange={(e) => setRating(e.target.value)}>
                <option value="5">5 stars</option>
                <option value="4">4 stars</option>
                <option value="3">3 stars</option>
                <option value="2">2 stars</option>
                <option value="1">1 star</option>
              </select>
            </div>
            <div className="col-6 col-md-2">
              <button className="btn btn-main w-100" disabled={sendingReview}>
                {sendingReview ? "Sending..." : "Send"}
              </button>
            </div>
          </div>
        </form>

        {reviews.length === 0 ? (
          <p className="text-muted">No reviews yet.</p>
        ) : (
          reviews.map(function (r) {
            return (
              <div key={r._id} className="border rounded p-3 mb-2">
                <div className="d-flex justify-content-between">
                  <strong>{r.user && r.user.name}</strong>
                  <span>
                    <i className="fa-solid fa-star text-warning me-1"></i>
                    {r.rating}
                  </span>
                </div>
                <p className="mb-0">{r.review}</p>
              </div>
            );
          })
        )}
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-5">
          <h4 className="mb-3">Related Products</h4>
          <div className="row g-4">
            {related.map(function (p) {
              return (
                <div key={p._id} className="col-6 col-md-3">
                  <ProductCard product={p} />
                </div>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}

export default ProductDetails;
