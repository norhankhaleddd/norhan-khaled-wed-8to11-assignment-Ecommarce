import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";

function Cart() {
  const { cart, cartLoading, updateCount, removeFromCart, clearCart } = useCart();

  // show the loader only the first time (when the cart is still empty)
  if (cartLoading && cart.products.length === 0) return <Loader />;

  if (cart.products.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="fa-solid fa-cart-shopping fa-4x text-muted mb-3"></i>
        <h3>Your cart is empty</h3>
        <Link to="/products" className="btn btn-main mt-3">Start Shopping</Link>
      </div>
    );
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Shopping Cart</h2>
        <button className="btn btn-outline-danger btn-sm" onClick={clearCart}>
          <i className="fa-regular fa-trash-can me-1"></i> Clear cart
        </button>
      </div>

      <p className="text-muted">
        Items: <strong>{cart.count}</strong> | Total price:{" "}
        <strong className="text-main">{formatPrice(cart.totalCartPrice)}</strong>
      </p>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th className="text-center">Quantity</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cart.products.map(function (item) {
              const product = item.product || {};
              return (
                <tr key={item._id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <img src={product.imageCover} alt={product.title} className="cart-img" />
                      <Link to={"/products/" + product._id} className="text-reset fw-semibold">
                        {product.title}
                      </Link>
                    </div>
                  </td>
                  <td>{formatPrice(item.price)}</td>
                  <td>
                    <div className="d-flex justify-content-center align-items-center gap-2">
                      <button
                        className="btn btn-outline-main qty-btn"
                        disabled={item.count <= 1}
                        onClick={() => updateCount(product._id, item.count - 1)}
                      >
                        -
                      </button>
                      <span className="fw-semibold">{item.count}</span>
                      <button
                        className="btn btn-outline-main qty-btn"
                        onClick={() => updateCount(product._id, item.count + 1)}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="fw-semibold">{formatPrice(item.price * item.count)}</td>
                  <td>
                    <button className="btn btn-link text-danger" onClick={() => removeFromCart(product._id)}>
                      <i className="fa-solid fa-trash me-1"></i> Remove
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap gap-2">
        <Link to="/products" className="btn btn-outline-main">Continue shopping</Link>
        <div className="text-end">
          <h5 className="mb-2">Total: {formatPrice(cart.totalCartPrice)}</h5>
          <Link to="/checkout" className="btn btn-main">Proceed to checkout</Link>
        </div>
      </div>
    </>
  );
}

export default Cart;
