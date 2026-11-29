// Tiny original pixel-art item icons, drawn as SVG rects from 8×8 grids.
// Each character maps to a colour in the palette; "." is transparent.

const PALETTE = {
  g: '#5d9e3a', G: '#3f7d2a', d: '#8a5a35', D: '#6b4426',
  w: '#b08a52', W: '#6b4f2a', s: '#9a9a9a', S: '#5b5b5b',
  y: '#f7d544', Y: '#c98b12', r: '#d8342c', R: '#8f1f1a',
  c: '#5fd4e8', C: '#2a8fa8', p: '#e8e0c8', P: '#b8ab88',
  b: '#3b3b44', k: '#1e1e24', o: '#ffb347', v: '#a66be0',
  e: '#3fbf5f', E: '#1f7a3a', u: '#4b7bd8',
};

const ICONS = {
  grass: ['gggggggg', 'gGgggGgg', 'dgdDgdgd', 'dddddDdd', 'dDdddddd', 'ddddDddd', 'dddDdddd', 'DddddddD'],
  book: ['.RRRRRR.', 'RrrrrrpR', 'RrrYrrpR', 'RrYyYrpR', 'RrrYrrpR', 'RrrrrrpR', 'RrrrrrpR', '.RRRRRR.'],
  chest: ['WWWWWWWW', 'WwwwwwwW', 'WwwwwwwW', 'WWWyyWWW', 'WwwYYwwW', 'WwwwwwwW', 'WwwwwwwW', 'WWWWWWWW'],
  pickaxe: ['.cccccc.', 'c.C..C.c', '...WC...', '...W....', '...W....', '...W....', '...W....', '...W....'],
  trophy: ['yyyyyyyy', 'YyyyyyyY', 'Y.yyyy.Y', '..yyyy..', '...yy...', '...yy...', '..YyyY..', '.YYYYYY.'],
  map: ['pppppppp', 'pPpcccpp', 'pcccgcpp', 'pcgggccp', 'ppcggcpp', 'pppccrpp', 'pPpppppP', 'pppppppp'],
  heart: ['.rr.rr..', 'rRrrrrr.', 'rrrrrrr.', 'rrrrrrr.', '.rrrrr..', '..rrr...', '...r....', '........'],
  emerald: ['...ee...', '..eEEe..', '.eEeeEe.', 'eEeeeeEe', 'eEeeeeEe', '.eEeeEe.', '..eEEe..', '...ee...'],
  diamond: ['...cc...', '..cCCc..', '.cCccCc.', 'cCccccCc', 'cCccccCc', '.cCccCc.', '..cCCc..', '...cc...'],
  sword: ['......cc', '.....cCc', '....cCc.', '.W.cCc..', '..WCc...', '..WW....', '.W..W...', 'W.......'],
  scroll: ['.PPPPPP.', 'PppppppP', '.pbbbbp.', '.pppppp.', '.pbbbpp.', '.pppppp.', 'PppppppP', '.PPPPPP.'],
  compass: ['..SSSS..', '.SsssrS.', 'SssrrssS', 'SsrRrssS', 'SssrrssS', 'SssssssS', '.SssssS.', '..SSSS..'],
  potion: ['...PP...', '...ss...', '..vssv..', '.vvvvvv.', 'vvvVvvvv', 'vvvvvvvv', '.vvvvvv.', '..vvvv..'],
  torch: ['...oo...', '..oyyo..', '...yy...', '...WW...', '...WW...', '...WW...', '...WW...', '...WW...'],
  redstone: ['........', '..rr....', '.rRrr.r.', '..rrRr..', '.r.rr...', '...r.rr.', '....rRr.', '.....r..'],
  anvil: ['SSSSSSSS', 'SssssssS', '.SSSSSS.', '...SS...', '...SS...', '..SSSS..', '.SssssS.', 'SSSSSSSS'],
  envelope: ['pppppppp', 'pPpppPpp', 'ppPppPpp', 'pppPPppp', 'pppppppp', 'pppppppp', 'pppppppp', 'PPPPPPPP'],
  cube: ['..uuuu..', '.uuuuuu.', 'uuuuuuuu', 'Cuuuuuuc', 'CCuuuucc', 'CCCuuccc', '.CCCccc.', '..CCcc..'],
};

export default function PixelIcon({ name, size = 32, className = '', title }) {
  const grid = ICONS[name] ?? ICONS.cube;
  const rects = [];
  grid.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch !== '.') rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={PALETTE[ch]} />);
    });
  });
  return (
    <svg
      viewBox="0 0 8 8"
      width={size}
      height={size}
      className={`pixel-icon ${className}`}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {rects}
    </svg>
  );
}
