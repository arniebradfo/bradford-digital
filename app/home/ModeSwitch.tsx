"use client";

import { useEffect, useState } from "react";
import style from "./Home.module.css";

type Mode = "engineer" | "designer";
const modes: Mode[] = ["engineer", "designer"];

/** Active state is styled from html[data-mode] (set before paint by initializeMode), so SSR markup never mismatches. */
export const ModeSwitch: React.FC = () => {
  const [mode, setMode] = useState<Mode | null>(null);

  useEffect(() => {
    setMode(document.documentElement.dataset.mode as Mode);
  }, []);

  const select = (next: Mode) => {
    document.documentElement.dataset.mode = next;
    try {
      localStorage.setItem("mode", next);
    } catch {}
    setMode(next);
  };

  return (
    <div className={style.ModeSwitch} role="group" aria-label="Site mode">
      {modes.map((m) => (
        <button
          key={m}
          type="button"
          data-mode-option={m}
          aria-pressed={mode === m}
          onClick={() => select(m)}
        >
          {m === "engineer" ? "Engineer" : "Designer"}
        </button>
      ))}
    </div>
  );
};
