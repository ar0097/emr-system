import { useEffect, useState } from "react";
import "./emr.css";
import PatientForm from "./PatientForm";
import PatientList from "./PatientList";
import PatientDetail from "./PatientDetail";

const uid = () => Math.random().toString(36).slice(2, 10);
const STORAGE_KEY = "emr:data:v1";

export default function EMRApp() {
  const [patients, setPatients] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        setPatients(data.patients || []);
        setActiveId(data.activeId ?? null);
      }
    } catch (err) {
      console.log("error", err);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const data = { patients, activeId };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch(err) {
      console.log("error",err);
    }
  }, [patients, activeId, hydrated]);

  const active = patients.find((p) => p.id === activeId) || null;

  const createPatient = (input) => {
    const p = {
      id: uid(),
      ...input,
      diagnoses: [],
      prescriptions: [],
      labReports: [],
    };
    setPatients((prev) => [p, ...prev]);
    setActiveId(p.id);
  };

  const updateActive = (fn) => {
    setPatients((prev) => prev.map((p) => (p.id === activeId ? fn(p) : p)));
  };

  const addDiagnosis = (title, notes) =>
    updateActive((p) => ({
      ...p,
      diagnoses: [
        { id: uid(), title, notes, date: new Date().toISOString() },
        ...p.diagnoses,
      ],
    }));

  const addPrescription = (drug, dosage, duration) =>
    updateActive((p) => ({
      ...p,
      prescriptions: [
        { id: uid(), drug, dosage, duration, date: new Date().toISOString() },
        ...p.prescriptions,
      ],
    }));

  const uploadLab = (name, dataUrl) =>
    updateActive((p) => ({
      ...p,
      labReports: [
        { id: uid(), name, dataUrl, date: new Date().toISOString() },
        ...p.labReports,
      ],
    }));

  return (
    <div className="emr-app">
      <header className="emr-header">
        <h1>Electronic Medical Records</h1>
        <p>Manage patients, diagnoses, prescriptions and lab reports</p>
      </header>

      <div className="emr-layout">
        <aside>
          <div className="emr-card">
            <h2>New Patient</h2>
            <PatientForm onCreate={createPatient} />
          </div>
          <div className="emr-card" style={{ marginTop: 20 }}>
            <h2>Patients</h2>
            <PatientList
              patients={patients}
              activeId={activeId}
              onSelect={setActiveId}
            />
          </div>
        </aside>

        <main>
          {active ? (
            <PatientDetail
              patient={active}
              onAddDiagnosis={addDiagnosis}
              onAddPrescription={addPrescription}
              onUploadLab={uploadLab}
            />
          ) : (
            <div className="emr-card">
              <div className="empty">
                Select a patient or create a new record to get started.
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
