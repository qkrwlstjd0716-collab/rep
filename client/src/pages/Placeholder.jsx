import Icon from "../components/Icons.jsx";

export default function Placeholder({ title, description, icon = "table" }) {
  return (
    <div className="page">
      <div className="page__title-row">
        <h1 className="page__title">
          <Icon name={icon} size={22} />
          {title}
        </h1>
      </div>
      {description && <p className="page__desc">{description}</p>}
      <div className="empty-state">
        <Icon name={icon} size={40} className="empty-state__icon" />
        <p>준비 중인 화면입니다.</p>
      </div>
    </div>
  );
}
