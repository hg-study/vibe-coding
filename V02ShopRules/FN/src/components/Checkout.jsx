import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const PAY_OPTIONS = [
  { id: 'card', label: '카드 결제' },
  { id: 'easy', label: '간편결제 (토스·카카오·네이버)' },
  { id: 'bank', label: '무통장 입금' },
];

const Checkout = () => {
  const navigate = useNavigate();
  const [pay, setPay] = useState('card');
  const [form, setForm] = useState({
    name: '김포마',
    phone: '010-1234-5678',
    zip: '06236',
    addr: '서울시 강남구 테헤란로 123',
    addr2: 'FORMA 타워 8층',
  });

  const onChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handlePay = () => {
    navigate('/order-complete');
  };

  return (
    <main className="container">
      <h1 className="page-title">결제</h1>
      <ol className="steps">
        <li className="is-current">1 배송</li>
        <li className="is-current">2 결제</li>
        <li>3 확인</li>
      </ol>

      <div className="checkout-layout">
        <div>
          <section className="panel">
            <h2>배송지</h2>
            <div className="field">
              <label htmlFor="name">받는 분</label>
              <input id="name" type="text" value={form.name} onChange={onChange('name')} />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="phone">휴대폰</label>
                <input id="phone" type="tel" value={form.phone} onChange={onChange('phone')} />
              </div>
              <div className="field">
                <label htmlFor="zip">우편번호</label>
                <input id="zip" type="text" value={form.zip} onChange={onChange('zip')} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="addr">주소</label>
              <input id="addr" type="text" value={form.addr} onChange={onChange('addr')} />
            </div>
            <div className="field">
              <label htmlFor="addr2">상세 주소</label>
              <input id="addr2" type="text" value={form.addr2} onChange={onChange('addr2')} />
            </div>
          </section>

          <section className="panel">
            <h2>결제 수단</h2>
            {PAY_OPTIONS.map((opt) => (
              <label
                key={opt.id}
                className={`pay-option${pay === opt.id ? ' is-active' : ''}`}
              >
                <input
                  type="radio"
                  name="pay"
                  checked={pay === opt.id}
                  onChange={() => setPay(opt.id)}
                />{' '}
                {opt.label}
              </label>
            ))}
          </section>
        </div>

        <aside className="summary">
          <h2>최종 결제</h2>
          <div className="summary-row">
            <span>상품 3건</span>
            <span>240,800원</span>
          </div>
          <div className="summary-row">
            <span>배송비</span>
            <span>+3,000원</span>
          </div>
          <div className="summary-row is-discount">
            <span>할인</span>
            <span>−5,000원</span>
          </div>
          <div className="summary-total">
            <span>결제 금액</span>
            <strong>238,800원</strong>
          </div>
          <p className="trust-line checkout-trust">
            주문 내용 확인 후 결제됩니다. 개인정보는 배송·결제 목적에만 사용합니다.
          </p>
          <button className="btn btn-primary btn-block btn-lg" type="button" onClick={handlePay}>
            결제하기
          </button>
          <Link className="btn btn-ghost btn-block" to="/cart">
            장바구니로
          </Link>
        </aside>
      </div>
    </main>
  );
};

export default Checkout;
