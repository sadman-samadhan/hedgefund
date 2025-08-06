// frontend/src/App.tsx

import React from "react";
import { Routes, Route, NavLink, Navigate } from "react-router-dom";
import Assets from "./pages/Assets";
import Trades from "./pages/Trades";
import Holdings from "./pages/Holdings";
import Macro from "./pages/Macro";
import WatchList from "./pages/WatchList";

export default function App() {
  return (
    <div>
      <nav className="p-4 bg-gray-100">
        <NavLink
          to="/assets"
          className={({ isActive }) =>
            isActive ? "mr-4 font-semibold" : "mr-4 text-gray-600"
          }
        >
          Assets
        </NavLink>
        <NavLink
          to="/trades"
          className={({ isActive }) =>
            isActive ? "mr-4 font-semibold" : "mr-4 text-gray-600"
          }
        >
          Trades
        </NavLink>
        <NavLink
          to="/holdings"
          className={({ isActive }) =>
            isActive ? "mr-4 font-semibold" : "mr-4 text-gray-600"
          }
        >
          Holdings
        </NavLink>
        <NavLink
          to="/macro"
          className={({ isActive }) =>
            isActive ? "mr-4 font-semibold" : "mr-4 text-gray-600"
          }
        >
          Macro
        </NavLink>
        <NavLink
          to="/watchlist"
          className={({ isActive }) =>
            isActive ? "font-semibold" : "text-gray-600"
          }
        >
          Watch List
        </NavLink>
      </nav>

      <div className="p-4">
        <Routes>
          {/* Redirect "/" to "/assets" */}
          <Route path="/" element={<Navigate to="/assets" replace />} />

          <Route path="/assets" element={<Assets />} />
          <Route path="/trades" element={<Trades />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/macro" element={<Macro />} />
          <Route path="/watchlist" element={<WatchList />} />

          {/* Catch-all: redirect any unknown route back to assets */}
          <Route path="*" element={<Navigate to="/assets" replace />} />
        </Routes>
      </div>
    </div>
  );
}
