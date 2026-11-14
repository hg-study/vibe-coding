import ProductTile from './ProductTile';

/**
 * 레거시 ProductCard — Mockups ProductTile로 위임 (기존 props 호환)
 */
const ProductCard = ({
  id,
  name,
  imageUrl,
  price,
  originalPrice,
  saleRate,
  rating,
  reviewCount,
  label,
  soldOut = false,
  to,
}) => {
  const product = {
    id,
    name,
    imageUrl,
    price,
    originalPrice,
    saleRate,
    rating,
    reviewCount,
    label: soldOut ? 'sold' : label,
  };

  if (to) {
    return (
      <div className="product-card-legacy">
        <ProductTile product={{ ...product, id: id ?? 'legacy' }} />
      </div>
    );
  }

  return <ProductTile product={product} />;
};

export default ProductCard;
