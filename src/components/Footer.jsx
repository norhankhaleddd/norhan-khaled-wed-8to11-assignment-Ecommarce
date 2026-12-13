import { useState } from "react";
import toast from "react-hot-toast";

function Footer() {
  const [email, setEmail] = useState("");

  function handleShare(e) {
    e.preventDefault();
    if (email.trim() === "") {
      toast.error("Please enter your email");
      return;
    }
    toast.success("Thanks! We will send the app link to " + email);
    setEmail("");
  }

  return (
    <footer className="site-footer py-4 mt-5">
      <div className="container">
        <h4 className="mb-1">Get the FreshCart app</h4>
        <p className="text-muted">
          We will send you a link, open it on your phone to download the app.
        </p>

        <form className="row g-2 mb-3" onSubmit={handleShare}>
          <div className="col-12 col-md-9">
            <input
              type="email"
              className="form-control"
              placeholder="Email .."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="col-12 col-md-3">
            <button type="submit" className="btn btn-main w-100">Share App Link</button>
          </div>
        </form>

        <hr />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <div className="d-flex align-items-center gap-2">
            <span className="fw-semibold">Payment Partners</span>
            <i className="fa-brands fa-cc-amazon-pay fa-xl"></i>
            <i className="fa-brands fa-cc-paypal fa-xl"></i>
            <i className="fa-brands fa-cc-mastercard fa-xl"></i>
            <i className="fa-brands fa-cc-visa fa-xl"></i>
          </div>
          <div className="d-flex align-items-center gap-2">
            <span className="fw-semibold">Get deliveries with FreshCart</span>
            <span className="badge text-bg-dark"><i className="fa-brands fa-apple me-1"></i>App Store</span>
            <span className="badge text-bg-dark"><i className="fa-brands fa-google-play me-1"></i>Google Play</span>
          </div>
        </div>

        <hr />
        <p className="text-center text-muted mb-0">© {new Date().getFullYear()} FreshCart. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
