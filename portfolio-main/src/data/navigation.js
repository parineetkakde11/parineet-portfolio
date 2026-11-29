// Scenes, in order. Each one is a hotbar slot and a camera position on the
// background image:
//   fx / fy  point of the image to look at (percent of width / height)
//   zoom     how close the camera gets
//   side     where the panel sits, so the camera frames the view beside it
export const SECTIONS = [
  { id: 'spawn', label: 'Spawn', icon: 'grass', camera: { fx: 50, fy: 45, zoom: 1.08, side: 'center' } },
  { id: 'about', label: 'About', icon: 'book', camera: { fx: 22, fy: 45, zoom: 1.5, side: 'right' } },
  { id: 'projects', label: 'Projects', icon: 'chest', camera: { fx: 50, fy: 50, zoom: 1.6, side: 'left' } },
  { id: 'skills', label: 'Skills', icon: 'pickaxe', camera: { fx: 78, fy: 35, zoom: 1.45, side: 'left' } },
  { id: 'achievements', label: 'Achievements', icon: 'trophy', camera: { fx: 18, fy: 68, zoom: 1.5, side: 'right' } },
  { id: 'contact', label: 'Contact', icon: 'map', camera: { fx: 60, fy: 18, zoom: 1.2, side: 'center' } },
];

export const sectionIndex = (id) => SECTIONS.findIndex((s) => s.id === id);
