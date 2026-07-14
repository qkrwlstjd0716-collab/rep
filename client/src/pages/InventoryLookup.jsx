import { useEffect, useMemo, useState } from "react";
import Icon from "../components/Icons.jsx";

const emptyFilters = {
  product_group: "",
  category: "",
  process_warehouse: "",
  item_code: "",
  item_name: "",
  lot_number: "",
};

const emptyForm = {
  warehouse_type: "재고",
  product_group: "",
  category: "",
  process_warehouse: "",
  item_code: "",
  item_name: "",
  lot_number: "",
  quantity: "",
  unit: "EA",
};

export default function InventoryLookup() {
  const [tab, setTab] = useState("재고");
  const [filters, setFilters] = useState(emptyFilters);
  const [meta, setMeta] = useState({ productGroups: [], categories: [], processWarehouses: [] });
  const [lots, setLots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/meta")
      .then((r) => r.json())
      .then(setMeta)
      .catch(() => {});
  }, []);

  const fetchLots = () => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams({ warehouse_type: tab });
    Object.entries(filters).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    fetch(`/api/lots?${params.toString()}`)
      .then((r) => {
        if (!r.ok) throw new Error("조회 실패");
        return r.json();
      })
      .then(setLots)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchLots();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const hasFilter = useMemo(() => Object.values(filters).some(Boolean), [filters]);

  const submitNewLot = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/lots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, warehouse_type: tab }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "저장 실패");
      }
      setShowModal(false);
      setForm(emptyForm);
      fetchLots();
      fetch("/api/meta").then((r) => r.json()).then(setMeta).catch(() => {});
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page">
      <div className="page__title-row">
        <div>
          <h1 className="page__title">
            <Icon name="layers" size={22} />
            재고 조회
          </h1>
          <p className="page__desc">LOT 단위 가용재고 — MES 작업로그 자동 반영 + 수동 조정.</p>
        </div>
        <div className="page__actions">
          <button className="btn btn--icon" onClick={fetchLots} title="새로고침">
            <Icon name="refresh" size={18} />
          </button>
          <button className="btn btn--primary" onClick={() => setShowModal(true)}>
            <Icon name="plus" size={16} />
            새 LOT
          </button>
        </div>
      </div>

      <div className="tabs">
        {["재고", "완제품창고"].map((t) => (
          <button
            key={t}
            className={`tabs__item ${tab === t ? "tabs__item--active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="filter-row">
        <select
          value={filters.product_group}
          onChange={(e) => setFilters({ ...filters, product_group: e.target.value })}
        >
          <option value="">전체 제품군</option>
          {meta.productGroups.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          <option value="">전체 분류</option>
          {meta.categories.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
        <select
          value={filters.process_warehouse}
          onChange={(e) => setFilters({ ...filters, process_warehouse: e.target.value })}
        >
          <option value="">전체 공정/창고</option>
          {meta.processWarehouses.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
        <input
          placeholder="품목코드 (예: SC-00040)"
          value={filters.item_code}
          onChange={(e) => setFilters({ ...filters, item_code: e.target.value })}
        />
        <input
          placeholder="품명 (예: 스트립)"
          value={filters.item_name}
          onChange={(e) => setFilters({ ...filters, item_name: e.target.value })}
        />
        <input
          placeholder="배치 LOT 번호 (예: EE3251101)"
          value={filters.lot_number}
          onChange={(e) => setFilters({ ...filters, lot_number: e.target.value })}
        />
        <button className="btn" onClick={fetchLots}>
          검색
        </button>
        {hasFilter && (
          <button className="btn btn--ghost" onClick={() => setFilters(emptyFilters)}>
            초기화
          </button>
        )}
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      {!loading && !error && lots.length === 0 ? (
        <p className="hint-text">공정/창고를 선택하거나 품목코드·품명·LOT 번호를 입력하세요.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>품목코드</th>
                <th>품명</th>
                <th>제품군</th>
                <th>분류</th>
                <th>공정/창고</th>
                <th>LOT 번호</th>
                <th>수량</th>
                <th>단위</th>
                <th>갱신일시</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={9} className="table-loading">
                    불러오는 중...
                  </td>
                </tr>
              ) : (
                lots.map((lot) => (
                  <tr key={lot.id}>
                    <td>{lot.item_code}</td>
                    <td>{lot.item_name}</td>
                    <td>{lot.product_group}</td>
                    <td>{lot.category}</td>
                    <td>{lot.process_warehouse}</td>
                    <td>{lot.lot_number}</td>
                    <td className="num">{lot.quantity.toLocaleString()}</td>
                    <td>{lot.unit}</td>
                    <td>{lot.updated_at}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>새 LOT 등록 ({tab})</h2>
            <form onSubmit={submitNewLot} className="modal-form">
              <label>
                제품군
                <input
                  required
                  value={form.product_group}
                  onChange={(e) => setForm({ ...form, product_group: e.target.value })}
                />
              </label>
              <label>
                분류
                <input
                  required
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                />
              </label>
              <label>
                공정/창고
                <input
                  required
                  value={form.process_warehouse}
                  onChange={(e) => setForm({ ...form, process_warehouse: e.target.value })}
                />
              </label>
              <label>
                품목코드
                <input
                  required
                  value={form.item_code}
                  onChange={(e) => setForm({ ...form, item_code: e.target.value })}
                />
              </label>
              <label>
                품명
                <input
                  required
                  value={form.item_name}
                  onChange={(e) => setForm({ ...form, item_name: e.target.value })}
                />
              </label>
              <label>
                LOT 번호
                <input
                  required
                  value={form.lot_number}
                  onChange={(e) => setForm({ ...form, lot_number: e.target.value })}
                />
              </label>
              <label>
                수량
                <input
                  type="number"
                  required
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                />
              </label>
              <label>
                단위
                <input
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                />
              </label>
              <div className="modal-actions">
                <button type="button" className="btn btn--ghost" onClick={() => setShowModal(false)}>
                  취소
                </button>
                <button type="submit" className="btn btn--primary" disabled={saving}>
                  {saving ? "저장 중..." : "저장"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
