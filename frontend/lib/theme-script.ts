/**
 * Light/dark theme constants, kept free of React so the server layout can
 * import them. The theme is the presence of the `dark` class on <html>
 * (Tailwind `darkMode: "class"`); the choice is kept in localStorage.
 * Dark stays the default so the app looks like the team mockup unless the
 * user switches. `?theme=light` / `?theme=dark` in the URL also sets it,
 * which is handy for report screenshots.
 */
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before first paint (see app/layout.tsx) so the page never
 * flashes the wrong theme.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var q=new URLSearchParams(location.search).get("theme");if(q==="light"||q==="dark")localStorage.setItem("${THEME_STORAGE_KEY}",q);var t=localStorage.getItem("${THEME_STORAGE_KEY}")||"dark";document.documentElement.classList.toggle("dark",t==="dark");}catch(e){document.documentElement.classList.add("dark");}})();`;
