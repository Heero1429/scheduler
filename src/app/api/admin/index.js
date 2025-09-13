// pages/admin/index.jsx
import React, { useState } from "react";
import Papa from "papaparse";
import axios from "axios";

export default function AdminUpload() {
  const [fileName, setFileName] = useState("");
  const [previewRows, setPreviewRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => {
        setPreviewRows(res.data.slice(0, 10)); // preview first 10 rows
      },
      error: (err) => {
        alert("CSV parse error: " + err.message);
      },
    });
  }

  async function sendToApi() {
    setLoading(true);
    try {
      // parse entire file again (or store parsed earlier)
      // For simplicity, re-read the file using file input
      const input = document.getElementById("csvInput");
      const file = input.files[0];
      if (!file) { alert("Select a CSV file first"); setLoading(false); return; }

      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: async (res) => {
          const classes = res.data;
          const resp = await axios.post("/api/admin/upload-classes", { classes });
          setResults(resp.data);
          alert("Upload finished. Check results below.");
          setLoading(false);
        },
        error: (err) => { alert("CSV parse error: " + err.message); setLoading(false); }
      });

    } catch (err) {
      console.error(err);
      alert("Error uploading: " + (err.message || err));
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Admin — Upload Classes (CSV)</h1>
      <p>CSV column headers should match: <strong>Class Code, Course Code, Course Description, Lec Units, Lab Units, RLE Units, Day, Time, Block, Room, Faculty, Faculty eMail</strong></p>

      <input id="csvInput" type="file" accept=".csv" onChange={handleFile} />
      <div style={{ marginTop: 12 }}>
        <button onClick={sendToApi} disabled={loading || !fileName}>
          {loading ? "Uploading..." : "Upload CSV to Server"}
        </button>
      </div>

      {previewRows.length > 0 && (
        <div style={{ marginTop: 18 }}>
          <h3>Preview (first 10 rows)</h3>
          <table border="1" cellPadding="6">
            <thead>
              <tr>
                {Object.keys(previewRows[0] || {}).map((h) => <th key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {previewRows.map((r, i) => (
                <tr key={i}>
                  {Object.values(r).map((v, j) => <td key={j}>{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {results && (
        <div style={{ marginTop: 18 }}>
          <h3>Upload Results</h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>{JSON.stringify(results, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
