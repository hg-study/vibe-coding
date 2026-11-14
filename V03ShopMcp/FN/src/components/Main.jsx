import { Link } from 'react-router-dom';
import ProductTile from './ProductTile';
import sampleProducts from '../data/sampleProducts';

const Main = () => {
  return (
    <>
      <section className="hero" aria-label="시즌 히어로">
        <img
          className="hero__media"
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800&q=80"
          alt="겨울 아우터를 입은 모델"
          width={1800}
          height={1200}
        />
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__content">
          <p className="hero__brand">FORMA</p>
          <h1 className="hero__title">
            겨울을 입는
            <br />
            가장 고요한 방식
          </h1>
          <p className="hero__lead">아우터·니트 셀렉션. 배송비 무료, 30일 교환.</p>
          <div className="hero__cta">
            <a className="btn btn-primary btn-lg" href="#collection">
              컬렉션 보기
            </a>
          </div>
        </div>
      </section>

      <main>
        <section className="container" id="collection">
          <div className="alert alert-info">
            Egov 디자인 패턴(헤더·검색·알림·CTA)을 적용한 FORMA 홈입니다. 3만 원 이상 무료배송.
          </div>
          <div className="section-head">
            <h2 className="section-title">컬렉션</h2>
            <Link className="section-more" to="/product">
              전체 보기
            </Link>
          </div>
          <div className="bento">
            <Link className="bento__cell bento__hero" to="/product">
              <img
                className="bento__media"
                src="https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=1200&q=80"
                alt=""
              />
              <div>
                <h3>Outer Edit</h3>
                <p>가벼운 다운과 울 코트</p>
              </div>
            </Link>
            <Link className="bento__cell bento__wide" to="/product">
              <img
                className="bento__media"
                src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=900&q=80"
                alt=""
              />
              <div>
                <h3>Knit Layer</h3>
                <p>결이 살아있는 니트</p>
              </div>
            </Link>
            <Link className="bento__cell bento__wide" to="/product">
              <img
                className="bento__media"
                src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&q=80"
                alt=""
              />
              <div>
                <h3>Bag &amp; Shoe</h3>
                <p>매일 쓰는 실루엣</p>
              </div>
            </Link>
            <Link className="bento__cell bento__half" to="/product">
              <img
                className="bento__media"
                src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=900&q=80"
                alt=""
              />
              <div>
                <h3>Sale Select</h3>
                <p>시즌 오프 셀렉트</p>
              </div>
            </Link>
            <Link className="bento__cell bento__half" to="/product">
              <img
                className="bento__media"
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=80"
                alt=""
              />
              <div>
                <h3>New Drop</h3>
                <p>이번 주 입고</p>
              </div>
            </Link>
          </div>
        </section>

        <section className="container" id="recommend">
          <div className="section-head">
            <h2 className="section-title">추천 상품</h2>
            <Link className="section-more" to="/product">
              전체 보기
            </Link>
          </div>
          <div className="product-grid">
            {sampleProducts.map((product) => (
              <ProductTile key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Main;
