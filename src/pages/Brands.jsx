import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import { getBrands } from "../api/api";

function Brands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(function () {
    async function fetchBrands() {
      try {
        const res = await getBrands();
        setBrands(res.data.data || []);
      } catch (err) {
        setError("Could not load brands. Please try again.");
      }
      setLoading(false);
    }
    fetchBrands();
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <h2 className="text-center text-main mb-4">All Brands</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4">
        {brands.map(function (brand) {
          return (
            <div key={brand._id} className="col-6 col-md-4 col-lg-3">
              <Link to={"/brands/" + brand._id} className="simple-card text-center h-100">
                <img src={brand.image} alt={brand.name} />
                <p className="py-3 mb-0 fw-semibold">{brand.name}</p>
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Brands;
