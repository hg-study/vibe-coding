import ProductTile from './ProductTile';
import sampleProducts from '../data/sampleProducts';

const Product = () => {
  return (
    <main>
      <section className="container">
        <div className="section-head">
          <h1 className="page-title">추천 상품</h1>
        </div>
        <div className="product-grid">
          {sampleProducts.map((product) => (
            <ProductTile key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Product;
