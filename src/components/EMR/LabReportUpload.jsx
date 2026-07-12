import { useState } from "react";

export default function LabReportUpload({ onUpload }) {
  const [status, setStatus] = useState("");

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUpload(file.name, reader.result);
      setStatus(`Uploaded: ${file.name}`);
      e.target.value = "";
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="emr-form">
      <input type="file" onChange={handleFile} />
      {status && (
        <div className="meta" style={{ fontSize: 12, color: "#667085" }}>
          {status}
        </div>
      )}
    </div>
  );
}
