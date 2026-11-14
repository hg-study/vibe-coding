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
  const [tab, setTab] = useState('info');

  const soldOut = product.label === 'sold';
  const hasDiscount = !soldOut && product.saleRate != null && product.originalPrice != null;
  const mainSrc = thumb === 0 ? product.imageUrl : GALLERY[thumb];

  return (
    <main className="container">
      <nav className="breadcrumb" aria-label="경로">
        <Link to="/">홈</Link>
        <span aria-hidden="true"> / </span>
        <Link to="/product">의류</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">아우터</span>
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
          <span className="label label-info" style={{ marginLeft: 6 }}>
            무료배송
          </span>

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
            <div className="alert alert-info">
              평일 14시 이전 주문 시 당일 출고 · 30일 교환
            </div>
          )}

          <div className="field">
            <label htmlFor="pdp-color">색상</label>
            <select
              id="pdp-color"
              className="select"
              value={color.id}
              onChange={(e) => {
                const next = COLORS.find((c) => c.id === e.target.value);
                if (next) setColor(next);
              }}
            >
              {COLORS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="option-block">
            <span className="option-label">사이즈 · {size}</span>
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
              위시리스트
            </button>
          </div>

          <ul className="egov-tabs" role="tablist">
            <li>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'info'}
                onClick={() => setTab('info')}
              >
                상품정보
              </button>
            </li>
            <li>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'ship'}
                onClick={() => setTab('ship')}
              >
                배송/교환
              </button>
            </li>
            <li>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'review'}
                onClick={() => setTab('review')}
              >
                리뷰
              </button>
            </li>
          </ul>

          {tab === 'info' && (
            <div className="egov-accordion">
              <details open>
                <summary>소재 / 세탁</summary>
                <div className="panel-body">겉감 나일론 100% · 충전재 구스다운. 드라이클리닝 권장.</div>
              </details>
              <details>
                <summary>사이즈 가이드</summary>
                <div className="panel-body">모델 178cm / 68kg · M 착용.</div>
              </details>
            </div>
          )}
          {tab === 'ship' && (
            <div className="alert alert-info">
              무료배송 · 수령 후 7일 이내 미착용·택 부착 시 교환/반품 가능
            </div>
          )}
          {tab === 'review' && (
            <p className="trust-line" style={{ marginTop: 16 }}>
              아직 등록된 리뷰가 없습니다.
            </p>
          )}
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
