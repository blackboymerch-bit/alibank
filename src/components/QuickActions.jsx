import { quickActions } from "../data/mockData";

export default function QuickActions() {
  return (
    <div className="quickGrid">
      {quickActions.map((item) => (
        <button key={item.title} className="quickCard glass">
          <div className="quickIcon">{item.icon}</div>
          <strong>{item.title}</strong>
          <p>{item.subtitle}</p>
        </button>
      ))}
    </div>
  );
}
