type IconName = "menu" | "box" | "check" | "arrow" | "external" | "plus" | "pin" | "close" | "mail" | "facebook" | "up";

const paths: Record<IconName, string> = {
  menu: "<path d=\"M3 6h18M3 12h18M3 18h18\" />",
  mail: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m4 7 8 6 8-6\"/>",
  facebook: '<path fill="currentColor" stroke="none" d="M14 21v-8h2.8l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.2v2H8v3h2.6v8z"/>',
  arrow: "<path d=\"M4 12h15m-6-6 6 6-6 6\" />",
  up: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
  external: "<path d=\"M7 17 17 7M7 7h10v10\" />",
  plus: "<path d=\"M12 5v14M5 12h14\" />",
  pin: "<path d=\"M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z\" /><circle cx=\"12\" cy=\"10\" r=\"2.5\" />",
  close: "<path d=\"m6 6 12 12M18 6 6 18\" />",
  box: "<path d=\"m12 2 10 5-10 5L2 7l10-5Z M2 7v10l10 5 10-5V7 M12 12v10 M7 4.5l10 5\" />",
  check: "<path d=\"M8 5h8M9 3h6v4H9Z M8 5H5v17h14V5h-3 M8 15l3 3 5-6\" />",
};

export function icon(name: IconName): string {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}
