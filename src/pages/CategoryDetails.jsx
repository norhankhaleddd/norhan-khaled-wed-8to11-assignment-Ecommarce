import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import {
  getCategoryById,
  getSubCategoriesOfCategory,
  getAllProducts,
  getErrorMessage,
} from "../api/api";

function CategoryDetails() {
  const { id } = useParams();
  const [category, setCategory] = useState(null);
  const [subCategories, setSubCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(
    function () {
      async function fetchData() {
        setLoading(true);
        setError("");
        try {
          const res = await getCategoryById(id);
          setCategory(res.data.data);

          const subRes = await getSubCategoriesOfCategory(id);
          setSubCategories(subRes.data.data || []);

          const all = await getAllProducts();
          setProducts(all.filter((p) => p.category && p.category._id === id));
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
  if (error || !category) return <div className="alert alert-danger">{error || "Category not found"}</div>;

  return (
    <>
      <Link to="/categories" className="text-main">
        <i className="fa-solid fa-arrow-left me-1"></i> All categories
      </Link>

      <div className="text-center my-4">
        <img src={category.image} alt={category.name} style={{ maxHeight: "180px", borderRadius: "12px" }} />
        <h2 className="mt-2 text-main">{category.name}</h2>
      </div>

      {/* Sub categories */}
      {subCategories.length > 0 && (
        <div className="mb-4">
          <h5>Sub categories</h5>
          <div className="d-flex flex-wrap gap-2">
            {subCategories.map(function (sub) {
              return (
                <span key={sub._id} className="badge text-bg-light border fs-6 fw-normal">
                  {sub.name}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {products.length === 0 ? (
        <div className="alert alert-warning text-center">No products in this category yet.</div>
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

export default CategoryDetails;
