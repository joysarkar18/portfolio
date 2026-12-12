import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * One pass of Loop subdivision for a skinned triangle mesh. Rounds off the
 * faceted silhouettes of a low-poly model (fingertips especially). New
 * edge vertices inherit a 50/50 blend of their endpoints' bone weights, so
 * the result still deforms with the skeleton. UVs are dropped and replaced
 * with a simple planar projection, which is all the skin noise maps need.
 */
export function loopSubdivideSkinned(source: THREE.BufferGeometry) {
  let g = source.clone();
  g.deleteAttribute('normal');
  g.deleteAttribute('uv');
  g = mergeVertices(g, 1e-5);

  const pos = g.getAttribute('position');
  const sIdx = g.getAttribute('skinIndex');
  const sWt = g.getAttribute('skinWeight');
  const index = g.getIndex()!.array;
  const nV = pos.count;
  const nF = index.length / 3;

  // Edge table.
  const edgeId = new Map<number, number>();
  const ea: number[] = [];
  const eb: number[] = [];
  const opp: number[][] = [];
  const key = (a: number, b: number) => (a < b ? a * nV + b : b * nV + a);
  const faceEdges = new Int32Array(nF * 3);
  for (let f = 0; f < nF; f++) {
    for (let k = 0; k < 3; k++) {
      const a = index[f * 3 + k];
      const b = index[f * 3 + ((k + 1) % 3)];
      const c = index[f * 3 + ((k + 2) % 3)];
      const kk = key(a, b);
      let id = edgeId.get(kk);
      if (id === undefined) {
        id = ea.length;
        edgeId.set(kk, id);
        ea.push(a);
        eb.push(b);
        opp.push([]);
      }
      opp[id].push(c);
      faceEdges[f * 3 + k] = id;
    }
  }

  const nE = ea.length;
  const neighbors: Set<number>[] = Array.from({ length: nV }, () => new Set());
  const boundaryNbrs: number[][] = Array.from({ length: nV }, () => []);
  for (let e = 0; e < nE; e++) {
    neighbors[ea[e]].add(eb[e]);
    neighbors[eb[e]].add(ea[e]);
    if (opp[e].length === 1) {
      boundaryNbrs[ea[e]].push(eb[e]);
      boundaryNbrs[eb[e]].push(ea[e]);
    }
  }

  const P = (i: number) => new THREE.Vector3().fromBufferAttribute(pos, i);
  const outPos = new Float32Array((nV + nE) * 3);
  const outIdx = new Float32Array((nV + nE) * 4);
  const outWt = new Float32Array((nV + nE) * 4);

  const v = new THREE.Vector3();
  // Repositioned original vertices.
  for (let i = 0; i < nV; i++) {
    const b = boundaryNbrs[i];
    if (b.length === 2) {
      v.copy(P(i)).multiplyScalar(0.75).addScaledVector(P(b[0]), 0.125).addScaledVector(P(b[1]), 0.125);
    } else {
      const n = neighbors[i].size;
      const beta = n === 3 ? 3 / 16 : 3 / (8 * n);
      v.copy(P(i)).multiplyScalar(1 - n * beta);
      neighbors[i].forEach((j) => v.addScaledVector(P(j), beta));
    }
    v.toArray(outPos, i * 3);
    for (let k = 0; k < 4; k++) {
      outIdx[i * 4 + k] = sIdx.getComponent(i, k);
      outWt[i * 4 + k] = sWt.getComponent(i, k);
    }
  }

  // Edge points with blended skin weights.
  const acc = new Map<number, number>();
  for (let e = 0; e < nE; e++) {
    const a = ea[e];
    const b = eb[e];
    if (opp[e].length === 2) {
      v.copy(P(a)).add(P(b)).multiplyScalar(3 / 8).addScaledVector(P(opp[e][0]), 1 / 8).addScaledVector(P(opp[e][1]), 1 / 8);
    } else {
      v.copy(P(a)).add(P(b)).multiplyScalar(0.5);
    }
    const o = nV + e;
    v.toArray(outPos, o * 3);
    acc.clear();
    for (const src of [a, b]) {
      for (let k = 0; k < 4; k++) {
        const w = sWt.getComponent(src, k);
        if (w <= 0) continue;
        const j = sIdx.getComponent(src, k);
        acc.set(j, (acc.get(j) || 0) + w * 0.5);
      }
    }
    const top = [...acc.entries()].sort((x, y) => y[1] - x[1]).slice(0, 4);
    const sum = top.reduce((s, t) => s + t[1], 0) || 1;
    for (let k = 0; k < 4; k++) {
      outIdx[o * 4 + k] = top[k] ? top[k][0] : 0;
      outWt[o * 4 + k] = top[k] ? top[k][1] / sum : 0;
    }
  }

  // Each triangle becomes four.
  const tris = new Uint32Array(nF * 12);
  for (let f = 0; f < nF; f++) {
    const a = index[f * 3];
    const b = index[f * 3 + 1];
    const c = index[f * 3 + 2];
    const ab = nV + faceEdges[f * 3];
    const bc = nV + faceEdges[f * 3 + 1];
    const ca = nV + faceEdges[f * 3 + 2];
    tris.set([a, ab, ca, ab, b, bc, ca, bc, c, ab, bc, ca], f * 12);
  }

  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(outPos, 3));
  out.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(Uint16Array.from(outIdx), 4));
  out.setAttribute('skinWeight', new THREE.BufferAttribute(outWt, 4));
  const uv = new Float32Array((nV + nE) * 2);
  for (let i = 0; i < nV + nE; i++) {
    uv[i * 2] = outPos[i * 3] * 18 + outPos[i * 3 + 2] * 9;
    uv[i * 2 + 1] = outPos[i * 3 + 1] * 18 + outPos[i * 3 + 2] * 9;
  }
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setIndex(new THREE.BufferAttribute(tris, 1));
  out.computeVertexNormals();
  out.computeBoundingSphere();
  return out;
}
