import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const PAYMENT_METHODS = ["신용·체크카드", "무통장 입금", "카카오페이"];

const Checkout = () => {
  const { lines, subtotal, clearCart } = useCart();
  const [payment, setPayment] = useState(PAYMENT_METHODS[0]);
  const [complete, setComplete] = useState(false);

  if (complete) {
    return (
      <div className="order-complete">
        <div className="denied-mark">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1>주문이 접수되었습니다</h1>
        <p>주문해주셔서 감사합니다. 결제·배송 연동은 추후 단계에서 실제로 처리됩니다.</p>
        <Link to="/" className="btn-primary" style={{ display: "inline-block" }}>홈으로 돌아가기</Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="empty-state">
        <h2>장바구니가 비어있어요</h2>
        <p>결제할 상품을 먼저 담아주세요.</p>
        <Link to="/products" className="btn-primary" style={{ display: "inline-block", marginTop: 20 }}>
          쇼핑 계속하기
        </Link>
      </div>
    );
  }

  const shipping = subtotal >= 100000 ? 0 : 3000;
  const total = subtotal + shipping;

  const handlePay = (e) => {
    e.preventDefault();
    // TODO: 실제 결제 연동은 추후 작업에서 진행 (현재는 UI Mockups 확인용 샘플)
    clearCart();
    setComplete(true);
  };

  return (
    <>
      <h1 style={{ fontSize: 32, padding: "56px 0 8px" }}>결제하기</h1>
      <p className="kicker" style={{ marginBottom: 0 }}>
        장바구니 {lines.length}건 · ₩{subtotal.toLocaleString()}
      </p>
      <form onSubmit={handlePay} className="checkout-layout">
        <div>
          <div className="checkout-section">
            <h3>배송지</h3>
            <div className="form-grid" style={{ paddingBottom: 0 }}>
              <div><label htmlFor="co-name">받는 사람</label><input id="co-name" type="text" placeholder="홍길동" required /></div>
              <div><label htmlFor="co-phone">연락처</label><input id="co-phone" type="text" placeholder="010-0000-0000" required /></div>
              <div className="span-2"><label htmlFor="co-address">주소</label><input id="co-address" type="text" placeholder="도로명 주소를 입력하세요" required /></div>
              <div className="span-2"><label htmlFor="co-memo">배송 메모</label><input id="co-memo" type="text" placeholder="부재 시 문 앞에 놓아주세요" /></div>
            </div>
          </div>
          <div className="checkout-section">
            <h3>결제 수단</h3>
            {PAYMENT_METHODS.map((m) => (
              <div
                key={m}
                className={`radio-card${payment === m ? " active" : ""}`}
                onClick={() => setPayment(m)}
              >
                <span className="radio-dot" />
                {m}
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          {lines.map((l) => (
            <div
              className="cart-item"
              key={`${l.id}-${l.color}-${l.size}`}
              style={{ gridTemplateColumns: "56px 1fr auto", padding: "0 0 16px", borderBottom: "1px solid var(--stone)", marginBottom: 16 }}
            >
              <div className="ci-media" style={{ width: 56 }}><img src={l.image} alt={l.name} /></div>
              <div><p className="ci-name" style={{ fontSize: 13 }}>{l.name} · {l.size}</p></div>
              <p className="ci-price">₩{(l.price * l.qty).toLocaleString()}</p>
            </div>
          ))}
          <div className="order-line"><span>상품 합계</span><span>₩{subtotal.toLocaleString()}</span></div>
          <div className="order-line"><span>배송비</span><span>{shipping === 0 ? "무료" : `₩${shipping.toLocaleString()}`}</span></div>
          <div className="sum-row total"><span>총 결제금액</span><span>₩{total.toLocaleString()}</span></div>
          <button type="submit" className="btn-primary" style={{ width: "100%", marginTop: 16 }}>
            ₩{total.toLocaleString()} 결제하기
          </button>
        </div>
      </form>
    </>
  );
};

export default Checkout;
