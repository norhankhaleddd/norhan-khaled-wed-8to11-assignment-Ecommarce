import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout() {
  const location = useLocation();

  // Go to the top of the page when the route changes
  useEffect(
    function () {
      window.scrollTo(0, 0);
    },
    [location.pathname]
  );

  return (
    <>
      <Navbar />
      <main className="container py-4 page-section">
        <Outlet />
      </main>
      <Footer />
      <Toaster position="top-right" />
    </>
  );
}

export default Layout;
