import { useState } from "react";

export default function PrescriptionForm({ onAdd }) {
  const [drug, setDrug] = useState("");
  const [dosage, setDosage] = useState("");
  const [duration, setDuration] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!drug.trim()) return;
    onAdd(drug, dosage, duration);
    setDrug("");
    setDosage("");
    setDuration("");
  };

  return (
    <form className="emr-form" onSubmit={submit}>
      <input
        placeholder="Medication"
        value={drug}
        onChange={(e) => setDrug(e.target.value)}
      />
      <input
        placeholder="Dosage (e.g. 500mg twice daily)"
        value={dosage}
        onChange={(e) => setDosage(e.target.value)}
      />
      <input
        placeholder="Duration (e.g. 7 days)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />
      <button className="emr-btn" type="submit">
        Add Prescription
      </button>
    </form>
  );
}
