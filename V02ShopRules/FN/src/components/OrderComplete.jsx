import { Link } from 'react-router-dom';

const ORDER = {
  id: 'FM-20260728-0018',
  paidAt: '2026.07.28 14:47',
  items: 3,
  amount: 238800,
  payLabel: '카드 결제',
  shipTo: '김포마 · 서울시 강남구 테헤란로 123 FORMA 타워 8층',
};

/**
 * 주문 완료 (결제 Mockups 스텝 3 확인)
 * 기준: 04_Checkout.html steps · 디자인 가이드 토큰/패널/CTA
 */
const OrderComplete = () => {
  return (
    <main className="container">
      <h1 className="page-title">주문 완료</h1>
      <ol className="steps">
        <li className="is-current">1 배송</li>
        <li className="is-current">2 결제</li>
        <li className="is-current">3 확인</li>
      </ol>

      <div className="order-complete">
        <section className="panel order-complete__hero" aria-labelledby="order-done-title">
          <p className="order-complete__badge">완료</p>
          <h2 id="order-done-title" className="order-complete__title">
            주문이 확정되었습니다
          </h2>
          <p className="order-complete__lead">
            배송 준비 후 알림을 보내 드립니다. 주문 내역은 계정에서 확인할 수 있습니다.
          </p>

          <dl className="order-complete__meta">
            <div className="order-complete__row">
              <dt>주문번호</dt>
              <dd>{ORDER.id}</dd>
            </div>
            <div className="order-complete__row">
              <dt>결제 시각</dt>
              <dd>{ORDER.paidAt}</dd>
            </div>
            <div className="order-complete__row">
              <dt>결제 수단</dt>
              <dd>{ORDER.payLabel}</dd>
            </div>
            <div className="order-complete__row">
              <dt>배송지</dt>
              <dd>{ORDER.shipTo}</dd>
            </div>
            <div className="order-complete__row">
              <dt>상품</dt>
              <dd>{ORDER.items}건</dd>
            </div>
            <div className="order-complete__row order-complete__row--total">
              <dt>결제 금액</dt>
              <dd>{ORDER.amount.toLocaleString('ko-KR')}원</dd>
            </div>
          </dl>

          <Link className="btn btn-primary btn-block btn-lg" to="/">
            쇼핑 계속하기
          </Link>
          <Link className="btn btn-ghost btn-block order-complete__secondary" to="/user">
            계정에서 확인
          </Link>
        </section>
      </div>
    </main>
  );
};

export default OrderComplete;
