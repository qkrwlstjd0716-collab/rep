import { useEffect, useState } from "react";
import Icon from "./Icons.jsx";

function useBackendStatus() {
  const [ok, setOk] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const check = () => {
      fetch("/api/health")
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then(() => !cancelled && setOk(true))
        .catch(() => !cancelled && setOk(false));
    };
    check();
    const id = setInterval(check, 15000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return ok;
}

export default function Header() {
  const backendOk = useBackendStatus();
  const today = new Date();
  const dateLabel = `${today.getFullYear()}. ${today.getMonth() + 1}. ${today.getDate()}.`;

  return (
    <header className="header">
      <div className="header__date">{dateLabel}</div>
      <div className="header__actions">
        <button className="header__bell" title="알림">
          <Icon name="bell" size={20} />
          <span className="header__badge">462</span>
        </button>
        <div className="header__status">
          <span className={`status-dot ${backendOk ? "status-dot--ok" : backendOk === false ? "status-dot--down" : ""}`} />
          {backendOk === null ? "백엔드 확인 중" : backendOk ? "백엔드 정상" : "백엔드 연결 안됨"}
        </div>
        <div className="header__avatar">N</div>
      </div>
    </header>
  );
}
