import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import { getCategories } from "../api/api";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(function () {
    async function fetchCategories() {
      try {
        const res = await getCategories();
        setCategories(res.data.data || []);
      } catch (err) {
        setError("Could not load categories. Please try again.");
      }
      setLoading(false);
    }
    fetchCategories();
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <h2 className="text-center text-main mb-4">All Categories</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4">
        {categories.map(function (cat) {
          return (
            <div key={cat._id} className="col-6 col-md-4 col-lg-3">
              <Link to={"/categories/" + cat._id} className="simple-card category-card text-center h-100">
                <img src={cat.image} alt={cat.name} />
                <p className="py-3 mb-0 fw-semibold text-main">{cat.name}</p>
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Categories;
