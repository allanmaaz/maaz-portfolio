export const ROUTE_TO_SECTION: Record<string, string> = {
  "/": "hero",
  "/hero": "hero",
  "/manifesto": "manifesto",
  "/journey": "collage",
  "/disciplines": "disciplines",
  "/hall-of-fame": "hall-of-fame",
  "/stack": "stack",
  "/connect": "connect",
};

export function navigateTo(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (window.location.pathname !== normalized) {
    window.history.pushState(null, "", normalized);
  }
  const sectionId = ROUTE_TO_SECTION[normalized] ?? "hero";
  if (normalized === "/" || normalized === "/hero") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
