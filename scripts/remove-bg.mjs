import sharp from "sharp"

const SRC = "/tmp/shuttle_gif"
const OUT = "public/images/pallet-shuttle-hero.png"

// Background is near-pure black (~2). Shuttle's darkest deck measured ~40-51.
// A global threshold on the max channel cleanly separates them without
// leaking into the deck (unlike an edge flood-fill through anti-aliased pixels).
const THRESH = 22

const { data, info } = await sharp(SRC)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

const { width, height, channels } = info
let cleared = 0

for (let i = 0; i < data.length; i += channels) {
  const max = Math.max(data[i], data[i + 1], data[i + 2])
  if (max < THRESH) {
    data[i + 3] = 0
    cleared++
  }
}

await sharp(data, { raw: { width, height, channels } })
  .png()
  .toFile(OUT)

console.log(`[v0] cleared ${cleared} bg pixels -> ${OUT}`)
