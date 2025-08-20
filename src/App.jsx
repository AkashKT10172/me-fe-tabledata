// CRIO_SOLUTION_START_MODULE_ONE
import { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({ place: "", name: "", age: "" });
  const [rows, setRows] = useState([]);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: "" }));
  };

  const validate = () => {
    const er = {};
    if (!form.place.trim()) er.place = "Place is required";
    if (!form.name.trim()) er.name = "Name is required";
    const ageNum = Number(form.age);
    if (!form.age.trim()) er.age = "Age is required";
    else if (Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120)
      er.age = "Enter a valid age (1–120)";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const addRow = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setRows((r) => [
      ...r,
      { id: Date.now(), place: form.place.trim(), name: form.name.trim(), age: Number(form.age) },
    ]);
    setForm({ place: "", name: "", age: "" });
  };

  const clearForm = () => setForm({ place: "", name: "", age: "" });
  const removeRow = (id) => setRows((r) => r.filter((x) => x.id !== id));

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Add People to Table</h1>
        <p className="sub">Enter Place, Name, and Age, then click Add.</p>

        <form className="form" onSubmit={addRow} noValidate>
          <div className="field">
            <label htmlFor="place">Place</label>
            <input
              id="place"
              name="place"
              type="text"
              placeholder="e.g. Mumbai"
              value={form.place}
              onChange={handleChange}
              aria-invalid={!!errors.place}
            />
            {errors.place && <span className="err">{errors.place}</span>}
          </div>

          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g. Akash"
              value={form.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
            />
            {errors.name && <span className="err">{errors.name}</span>}
          </div>

          <div className="field">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              name="age"
              type="number"
              placeholder="e.g. 24"
              value={form.age}
              onChange={handleChange}
              min={1}
              max={120}
              aria-invalid={!!errors.age}
            />
            {errors.age && <span className="err">{errors.age}</span>}
          </div>

          <div className="actions">
            <button type="submit" className="btn primary">Add</button>
            <button type="button" className="btn ghost" onClick={clearForm}>Clear</button>
          </div>
        </form>

        <div className="table-wrap">
          {rows.length === 0 ? (
            <div className="empty">No entries yet. Add your first row!</div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Place</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td>{r.place}</td>
                    <td>{r.name}</td>
                    <td>{r.age}</td>
                    <td>
                      <button className="btn danger" onClick={() => removeRow(r.id)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
// CRIO_SOLUTION_END_MODULE_ONE