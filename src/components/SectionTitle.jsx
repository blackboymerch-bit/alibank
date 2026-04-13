export default function SectionTitle({ title, subtitle, action }) {
  return (
    <div className="sectionTitle">
      <div>
        <h3>{title}</h3>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
      {action ? <button className="ghostBtn">{action}</button> : null}
    </div>
  );
}
