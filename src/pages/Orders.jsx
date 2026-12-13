import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { getUserOrders, getErrorMessage } from "../api/api";
import { formatPrice } from "../utils/helpers";

function Orders() {
  const { userId } = useAuth();
  const { loadCart } = useCart();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(
    function () {
      async function fetchOrders() {
        try {
          const res = await getUserOrders(userId);
          // the API returns an array, newest order last, so we reverse it
          const list = Array.isArray(res.data) ? res.data : res.data.data || [];
          setOrders(list.slice().reverse());
        } catch (err) {
          setError(getErrorMessage(err));
        }
        setLoading(false);
      }
      fetchOrders();
      // after online payment the cart is empty, so we refresh it
      loadCart();
    },
    [userId]
  );

  if (loading) return <Loader />;

  return (
    <>
      <h2 className="mb-4">My Orders</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      {!error && orders.length === 0 && (
        <div className="text-center py-5">
          <i className="fa-solid fa-box-open fa-4x text-muted mb-3"></i>
          <h4>You have no orders yet</h4>
          <Link to="/products" className="btn btn-main mt-3">Start Shopping</Link>
        </div>
      )}

      {orders.map(function (order) {
        const address = order.shippingAddress || {};
        const items = order.cartItems || [];
        return (
          <div key={order._id} className="card mb-4 shadow-sm">
            <div className="card-header d-flex flex-wrap justify-content-between align-items-center gap-2">
              <div>
                <strong>Order #{order.id || order._id.slice(-6)}</strong>
                <span className="text-muted ms-2 small">
                  {order.createdAt && new Date(order.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="d-flex gap-2">
                <span className="badge text-bg-secondary">
                  {order.paymentMethodType === "card" ? "Card" : "Cash"}
                </span>
                <span className={"badge " + (order.isPaid ? "text-bg-success" : "text-bg-warning")}>
                  {order.isPaid ? "Paid" : "Not paid"}
                </span>
                <span className={"badge " + (order.isDelivered ? "text-bg-success" : "text-bg-info")}>
                  {order.isDelivered ? "Delivered" : "In progress"}
                </span>
              </div>
            </div>

            <div className="card-body">
              {items.map(function (item) {
                const product = item.product || {};
                return (
                  <div key={item._id} className="d-flex align-items-center gap-3 mb-2">
                    <img src={product.imageCover} alt={product.title} className="order-thumb" />
                    <div className="flex-grow-1">
                      <div className="fw-semibold">{product.title}</div>
                      <div className="small text-muted">Qty: {item.count}</div>
                    </div>
                    <div>{formatPrice(item.price * item.count)}</div>
                  </div>
                );
              })}

              <hr />
              <div className="d-flex flex-wrap justify-content-between gap-2">
                <div className="small text-muted">
                  <i className="fa-solid fa-location-dot me-1"></i>
                  {address.details}, {address.city} - {address.phone}
                </div>
                <div className="fw-bold">
                  Total: <span className="text-main">{formatPrice(order.totalOrderPrice)}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default Orders;
