import { useEffect, useState } from "react";
import { Logo } from "./brand";

const INTRO_KEY = "ba-logo-intro-seen";

export function LogoIntro() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem(INTRO_KEY)) return;
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch { /* A blocked storage setting must never prevent entry. */ }
    setVisible(true);
    const timeout = window.setTimeout(() => setVisible(false), 3000);
    const dismiss = () => setVisible(false);
    window.addEventListener("pointerdown", dismiss, { once: true });
    window.addEventListener("keydown", dismiss, { once: true });
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", dismiss);
    };
  }, []);

  if (!visible) return null;
  return (
    <div className="logo-intro" aria-hidden="true">
      <div className="intro-glow" />
      <div className="logo-intro-content">
        <div className="logo-intro-mark">
          <Logo size="xl" />
        </div>
        <div className="intro-welcome">
          {Array.from("WELCOME").map((letter, index) => (
            <span key={index} style={{ animationDelay: `${0.12 + index * 0.09}s` }}>
              {letter}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}