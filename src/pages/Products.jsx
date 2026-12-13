import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";
import { getAllProducts, getCategories, getBrands } from "../api/api";

const PER_PAGE = 12;

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // filters
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [brandId, setBrandId] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  useEffect(function () {
    async function fetchData() {
      try {
        setProducts(await getAllProducts());
        const catRes = await getCategories();
        setCategories(catRes.data.data || []);
        const brandRes = await getBrands();
        setBrands(brandRes.data.data || []);
      } catch (err) {
        setError("Could not load products. Please try again.");
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  // 1) filter
  let filtered = products.filter(function (p) {
    const matchSearch = p.title.toLowerCase().includes(search.trim().toLowerCase());
    const matchCategory = categoryId === "" || (p.category && p.category._id === categoryId);
    const matchBrand = brandId === "" || (p.brand && p.brand._id === brandId);
    return matchSearch && matchCategory && matchBrand;
  });

  // 2) sort
  filtered = filtered.slice();
  if (sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filtered.sort((a, b) => b.ratingsAverage - a.ratingsAverage);
  }

  // 3) pagination
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const pageProducts = filtered.slice(start, start + PER_PAGE);

  // when a filter changes we go back to page 1
  function handleFilter(setter) {
    return function (e) {
      setter(e.target.value);
      setPage(1);
    };
  }

  function changePage(newPage) {
    setPage(newPage);
    window.scrollTo(0, 0);
  }

  return (
    <>
      <h2 className="mb-4">All Products</h2>

      <div className="row g-2 mb-4">
        <div className="col-12 col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={handleFilter(setSearch)}
          />
        </div>
        <div className="col-6 col-md-3">
          <select className="form-select" value={categoryId} onChange={handleFilter(setCategoryId)}>
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div className="col-6 col-md-3">
          <select className="form-select" value={brandId} onChange={handleFilter(setBrandId)}>
            <option value="">All brands</option>
            {brands.map((b) => (
              <option key={b._id} value={b._id}>{b.name}</option>
            ))}
          </select>
        </div>
        <div className="col-12 col-md-2">
          <select className="form-select" value={sort} onChange={handleFilter(setSort)}>
            <option value="">Sort by</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>

      {loading && <Loader />}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && pageProducts.length === 0 && (
        <div className="alert alert-warning">No products match your search.</div>
      )}

      <div className="row g-4">
        {pageProducts.map(function (product) {
          return (
            <div key={product._id} className="col-6 col-md-4 col-lg-3">
              <ProductCard product={product} />
            </div>
          );
        })}
      </div>

      <Pagination page={page} totalPages={totalPages} onChange={changePage} />
    </>
  );
}

export default Products;
