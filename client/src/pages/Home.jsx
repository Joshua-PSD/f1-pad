import React from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";

export default function Home({ data, user }) {
  return (
    <main className="page dashboard-page">
      <div className="dashboard-topline">
        <div>
          <p className="kicker">F1 PAD / 2026 SEASON</p>
          <h1 className="dashboard-greeting">
            {user ? `Welcome back, ${user.username}.` : "Welcome to F1 Pad."}
          </h1>
          <p className="dashboard-subtitle">
            Your Formula 1 hub. Explore the paddock and put your knowledge to
            the test.
          </p>
        </div>
        <span className="season-status">
          <i /> SEASON HUB
        </span>
      </div>

      <section className="dashboard-quiz-hero">
        <div className="dashboard-quiz-copy">
          <p className="dashboard-overline">THE ULTIMATE F1 QUIZ ARENA</p>
          <h2>
            RACE YOUR
            <br />
            <span>KNOWLEDGE.</span>
          </h2>
          <p>
            Know the drivers. Master the teams. Conquer the circuits. Prove your
            F1 knowledge.
          </p>
          <div className="dashboard-hero-actions">
            <Link to="/quiz" className="btn red">
              Enter Quiz Arena <span aria-hidden="true">→</span>
            </Link>
            <Link to="/drivers" className="dashboard-text-link">
              Explore the grid
            </Link>
          </div>
        </div>
        <div className="dashboard-quiz-art" aria-hidden="true">
          <span className="dashboard-art-outline">F1</span>
          <span className="dashboard-art-caption">PAD / 2026</span>
          <span className="dashboard-art-line" />
        </div>
        <div className="dashboard-hero-footer">
          <span>SELECT YOUR CHALLENGE</span>
          <span>01 — 03 / QUIZ ARENA</span>
        </div>
      </section>

      <section
        className="dashboard-stats-section"
        aria-label="F1 Pad database overview"
      >
        <div className="dashboard-section-title">
          <div>
            <p className="kicker">PAD DIRECTORY</p>
            <h2>Your paddock at a glance</h2>
          </div>
          <span>2026 SEASON DATA</span>
        </div>
        <div className="stat-grid dashboard-stat-grid">
          <div className="stat-card">
            <strong>{data.drivers.length || 22}</strong>
            <span>DRIVERS</span>
            <small>THE GRID</small>
          </div>
          <div className="stat-card">
            <strong>{data.teams.length || 11}</strong>
            <span>TEAMS</span>
            <small>CONSTRUCTORS</small>
          </div>
          <div className="stat-card">
            <strong>{data.cars.length || 11}</strong>
            <span>CAR RECORDS</span>
            <small>THE GARAGE</small>
          </div>
          <div className="stat-card">
            <strong>{data.tracks.length || 24}</strong>
            <span>GRAND PRIX</span>
            <small>THE CALENDAR</small>
          </div>
        </div>
      </section>

      <section className="dashboard-directory">
        <div className="dashboard-section-title">
          <div>
            <p className="kicker">EXPLORE F1</p>
            <h2>Explore the paddock</h2>
          </div>
          <span>QUICK ACCESS</span>
        </div>
        <div className="feature-grid dashboard-feature-grid">
          <Link to="/drivers" className="feature-card">
            <span>01 / GRID</span>
            <h2>Drivers</h2>
            <p>
              Meet the drivers, discover their race numbers, nationality, and
              teams.
            </p>
            <b>
              View drivers <span aria-hidden="true">↗</span>
            </b>
          </Link>
          <Link to="/teams" className="feature-card">
            <span>02 / GARAGE</span>
            <h2>Teams & cars</h2>
            <p>Explore the constructors and their 2026 car profiles.</p>
            <b>
              Enter the garage <span aria-hidden="true">↗</span>
            </b>
          </Link>
          <Link to="/tracks" className="feature-card">
            <span>03 / CIRCUITS</span>
            <h2>Circuits</h2>
            <p>Discover Grand Prix locations and circuit information.</p>
            <b>
              Explore circuits <span aria-hidden="true">↗</span>
            </b>
          </Link>
        </div>
      </section>

      <section className="welcome-strip dashboard-profile-strip">
        <div>
          <p className="kicker">DRIVER PROFILE</p>
          <h3>
            {user
              ? `Your paddock identity, ${user.username}.`
              : "Make F1 Pad your own."}
          </h3>
          <p className="muted">
            Personalize your profile and set your favorite team.
          </p>
        </div>
        <Link to="/profile" className="btn">
          Open profile →
        </Link>
      </section>
    </main>
  );
}
