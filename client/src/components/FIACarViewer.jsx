import React, { useState } from "react";
import "./FIACarViewer.css";

const carViews = [
  {
    id: "left",
    label: "LEFT SIDE",
    image: "/images/fia-car/left.avif",
    description: "Left-side profile of the 2026 FIA Formula 1 car.",
  },
  {
    id: "right",
    label: "RIGHT SIDE",
    image: "/images/fia-car/right.avif",
    description: "Right-side profile of the 2026 FIA Formula 1 car.",
  },
  {
    id: "front",
    label: "FRONT VIEW",
    image: "/images/fia-car/front.avif",
    description: "Front view of the 2026 FIA Formula 1 car.",
  },
  {
    id: "rear",
    label: "REAR VIEW",
    image: "/images/fia-car/rear.jpg",
    description: "Rear view of the 2026 FIA Formula 1 car.",
  },
];

export default function FIACarViewer() {
  const [activeView, setActiveView] = useState("left");

  const [isFullscreen, setIsFullscreen] = useState(false);

  const selectedCar = carViews.find((view) => view.id === activeView);

  return (
    <section className="fia-viewer-page">
      <div className="fia-viewer-header">
        <div>
          <span className="fia-eyebrow">FIA TECHNICAL SHOWCASE / 2026</span>

          <h1>2026 FIA CAR</h1>

          <p>
            Explore the official 2026 Formula 1 regulation car from four
            different viewing angles.
          </p>
        </div>

        <span className="fia-year">2026</span>
      </div>

      <div className="fia-car-container">
        <div className="fia-car-topbar">
          <span>OFFICIAL REGULATION CAR</span>

          <span className="fia-current-angle">{selectedCar.label}</span>
        </div>

        <div
          className={`fia-car-display ${isFullscreen ? "fia-fullscreen" : ""}`}
        >
          {isFullscreen && (
            <button
              className="fia-close-fullscreen"
              onClick={() => setIsFullscreen(false)}
            >
              ✕ CLOSE
            </button>
          )}

          <img
            key={selectedCar.image}
            className="fia-car-image"
            src={selectedCar.image}
            alt={selectedCar.description}
            onLoad={(e) => {
              e.currentTarget.style.display = "block";

              const fallback = e.currentTarget.nextElementSibling;

              if (fallback) {
                fallback.style.display = "none";
              }
            }}
            onError={(e) => {
              e.currentTarget.style.display = "none";

              const fallback = e.currentTarget.nextElementSibling;

              if (fallback) {
                fallback.style.display = "flex";
              }
            }}
          />

          <div className="fia-image-fallback">
            <div>
              <span>IMAGE NOT FOUND</span>

              <p>Check the image filename and folder location.</p>

              <small>{selectedCar.image}</small>
            </div>
          </div>

          {!isFullscreen && (
            <button
              className="fia-fullscreen-button"
              onClick={() => setIsFullscreen(true)}
            >
              ⛶ VIEW FULLSCREEN
            </button>
          )}
        </div>

        <div className="fia-image-caption">
          <span>{selectedCar.label}</span>
          <span>2026 FORMULA 1</span>
        </div>
      </div>

      <div className="fia-angle-section">
        <div className="fia-section-heading">
          <div>
            <span className="fia-eyebrow">INTERACTIVE DISPLAY</span>

            <h2>SELECT VIEWING ANGLE</h2>
          </div>

          <span className="fia-angle-count">04 VIEWS</span>
        </div>

        <div className="fia-angle-buttons">
          {carViews.map((view, index) => (
            <button
              key={view.id}
              className={`fia-angle-button ${
                activeView === view.id ? "active" : ""
              }`}
              onClick={() => {
                setActiveView(view.id);

                setIsFullscreen(false);
              }}
            >
              <span className="fia-angle-number">0{index + 1}</span>

              <span className="fia-angle-label">{view.label}</span>

              <span className="fia-angle-arrow">↗</span>
            </button>
          ))}
        </div>
      </div>

      <div className="fia-information">
        <div>
          <span className="fia-eyebrow">ABOUT THE CAR</span>

          <h2>THE 2026 REGULATIONS</h2>
        </div>

        <p>
          The 2026 Formula 1 regulations introduce a new generation of cars
          featuring revised aerodynamic concepts, active aerodynamics, and
          updated power unit technology.
        </p>
      </div>
    </section>
  );
}
