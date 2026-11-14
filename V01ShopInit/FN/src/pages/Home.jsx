import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosConfig";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/products")
      .then((resp) => setProducts(resp.data))
      .catch(() => setError("상품을 불러오지 못했습니다."));
  }, []);

  const featured = products.slice(0, 4);

  return (
    <>
      <section className="hero">
        <div>
          <p className="kicker">2026 S/S Collection</p>
          <h1>일상에 필요한<br />만큼만 짓습니다.</h1>
          <p className="lede">
            유행이 아니라 태도를 만듭니다. 오래 입을 수 있는 다섯 벌, 그것으로 충분합니다.
          </p>
          <Link to="/products" className="btn-primary">컬렉션 보기</Link>
        </div>
        <div className="hero-media">
          <img src="https://picsum.photos/id/1005/900/1125" alt="2026 S/S 컬렉션 룩" />
        </div>
      </section>

      <div className="section-head">
        <h2>이번 주 신상</h2>
        <Link to="/products" className="link-quiet">전체 보기 →</Link>
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="product-grid">
        {featured.map((p) => (
          <Link to={`/products/${p.id}`} className="p-card" key={p.id}>
            <div className="p-media">
              <img src={p.images[0]} alt={p.name} loading="lazy" />
            </div>
            <p className="p-name">{p.name}</p>
            <p className="p-price">₩{p.price.toLocaleString()}</p>
            <div className="p-colors">
              {p.colors.map((c) => (
                <span className="dot" style={{ background: c.hex }} key={c.name} />
              ))}
            </div>
          </Link>
        ))}
      </div>

      <div className="statement-band">
        <p className="statement">
          "재고를 남기지 않는 방식으로 만듭니다."
          <span>하나의 컬렉션, 한 시즌 — 그 이상 찍지 않습니다.</span>
        </p>
      </div>
    </>
  );
};

export default Home;
