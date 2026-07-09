import sharp from "sharp"

const SRC = "/tmp/uploaded_shuttle"
const OUT = "public/images/pallet-shuttle-hero.png"

// Background is pure black (max channel ~2). The shuttle's darkest surface
// (top deck) measures 40-51. A global threshold cleanly separates them
// without leaking into the deck the way an edge flood fill did.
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
    data[i + 3] = 0 // fully transparent
    cleared++
  }
}

await sharp(data, { raw: { width, height, channels } })
  .png()
  .toFile(OUT)

console.log(`[v0] ${width}x${height} - cleared ${cleared} background pixels -> ${OUT}`)
