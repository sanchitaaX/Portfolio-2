// Spider-web generator for the skills map.

export type Pt = [number, number]

const f = (n: number) => n.toFixed(1)

type WebOptions = {
  center: Pt
  /** Spoke angles in degrees (0 = right, 90 = down). */
  angles: number[]
  /** Where the spoke at a given angle ends. */
  edge: (deg: number) => Pt
  /** Ring positions as fractions of each spoke's length. */
  rings: number[]
  /** Below 1 the ring threads sag toward the centre, above 1 away from it. */
  sag?: number
  /** Join the last spoke back to the first (full-circle webs). */
  closed?: boolean
}

export function web({ center: [cx, cy], angles, edge, rings, sag = 0.82, closed = false }: WebOptions) {
  const ends = angles.map(edge)
  const spokes = ends.map(([x, y]) => `M${f(cx)} ${f(cy)}L${f(x)} ${f(y)}`).join('')

  let threads = ''
  const last = closed ? angles.length : angles.length - 1
  for (const ring of rings) {
    for (let i = 0; i < last; i++) {
      const j = (i + 1) % angles.length
      const a = ends[i]
      const b = ends[j]
      let mid = (angles[i] + angles[j]) / 2
      if (j === 0) mid = (angles[i] + angles[0] + 360) / 2
      const m = edge(mid)
      const at = (p: Pt, k: number): Pt => [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k]
      const [x0, y0] = at(a, ring)
      const [x1, y1] = at(b, ring)
      const [qx, qy] = at(m, ring * sag)
      threads += `M${f(x0)} ${f(y0)}Q${f(qx)} ${f(qy)} ${f(x1)} ${f(y1)}`
    }
  }
  return { spokes, threads }
}
