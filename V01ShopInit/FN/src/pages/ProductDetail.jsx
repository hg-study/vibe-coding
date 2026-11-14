import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axiosConfig";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(null);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setProduct(null);
    setNotFound(false);
    setActiveImage(0);
    api.get(`/products/${id}`)
      .then((resp) => {
        setProduct(resp.data);
        setColor(resp.data.colors[0]?.name);
        setSize(resp.data.sizes.find((s) => s.inStock)?.size);
      })
      .catch(() => setNotFound(true));
  }, [id]);

  if (notFound) {
    return (
      <div className="empty-state">
        <h2>상품을 찾을 수 없어요</h2>
        <p>주소가 올바른지 확인해주세요.</p>
        <Link to="/products" className="btn-primary" style={{ display: "inline-block", marginTop: 20 }}>
          상품 목록으로
        </Link>
      </div>
    );
  }

  if (!product) {
    return <div className="empty-state"><p>불러오는 중...</p></div>;
  }

  const handleAdd = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        color,
        size,
      },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="detail-layout">
      <div>
        <div className="detail-media-main">
          <img src={product.images[activeImage]} alt={product.name} />
        </div>
        <div className="thumbrow">
          {product.images.map((src, i) => (
            <button
              key={src}
              className={`thumb${i === activeImage ? " active" : ""}`}
              onClick={() => setActiveImage(i)}
              aria-label={`${product.name} 이미지 ${i + 1}`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      </div>

      <div className="detail-info">
        <p className="kicker">{product.category} · {product.material}</p>
        <h1>{product.name}</h1>
        <p className="price-lg">₩{product.price.toLocaleString()}</p>
        <p className="desc">{product.description}</p>

        <div className="option-group">
          <div className="option-label"><span>컬러</span><span className="sel">{color}</span></div>
          <div className="swatch-row">
            {product.colors.map((c) => (
              <button
                key={c.name}
                className={`cdot${color === c.name ? " active" : ""}`}
                style={{ background: c.hex }}
                aria-label={c.name}
                onClick={() => setColor(c.name)}
              />
            ))}
          </div>
        </div>

        <div className="option-group">
          <div className="option-label"><span>사이즈</span><span className="sel">사이즈 가이드 →</span></div>
          <div className="size-row">
            {product.sizes.map((s) => (
              <button
                key={s.size}
                className={`size-pill${size === s.size ? " active" : ""}`}
                disabled={!s.inStock}
                onClick={() => setSize(s.size)}
              >
                {s.size}
              </button>
            ))}
          </div>
        </div>

        <div className="qty-row">
          <div className="stepper">
            <button aria-label="수량 감소" onClick={() => setQty((q) => Math.max(1, q - 1))}>–</button>
            <span>{qty}</span>
            <button aria-label="수량 증가" onClick={() => setQty((q) => q + 1)}>+</button>
          </div>
          <button className="btn-primary" style={{ flex: 1 }} onClick={handleAdd} disabled={!size}>
            {added ? "장바구니에 담았습니다 ✓" : "장바구니 담기"}
          </button>
        </div>

        <div className="accordion">
          <details open>
            <summary>소재 및 케어</summary>
            <p>{product.material}. {product.care}</p>
          </details>
          <details>
            <summary>배송 및 교환</summary>
            <p>결제 후 1~3일 이내 출고되며, 국내 전 지역 무료 배송입니다. 수령일로부터 14일 이내 교환 및 반품이 가능합니다.</p>
          </details>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
