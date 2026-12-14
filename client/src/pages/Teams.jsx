import React from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import MediaPlaceholder from "../components/MediaPlaceholder.jsx";

export default function Teams({ teams = [], cars = [], drivers = [] }) {
  return (
    <main className="page">
      <SectionHeading
        kicker="CONSTRUCTORS / GARAGE"
        title="Teams & cars"
        description="Team colors are read from the database. Edit a team color or car image through the database manager."
      />

      <div className="team-grid">
        {teams.map((team) => {
          const car = cars.find((item) => item.team === team.name);

          const teamDrivers = drivers.filter(
            (driver) => driver.team === team.name,
          );

          return (
            <article
              className="team-card"
              key={team.id}
              style={{
                "--team-color": team.color || "#888",
              }}
            >
              <div className="team-card-head">
                <span className="team-color"></span>

                <div>
                  <h2>{team.name}</h2>
                  <p>{team.country}</p>
                </div>
              </div>

              <MediaPlaceholder
                src={car?.image || team.image}
                label={`${team.name} car`}
                className="car-image"
              />

              <div className="car-label">
                <strong>{car?.model || `${team.name} 2026`}</strong>

                <small>2026 SEASON / CAR</small>
              </div>

              <div className="team-drivers">
                {teamDrivers.map((driver) => (
                  <span key={driver.id}>
                    {driver.name} <b>#{driver.number}</b>
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
