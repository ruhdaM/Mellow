import "./MetricCard.css";

function MetricCard({ title, value, unit, icon: Icon }) {
  return (
    <article className="metric-card">
      <div className="metric-header">
        <Icon size={20} strokeWidth={1.8} />
        <p className="metric-title">{title}</p>
      </div>
      <div className="metric-content">
        <h2 className="metric-value">{value}</h2>
        <span className="metric-unit">{unit}</span>
      </div>
    </article>
  );
}

export default MetricCard;
