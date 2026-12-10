"use client";

import { useState } from "react";

const OBS = [
  "PoseStamped /perception/target in base_link",
  "Current 6-axis joints",
  "Gripper opening",
];

const ACT = ["Six arm joints", "Two finger positions"];

export function PolicyCompare() {
  const [route, setRoute] = useState<"classical" | "learned">("classical");

  return (
    <div className="pi-card">
      <div className="pi-boxes">
        <div>
          <h3>Observation</h3>
          <ul>
            {OBS.map((row) => (
              <li key={row} className="mono">
                {row}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Action</h3>
          <ul>
            {ACT.map((row) => (
              <li key={row} className="mono">
                {row}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="pi-arrow">π(obs) → act · same boxes either way</p>
      <div className="pi-split">
        <button
          type="button"
          className={route === "classical" ? "on" : ""}
          onClick={() => setRoute("classical")}
        >
          <strong>Classical π</strong>
          <span>FSM + IK · this cell</span>
          <span className="pi-run">runs</span>
        </button>
        <button
          type="button"
          className={`learned ${route === "learned" ? "on" : ""}`}
          onClick={() => setRoute("learned")}
        >
          <strong>Learned π</strong>
          <span>residual-on-IK in cell-gym</span>
          <span className="pi-run mute">trained in sim · 0/20 place</span>
        </button>
      </div>
      {route === "classical" ? (
        <p className="pi-note">
          Recruiter-facing: on the ROS cell, “policy” is PickPolicy. Workspace
          gate, table snap, closed-form IK with XY jitter, cosine interpolation,
          abort → home. That is what the launch file runs.
        </p>
      ) : (
        <p className="pi-note warn">
          PPO on CellPick-v0, 400k CPU steps, residual-on-IK. Dense return −207
          → +413. Place 0/20. Classical 19/20 on the same plant. Not behind{" "}
          <span className="mono">/cell/abort</span>. Not a production policy.
        </p>
      )}
    </div>
  );
}
