import { Link } from 'react-router-dom';
import './ProductTile.css';

/**
 * 보더리스 상품 타일
 * 기준: DOCS/DESIGN/Mockups/01_Home.html · MockupTokens.css · 2026_UIUX_디자인가이드 §7-3~7-7, §11
 *
 * 구성: 이미지 → (선택) 라벨 → 상품명 → 가격 → 별점
 *
 * @param {{ product: {
 *   id: string|number,
 *   name: string,
 *   imageUrl: string,
 *   price: number,
 *   originalPrice?: number,
 *   saleRate?: number,
 *   label?: 'sale' | 'new' | 'sold',
 *   rating?: number,
 *   reviewCount?: number,
 * } }} props
 */
function ProductTile({ product }) {
  const {
    id,
    name,
    imageUrl,
    price,
    originalPrice,
    saleRate,
    label,
    rating,
    reviewCount,
  } = product;

  const soldOut = label === 'sold';
  const hasDiscount =
    !soldOut && saleRate != null && originalPrice != null;

  return (
    <article className={`product-tile${soldOut ? ' is-sold' : ''}`}>
      <Link to={`/products/${id}`} className="product-tile__media">
        <img
          src={imageUrl}
          alt={name}
          width={480}
          height={640}
        />
      </Link>

      {label === 'sale' && <span className="label label-sale">SALE</span>}
      {label === 'new' && <span className="label label-new">NEW</span>}
      {label === 'sold' && <span className="label label-sold">품절</span>}

      <h3 className="product-tile__name">{name}</h3>

      <p className="price-row">
        {soldOut ? (
          <span className="price-now price-now--sold">품절</span>
        ) : (
          <>
            {hasDiscount && (
              <span className="price-rate">{saleRate}%</span>
            )}
            <span className="price-now">
              {price.toLocaleString('ko-KR')}원
            </span>
            {hasDiscount && (
              <span className="price-was">
                {originalPrice.toLocaleString('ko-KR')}원
              </span>
            )}
          </>
        )}
      </p>

      {rating != null && (
        <p className="rating">
          <span className="star" aria-hidden="true">
            ★
          </span>{' '}
          {Number(rating).toFixed(1)}
          {reviewCount != null && ` (${reviewCount})`}
        </p>
      )}
    </article>
  );
}

export default ProductTile;
