/** Smoothly scrolls to a page section by id (used where a router link is not suitable). */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `/#${id}`);
}

export const SERVICE_PICK_EVENT = "velor:service-pick";
