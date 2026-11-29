import { skillGroups } from '../data/skills';
import PixelIcon from '../components/PixelIcon';
import ScenePanel from '../components/ScenePanel';

const GROUP_ICONS = {
  languages: ['book', 'potion', 'emerald', 'diamond', 'scroll'],
  'backend-ai': ['redstone', 'anvil', 'chest', 'torch', 'compass', 'envelope'],
  'devops-web': ['cube', 'chest', 'pickaxe', 'emerald', 'grass'],
};

export default function Skills() {
  return (
    <ScenePanel id="skills" eyebrow="Inventory" title="Skills" className="panel--inventory">

        {skillGroups.map((group) => (
          <div key={group.id} className="inv-group">
            <h3 className="inv-group__title">{group.title}</h3>
            <ul className="inv-grid">
              {group.items.map((item, i) => (
                <li key={item}>
                  <span className="slot slot--item" tabIndex={0}>
                    <PixelIcon name={(GROUP_ICONS[group.id] ?? [])[i] ?? 'cube'} size={30} />
                    <span className="slot__name">{item}</span>
                    <span className="tooltip" role="tooltip">
                      <span className="tooltip__title">{item}</span>
                      <span className="tooltip__lore">{group.title.toLowerCase()}</span>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
    </ScenePanel>
  );
}
