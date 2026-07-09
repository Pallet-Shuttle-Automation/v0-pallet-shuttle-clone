import sharp from "sharp"

const SRC = "/tmp/rev01c"
const OUT = "public/images/pallet-shuttle-hero.png"

// The shuttle's top deck contains genuinely pure-black pixels that are
// identical to the background, so a global threshold punches holes in the
// deck. Instead, flood-fill from the image borders through only dark pixels:
// the real background is connected to the edges, while the deck's black areas
// are enclosed by the shuttle's brighter body and therefore never reached.
const THRESH = 30

const { data, info } = await sharp(SRC)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

const { width, height, channels } = info
const isDark = (idx) => {
  const i = idx * channels
  return Math.max(data[i], data[i + 1], data[i + 2]) < THRESH
}

// BFS flood fill from every border pixel through connected dark pixels.
const bg = new Uint8Array(width * height)
const stack = []
for (let x = 0; x < width; x++) {
  stack.push(x) // top row
  stack.push((height - 1) * width + x) // bottom row
}
for (let y = 0; y < height; y++) {
  stack.push(y * width) // left col
  stack.push(y * width + width - 1) // right col
}

while (stack.length) {
  const p = stack.pop()
  if (bg[p]) continue
  if (!isDark(p)) continue
  bg[p] = 1
  const x = p % width
  const y = (p - x) / width
  if (x > 0) stack.push(p - 1)
  if (x < width - 1) stack.push(p + 1)
  if (y > 0) stack.push(p - width)
  if (y < height - 1) stack.push(p + width)
}

let cleared = 0
for (let p = 0; p < width * height; p++) {
  if (bg[p]) {
    data[p * channels + 3] = 0
    cleared++
  }
}

await sharp(data, { raw: { width, height, channels } })
  .png()
  .toFile(OUT)

console.log(`[v0] cleared ${cleared} border-connected bg pixels -> ${OUT}`)
