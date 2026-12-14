import { useState } from "react";
import SectionHeading from "../components/SectionHeading.jsx";

const schemas = {
  drivers: ["name", "number", "country", "team", "image", "notes"],
  teams: ["name", "country", "color", "image", "notes"],
  cars: ["team", "model", "season", "image", "notes"],
  tracks: [
    "grand_prix",
    "country",
    "circuit",
    "length_km",
    "laps",
    "image",
    "notes",
  ],
};
export default function Admin({ user, token, data, refresh }) {
  const [type, setType] = useState("tracks"),
    [form, setForm] = useState({}),
    [notice, setNotice] = useState("");
  if (user?.role !== "admin")
    return (
      <main className="page">
        <SectionHeading kicker="LOCAL ADMIN" title="Database manager" />
        <div className="notice">
          Admin access only. Create a user matching the configured admin
          username to enable this page.
        </div>
      </main>
    );
  async function send(e) {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:3001/api/admin/${type}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const j = await res.json();
      if (!res.ok) throw Error(j.error);
      setNotice("Record added.");
      setForm({});
      await refresh();
    } catch (e) {
      setNotice(e.message);
    }
  }
  async function del(id) {
    if (!confirm("Delete this record permanently?")) return;
    const res = await fetch(`http://localhost:3001/api/admin/${type}/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const j = await res.json();
    setNotice(res.ok ? "Record deleted." : j.error);
    await refresh();
  }
  return (
    <main className="page">
      <SectionHeading
        kicker="ADMIN / DATABASE"
        title="Database manager"
        description="Create or remove entries. To edit a record, use your SQLite editor (e.g. DB Browser for SQLite); update endpoints are also available for API practice."
      />
      <div className="admin-controls">
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setForm({});
            setNotice("");
          }}
        >
          {Object.keys(schemas).map((s) => (
            <option key={s} value={s}>
              {s.toUpperCase()}
            </option>
          ))}
        </select>
        <form className="admin-form" onSubmit={send}>
          {schemas[type].map((field) => (
            <label key={field}>
              {field}
              <input
                value={form[field] ?? ""}
                onChange={(e) =>
                  setForm((f) => ({ ...f, [field]: e.target.value }))
                }
                placeholder={field === "image" ? "Image URL (optional)" : field}
              />
            </label>
          ))}
          <button className="btn red" type="submit">
            Add record +
          </button>
        </form>
        {notice && <p className="success">{notice}</p>}
      </div>
      <div className="admin-records">
        <h2>
          Current {type} records ({data[type]?.length || 0})
        </h2>
        {(data[type] || []).map((r) => (
          <div className="record-row" key={r.id}>
            <span>
              <b>#{r.id}</b> {r.name || r.grand_prix || r.team || r.model}
            </span>
            <button className="btn small" onClick={() => del(r.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
      <p className="muted">
        Tip: use DB Browser for SQLite to edit existing records directly. The
        file is <code>server/f1-pad.sqlite</code> (created when server starts).
      </p>
    </main>
  );
}
