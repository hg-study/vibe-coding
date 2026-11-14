import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import sampleProducts from '../data/sampleProducts';

const INITIAL_WISH = sampleProducts
  .filter((p) => p.label !== 'sold')
  .slice(0, 3)
  .map((p) => ({
    id: p.id,
    name: p.name,
    imageUrl: p.imageUrl,
    price: p.price,
    originalPrice: p.originalPrice,
    saleRate: p.saleRate,
  }));

/**
 * 위시리스트 — 헤더 하트·상세 위시 CTA 연결
 * 보더리스 라인 + Secondary 담기 / Primary는 화면당 1개(장바구니로)
 */
const Wishlist = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState(INITIAL_WISH);

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const addToCart = (id) => {
    // UI Mockups: 담기 후 장바구니로 이동
    navigate('/cart', { state: { addedId: id } });
  };

  return (
    <main className="container">
      <h1 className="page-title">
        위시리스트 <span>{items.length}</span>
      </h1>

      {items.length === 0 ? (
        <section className="wishlist-empty" aria-label="빈 위시리스트">
          <p className="wishlist-empty__lead">저장한 상품이 없습니다.</p>
          <Link className="btn btn-primary btn-lg" to="/product">
            쇼핑하기
          </Link>
        </section>
      ) : (
        <div className="wishlist-layout">
          <section aria-label="위시 상품">
            {items.map((item) => {
              const hasDiscount =
                item.saleRate != null && item.originalPrice != null;
              return (
                <article className="wishlist-item" key={item.id}>
                  <Link
                    className="wishlist-item__thumb"
                    to={`/products/${item.id}`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      width={96}
                      height={120}
                    />
                  </Link>
                  <div className="wishlist-item__body">
                    <Link
                      className="wishlist-item__name"
                      to={`/products/${item.id}`}
                    >
                      {item.name}
                    </Link>
                    <p className="price-row">
                      {hasDiscount && (
                        <span className="price-rate">{item.saleRate}%</span>
                      )}
                      <span className="price-now">
                        {item.price.toLocaleString('ko-KR')}원
                      </span>
                      {hasDiscount && (
                        <span className="price-was">
                          {item.originalPrice.toLocaleString('ko-KR')}원
                        </span>
                      )}
                    </p>
                    <div className="wishlist-item__actions">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => addToCart(item.id)}
                      >
                        장바구니 담기
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => removeItem(item.id)}
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          <aside className="summary" aria-label="위시 요약">
            <h2>저장한 상품</h2>
            <div className="summary-row">
              <span>상품</span>
              <span>{items.length}건</span>
            </div>
            <p className="trust-line wishlist-summary__hint">
              재고·가격은 담는 시점에 다시 확인됩니다.
            </p>
            <Link className="btn btn-primary btn-block btn-lg" to="/cart">
              장바구니로
            </Link>
            <Link className="btn btn-secondary btn-block wishlist-continue" to="/">
              계속 쇼핑
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
};

export default Wishlist;
