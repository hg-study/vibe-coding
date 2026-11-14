import { useState } from 'react';
import { Link } from 'react-router-dom';

const INITIAL_ITEMS = [
  {
    id: 1,
    name: '유틸리티 다운 재킷 올리브',
    opt: '올리브 · M',
    price: 129000,
    qty: 1,
    imageUrl: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=300&q=80',
  },
  {
    id: 2,
    name: '메리노 울 크루넥 니트',
    opt: '차콜 · L',
    price: 89000,
    qty: 1,
    imageUrl: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&q=80',
  },
  {
    id: 3,
    name: '미니멀 크로스백 블랙',
    opt: '블랙 · Free',
    price: 72000,
    qty: 1,
    imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=80',
  },
];

const Cart = () => {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [selectAll, setSelectAll] = useState(true);

  const updateQty = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      )
    );
  };

  const goodsTotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = 49200;
  const shipping = 0;
  const payable = goodsTotal - discount + shipping;

  return (
    <main className="container">
      <ol className="checkout-steps" aria-label="주문 단계">
        <li className="is-current">장바구니</li>
        <li>결제</li>
        <li>완료</li>
      </ol>

      <h1 className="page-title">
        장바구니 <span>{items.length}</span>
      </h1>

      <div className="alert alert-info">
        3만 원 이상 무료배송 · 선택 상품만 주문할 수 있습니다.
      </div>

      <div className="cart-layout">
        <section className="panel" aria-label="담긴 상품">
          <div className="cart-select-bar">
            <label className="check" style={{ marginBottom: 0 }}>
              <input
                type="checkbox"
                checked={selectAll}
                onChange={(e) => setSelectAll(e.target.checked)}
              />
              전체 선택
            </label>
            <button className="btn btn-text" type="button">
              선택 삭제
            </button>
          </div>

          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <div className="cart-item__thumb">
                <img src={item.imageUrl} alt={item.name} width={96} height={96} />
              </div>
              <div>
                <h2 className="cart-item__name">{item.name}</h2>
                <p className="cart-item__opt">{item.opt}</p>
                <div className="stepper" aria-label="수량">
                  <button type="button" aria-label="감소" onClick={() => updateQty(item.id, -1)}>
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button type="button" aria-label="증가" onClick={() => updateQty(item.id, 1)}>
                    +
                  </button>
                </div>
              </div>
              <div className="cart-item__price">
                {(item.price * item.qty).toLocaleString('ko-KR')}원
              </div>
            </article>
          ))}
        </section>

        <aside className="summary" aria-label="주문 요약">
          <h2>주문 요약</h2>
          <div className="summary-row">
            <span>상품 금액</span>
            <span>{goodsTotal.toLocaleString('ko-KR')}원</span>
          </div>
          <div className="summary-row">
            <span>배송비</span>
            <span>{shipping === 0 ? '무료' : `+${shipping.toLocaleString('ko-KR')}원`}</span>
          </div>
          <div className="summary-row is-discount">
            <span>할인</span>
            <span>−{discount.toLocaleString('ko-KR')}원</span>
          </div>
          <div className="summary-total">
            <span>결제 예정</span>
            <strong>{payable.toLocaleString('ko-KR')}원</strong>
          </div>
          <Link className="btn btn-primary btn-block btn-lg" to="/checkout">
            주문하기
          </Link>
          <Link className="btn btn-outline btn-block cart-continue" to="/">
            계속 쇼핑
          </Link>
        </aside>
      </div>
    </main>
  );
};

export default Cart;
