import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../api/api";

function CategorySlider() {
  const [categories, setCategories] = useState([]);
  const rowRef = useRef(null);

  useEffect(function () {
    async function fetchCategories() {
      try {
        const res = await getCategories();
        setCategories(res.data.data || []);
      } catch (error) {
        setCategories([]);
      }
    }
    fetchCategories();
  }, []);

  // Move the row left or right
  function scrollRow(amount) {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: amount });
    }
  }

  if (categories.length === 0) return null;

  return (
    <section className="my-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">Shop Popular Categories</h3>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-main btn-sm" onClick={() => scrollRow(-400)}>
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <button className="btn btn-outline-main btn-sm" onClick={() => scrollRow(400)}>
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>

      <div className="category-row" ref={rowRef}>
        {categories.map(function (cat) {
          return (
            <Link key={cat._id} to={"/categories/" + cat._id} className="category-item">
              <img src={cat.image} alt={cat.name} />
              <p className="mt-2 mb-0 fw-semibold">{cat.name}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default CategorySlider;
