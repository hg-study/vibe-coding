import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosConfig";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState("전체");
  const [sort, setSort] = useState("recommend");

  useEffect(() => {
    api.get("/products")
      .then((resp) => setProducts(resp.data))
      .catch(() => setError("상품을 불러오지 못했습니다."));
  }, []);

  const categories = useMemo(
    () => ["전체", ...new Set(products.map((p) => p.category))],
    [products]
  );

  const list = useMemo(() => {
    let result =
      activeCategory === "전체"
        ? products
        : products.filter((p) => p.category === activeCategory);

    if (sort === "priceAsc") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, activeCategory, sort]);

  return (
    <>
      <div className="list-head">
        <p className="kicker">전체 컬렉션</p>
        <h1>{activeCategory === "전체" ? "모든 상품" : activeCategory}</h1>
        <p className="count">{list.length}개 상품</p>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="filter-row">
        {categories.map((c) => (
          <button
            key={c}
            className={`pill${activeCategory === c ? " active" : ""}`}
            onClick={() => setActiveCategory(c)}
          >
            {c}
          </button>
        ))}
        <select
          className="sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="recommend">추천순</option>
          <option value="priceAsc">낮은 가격순</option>
          <option value="priceDesc">높은 가격순</option>
        </select>
      </div>

      <div className="product-grid" style={{ paddingTop: 8 }}>
        {list.map((p) => (
          <Link to={`/products/${p.id}`} className="p-card" key={p.id}>
            <div className="p-media">
              <img src={p.images[0]} alt={p.name} loading="lazy" />
            </div>
            <p className="p-name">{p.name}</p>
            <p className="p-price">₩{p.price.toLocaleString()}</p>
          </Link>
        ))}
      </div>
    </>
  );
};

export default ProductList;
