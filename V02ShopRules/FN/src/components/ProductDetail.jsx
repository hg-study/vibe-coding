import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import sampleProducts from '../data/sampleProducts';

const GALLERY = [
  'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=1000&q=80',
  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&q=80',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200&q=80',
  'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=200&q=80',
];

const COLORS = [
  { id: 'olive', name: '올리브', swatchClass: 'swatch--olive' },
  { id: 'navy', name: '네이비', swatchClass: 'swatch--navy' },
  { id: 'black', name: '블랙', swatchClass: 'swatch--black' },
];

const SIZES = ['S', 'M', 'L', 'XL'];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = useMemo(
    () => sampleProducts.find((p) => String(p.id) === String(id)) || sampleProducts[0],
    [id]
  );

  const [thumb, setThumb] = useState(0);
  const [color, setColor] = useState(COLORS[0]);
  const [size, setSize] = useState('M');

  const soldOut = product.label === 'sold';
  const hasDiscount = !soldOut && product.saleRate != null && product.originalPrice != null;
  const mainSrc = thumb === 0 ? product.imageUrl : GALLERY[thumb];

  return (
    <main className="container">
      <nav className="breadcrumb" aria-label="경로">
        <Link to="/">홈</Link> · 의류 · 아우터
      </nav>

      <div className="detail-layout">
        <div>
          <div className="gallery-main">
            <img src={mainSrc} alt={product.name} width={800} height={800} />
          </div>
          <div className="gallery-thumbs">
            {GALLERY.map((src, index) => (
              <button
                key={src}
                type="button"
                className={thumb === index ? 'is-active' : undefined}
                aria-label={`이미지 ${index + 1}`}
                onClick={() => setThumb(index)}
              >
                <img src={index === 0 ? product.imageUrl : src} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div>
          {product.label === 'sale' && <span className="label label-sale">SALE</span>}
          {product.label === 'new' && <span className="label label-new">NEW</span>}
          {soldOut && <span className="label label-sold">품절</span>}

          <h1 className="detail-title">{product.name}</h1>

          {product.rating != null && (
            <p className="rating">
              <span className="star" aria-hidden="true">
                ★★★★★
              </span>{' '}
              {Number(product.rating).toFixed(1)}
              {product.reviewCount != null && ` · ${product.reviewCount}개 리뷰`}
            </p>
          )}

          <p className="price-row detail-price">
            {soldOut ? (
              <span className="price-now price-now--sold">품절</span>
            ) : (
              <>
                {hasDiscount && (
                  <span className="price-rate detail-price__accent">{product.saleRate}%</span>
                )}
                <span className={`price-now${hasDiscount ? ' detail-price__accent' : ''}`}>
                  {product.price.toLocaleString('ko-KR')}원
                </span>
                {hasDiscount && (
                  <span className="price-was">
                    {product.originalPrice.toLocaleString('ko-KR')}원
                  </span>
                )}
              </>
            )}
          </p>

          {!soldOut && (
            <p className="stock">
              <span className="stock-dot" aria-hidden="true" />
              재고 있음 · 오늘 출발
            </p>
          )}

          <div className="option-block">
            <span className="option-label">색상 · {color.name}</span>
            <div className="option-row">
              {COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`chip${color.id === c.id ? ' is-active' : ''}`}
                  onClick={() => setColor(c)}
                >
                  <span className={`swatch ${c.swatchClass}`} />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="option-block">
            <span className="option-label">사이즈</span>
            <div className="option-row">
              {SIZES.map((s) => {
                const disabled = s === 'XL';
                return (
                  <button
                    key={s}
                    type="button"
                    className={`chip${size === s ? ' is-active' : ''}${disabled ? ' is-disabled' : ''}`}
                    disabled={disabled}
                    onClick={() => !disabled && setSize(s)}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            <p className="trust-line">XL 재입고 알림을 받을 수 있습니다.</p>
          </div>

          <div className="cta-row">
            <button
              className="btn btn-primary btn-lg"
              type="button"
              disabled={soldOut}
              onClick={() => navigate('/cart')}
            >
              장바구니 담기
            </button>
            <button
              className="btn btn-secondary"
              type="button"
              aria-label="위시리스트"
              onClick={() => navigate('/wishlist')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M12 21s-7-4.4-9.5-8.2C.7 9.6 2.2 6 5.5 6c1.9 0 3.2 1.1 3.9 2.1C10.1 7.1 11.4 6 13.3 6c3.3 0 4.8 3.6 3 6.8C19 16.6 12 21 12 21z" />
              </svg>
            </button>
          </div>
          <p className="trust-line">무료배송 · 30일 무료반품 · 정품 보증</p>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
