import * as THREE from "three"

export type LiftBlocks = {
  meshes: THREE.Mesh[]
  /** Resting bounds of each lifted mesh, in the same order as `meshes`. */
  bounds: THREE.Box3[]
  /** Distance a block travels, in the same (normalized geometry) units as its mesh position. */
  height: number
}

// The CAD export merges both black lift blocks into the same primitive as the other polyurethane parts, so
// split that primitive into connected pieces and pull out the ones that stand highest above the body.
export function splitLiftBlocks(source: THREE.Mesh, topFraction = 0.2): LiftBlocks | null {
  const geometry = source.geometry as THREE.BufferGeometry
  const position = geometry.getAttribute("position")
  if (!position) return null

  const index = geometry.getIndex()
  const triangleCount = (index ? index.count : position.count) / 3
  const vertexOf = (t: number, k: number) => (index ? index.getX(t * 3 + k) : t * 3 + k)

  const parent = Array.from({ length: position.count }, (_, i) => i)
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]
      x = parent[x]
    }
    return x
  }

  const weld = new Map<string, number>()
  const rep = new Array<number>(position.count)
  for (let i = 0; i < position.count; i++) {
    const key = `${Math.round(position.getX(i) * 1e4)},${Math.round(position.getY(i) * 1e4)},${Math.round(position.getZ(i) * 1e4)}`
    const existing = weld.get(key)
    if (existing === undefined) {
      weld.set(key, i)
      rep[i] = i
    } else {
      rep[i] = existing
    }
  }

  for (let t = 0; t < triangleCount; t++) {
    const a = find(rep[vertexOf(t, 0)])
    parent[find(rep[vertexOf(t, 1)])] = a
    parent[find(rep[vertexOf(t, 2)])] = find(a)
  }

  type Component = { triangles: number[]; minZ: number; maxZ: number; bounds: THREE.Box3 }
  const components = new Map<number, Component>()
  for (let t = 0; t < triangleCount; t++) {
    const root = find(rep[vertexOf(t, 0)])
    let component = components.get(root)
    if (!component) {
      component = { triangles: [], minZ: Infinity, maxZ: -Infinity, bounds: new THREE.Box3() }
      components.set(root, component)
    }
    component.triangles.push(t)
    for (let k = 0; k < 3; k++) {
      const v = vertexOf(t, k)
      const z = position.getZ(v)
      component.minZ = Math.min(component.minZ, z)
      component.maxZ = Math.max(component.maxZ, z)
      component.bounds.expandByPoint(new THREE.Vector3(position.getX(v), position.getY(v), z))
    }
  }

  const all = [...components.values()]
  const highest = Math.max(...all.map((c) => c.maxZ))
  const lowest = Math.min(...all.map((c) => c.minZ))
  const cutoff = highest - (highest - lowest) * topFraction
  const lifted = all.filter((c) => c.maxZ >= cutoff)
  if (lifted.length === 0 || lifted.length === all.length) return null

  const liftedTriangles = new Set(lifted.flatMap((c) => c.triangles))
  const attributeNames = Object.keys(geometry.attributes)

  const buildGeometry = (triangles: number[]) => {
    const next = new THREE.BufferGeometry()
    const remap = new Map<number, number>()
    const order: number[] = []
    const indices: number[] = []
    for (const t of triangles) {
      for (let k = 0; k < 3; k++) {
        const v = vertexOf(t, k)
        let mapped = remap.get(v)
        if (mapped === undefined) {
          mapped = order.length
          remap.set(v, mapped)
          order.push(v)
        }
        indices.push(mapped)
      }
    }
    for (const name of attributeNames) {
      const attribute = geometry.getAttribute(name)
      const size = attribute.itemSize
      const array = new Float32Array(order.length * size)
      for (let i = 0; i < order.length; i++) {
        for (let c = 0; c < size; c++) {
          array[i * size + c] = attribute.getComponent(order[i], c)
        }
      }
      next.setAttribute(name, new THREE.BufferAttribute(array, size))
    }
    next.setIndex(indices)
    return next
  }

  const restTriangles: number[] = []
  for (let t = 0; t < triangleCount; t++) if (!liftedTriangles.has(t)) restTriangles.push(t)
  source.geometry = buildGeometry(restTriangles)

  const meshes = lifted.map((component, i) => {
    const mesh = new THREE.Mesh(buildGeometry(component.triangles), source.material)
    mesh.name = `Lift_block_${i}`
    mesh.castShadow = true
    mesh.receiveShadow = true
    return mesh
  })
  source.parent?.add(...meshes)

  const height = Math.max(...lifted.map((c) => c.maxZ - c.minZ))
  return { meshes, bounds: lifted.map((c) => c.bounds), height }
}
