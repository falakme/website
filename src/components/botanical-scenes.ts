import { noise, point, type Surface } from './pixel-surface';

type Position = [x: number, y: number];
type Stem = { path: Position[]; width: number; start?: number; duration?: number };
type Pixel = { x: number; y: number; light: number; at: number; phase: number };
type Focus = [roots: number, models: number, agents: number];
type Label = { at: Position; text: string; detail: string; tier: number; side: 'left' | 'right' };

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ease = (value: number) => value * value * (3 - 2 * value);

function curve(path: Position[], t: number): Position {
  const [a, b, c] = path;
  if (!c) return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]];
}

function makeField(w: number, h: number, step: number) {
  const pixels = new Map<string, Pixel>();
  function add(x: number, y: number, light: number, at: number, phase: number) {
    const column = Math.round(x / step);
    const row = Math.round(y / step);
    const key = `${column},${row}`;
    const pixel = pixels.get(key);
    if (!pixel) {
      pixels.set(key, { x: column * step, y: row * step, light, at, phase });
    } else {
      pixel.light = Math.max(light, pixel.light);
      pixel.at = Math.min(at, pixel.at);
    }
  }

  function addStem({ path, width, start = 0, duration = 0 }: Stem, seed: number) {
    const length = path.slice(1).reduce((distance, to, index) => {
      const from = path[index];
      return distance + Math.hypot((to[0] - from[0]) * w, (to[1] - from[1]) * h);
    }, 0);
    const samples = Math.max(2, Math.ceil(length / (step * .36)));
    const fibers = Math.ceil(width * w / step) + 2;
    for (let index = 0; index <= samples; index++) {
      const progress = index / samples;
      const [x, y] = curve(path, progress);
      for (let fiber = 0; fiber < fibers; fiber++) {
        const grain = noise(index * fibers + fiber, seed);
        const offset = (noise(seed + 1.3, index + fiber * 3.7) - .5) * width * w * (1 - progress * .67);
        const lift = (noise(index - fiber, seed + fiber * 8.2) - .5) * width * w * .47;
        if (grain > .23) add(x * w + offset, y * h + lift, .07 + grain ** 2 * .22, start + duration * progress, grain);
      }
    }
  }

  return { add, addStem, pixels };
}

const plantStems: Stem[] = [
  { path: [[.485, 1], [.455, .84], [.505, .62]], width: .104, start: 0, duration: 1.03 },
  { path: [[.50, .65], [.43, .52], [.34, .48]], width: .053, start: .71, duration: .63 },
  { path: [[.505, .62], [.59, .44], [.67, .42]], width: .059, start: .82, duration: .68 },
  { path: [[.35, .49], [.30, .37], [.21, .43]], width: .043, start: 1.13, duration: .55 },
  { path: [[.37, .51], [.29, .51], [.20, .59]], width: .041, start: 1.15, duration: .62 },
  { path: [[.48, .59], [.40, .38], [.435, .32]], width: .039, start: 1.22, duration: .55 },
  { path: [[.435, .35], [.437, .25], [.47, .21]], width: .034, start: 1.43, duration: .65 },
  { path: [[.457, .255], [.49, .12], [.535, .10]], width: .027, start: 1.71, duration: .53 },
  { path: [[.64, .44], [.71, .42], [.735, .465]], width: .043, start: 1.35, duration: .59 },
  { path: [[.657, .423], [.735, .29], [.777, .273]], width: .035, start: 1.50, duration: .66 },
  { path: [[.279, .47], [.181, .36], [.132, .47]], width: .025, start: 1.4, duration: .65 },
  { path: [[.265, .56], [.184, .56], [.13, .657]], width: .023, start: 1.5, duration: .63 },
  { path: [[.421, .345], [.373, .298], [.358, .375]], width: .026, start: 1.65, duration: .57 },
  { path: [[.469, .208], [.53, .13], [.601, .146]], width: .024, start: 1.77, duration: .57 },
  { path: [[.71, .45], [.803, .43], [.84, .514]], width: .039, start: 1.56, duration: .67 },
];
const plantBlooms: { at: Position; radius: number; start: number }[] = [
  { at: [.20, .57], radius: 23, start: 1.84 },
  { at: [.21, .408], radius: 23, start: 1.96 },
  { at: [.435, .296], radius: 23, start: 2.20 },
  { at: [.47, .18], radius: 22, start: 2.40 },
  { at: [.535, .103], radius: 20, start: 2.61 },
  { at: [.716, .45], radius: 27, start: 2.16 },
  { at: [.777, .263], radius: 21, start: 2.47 },
];

export function createPlantScene() {
  let size = '';
  let field: Pixel[] = [];
  return ({ ctx, w, h, t, elapsed }: Surface) => {
    const step = Math.max(4, w * .0105);
    if (size !== `${w}x${h}`) {
      const pixels = makeField(w, h, step);
      plantStems.forEach((stem, index) => pixels.addStem(stem, index + 4));
      for (const [index, { at: [x, y], start }] of plantBlooms.entries()) {
        for (let j = 0; j < 170; j++) {
          const bearing = noise(j, 37 + index) * Math.PI * 2;
          const distance = noise(j, 121 + index) ** .61;
          const radius = (.09 + noise(index, 14) * .045) * w;
          const light = .038 + noise(j + index, 19) ** 2 * .14;
          pixels.add(x * w + Math.cos(bearing) * radius * distance, y * h + Math.sin(bearing) * radius * distance * .8,
            light, start - .38 + distance * .55, noise(j, 36));
        }
      }
      field = [...pixels.pixels.values()];
      size = `${w}x${h}`;
    }

    for (const pixel of field) {
      if (elapsed < pixel.at) continue;
      const growth = ease(clamp((elapsed - pixel.at) / .32));
      const idle = .91 + .09 * Math.sin(t * 1.75 + pixel.phase * 21);
      point(ctx, pixel.x, pixel.y, step * .56, pixel.light * growth * idle);
    }

    for (const [index, { at: [x, y], radius, start }] of plantBlooms.entries()) {
      const bloom = ease(clamp((elapsed - start) / .69));
      if (bloom <= 0) continue;
      const px = Math.round(x * w / step) * step;
      const py = Math.round(y * h / step) * step;
      const r = radius * w / 500;
      for (let dx = -r; dx <= r; dx += step) {
        for (let dy = -r; dy <= r; dy += step) {
          const distance = Math.hypot(dx, dy) / r;
          const petal = .89 + .12 * Math.cos(4 * Math.atan2(dy, dx) + .3);
          if (distance > petal * bloom || distance < .23) continue;
          const pulse = .89 + .11 * Math.sin(t * 1.8 + index * .75 + distance);
          point(ctx, px + dx, py + dy, step * .58, bloom * pulse * (.56 + .42 * noise(dx + index, dy)));
        }
      }
    }
  };
}

const roots: Position = [.5, .68];
const router: Position = [.5, .285];
const rootNodes: Label[] = [
  { at: [.17,.75], text: 'CRM', detail: '12,400 records', tier: 0, side: 'left' },
  { at: [.307,.806], text: 'Inbox', detail: '3,100 threads', tier: 0, side: 'left' },
  { at: [.68,.793], text: 'Docs', detail: '840 files', tier: 0, side: 'right' },
  { at: [.835,.742], text: 'Calls', detail: '620 hours', tier: 0, side: 'right' },
];
const modelNodes: Label[] = [
  { at: router, text: 'Model router', detail: '4 models', tier: 1, side: 'right' },
  { at: [.29,.164], text: 'Retrieval', detail: '0.4s lookup', tier: 1, side: 'left' },
  { at: [.515,.074], text: 'Reasoning', detail: 'Multi-step', tier: 1, side: 'right' },
  { at: [.725,.180], text: 'Tools', detail: '18 actions', tier: 1, side: 'right' },
];
const agentNodes: Label[] = [
  { at: [.115,-.035], text: 'Support agent', detail: '41k tickets / mo', tier: 2, side: 'right' },
  { at: [.373,-.172], text: 'Sales agent', detail: '2.3k meetings', tier: 2, side: 'left' },
  { at: [.66,-.152], text: 'Ops agent', detail: '−63% handling', tier: 2, side: 'right' },
  { at: [.885,-.006], text: 'Voice agent', detail: '24/7 calls', tier: 2, side: 'left' },
];
const labels = [...rootNodes, ...modelNodes, ...agentNodes];
type Link = { from: Position; to: Position; tier: number };
const links: Link[] = [
  ...rootNodes.map(({ at }) => ({ from: roots, to: at, tier: 0 })),
  ...modelNodes.slice(1).map(({ at }) => ({ from: router, to: at, tier: 1 })),
  { from: roots, to: router, tier: 1 },
  ...agentNodes.slice(1).map(({ at }, i) => ({ from: agentNodes[i].at, to: at, tier: 2 })),
  { from: modelNodes[1].at, to: agentNodes[0].at, tier: 2 },
  { from: modelNodes[1].at, to: agentNodes[1].at, tier: 2 },
  { from: modelNodes[2].at, to: agentNodes[0].at, tier: 2 },
  { from: modelNodes[2].at, to: agentNodes[2].at, tier: 2 },
  { from: modelNodes[2].at, to: agentNodes[3].at, tier: 2 },
  { from: modelNodes[3].at, to: agentNodes[3].at, tier: 2 },
];
const networkStems: Stem[] = [
  { path: [roots,[.47,.5],router], width: .077 },
  { path: [[.49,.52],[.436,.482],[.398,.48]], width: .018 },
  { path: [[.50,.43],[.55,.403],[.57,.388]], width: .016 },
  { path: [router,[.376,.24],modelNodes[1].at], width: .041 },
  { path: [router,[.516,.169],modelNodes[2].at], width: .041 },
  { path: [router,[.641,.235],modelNodes[3].at], width: .042 },
  { path: [modelNodes[1].at,[.19,.02],agentNodes[0].at], width: .034 },
  { path: [modelNodes[1].at,[.315,.026],agentNodes[1].at], width: .032 },
  { path: [modelNodes[2].at,[.563,-.038],agentNodes[2].at], width: .033 },
  { path: [modelNodes[3].at,[.813,.087],agentNodes[3].at], width: .035 },
  ...rootNodes.map(({ at: [x, y] }): Stem => ({
    path: [roots, [(x + roots[0]) * .5, .69], [x, y]],
    width: .042,
  })),
];
const cameraStops = [0, .385, .565];

export function createNetworkScene() {
  let size = '';
  let field: Pixel[] = [];
  let target = 0;
  let fromCamera = 0;
  let camera = 0;
  let focus: Focus = [1, 0, 0];
  let fromFocus: Focus = focus;
  let changedAt = 0;

  return ({ ctx, w, h, t }: Surface, active: number) => {
    if (active !== target) {
      fromCamera = camera;
      fromFocus = focus;
      changedAt = t;
      target = active;
    }
    const mix = t === 0 ? 1 : ease(clamp((t - changedAt) / .82));
    camera = fromCamera + (cameraStops[target] - fromCamera) * mix;
    focus = [0, 1, 2].map(tier => fromFocus[tier] + (Number(tier === target) - fromFocus[tier]) * mix) as Focus;

    const step = Math.max(4, w * .0094);
    const key = `${w}x${h}`;
    if (size !== key) {
      const pixels = makeField(w, h, step);
      networkStems.forEach((stem, index) => pixels.addStem(stem, index + 16));
      for (const [index, { at: [x, y] }] of agentNodes.entries()) {
        for (let dot = 0; dot < 145; dot++) {
          const angle = Math.PI * 2 * noise(dot, 77 + index);
          const distance = w * .104 * noise(dot, 14 + index) ** .7;
          pixels.add(x * w + Math.cos(angle) * distance, y * h + Math.sin(angle) * distance, .055 + .10 * noise(dot, 21), 0, noise(dot, 6));
        }
      }
      field = [...pixels.pixels.values()];
      size = key;
    }

    const offsetY = camera * h;
    for (const pixel of field) {
      const y = pixel.y + offsetY;
      if (y < 0 || y > h) continue;
      const tier = pixel.y > h * .64 ? 0 : pixel.y < h * .035 ? 2 : 1;
      const brightness = .47 + .59 * focus[tier];
      const shimmer = .74 + .26 * Math.sin(t * 1.5 + pixel.phase * 26);
      point(ctx, pixel.x, y, step * .5, pixel.light * brightness * shimmer);
    }

    const nodeSize = w < 450 ? 6 : 9;
    ctx.save();
    for (const [i, { from, to, tier }] of links.entries()) {
      const weight = focus[tier];
      const [x, y] = [from[0] * w, from[1] * h + offsetY];
      const [endX, endY] = [to[0] * w, to[1] * h + offsetY];
      if ((Math.max(y, endY) < 0) || (Math.min(y, endY) > h)) continue;
      ctx.beginPath();
      ctx.setLineDash([2, 5]);
      ctx.strokeStyle = `rgba(240,240,240,${.08 + weight * .45})`;
      ctx.moveTo(x, y);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      if (t > 0 && weight > .05) {
        const phase = (t * .45 + i * .17) % 1;
        const pulse = Math.sin(Math.PI * phase);
        point(ctx, x + (endX - x) * phase - 2, y + (endY - y) * phase - 2, w < 470 ? 3 : 4, weight * pulse);
      }
    }
    ctx.setLineDash([]);
    point(ctx, roots[0] * w - 3, roots[1] * h + offsetY - 3, 6, .26 + focus[0] * .63);

    for (const { at, text, detail, tier, side } of labels) {
      const weight = focus[tier];
      const [x, y] = [at[0] * w, at[1] * h + offsetY];
      if (y < -36 || y > h + 36) continue;
      if (tier === 2) {
        for (let dx = -4; dx <= 4; dx++) {
          for (let dy = -4; dy <= 4; dy++) {
            if (dx * dx + dy * dy > 26 || Math.hypot(dx, dy) < 1.8) continue;
            point(ctx, x + dx * step, y + dy * step, step * .49, (.12 + weight * .57) * (.71 + .29 * noise(dx, dy)));
          }
        }
      }

      if (weight > .05) point(ctx, x - nodeSize / 2, y - nodeSize / 2, nodeSize, weight);
      ctx.strokeStyle = `rgba(230,230,230,${.3 + weight * .6})`;
      ctx.strokeRect(x - nodeSize / 2, y - nodeSize / 2, nodeSize, nodeSize);
      const gap = tier === 2 ? step * 6.2 : nodeSize + 6;
      let labelX = x + (side === 'left' ? -gap : gap);
      let labelY = y;
      const compact = w < 440;
      const titleFont = `500 ${compact ? 11 : 15}px Inter, sans-serif`;
      const detailFont = `${compact ? 9 : 11}px monospace`;
      ctx.textAlign = side === 'left' ? 'right' : 'left';
      if (compact) {
        ctx.font = titleFont;
        const textWidth = ctx.measureText(text).width;
        ctx.font = detailFont;
        const width = Math.max(textWidth, ctx.measureText(detail).width);
        const fittedX = side === 'left' ? Math.max(width + 5, labelX) : Math.min(w - width - 5, labelX);
        if (fittedX !== labelX) {
          labelX = fittedX;
          labelY += 12;
        }
      }
      ctx.fillStyle = `rgba(247,247,247,${.28 + weight * .71})`;
      ctx.font = titleFont;
      ctx.fillText(text, labelX, labelY - 3);
      ctx.fillStyle = `rgba(198,198,198,${.12 + weight * .58})`;
      ctx.font = detailFont;
      ctx.fillText(detail, labelX, labelY + (compact ? 8 : 10));
    }
    ctx.restore();
  };
}
