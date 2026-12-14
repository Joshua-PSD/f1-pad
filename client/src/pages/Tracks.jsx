import React, { useMemo, useState } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import MediaPlaceholder from "../components/MediaPlaceholder.jsx";

export default function Tracks({ tracks = [] }) {
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const search = query.trim().toLowerCase();

    return tracks.filter((t) =>
      `${t.grand_prix || ""} ${t.country || ""} ${t.circuit || ""}`
        .toLowerCase()
        .includes(search),
    );
  }, [tracks, query]);

  return (
    <main className="page">
      <SectionHeading
        kicker="WORLD TOUR / 2026 CALENDAR"
        title="Circuits"
        description="24 Grand Prix venues. Add missing circuit records or edit details in the local database."
      />

      <div className="toolbar">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search circuit or country..."
        />

        <span>
          {list.length} {list.length === 1 ? "circuit" : "circuits"}
        </span>
      </div>

      <div className="track-grid">
        {list.length > 0 ? (
          list.map((t) => {
            const originalIndex = tracks.findIndex(
              (track) => track.id === t.id,
            );

            return (
              <article className="track-card" key={t.id}>
                <MediaPlaceholder
                  src={t.image}
                  label={`${t.circuit || "Circuit"} track`}
                  className="track-photo"
                />

                <div className="track-details">
                  <span className="track-round">
                    ROUND {String(originalIndex + 1).padStart(2, "0")}
                  </span>

                  <h3>{t.grand_prix || "Unknown Grand Prix"}</h3>

                  <p>{t.circuit || "Circuit information unavailable"}</p>

                  <small>{t.country || "Country unavailable"}</small>

                  <div className="track-stats">
                    <span>
                      {t.length_km ? `${t.length_km} km` : "Length TBD"}
                    </span>

                    <span>{t.laps ? `${t.laps} laps` : "Lap count TBD"}</span>
                  </div>
                </div>
              </article>
            );
          })
        ) : (
          <div className="empty-state">
            <h3>No circuits found</h3>
            <p>Try another circuit name, Grand Prix, or country.</p>
          </div>
        )}
      </div>
    </main>
  );
}
