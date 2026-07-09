import sharp from "sharp"

const SRC = "/tmp/uploaded_shuttle"
const OUT = "public/images/pallet-shuttle-hero.png"

// Threshold: a pixel is considered "background black" if all channels are below this.
const THRESH = 24

const { data, info } = await sharp(SRC)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

const { width, height, channels } = info
console.log("[v0] image", width, "x", height, "channels", channels)

const isDark = (idx) => {
  const r = data[idx]
  const g = data[idx + 1]
  const b = data[idx + 2]
  return r <= THRESH && g <= THRESH && b <= THRESH
}

// Flood fill from all border pixels; only remove dark pixels connected to the edge.
const visited = new Uint8Array(width * height)
const stack = []

const pushIf = (x, y) => {
  if (x < 0 || y < 0 || x >= width || y >= height) return
  const p = y * width + x
  if (visited[p]) return
  visited[p] = 1
  if (isDark(p * channels)) stack.push(p)
}

for (let x = 0; x < width; x++) {
  pushIf(x, 0)
  pushIf(x, height - 1)
}
for (let y = 0; y < height; y++) {
  pushIf(0, y)
  pushIf(width - 1, y)
}

let cleared = 0
while (stack.length) {
  const p = stack.pop()
  data[p * channels + 3] = 0 // set alpha transparent
  cleared++
  const x = p % width
  const y = (p / width) | 0
  // 4-neighbour expansion
  pushIf(x + 1, y)
  pushIf(x - 1, y)
  pushIf(x, y + 1)
  pushIf(x, y - 1)
}

console.log("[v0] cleared", cleared, "background pixels")

await sharp(data, { raw: { width, height, channels } })
  .png()
  .toFile(OUT)

console.log("[v0] wrote", OUT)
