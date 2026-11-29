/** Ask the world (pages/Home.jsx) to travel to a scene by id. */
export function goToSection(id) {
  window.dispatchEvent(new CustomEvent('mc:goto', { detail: id }));
}
