import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import FormInput from "../components/FormInput";
import Loader from "../components/Loader";
import { useCart } from "../context/CartContext";
import {
  createCashOrder,
  createCheckoutSession,
  getAddresses,
  addAddress,
  getErrorMessage,
} from "../api/api";
import { isValidEgyptPhone, formatPrice } from "../utils/helpers";

function Checkout() {
  const { cart, cartLoading, loadCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({ details: "", phone: "", city: "" });
  const [errors, setErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [saveAddress, setSaveAddress] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [loading, setLoading] = useState(false);

  // Get the saved addresses of the user
  useEffect(function () {
    async function fetchAddresses() {
      try {
        const res = await getAddresses();
        setSavedAddresses(res.data.data || []);
      } catch (err) {
        setSavedAddresses([]);
      }
    }
    fetchAddresses();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Fill the form from a saved address
  function chooseAddress(e) {
    const address = savedAddresses.find((a) => a._id === e.target.value);
    if (address) {
      setForm({ details: address.details, phone: address.phone, city: address.city });
      setErrors({});
    }
  }

  function validate() {
    const newErrors = {};
    if (form.details.trim().length < 5) newErrors.details = "Please enter your full address details";
    if (!isValidEgyptPhone(form.phone)) newErrors.phone = "Enter a valid Egyptian phone number";
    if (form.city.trim() === "") newErrors.city = "City is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const shippingAddress = {
      details: form.details.trim(),
      phone: form.phone,
      city: form.city.trim(),
    };

    setLoading(true);
    try {
      // save the address for next time (optional)
      if (saveAddress) {
        try {
          await addAddress({ name: "Address " + (savedAddresses.length + 1), ...shippingAddress });
        } catch (err) {
          // not important, we continue with the order
        }
      }

      if (paymentMethod === "cash") {
        // Cash on delivery
        await createCashOrder(cart.cartId, shippingAddress);
        toast.success("Order created successfully");
        await loadCart();
        navigate("/orders");
      } else {
        // Online payment: the API gives us a payment page link
        const res = await createCheckoutSession(cart.cartId, window.location.origin, shippingAddress);
        const url = res.data.session && res.data.session.url;
        if (url) {
          window.location.href = url;
          return;
        }
        toast.error("Could not start the online payment");
      }
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
    setLoading(false);
  }

  if (cartLoading && cart.products.length === 0) return <Loader />;

  if (cart.products.length === 0) {
    return (
      <div className="text-center py-5">
        <h3>Your cart is empty</h3>
        <Link to="/products" className="btn btn-main mt-3">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {/* Address + payment form */}
      <div className="col-12 col-lg-7">
        <div className="form-box" style={{ maxWidth: "none" }}>
          <h3 className="mb-4">Checkout</h3>

          <form onSubmit={handleSubmit} noValidate>
            {savedAddresses.length > 0 && (
              <div className="mb-3">
                <label className="form-label fw-semibold">Use a saved address</label>
                <select className="form-select" defaultValue="" onChange={chooseAddress}>
                  <option value="">Choose an address...</option>
                  {savedAddresses.map((a) => (
                    <option key={a._id} value={a._id}>
                      {a.name} - {a.city}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <FormInput label="Address details" name="details" value={form.details} onChange={handleChange} error={errors.details} placeholder="Street, building, apartment..." />
            <FormInput label="Phone" name="phone" type="tel" value={form.phone} onChange={handleChange} error={errors.phone} placeholder="01012345678" />
            <FormInput label="City" name="city" value={form.city} onChange={handleChange} error={errors.city} placeholder="Cairo" />

            <div className="form-check mb-4">
              <input
                className="form-check-input"
                type="checkbox"
                id="saveAddress"
                checked={saveAddress}
                onChange={(e) => setSaveAddress(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="saveAddress">Save this address for next time</label>
            </div>

            <h5 className="mb-3">Payment method</h5>
            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="radio"
                name="payment"
                id="payCash"
                checked={paymentMethod === "cash"}
                onChange={() => setPaymentMethod("cash")}
              />
              <label className="form-check-label" htmlFor="payCash">
                <i className="fa-solid fa-money-bill-wave me-1 text-main"></i> Cash on delivery
              </label>
            </div>
            <div className="form-check mb-4">
              <input
                className="form-check-input"
                type="radio"
                name="payment"
                id="payOnline"
                checked={paymentMethod === "online"}
                onChange={() => setPaymentMethod("online")}
              />
              <label className="form-check-label" htmlFor="payOnline">
                <i className="fa-regular fa-credit-card me-1 text-main"></i> Online payment (card)
              </label>
            </div>

            <button className="btn btn-main w-100" disabled={loading}>
              {loading ? (
                <span className="spinner-border spinner-border-sm"></span>
              ) : paymentMethod === "cash" ? (
                "Place order"
              ) : (
                "Pay online"
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Order summary */}
      <div className="col-12 col-lg-5">
        <div className="border rounded p-3">
          <h5 className="mb-3">Order summary</h5>
          {cart.products.map(function (item) {
            const product = item.product || {};
            return (
              <div key={item._id} className="d-flex align-items-center gap-2 mb-2">
                <img src={product.imageCover} alt={product.title} className="order-thumb" />
                <div className="flex-grow-1">
                  <div className="small fw-semibold">{product.title}</div>
                  <div className="small text-muted">Qty: {item.count}</div>
                </div>
                <div className="small">{formatPrice(item.price * item.count)}</div>
              </div>
            );
          })}
          <hr />
          <div className="d-flex justify-content-between fw-bold">
            <span>Total</span>
            <span className="text-main">{formatPrice(cart.totalCartPrice)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
