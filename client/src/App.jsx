import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import Placeholder from "./pages/Placeholder.jsx";
import InventoryLookup from "./pages/InventoryLookup.jsx";

export default function App() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="layout__main">
        <Header />
        <div className="layout__content">
          <Routes>
            <Route
              path="/"
              element={<Placeholder title="대시보드" icon="grid" description="주요 생산/재고 지표 요약." />}
            />
            <Route
              path="/orders"
              element={<Placeholder title="오더 관리" icon="clipboard" description="생산 오더 등록 및 관리." />}
            />
            <Route
              path="/order-status"
              element={<Placeholder title="오더 현황" icon="calendar" description="진행 중인 오더 현황." />}
            />
            <Route
              path="/production-plan"
              element={<Placeholder title="생산 계획" icon="table" description="일자별 생산 계획." />}
            />
            <Route
              path="/working-day"
              element={<Placeholder title="Working Day" icon="calendar" description="가동일 캘린더 관리." />}
            />
            <Route
              path="/room-chat"
              element={<Placeholder title="룸 채팅" icon="chat" description="팀 커뮤니케이션." />}
            />
            <Route
              path="/long-term-plan"
              element={<Placeholder title="장기계획" icon="trend" description="중장기 생산/수요 계획." />}
            />
            <Route
              path="/stock-available"
              element={<Placeholder title="가용재고 (제품)" icon="box" description="제품 기준 가용재고 요약." />}
            />
            <Route path="/materials" element={<InventoryLookup />} />
            <Route
              path="/stock-point-in-time"
              element={<Placeholder title="시점 재고" icon="calendar" description="특정 시점 기준 재고 스냅샷." />}
            />
            <Route
              path="/production-status"
              element={<Placeholder title="생산현황" icon="chart" description="생산 실적 분석." />}
            />
          </Routes>
        </div>
      </div>
    </div>
  );
}
