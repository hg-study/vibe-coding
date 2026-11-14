import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const SHIPPING_THRESHOLD = 100000;
const SHIPPING_FEE = 3000;

const Cart = () => {
  const { lines, removeItem, updateQty, subtotal } = useCart();
  const [promo, setPromo] = useState("");
  const navigate = useNavigate();

  if (lines.length === 0) {
    return (
      <div className="empty-state">
        <h2>장바구니가 비어있어요</h2>
        <p>마음에 드는 상품을 담아보세요.</p>
        <Link to="/products" className="btn-primary" style={{ display: "inline-block", marginTop: 20 }}>
          쇼핑 계속하기
        </Link>
      </div>
    );
  }

  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <>
      <h1 style={{ fontSize: 32, padding: "56px 0 36px" }}>장바구니</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {lines.map((l) => (
            <div className="cart-item" key={`${l.id}-${l.color}-${l.size}`}>
              <div className="ci-media">
                <img src={l.image} alt={l.name} />
              </div>
              <div>
                <p className="ci-name">{l.name}</p>
                <p className="ci-meta">{l.color} · {l.size} · {l.qty}개</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div className="stepper">
                    <button aria-label="수량 감소" onClick={() => updateQty(l, l.qty - 1)}>–</button>
                    <span>{l.qty}</span>
                    <button aria-label="수량 증가" onClick={() => updateQty(l, l.qty + 1)}>+</button>
                  </div>
                  <button className="ci-remove" onClick={() => removeItem(l)}>삭제</button>
                </div>
              </div>
              <p className="ci-price">₩{(l.price * l.qty).toLocaleString()}</p>
            </div>
          ))}
        </div>

        <div className="card cart-summary">
          <div className="sum-row"><span>상품 합계</span><span>₩{subtotal.toLocaleString()}</span></div>
          <div className="sum-row">
            <span>배송비</span>
            <span>{shipping === 0 ? "무료" : `₩${shipping.toLocaleString()}`}</span>
          </div>
          <div className="promo">
            <input
              type="text"
              placeholder="할인 코드"
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
            />
            <button>적용</button>
          </div>
          <div className="sum-row total"><span>총 결제금액</span><span>₩{total.toLocaleString()}</span></div>
          <button className="btn-primary" onClick={() => navigate("/checkout")}>결제하기</button>
        </div>
      </div>
    </>
  );
};

export default Cart;
