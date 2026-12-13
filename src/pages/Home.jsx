import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeroSlider from "../components/HeroSlider";
import CategorySlider from "../components/CategorySlider";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import { getAllProducts, getBrands } from "../api/api";

function Home() {
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    async function fetchData() {
      try {
        const allProducts = await getAllProducts();
        setProducts(allProducts.slice(0, 12));
      } catch (error) {
        setProducts([]);
      }
      try {
        const res = await getBrands();
        setBrands((res.data.data || []).slice(0, 8));
      } catch (error) {
        setBrands([]);
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  return (
    <>
      <HeroSlider />

      {/* Small features strip */}
      <div className="row g-3 text-center mt-4">
        <div className="col-6 col-md-3">
          <i className="fa-solid fa-truck-fast fa-2x text-main mb-2"></i>
          <h6 className="mb-0">Fast Delivery</h6>
        </div>
        <div className="col-6 col-md-3">
          <i className="fa-solid fa-leaf fa-2x text-main mb-2"></i>
          <h6 className="mb-0">Fresh Products</h6>
        </div>
        <div className="col-6 col-md-3">
          <i className="fa-solid fa-shield-halved fa-2x text-main mb-2"></i>
          <h6 className="mb-0">Secure Payment</h6>
        </div>
        <div className="col-6 col-md-3">
          <i className="fa-solid fa-rotate-left fa-2x text-main mb-2"></i>
          <h6 className="mb-0">Easy Returns</h6>
        </div>
      </div>

      <CategorySlider />

      {/* Popular products */}
      <section className="my-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="mb-0">Popular Products</h3>
          <Link to="/products" className="text-main fw-semibold">View all</Link>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="row g-4">
            {products.map(function (product) {
              return (
                <div key={product._id} className="col-6 col-md-4 col-lg-3">
                  <ProductCard product={product} />
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Brands */}
      {brands.length > 0 && (
        <section className="my-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="mb-0">Top Brands</h3>
            <Link to="/brands" className="text-main fw-semibold">View all</Link>
          </div>
          <div className="row g-3">
            {brands.map(function (brand) {
              return (
                <div key={brand._id} className="col-6 col-md-3">
                  <Link to={"/brands/" + brand._id} className="simple-card p-3 text-center">
                    <img src={brand.image} alt={brand.name} style={{ height: "90px" }} />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}

export default Home;
