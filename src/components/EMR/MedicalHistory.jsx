export default function MedicalHistory({ patient }) {
  const hasData =
    patient.diagnoses.length ||
    patient.prescriptions.length ||
    patient.labReports.length;

  if (!hasData) {
    return <div className="empty">No medical history recorded yet.</div>;
  }

  return (
    <div>
      {patient.diagnoses.length > 0 && (
        <>
          <h3>
            Diagnoses <span className="pill">{patient.diagnoses.length}</span>
          </h3>
          <ul className="record-list">
            {patient.diagnoses.map((d) => (
              <li key={d.id} className="record-item">
                <div className="title">{d.title}</div>
                <div className="date">{new Date(d.date).toLocaleString()}</div>
                {d.notes && <div className="body">{d.notes}</div>}
              </li>
            ))}
          </ul>
        </>
      )}

      {patient.prescriptions.length > 0 && (
        <>
          <h3>
            Prescriptions{" "}
            <span className="pill">{patient.prescriptions.length}</span>
          </h3>
          <ul className="record-list">
            {patient.prescriptions.map((p) => (
              <li key={p.id} className="record-item">
                <div className="title">{p.drug}</div>
                <div className="date">{new Date(p.date).toLocaleString()}</div>
                <div className="body">
                  {p.dosage && (
                    <>
                      Dosage: {p.dosage}
                      <br />
                    </>
                  )}
                  {p.duration && <>Duration: {p.duration}</>}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {patient.labReports.length > 0 && (
        <>
          <h3>
            Lab Reports{" "}
            <span className="pill">{patient.labReports.length}</span>
          </h3>
          <ul className="record-list">
            {patient.labReports.map((r) => (
              <li key={r.id} className="record-item">
                <div className="title">{r.name}</div>
                <div className="date">{new Date(r.date).toLocaleString()}</div>
                <div className="body">
                  <a
                    href={r.dataUrl}
                    target="_blank"
                    rel="noreferrer"
                    download={r.name}
                  >
                    View / Download
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
