export type Surface = {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  t: number;
  elapsed: number;
};

export function noise(x: number, y: number) {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

export function point(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, alpha: number) {
  if (alpha < .015) return;
  ctx.fillStyle = `rgba(250,250,250,${Math.min(alpha, 1)})`;
  ctx.fillRect(x, y, size, size);
}
