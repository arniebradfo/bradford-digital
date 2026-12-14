"use client";

import { useEffect, useState } from "react";
import { Logo } from "../../views/Logo";
import g from "./Grid.module.css";

export interface RailSection {
  id: string;
  label: string;
  meta?: string;
}

/** The section whose top has passed this line (px from the viewport top) is current. */
const LINE = 160;

const useScrollSpy = (ids: string[]) => {
  const [active, setActive] = useState<string | undefined>();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | undefined;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= LINE) current = id;
      }
      setActive(current);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ids]);

  return { active, progress };
};

/** In-page navigation in the left rail (desktop), or a sticky "you are here" bar (phones). */
export const RailNav: React.FC<{ sections: RailSection[]; variant: "index" | "vertical" }> = ({
  sections,
  variant,
}) => {
  const { active, progress } = useScrollSpy(sections.map((s) => s.id));
  const current = sections.find((s) => s.id === active);

  const list = (
    <nav aria-label="On this page">
      <ul className={g.RailList}>
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={s.id === active ? "true" : undefined}>
              {s.label}
              {variant === "index" && s.meta && <small>{s.meta}</small>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <>
      <aside className={g.Rail}>
        <a href="#top" aria-label="Back to top">
          <Logo className={g.RailLogo} width={22} height={27} style={{ height: "auto" }} />
        </a>
        {variant === "vertical" ? (
          <div className={g.Vertical}>
            <span className={g.Track} aria-hidden>
              <span className={g.Fill} style={{ height: `${progress * 100}%` }} />
            </span>
            {list}
          </div>
        ) : (
          list
        )}
      </aside>
      <div className={g.RailBar} aria-hidden>
        <span>{current?.label ?? "James Bradford"}</span>
        <span>{current?.meta}</span>
      </div>
    </>
  );
};
