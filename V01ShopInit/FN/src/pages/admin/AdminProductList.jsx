import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axiosConfig";

const stockSummary = (sizes) => {
  const outOfStock = sizes.filter((s) => !s.inStock).map((s) => s.size);
  if (outOfStock.length === 0) return { text: "전 사이즈 재고있음", low: false };
  if (outOfStock.length === sizes.length) return { text: "품절", low: true };
  return { text: `${outOfStock.join("·")} 품절`, low: true };
};

const AdminProductList = () => {
  const [list, setList] = useState([]);
  const [error, setError] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  const load = () => {
    api.get("/products")
      .then((resp) => setList(resp.data))
      .catch(() => setError("상품 목록을 불러오지 못했습니다."));
  };

  useEffect(() => { load(); }, []);

  const confirmDelete = () => {
    setDeleteError(null);
    api.delete(`/admin/products/${pendingDelete.id}`)
      .then(() => {
        setPendingDelete(null);
        load();
      })
      .catch(() => setDeleteError("삭제에 실패했습니다. 권한을 확인해주세요."));
  };

  return (
    <>
      <div className="admin-head">
        <div>
          <span className="role-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6z" />
            </svg>
            ROLE_ADMIN 전용
          </span>
          <h1 style={{ fontSize: 28 }}>상품 관리</h1>
        </div>
        <Link to="/admin/products/new" className="btn-primary">+ 새 상품 등록</Link>
      </div>

      {error && <p className="form-error">{error}</p>}

      <table className="admin-table">
        <thead>
          <tr>
            <th>상품</th><th>카테고리</th><th>가격</th><th>재고</th><th style={{ textAlign: "right" }}>관리</th>
          </tr>
        </thead>
        <tbody>
          {list.map((p) => {
            const stock = stockSummary(p.sizes);
            return (
              <tr key={p.id}>
                <td>
                  <div className="admin-name-cell">
                    <div className="admin-thumb"><img src={p.images[0]} alt={p.name} /></div>
                    {p.name}
                  </div>
                </td>
                <td>{p.category}</td>
                <td className="p-price">₩{p.price.toLocaleString()}</td>
                <td><span className={`stock-chip${stock.low ? " low" : ""}`}>{stock.text}</span></td>
                <td>
                  <div className="row-actions">
                    <Link to={`/admin/products/${p.id}/edit`}><button type="button">수정</button></Link>
                    <button type="button" className="danger-text" onClick={() => setPendingDelete(p)}>삭제</button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {list.length === 0 && !error && (
        <div className="empty-state">
          <h2>등록된 상품이 없어요</h2>
          <p>새 상품을 등록해보세요.</p>
        </div>
      )}

      {pendingDelete && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h2>{pendingDelete.name}을(를) 삭제하시겠어요?</h2>
            <p>삭제하면 관리자 목록에서 즉시 사라지며 되돌릴 수 없습니다.</p>
            {deleteError && <p className="form-error">{deleteError}</p>}
            <div className="modal-actions">
              <button className="btn-ghost" onClick={() => setPendingDelete(null)}>취소</button>
              <button className="btn-primary" onClick={confirmDelete}>삭제</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminProductList;
