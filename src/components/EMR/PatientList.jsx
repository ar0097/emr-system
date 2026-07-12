export default function PatientList({ patients, activeId, onSelect }) {
  if (patients.length === 0) {
    return <div className="empty">No patients yet. Create one to begin.</div>;
  }
  return (
    <ul className="patient-list">
      {patients.map((p) => (
        <li
          key={p.id}
          className={`patient-item ${activeId === p.id ? "active" : ""}`}
          onClick={() => onSelect(p.id)}
        >
          <div className="name">{p.name}</div>
          <div className="meta">
            {p.age ? `${p.age} yrs • ` : ""}
            {p.gender}
            {p.contact ? ` • ${p.contact}` : ""}
          </div>
        </li>
      ))}
    </ul>
  );
}
