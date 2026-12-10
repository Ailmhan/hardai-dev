"use client";

import { useCellCycle } from "@/components/cell/useCellCycle";

function pad(n: number, d = 3) {
  return n.toFixed(d);
}

export function BridgeConsole() {
  const { ui, controls } = useCellCycle();
  const t = ui.t;
  const pose = ui.pose;
  const lines = [
    { ch: "tf", msg: `base_link → target   x=${pad(pose.x)} y=${pad(pose.y)} z=${pad(pose.z)}` },
    { ch: "cell", msg: `/cell/state          ${ui.state}` },
    { ch: "cell", msg: `/cell/cycle_ms       ${Math.round(ui.cycleMs)}` },
    { ch: "det", msg: `yolov8n cup          ${ui.inferenceMs.toFixed(1)} ms  class=41` },
    { ch: "srv", msg: `/cell/abort          std_srvs/Trigger  ${controls.playing ? "armed" : "paused"}` },
    { ch: "js", msg: `/joint_states        6-axis + gripper  ${pad(ui.gripper, 3)} m` },
  ];

  return (
    <div className="console" aria-label="Live ROS 2 bridge console">
      <div className="console-bar">
        <span className="led" data-on={controls.playing} />
        <span className="console-id">hardai-bridge · ros2 jazzy · jpeg replay</span>
        <span className="console-t">t={t.toFixed(2)}s</span>
      </div>
      <pre>
        <code>
          {lines.map((l) => (
            <span key={l.msg} className="console-line">
              <span className="ch">{l.ch.padEnd(4, " ")}</span>
              {l.msg}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
      <div className="console-bar foot">
        <button type="button" onClick={controls.toggle}>
          {controls.playing ? "pause" : "run"}
        </button>
        <button type="button" onClick={controls.abort}>
          abort → home
        </button>
        <span className="console-note">scripted FK · not a commissioned cell</span>
      </div>
    </div>
  );
}
