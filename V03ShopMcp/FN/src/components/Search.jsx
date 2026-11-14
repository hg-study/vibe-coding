import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductTile from './ProductTile';
import sampleProducts from '../data/sampleProducts';

/**
 * 검색 결과 — 헤더 검색과 연결
 * Mockups: 밑줄형 검색 · 보더리스 ProductTile 그리드
 */
const Search = () => {
  const [params] = useSearchParams();
  const q = (params.get('q') || '').trim();

  const results = useMemo(() => {
    if (!q) return [];
    const key = q.toLowerCase();
    return sampleProducts.filter((p) =>
      p.name.toLowerCase().includes(key)
    );
  }, [q]);

  return (
    <main className="container">
      <h1 className="page-title">
        검색 결과
        {q ? <span> “{q}”</span> : null}
      </h1>

      {!q && (
        <section className="search-empty" aria-label="검색어 없음">
          <div className="alert alert-info">상단 통합검색에 상품명을 입력해 주세요.</div>
          <p className="search-empty__lead">
            예: 니트, 재킷, 부츠
          </p>
          <Link className="btn btn-primary btn-lg" to="/product">
            상품 둘러보기
          </Link>
        </section>
      )}

      {q && results.length === 0 && (
        <section className="search-empty" aria-label="검색 결과 없음">
          <p className="search-empty__lead">
            “{q}”에 해당하는 상품이 없습니다.
          </p>
          <Link className="btn btn-primary btn-lg" to="/product">
            전체 상품 보기
          </Link>
        </section>
      )}

      {q && results.length > 0 && (
        <>
          <div className="section-head">
            <p className="search-count">{results.length}건</p>
            <Link className="section-more" to="/product">
              전체 보기
            </Link>
          </div>
          <div className="product-grid">
            {results.map((product) => (
              <ProductTile key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </main>
  );
};

export default Search;
