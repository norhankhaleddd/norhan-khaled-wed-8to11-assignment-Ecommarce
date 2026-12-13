import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import { getBrandById, getAllProducts, getErrorMessage } from "../api/api";

function BrandDetails() {
  const { id } = useParams();
  const [brand, setBrand] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(
    function () {
      async function fetchData() {
        setLoading(true);
        setError("");
        try {
          const res = await getBrandById(id);
          setBrand(res.data.data);

          const all = await getAllProducts();
          setProducts(all.filter((p) => p.brand && p.brand._id === id));
        } catch (err) {
          setError(getErrorMessage(err));
        }
        setLoading(false);
      }
      fetchData();
    },
    [id]
  );

  if (loading) return <Loader />;
  if (error || !brand) return <div className="alert alert-danger">{error || "Brand not found"}</div>;

  return (
    <>
      <Link to="/brands" className="text-main">
        <i className="fa-solid fa-arrow-left me-1"></i> All brands
      </Link>

      <div className="text-center my-4">
        <img src={brand.image} alt={brand.name} style={{ maxHeight: "140px" }} />
        <h2 className="mt-2 text-main">{brand.name}</h2>
      </div>

      {products.length === 0 ? (
        <div className="alert alert-warning text-center">No products for this brand yet.</div>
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
    </>
  );
}

export default BrandDetails;
