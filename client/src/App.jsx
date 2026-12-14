import React, { useCallback, useEffect, useState } from "react";

import { Routes, Route, Navigate } from "react-router-dom";

import NavBar from "./components/NavBar.jsx";
import FIACarViewer from "./components/FIACarViewer.jsx";

import Home from "./pages/Home.jsx";
import Drivers from "./pages/Drivers.jsx";
import Teams from "./pages/Teams.jsx";
import Tracks from "./pages/Tracks.jsx";
import Quiz from "./pages/Quiz.jsx";
import Profile from "./pages/Profile.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import Admin from "./pages/Admin.jsx";

const API = "http://localhost:3001/api";

const empty = {
  drivers: [],
  teams: [],
  cars: [],
  tracks: [],
};

export default function App() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("f1pad_user") || "null"),
  );

  const [token, setToken] = useState(
    () => localStorage.getItem("f1pad_token") || "",
  );

  const [data, setData] = useState(empty);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    try {
      const [drivers, teams, cars, tracks] = await Promise.all(
        ["drivers", "teams", "cars", "tracks"].map(async (collection) => {
          const response = await fetch(`${API}/${collection}`);

          if (!response.ok) {
            throw new Error(`Failed to load ${collection}`);
          }

          return response.json();
        }),
      );

      setData({
        drivers,
        teams,
        cars,
        tracks,
      });

      setError("");
    } catch (err) {
      console.error("Database loading error:", err);

      setError(
        "Cannot reach the API. Make sure the backend server is running on port 3001.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function auth(mode, payload) {
    const response = await fetch(`${API}/auth/${mode}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Authentication failed.");
    }

    setToken(result.token);
    setUser(result.user);

    localStorage.setItem("f1pad_token", result.token);

    localStorage.setItem("f1pad_user", JSON.stringify(result.user));
  }

  function logout() {
    setToken("");
    setUser(null);

    localStorage.removeItem("f1pad_token");
    localStorage.removeItem("f1pad_user");
  }

  async function saveProfile(payload) {
    const response = await fetch(`${API}/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Profile update failed.");
    }

    setUser(result.user);

    localStorage.setItem("f1pad_user", JSON.stringify(result.user));
  }

  return (
    <>
      <NavBar user={user} onLogout={logout} />

      {error && <div className="api-banner">{error}</div>}

      {loading ? (
        <main className="page loading">Loading F1 Pad database…</main>
      ) : (
        <Routes>
          <Route path="/" element={<Home data={data} user={user} />} />

          <Route path="/drivers" element={<Drivers drivers={data.drivers} />} />

          <Route
            path="/teams"
            element={
              <Teams
                teams={data.teams}
                cars={data.cars}
                drivers={data.drivers}
              />
            }
          />

          <Route path="/tracks" element={<Tracks tracks={data.tracks} />} />

          <Route path="/quiz" element={<Quiz />} />

          <Route path="/fia-car" element={<FIACarViewer />} />

          <Route
            path="/profile"
            element={
              <Profile user={user} teams={data.teams} onSave={saveProfile} />
            }
          />

          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/" replace />
              ) : (
                <AuthPage mode="login" onAuth={auth} />
              )
            }
          />

          <Route
            path="/signup"
            element={
              user ? (
                <Navigate to="/" replace />
              ) : (
                <AuthPage mode="signup" onAuth={auth} />
              )
            }
          />

          <Route
            path="/admin"
            element={
              <Admin user={user} token={token} data={data} refresh={refresh} />
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      )}
    </>
  );
}
