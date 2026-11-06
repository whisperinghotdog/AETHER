import * as THREE from "three";
import type { AetherDeckManifest } from "./decks-manifest";

export interface DecodedPartMesh {
  partIndex: number;
  geometry: THREE.BufferGeometry;
  centroid: THREE.Vector3;
  terms: number[];
}

export interface DecodedDeckModel {
  key: string;
  parts: DecodedPartMesh[];
  boundingSize: THREE.Vector3;
}

const modelCache = new Map<string, Promise<DecodedDeckModel>>();

function decodeBase64ToArrayBuffer(b64: string): ArrayBuffer {
  const clean = b64.replace(/\s+/g, "");
  const binStr = window.atob(clean);
  const len = binStr.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binStr.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Loads `/models/<deck>.txt` (Base64 encoded quantized binary format from build.py)
 * with fallback to `/models/<deck>.bin`, and reconstructs Three.js BufferGeometries
 * with smooth vertex normals.
 */
export function loadDeckGeometry(
  deck: AetherDeckManifest
): Promise<DecodedDeckModel> {
  const cached = modelCache.get(deck.key);
  if (cached) return cached;

  const promise = (async () => {
    let buffer: ArrayBuffer;
    const txtRes = await fetch(`/models/${deck.key}.txt`);
    if (txtRes.ok) {
      const b64Text = await txtRes.text();
      buffer = decodeBase64ToArrayBuffer(b64Text);
    } else {
      const binRes = await fetch(`/models/${deck.key}.bin`);
      if (!binRes.ok) {
        throw new Error(`Failed to load model for deck ${deck.key}`);
      }
      buffer = await binRes.arrayBuffer();
    }

    const posUint16 = new Uint16Array(buffer, 0, deck.posBytes / 2);
    const idxBaseOffset = deck.posBytes;
    const inv65535 = 1.0 / 65535.0;

    const parts: DecodedPartMesh[] = deck.parts.map((partMeta, partIndex) => {
      const [vStart, vCount] = partMeta.v;
      const [iByteOffset, iCount] = partMeta.i;
      const isWide = partMeta.w === 1;

      const positions = new Float32Array(vCount * 3);
      const srcOffset = vStart * 3;
      let cx = 0;
      let cy = 0;
      let cz = 0;

      for (let v = 0; v < vCount; v++) {
        const si = srcOffset + v * 3;
        const di = v * 3;
        const px = posUint16[si] * inv65535 - 0.5;
        const py = posUint16[si + 1] * inv65535 - 0.5;
        const pz = posUint16[si + 2] * inv65535 - 0.5;
        positions[di] = px;
        positions[di + 1] = py;
        positions[di + 2] = pz;
        cx += px;
        cy += py;
        cz += pz;
      }

      const centroid =
        partMeta.c && partMeta.c.length === 3
          ? new THREE.Vector3(partMeta.c[0], partMeta.c[1], partMeta.c[2])
          : new THREE.Vector3(
              vCount > 0 ? cx / vCount : 0,
              vCount > 0 ? cy / vCount : 0,
              vCount > 0 ? cz / vCount : 0
            );

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );

      if (isWide) {
        const rawIndices = new Uint32Array(
          buffer,
          idxBaseOffset + iByteOffset,
          iCount
        );
        // Copy into standalone typed array so BufferAttribute owns a clean slice
        const indices = new Uint32Array(rawIndices);
        geometry.setIndex(new THREE.BufferAttribute(indices, 1));
      } else {
        const rawIndices = new Uint16Array(
          buffer,
          idxBaseOffset + iByteOffset,
          iCount
        );
        const indices = new Uint16Array(rawIndices);
        geometry.setIndex(new THREE.BufferAttribute(indices, 1));
      }

      geometry.computeVertexNormals();
      geometry.computeBoundingSphere();

      return {
        partIndex,
        geometry,
        centroid,
        terms: partMeta.t,
      };
    });

    return {
      key: deck.key,
      parts,
      boundingSize: new THREE.Vector3(
        deck.size[0],
        deck.size[1],
        deck.size[2]
      ),
    };
  })();

  modelCache.set(deck.key, promise);
  return promise;
}
