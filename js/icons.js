/**
 * icons.js
 * ---------------------------------------------------------------
 * Small library of monochrome, outline-style vector icons used
 * throughout the app in place of emoji glyphs. Every icon shares
 * the same 24x24 grid, 1.8px stroke, round caps/joins, so they
 * read as one consistent icon family at any size.
 *
 * Usage:
 *   icon("shield")                 -> "<svg ...>...</svg>"
 *   icon("shield", { size: 32 })   -> larger version
 *   icon("shield", { className: "course-icon-svg" })
 * ---------------------------------------------------------------
 */

const ICON_PATHS = {
  // --- lesson / category icons -----------------------------------------
  mask: `<path d="M4 8c0-2 1.5-4 4-4h8c2.5 0 4 2 4 4v3c0 5-3.5 9-8 9s-8-4-8-9V8Z"/><circle cx="9" cy="11" r="1.15" fill="currentColor" stroke="none"/><circle cx="15" cy="11" r="1.15" fill="currentColor" stroke="none"/><path d="M9.5 15c1.6 1 3.4 1 5 0"/>`,

  cpu: `<rect x="7" y="7" width="10" height="10" rx="1.5"/><rect x="10" y="10" width="4" height="4" rx="0.5"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>`,

  "shield-check": `<path d="M12 3.5 5 6v5.2c0 4.6 3 7.9 7 9.3 4-1.4 7-4.7 7-9.3V6l-7-2.5Z"/><path d="M9 12l2 2 4-4.2"/>`,

  puzzle: `<path d="M9 4h3.2a1.4 1.4 0 0 1 1.4 1.6c-.1.9.6 1.7 1.5 1.7a1.6 1.6 0 0 1 1.6 1.6V12h-1.4a1.6 1.6 0 1 0 0 3.2H20v3.3a1.5 1.5 0 0 1-1.5 1.5h-3.3v-1.4a1.6 1.6 0 1 0-3.2 0V20H8.7a1.5 1.5 0 0 1-1.5-1.5V15h1.4a1.6 1.6 0 1 0 0-3.2H7.2V8.9A1.5 1.5 0 0 1 8.7 7.4c.9 0 1.6-.8 1.5-1.7A1.4 1.4 0 0 1 9 4Z"/>`,

  video: `<rect x="3" y="6.5" width="12" height="11" rx="2"/><path d="M15 10.5 21 7.5v9l-6-3Z"/>`,

  "id-card": `<rect x="3" y="5.5" width="18" height="13" rx="2"/><circle cx="9" cy="11" r="1.8"/><path d="M6 15.5c.6-1.6 2-2.4 3-2.4s2.4.8 3 2.4M14.5 9.5h4M14.5 12.5h4M14.5 15.5h2.5"/>`,

  lock: `<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none"/>`,

  layers: `<path d="M12 3.5 20.5 8 12 12.5 3.5 8 12 3.5Z"/><path d="M3.5 12 12 16.5 20.5 12"/><path d="M3.5 16 12 20.5 20.5 16"/>`,

  bug: `<circle cx="12" cy="13" r="5.5"/><path d="M12 7.5V5M9 4l1.5 1.8M15 4l-1.5 1.8M6.5 13H3M21 13h-3.5M7 17.5 4.5 20M17 17.5 19.5 20M7 9l-2.5-2M17 9l2.5-2"/>`,

  wifi: `<path d="M4 9.5a13 13 0 0 1 16 0"/><path d="M7 13a8.5 8.5 0 0 1 10 0"/><path d="M10 16.5a4 4 0 0 1 4 0"/><circle cx="12" cy="19.3" r="1" fill="currentColor" stroke="none"/>`,

  link: `<path d="M9.5 14.5 14.5 9.5"/><path d="M11 7l1.4-1.4a3.7 3.7 0 0 1 5.2 5.2L16 12.2"/><path d="M13 17l-1.4 1.4a3.7 3.7 0 0 1-5.2-5.2L7.8 11.8"/>`,

  briefcase: `<rect x="3.5" y="8" width="17" height="11" rx="2"/><path d="M8.5 8V6.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V8"/><path d="M3.5 13h17"/>`,

  mail: `<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 6.5l8 6.5 8-6.5"/>`,

  target: `<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.3"/><circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none"/>`,

  "git-branch": `<circle cx="7" cy="6" r="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="9" r="2"/><path d="M7 8v8"/><path d="M7 8a6 6 0 0 0 6 6h1"/><path d="M17 7V6"/>`,

  server: `<rect x="4" y="4.5" width="16" height="6" rx="1.6"/><rect x="4" y="13.5" width="16" height="6" rx="1.6"/><path d="M7.5 7.5h.01M7.5 16.5h.01" stroke-width="2.4"/>`,

  // --- module / content icons (replace former emoji glyphs) --------------
  key: `<circle cx="7.5" cy="15.5" r="3"/><path d="M9.7 13.3 18.5 4.5"/><path d="M14.5 8.5 16.8 10.8"/><path d="M17 6 19.3 8.3"/>`,

  brain: `<path d="M9 4.5a3 3 0 0 0-3 3 2.6 2.6 0 0 0-1.4 4.7A2.8 2.8 0 0 0 6 17a3 3 0 0 0 3 3 2.6 2.6 0 0 0 2.5-2v-11A2.6 2.6 0 0 0 9 4.5Z"/><path d="M15 4.5a3 3 0 0 1 3 3 2.6 2.6 0 0 1 1.4 4.7A2.8 2.8 0 0 1 18 17a3 3 0 0 1-3 3 2.6 2.6 0 0 1-2.5-2v-11A2.6 2.6 0 0 1 15 4.5Z"/>`,

  shield: `<path d="M12 3.5 5 6v5.2c0 4.6 3 7.9 7 9.3 4-1.4 7-4.7 7-9.3V6l-7-2.5Z"/>`,

  "alert-triangle": `<path d="M12 4 21 19.5H3L12 4Z"/><path d="M12 10v4.2"/><circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none"/>`,

  flag: `<path d="M6 3v18"/><path d="M6 4.5h10.5l-2.5 3.5 2.5 3.5H6"/>`,

  clock: `<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3.2 2"/>`,

  pause: `<rect x="7" y="5.5" width="4" height="13" rx="1"/><rect x="13" y="5.5" width="4" height="13" rx="1"/>`,

  "check-circle": `<circle cx="12" cy="12" r="8.5"/><path d="m8.3 12.2 2.6 2.6 5-5.4"/>`,

  "x-circle": `<circle cx="12" cy="12" r="8.5"/><path d="m9 9 6 6M15 9l-6 6"/>`,

  phone: `<path d="M6 4.5h3l1.3 4-2 1.4a12 12 0 0 0 5.8 5.8l1.4-2 4 1.3v3a1.6 1.6 0 0 1-1.7 1.6A16 16 0 0 1 4.4 6.2 1.6 1.6 0 0 1 6 4.5Z"/>`,

  dollar: `<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M14.7 9.3c-.4-.8-1.4-1.3-2.5-1.3-1.5 0-2.7.8-2.7 2s1.1 1.7 2.7 2 2.7.8 2.7 2-1.2 2-2.7 2c-1.2 0-2.2-.5-2.6-1.4"/>`,

  eye: `<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/>`,

  keyboard: `<rect x="3" y="6.5" width="18" height="11" rx="1.8"/><path d="M6.5 10h.01M9.5 10h.01M12.5 10h.01M15.5 10h.01M17.5 10h.01M6.5 13.5h.01M17.5 13.5h.01" stroke-width="2.2"/><path d="M9 13.5h6"/>`,

  user: `<circle cx="12" cy="8.3" r="3.3"/><path d="M5.5 19.5c1-3.4 3.7-5 6.5-5s5.5 1.6 6.5 5"/>`,

  users: `<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.7c1.8.3 3.3 1.6 3.9 4.3"/>`,

  building: `<rect x="5" y="3.5" width="10" height="17" rx="1"/><path d="M15 9.5h4v11h-4"/><path d="M8 7h.01M11.5 7h.01M8 10.5h.01M11.5 10.5h.01M8 14h.01M11.5 14h.01M8 17.5h.01M11.5 17.5h.01" stroke-width="2.2"/>`,

  globe: `<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.2 2.3 3.4 5.3 3.4 8.5s-1.2 6.2-3.4 8.5c-2.2-2.3-3.4-5.3-3.4-8.5S9.8 5.8 12 3.5Z"/>`,

  smartphone: `<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2" stroke-width="2.2"/>`,

  laptop: `<rect x="4" y="5" width="16" height="10.5" rx="1.5"/><path d="M2.5 19h19M9.5 19v-3M14.5 19v-3"/>`,

  unlock: `<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 7.4-2.1"/><circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none"/>`,

  mic: `<rect x="9" y="3.5" width="6" height="10.5" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5M9 20.5h6"/>`,

  camera: `<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7 9.5 4.5h5L16 7"/><circle cx="12" cy="13" r="3.4"/>`,

  chat: `<path d="M4 5.5h16v10.5H9l-4 3.5v-3.5H4V5.5Z"/>`,

  handshake: `<path d="M3 12.5 7 9l3 2.3 2.5-2.3 3 2 3-2.2"/><path d="M10 11.3 13.5 15a1.6 1.6 0 0 1-2.2 2.3L9 15.2M14.5 12.2l2 2a1.6 1.6 0 0 1-2.2 2.3l-.8-.8"/><path d="M3 9.5v6M21 8.8v6"/>`,

  document: `<path d="M6.5 3.5h8l3 3v14h-11v-17Z"/><path d="M14.5 3.5v3h3"/><path d="M9 12.5h6M9 15.5h6M9 9.5h2"/>`,

  box: `<path d="M3.5 8 12 3.5 20.5 8 12 12.5 3.5 8Z"/><path d="M3.5 8v9L12 21.5 20.5 17V8"/><path d="M12 12.5V21.5"/>`,

  flask: `<path d="M10 3.5h4M10 3.5v6.3L5.5 18a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 9.8V3.5"/><path d="M8 15.5h8"/>`,

  bank: `<path d="M4 20.5h16M5 20.5V11M9 20.5V11M15 20.5V11M19 20.5V11M3.5 11 12 5.5 20.5 11"/>`,

  star: `<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L12 3.5Z"/>`,

  chart: `<path d="M4 20.5h16"/><rect x="6" y="12.5" width="3" height="6"/><rect x="10.5" y="8.5" width="3" height="10"/><rect x="15" y="15" width="3" height="3.5"/>`,

  clipboard: `<rect x="6" y="5" width="12" height="15.5" rx="1.8"/><rect x="9" y="3" width="6" height="3.5" rx="1"/><path d="M9 11h6M9 14.5h6M9 18h4"/>`,

  megaphone: `<path d="M3 10v4h3l9 4V6l-9 4H3Z"/><path d="M17 9a3.2 3.2 0 0 1 0 6"/><path d="M8 14.3 9 19h2.2l-.7-4.3"/>`,

  folder: `<path d="M3.5 6.5A1.5 1.5 0 0 1 5 5h4.2l2 2.2H19a1.5 1.5 0 0 1 1.5 1.5V18a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18v-11.5Z"/>`,

  trash: `<path d="M4.5 7h15"/><path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2"/><path d="M6.5 7 7.5 19a1.6 1.6 0 0 0 1.6 1.5h5.8a1.6 1.6 0 0 0 1.6-1.5L17.5 7"/><path d="M10 11v6M14 11v6"/>`,

  cloud: `<path d="M7.5 18a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.6-1.6A4.2 4.2 0 0 1 17 18H7.5Z"/>`,

  settings: `<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M20.5 12h-2.2M5.7 12H3.5M17.7 6.3l-1.5 1.5M7.8 16.2l-1.5 1.5M17.7 17.7l-1.5-1.5M7.8 7.8 6.3 6.3"/>`,

  refresh: `<path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.7L4 15.5"/><path d="M4 20v-4.5h4.5"/>`,

  "help-circle": `<circle cx="12" cy="12" r="8.5"/><path d="M9.3 9.3a2.7 2.7 0 1 1 3.9 2.4c-.8.4-1.2 1-1.2 1.9v.4"/><circle cx="12" cy="16.8" r="0.9" fill="currentColor" stroke="none"/>`,

  gift: `<rect x="4" y="10" width="16" height="10" rx="1.2"/><path d="M12 10v10M4 13.5h16"/><path d="M12 10c-1.2 0-3-1-3-2.8A2 2 0 0 1 11 5.5c1.6 0 2 2 1 4.5M12 10c1.2 0 3-1 3-2.8a2 2 0 0 0-2-2.2c-1.6 0-2 2-1 4.5"/>`,

  paperclip: `<path d="M8 12.5V7a4 4 0 0 1 8 0v9.5a2.5 2.5 0 0 1-5 0V8.5"/>`,

  zap: `<path d="M13 3 5 14h6l-1 7 9-12h-6l0-6Z"/>`,

  scale: `<path d="M12 3v3M12 6 6 17M12 6l6 11M4 17h4M4 17c0 1.4 1.6 2.5 4 2.5M16 17h4M16 17c0 1.4-1.6 2.5-4 2.5M6 10 4 17h4L6 10ZM18 10l-2 7h4l-2-7Z"/>`,

  coffee: `<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z"/><path d="M16 10.5h1.5a2.2 2.2 0 0 1 0 4.4H16"/><path d="M8 4.5c-.6.8-.6 1.5 0 2.3M11.5 4.5c-.6.8-.6 1.5 0 2.3"/>`,

  gamepad: `<rect x="3" y="8.5" width="18" height="9" rx="4"/><path d="M8 11v4M6 13h4" stroke-width="1.8"/><circle cx="16" cy="11.5" r="1" fill="currentColor" stroke="none"/><circle cx="18.2" cy="13.5" r="1" fill="currentColor" stroke="none"/>`,

  // --- ui chrome icons ---------------------------------------------------
  search: `<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>`,
  "chevron-right": `<path d="m9 5 7 7-7 7"/>`,
  "chevron-down": `<path d="m5 9 7 7 7-7"/>`,
  close: `<path d="m6 6 12 12M18 6 6 18"/>`,
  book: `<path d="M4 5.5c2-1 5-1 8 .5 3-1.5 6-1.5 8-.5v13c-2-1-5-1-8 .5-3-1.5-6-1.5-8-.5v-13Z"/><path d="M12 6v13"/>`,
  gauge: `<circle cx="12" cy="13" r="7.5"/><path d="M12 13 15.5 9.3"/><path d="M8.5 13h0M12 5.5v0M17.5 8l0 0M6.5 8l0 0" stroke-width="2.2"/>`,
  trophy: `<path d="M8 4.5h8v5a4 4 0 0 1-8 0v-5Z"/><path d="M8 5.5H5.5A2.5 2.5 0 0 0 5 10.4l2 .9M16 5.5h2.5A2.5 2.5 0 0 1 19 10.4l-2 .9"/><path d="M12 13.5V17M9 20h6M9.5 20v-1.6c0-.7.4-1.2 1-1.4h3c.6.2 1 .7 1 1.4V20"/>`,
  bulb: `<path d="M9 18h6M10 21h4"/><path d="M12 3.5a5.5 5.5 0 0 0-3.2 10c.6.45 1 1.15 1 1.9V16h4.4v-.6c0-.75.4-1.45 1-1.9a5.5 5.5 0 0 0-3.2-10Z"/>`,
  arrow: `<path d="M4 12h16"/><path d="m13 5 7 7-7 7"/>`,
  menu: `<path d="M4 7h16M4 12h16M4 17h16"/>`,

  home: `<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v9.5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V10"/><path d="M10 20.5V14.5h4v6"/>`,
};

/**
 * Returns an inline <svg> string for the requested icon name.
 * @param {string} name
 * @param {{size?: number, className?: string, strokeWidth?: number}} [opts]
 */
function icon(name, opts = {}) {
  const { size = 22, className = "", strokeWidth = 1.8 } = opts;
  const body = ICON_PATHS[name];

  if (!body) {
    console.warn(`icons.js: unknown icon "${name}"`);
    return "";
  }

  return `<svg class="icon ${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}
