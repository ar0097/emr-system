import { useState } from "react";

export default function PatientForm({ onCreate }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "Male",
    contact: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onCreate(form);
    setForm({ name: "", age: "", gender: "Male", contact: "" });
  };

  return (
    <form className="emr-form" onSubmit={handleSubmit}>
      <input
        placeholder="Full name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        placeholder="Age"
        type="number"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
      />
      <select
        value={form.gender}
        onChange={(e) => setForm({ ...form, gender: e.target.value })}
      >
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>
      <input
        placeholder="Contact"
        value={form.contact}
        onChange={(e) => setForm({ ...form, contact: e.target.value })}
      />
      <button type="submit" className="emr-btn">
        Create Patient
      </button>
    </form>
  );
}
