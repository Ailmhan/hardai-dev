"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import {
  LOOP_S,
  MEASURED,
  snapshotAt,
  type CellSnapshot,
} from "@/lib/cell/cycle";
import { HOME, interpolateJoints, type ArmJoints } from "@/lib/cell/kinematics";

type Controls = {
  playing: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  reset: () => void;
  abort: () => void;
  labels: boolean;
  setLabels: (v: boolean) => void;
  cutaway: boolean;
  setCutaway: (v: boolean) => void;
};

export function useCellCycle(): {
  ui: CellSnapshot;
  snap: RefObject<CellSnapshot>;
  tRef: RefObject<number>;
  controls: Controls;
} {
  const [ui, setUi] = useState<CellSnapshot>(() => snapshotAt(0));
  const snap = useRef<CellSnapshot>(ui);
  const tRef = useRef(0);
  const playingRef = useRef(true);
  const abortRef = useRef<{ joints: ArmJoints; t: number } | null>(null);
  const [playing, setPlaying] = useState(true);
  const [labels, setLabels] = useState(true);
  const [cutaway, setCutaway] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      playingRef.current = false;
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let uiAcc = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (playingRef.current) {
        if (abortRef.current) {
          abortRef.current.t += dt;
          const a = Math.min(1, abortRef.current.t / 1.2);
          const joints = interpolateJoints(abortRef.current.joints, HOME, a);
          const base = snapshotAt(0);
          snap.current = {
            ...base,
            t: tRef.current,
            state: a < 1 ? "TO_HOME" : "HOME",
            joints,
            gripper: 0.038,
            aborted: true,
            cycleMs: 0,
            lastCycleMs: MEASURED.cycleMs,
          };
          if (a >= 1) {
            abortRef.current = null;
            tRef.current = 0;
            snap.current = snapshotAt(0);
          }
        } else {
          tRef.current = (tRef.current + dt) % LOOP_S;
          snap.current = snapshotAt(tRef.current);
        }
      }
      uiAcc += dt;
      if (uiAcc >= 1 / 20) {
        uiAcc = 0;
        setUi({ ...snap.current });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const play = useCallback(() => {
    playingRef.current = true;
    setPlaying(true);
  }, []);
  const pause = useCallback(() => {
    playingRef.current = false;
    setPlaying(false);
  }, []);
  const toggle = useCallback(() => {
    playingRef.current = !playingRef.current;
    setPlaying(playingRef.current);
  }, []);
  const reset = useCallback(() => {
    abortRef.current = null;
    tRef.current = 0;
    snap.current = snapshotAt(0);
    setUi({ ...snap.current });
  }, []);
  const abort = useCallback(() => {
    abortRef.current = { joints: snap.current.joints, t: 0 };
    tRef.current = 0;
  }, []);

  return {
    ui,
    snap,
    tRef,
    controls: {
      playing,
      play,
      pause,
      toggle,
      reset,
      abort,
      labels,
      setLabels,
      cutaway,
      setCutaway,
    },
  };
}
