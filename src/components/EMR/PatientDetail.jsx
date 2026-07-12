import { useState } from "react";
import DiagnosisForm from "./DiagnosisForm";
import PrescriptionForm from "./PrescriptionForm";
import LabReportUpload from "./LabReportUpload";
import MedicalHistory from "./MedicalHistory";

export default function PatientDetail({
  patient,
  onAddDiagnosis,
  onAddPrescription,
  onUploadLab,
}) {
  const [tab, setTab] = useState("history");

  return (
    <div className="emr-card">
      <div className="patient-summary">
        <div>
          <h2 style={{ border: "none", margin: 0, paddingBottom: 0 }}>
            {patient.name}
          </h2>
          <div className="info">
            {patient.age && (
              <>
                <strong>Age:</strong> {patient.age} •{" "}
              </>
            )}
            <strong>Gender:</strong> {patient.gender}
            {patient.contact && (
              <>
                {" "}
                • <strong>Contact:</strong> {patient.contact}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="tabs">
        <button
          className={`tab ${tab === "history" ? "active" : ""}`}
          onClick={() => setTab("history")}
        >
          Medical History
        </button>
        <button
          className={`tab ${tab === "diagnosis" ? "active" : ""}`}
          onClick={() => setTab("diagnosis")}
        >
          Add Diagnosis
        </button>
        <button
          className={`tab ${tab === "prescription" ? "active" : ""}`}
          onClick={() => setTab("prescription")}
        >
          Add Prescription
        </button>
        <button
          className={`tab ${tab === "lab" ? "active" : ""}`}
          onClick={() => setTab("lab")}
        >
          Upload Lab Report
        </button>
      </div>

      {tab === "history" && <MedicalHistory patient={patient} />}
      {tab === "diagnosis" && <DiagnosisForm onAdd={onAddDiagnosis} />}
      {tab === "prescription" && <PrescriptionForm onAdd={onAddPrescription} />}
      {tab === "lab" && <LabReportUpload onUpload={onUploadLab} />}
    </div>
  );
}
