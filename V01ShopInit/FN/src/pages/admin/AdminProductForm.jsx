import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../../api/axiosConfig";

const COLOR_PALETTE = [
  { name: "세이지", hex: "#B7C0A6" },
  { name: "잉크 블랙", hex: "#1B1D18" },
  { name: "스톤", hex: "#CFCABB" },
  { name: "오트밀", hex: "#DDD6C4" },
  { name: "클레이", hex: "#C9AC92" },
];

const DEFAULT_SIZES = ["S", "M", "L", "XL"].map((size) => ({ size, inStock: true }));

const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);

  const [loading, setLoading] = useState(editing);
  const [loadError, setLoadError] = useState(null);
  const [submitError, setSubmitError] = useState(null);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [material, setMaterial] = useState("");
  const [description, setDescription] = useState("");
  const [care, setCare] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [colors, setColors] = useState([]);
  const [sizes, setSizes] = useState(DEFAULT_SIZES);
  const [productName, setProductName] = useState("");

  useEffect(() => {
    if (!editing) return;
    api.get(`/products/${id}`)
      .then((resp) => {
        const p = resp.data;
        setName(p.name);
        setProductName(p.name);
        setCategory(p.category);
        setPrice(p.price);
        setMaterial(p.material);
        setDescription(p.description);
        setCare(p.care);
        setImageUrl(p.images?.[0] ?? "");
        setColors(p.colors ?? []);
        setSizes(p.sizes ?? DEFAULT_SIZES);
      })
      .catch(() => setLoadError("상품을 찾을 수 없어요."))
      .finally(() => setLoading(false));
  }, [id, editing]);

  if (loading) {
    return <div className="empty-state"><p>불러오는 중...</p></div>;
  }

  if (loadError) {
    return (
      <div className="empty-state">
        <h2>상품을 찾을 수 없어요</h2>
        <p>목록에서 다시 선택해주세요.</p>
        <Link to="/admin/products" className="btn-primary" style={{ display: "inline-block", marginTop: 20 }}>
          상품 관리로 돌아가기
        </Link>
      </div>
    );
  }

  const toggleColor = (c) => {
    setColors((prev) =>
      prev.some((x) => x.name === c.name) ? prev.filter((x) => x.name !== c.name) : [...prev, c]
    );
  };

  const toggleSize = (size) => {
    setSizes((prev) => prev.map((s) => (s.size === size ? { ...s, inStock: !s.inStock } : s)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError(null);
    const payload = {
      name,
      category,
      price: Number(price) || 0,
      material,
      description,
      care,
      colors,
      sizes,
      images: [imageUrl || "https://picsum.photos/id/1005/800/1000"],
    };
    const request = editing
      ? api.put(`/admin/products/${id}`, payload)
      : api.post("/admin/products", payload);

    request
      .then(() => navigate("/admin/products"))
      .catch(() => setSubmitError("저장에 실패했습니다. 권한을 확인해주세요."));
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
          <h1 style={{ fontSize: 28 }}>{editing ? `상품 수정 — ${productName}` : "새 상품 등록"}</h1>
        </div>
      </div>

      {submitError && <p className="form-error">{submitError}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div>
            <label htmlFor="p-name">상품명</label>
            <input id="p-name" type="text" placeholder="예: 롱 울 코트" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div>
            <label htmlFor="p-category">카테고리</label>
            <input id="p-category" type="text" placeholder="예: 아우터" value={category} onChange={(e) => setCategory(e.target.value)} required />
          </div>
          <div>
            <label htmlFor="p-price">가격</label>
            <input id="p-price" type="number" placeholder="예: 428000" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>
          <div>
            <label htmlFor="p-material">소재</label>
            <input id="p-material" type="text" placeholder="예: 울 80% 캐시미어 20%" value={material} onChange={(e) => setMaterial(e.target.value)} />
          </div>
          <div className="span-2">
            <label htmlFor="p-desc">상품 설명</label>
            <textarea id="p-desc" placeholder="상품 상세 설명을 입력하세요" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div className="span-2">
            <label htmlFor="p-care">소재 및 케어 안내</label>
            <textarea id="p-care" placeholder="드라이클리닝 전용. 직사광선을 피해 보관하세요." value={care} onChange={(e) => setCare(e.target.value)} />
          </div>
          <div className="span-2">
            <label>컬러</label>
            <div className="chip-input-row">
              {COLOR_PALETTE.map((c) => (
                <button
                  type="button"
                  key={c.name}
                  className={`pill${colors.some((x) => x.name === c.name) ? " active" : ""}`}
                  onClick={() => toggleColor(c)}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
          <div className="span-2">
            <label>사이즈 / 재고</label>
            <div className="chip-input-row">
              {sizes.map((s) => (
                <button
                  type="button"
                  key={s.size}
                  className={`size-pill${s.inStock ? " active" : ""}`}
                  onClick={() => toggleSize(s.size)}
                >
                  {s.size}{!s.inStock && " (품절)"}
                </button>
              ))}
            </div>
          </div>
          <div className="span-2">
            <label htmlFor="p-image">이미지 URL</label>
            <input id="p-image" type="text" placeholder="https://..." value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">{editing ? "변경사항 저장" : "상품 등록"}</button>
          <button type="button" className="btn-ghost" onClick={() => navigate("/admin/products")}>취소</button>
        </div>
      </form>
    </>
  );
};

export default AdminProductForm;
