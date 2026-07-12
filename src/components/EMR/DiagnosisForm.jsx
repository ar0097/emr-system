import { useState } from "react";

export default function DiagnosisForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, notes);
    setTitle("");
    setNotes("");
  };

  return (
    <form className="emr-form" onSubmit={submit}>
      <input
        placeholder="Diagnosis (e.g. Hypertension)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Clinical notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <button className="emr-btn" type="submit">
        Add Diagnosis
      </button>
    </form>
  );
}
