"use client";
import { useEffect, useState } from "react";

/**
 * Moko as it is now: the MiniLab-style controller, captured from the real app on a phone on its
 * side (844 by 390). The screens cross-fade on their own; the dots pick one and stop the tour.
 */
const SCREENS = [
  { src: "/moko/home.jpg", label: "The controller", alt: "Moko's home: a MiniLab-style controller with a screen and encoder, the song's chords on eight pads, and 25 keys labelled with the computer keys that play them." },
  { src: "/moko/lesson.jpg", label: "A lesson", alt: "A Moko lesson for How to Save a Life: notes fall to the keys, and Moko asks you to play the Bb chord back, left hand D, right hand F." },
  { src: "/moko/rush.jpg", label: "Key Rush", alt: "Key Rush: the song's tune falls down the lanes to the keys; a 24-note combo, every hit Perfect." },
  { src: "/moko/free.jpg", label: "Free play", alt: "Free play: the Dm pad held, its chord lit orange across the keys." },
];
const EVERY_MS = 3600;

export function LiveApp() {
  const [at, setAt] = useState(0);
  const [touring, setTouring] = useState(true);

  useEffect(() => {
    if (!touring || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setAt((i) => (i + 1) % SCREENS.length), EVERY_MS);
    return () => clearInterval(id);
  }, [touring]);

  return (
    <figure className="device">
      <div className="device-screen">
        <div className="device-view">
          {SCREENS.map((s, i) => (
            <img
              key={s.src}
              className="device-shot"
              data-on={i === at ? "true" : "false"}
              src={s.src}
              srcSet={`${s.src.replace(".jpg", "-sm.jpg")} 844w, ${s.src} 1688w`}
              sizes="(max-width: 900px) 100vw, 50vw"
              alt={s.alt}
              aria-hidden={i !== at}
              width={1688}
              height={780}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          ))}
        </div>
      </div>
      <figcaption className="device-tour">
        <span className="mono">{SCREENS[at].label}</span>
        <span className="device-dots" role="tablist" aria-label="Moko screens">
          {SCREENS.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === at}
              aria-label={s.label}
              onClick={() => { setAt(i); setTouring(false); }}
            />
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
