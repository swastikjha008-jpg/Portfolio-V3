import { useState } from "react";
import { Moon, Palette } from "lucide-react";

const preferenceKey = "portfolio-theme";

export function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "github");

  function toggleTheme() {
    const nextDark = !dark;
    const theme = nextDark ? "github" : "colorful";
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", nextDark ? "#0d1117" : "#fff9ef");
    setDark(nextDark);
    try {
      window.localStorage.setItem(preferenceKey, theme);
    } catch {
      // The current page still supports switching when storage is unavailable.
    }
  }

  return (
    <button className="theme-toggle" type="button" role="switch" aria-checked={dark}
      aria-label="Green and black theme"
      title={dark ? "Switch to the colorful theme" : "Switch to the green-and-black theme"}
      onClick={toggleTheme}>
      <span className="theme-option theme-option-colorful" aria-hidden="true"><Palette size={15} /></span>
      <span className="theme-option theme-option-dark" aria-hidden="true"><Moon size={15} /></span>
    </button>
  );
}
