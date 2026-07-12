import { useEffect, useState } from "react";
import "./emr.css";
import PatientForm from "./PatientForm";
import PatientList from "./PatientList";
import PatientDetail from "./PatientDetail";

const uid = () => Math.random().toString(36).slice(2, 10);
const STORAGE_KEY = "emr:data:v1";

const now = (daysAgo = 0) =>
  new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();

const dummyPatients = () => {
  const diagnoses = [
    {
      id: uid(),
      title: "Type 2 Diabetes Mellitus",
      notes: "Routine follow-up. HbA1c stable.",
      date: now(14),
    },
    {
      id: uid(),
      title: "Hypertension",
      notes: "BP well controlled on current regimen.",
      date: now(30),
    },
  ];
  const prescriptions = [
    {
      id: uid(),
      drug: "Metformin",
      dosage: "500 mg twice daily",
      duration: "3 months",
      date: now(14),
    },
    {
      id: uid(),
      drug: "Lisinopril",
      dosage: "10 mg once daily",
      duration: "3 months",
      date: now(30),
    },
    {
      id: uid(),
      drug: "Atorvastatin",
      dosage: "20 mg once daily at bedtime",
      duration: "3 months",
      date: now(30),
    },
  ];
  const labReports = [
    {
      id: uid(),
      name: "Complete Blood Count.pdf",
      dataUrl:
        "https://images.sampleforms.com/wp-content/uploads/2024/02/Fake-Medical-Report-PDF-Download.pdf",
      date: now(7),
    },
    {
      id: uid(),
      name: "Lipid Panel.pdf",
      dataUrl:
        "https://images.sampleforms.com/wp-content/uploads/2024/02/Fake-Medical-Report-PDF-Download.pdf",
      date: now(21),
    },
  ];
  return [
    {
      id: uid(),
      name: "Sarah Johnson",
      age: "58",
      gender: "Female",
      contact: "+1 555-0101",
      diagnoses,
      prescriptions,
      labReports,
    },
    {
      id: uid(),
      name: "Michael Chen",
      age: "42",
      gender: "Male",
      contact: "+1 555-0102",
      diagnoses: [
        {
          id: uid(),
          title: "Acute Bronchitis",
          notes: "Prescribed bronchodilator and rest.",
          date: now(3),
        },
      ],
      prescriptions: [
        {
          id: uid(),
          drug: "Albuterol Inhaler",
          dosage: "2 puffs every 4-6 hours as needed",
          duration: "7 days",
          date: now(3),
        },
      ],
      labReports: [],
    },
    {
      id: uid(),
      name: "Emily Rodriguez",
      age: "29",
      gender: "Female",
      contact: "emily.r@example.com",
      diagnoses: [],
      prescriptions: [],
      labReports: [
        {
          id: uid(),
          name: "Thyroid Function Test.pdf",
          dataUrl:
            "https://images.sampleforms.com/wp-content/uploads/2024/02/Fake-Medical-Report-PDF-Download.pdf",
          date: now(1),
        },
      ],
    },
  ];
};

export default function EMRApp() {
  const [patients, setPatients] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);

      if (raw) {
        const data = JSON.parse(raw);

        if (data?.patients) {
          setPatients(data.patients);
          setActiveId(data.activeId ?? data.patients[0]?.id ?? null);
        } else {
          const seeded = dummyPatients();
          setPatients(seeded);
          setActiveId(seeded[0]?.id ?? null);
        }
      } else {
        const seeded = dummyPatients();
        setPatients(seeded);
        setActiveId(seeded[0]?.id ?? null);
      }
    } catch (err) {
      console.error(err);

      const seeded = dummyPatients();
      setPatients(seeded);
      setActiveId(seeded[0]?.id ?? null);
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const data = { patients, activeId };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.log("error", err);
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
