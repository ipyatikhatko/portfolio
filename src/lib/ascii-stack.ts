const CHARS = " .,:;+=xX$@";

/** Project three real sampled slabs into a depth-buffered character field. */
export function asciiStack(columns: number, rows: number, angle: number, layer: number) {
  const cells = Array<string>(columns * rows).fill(" ");
  const depths = new Float32Array(columns * rows).fill(-Infinity);
  const colors = new Uint8Array(columns * rows);
  const cy = Math.cos(angle), sy = Math.sin(angle);
  const tilt = -0.52, cx = Math.cos(tilt), sx = Math.sin(tilt);
  const spread = layer === 2 ? 0.5 : layer === 1 ? 1.25 : 0.9;
  const scale = Math.min(columns * 0.15, rows * 0.21);
  function point(x: number, y: number, z: number, light: number, slab: number) {
    const rx = x * cy - z * sy, rz = x * sy + z * cy;
    const ry = y * cx - rz * sx, depth = y * sx + rz * cx;
    // Orthographic projection keeps the complete assembly visible at every angle.
    const perspective = 1;
    const col = Math.round(columns / 2 + rx * scale * perspective * 1.7);
    const row = Math.round(rows / 2 + ry * scale * perspective);
    if (col < 0 || col >= columns || row < 0 || row >= rows) return;
    const index = row * columns + col;
    if (depth < depths[index]) return;
    depths[index] = depth;
    const edge = Math.abs(x) > 1.55 || Math.abs(z) > 1.0;
    cells[index] = edge ? "+" : CHARS[Math.max(2, Math.min(CHARS.length - 1, Math.round(light * 8 + depth * 0.6)))];
    colors[index] = slab === layer ? 1 : 0;
  }
  for (let slab = 0; slab < 3; slab++) {
    const height = (slab - 1) * spread;
    for (let x = -1.65; x <= 1.65; x += 0.055) {
      for (let z = -1.1; z <= 1.1; z += 0.065) {
        point(x, height - 0.11, z, 0.92, slab);
        point(x, height + 0.11, z, 0.52, slab);
      }
      for (let y = height - 0.11; y <= height + 0.11; y += 0.06) {
        point(x, y, -1.1, 0.6, slab);
        point(x, y, 1.1, 0.48, slab);
      }
    }
    for (let z = -1.1; z <= 1.1; z += 0.055)
      for (let y = height - 0.11; y <= height + 0.11; y += 0.06) {
        point(-1.65, y, z, 0.75, slab);
        point(1.65, y, z, 0.65, slab);
      }
  }
  return { cells, colors };
}

export function staticAsciiStack() {
  const { cells } = asciiStack(72, 34, 0.55, 1);
  return Array.from({ length: 34 }, (_, row) => cells.slice(row * 72, (row + 1) * 72).join("")).join("\n");
}
