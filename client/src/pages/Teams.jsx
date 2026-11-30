import React from 'react';
import SectionHeading from '../components/SectionHeading.jsx';
import MediaPlaceholder from '../components/MediaPlaceholder.jsx';

// Teams page:
// Displays team information and matching car records.
// Team and car records are matched using their team names.

export default function Teams({
    teams = [],
    cars = [],
    drivers = []
}) {
    return (
        <main className="page">

            {/* PAGE HEADING */}
            <SectionHeading
                kicker="CONSTRUCTORS / GARAGE"
                title="Teams & cars"
                description="Team colors are read from the database. Edit a team color or car image through the database manager."
            />

            {/* TEAM GRID */}
            <div className="team-grid">

                {teams.map(team => {

                    // Find the car belonging to this team.
                    const car = cars.find(
                        item => item.team === team.name
                    );

                    // Find all drivers belonging to this team.
                    const teamDrivers = drivers.filter(
                        driver => driver.team === team.name
                    );

                    return (
                        <article
                            className="team-card"
                            key={team.id}
                            style={{
                                '--team-color': team.color || '#888'
                            }}
                        >

                            {/* TEAM INFORMATION */}
                            <div className="team-card-head">

                                <span className="team-color"></span>

                                <div>
                                    <h2>{team.name}</h2>
                                    <p>{team.country}</p>
                                </div>

                            </div>

                            {/* TEAM CAR IMAGE */}
                            <MediaPlaceholder
                                src={car?.image || team.image}
                                label={`${team.name} car`}
                                className="car-image"
                            />

                            {/* CAR INFORMATION */}
                            <div className="car-label">

                                <strong>
                                    {car?.model || `${team.name} 2026`}
                                </strong>

                                <small>2026 SEASON / CAR</small>

                            </div>

                            {/* TEAM DRIVERS */}
                            <div className="team-drivers">

                                {teamDrivers.map(driver => (
                                    <span key={driver.id}>
                                        {driver.name}{' '}
                                        <b>#{driver.number}</b>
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
