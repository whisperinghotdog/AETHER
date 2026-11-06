import sys, os, json, collections, struct, base64
import numpy as np, trimesh, fast_simplification
sys.path.insert(0, os.path.dirname(__file__))
from decks import DECKS
BP, OUT = sys.argv[1], sys.argv[2]
BUDGET = {
    "cranium": 70000,
    "cor": 60000,
    "thorax": 60000,
    "pulmo": 50000,
    "encephalon": 70000,
    "columna": 60000,
    "membra": 65000,
    "vasa": 65000,
    "corpus": 68000,
    "viscera": 65000,
    "pelvis_masculina": 60000,
    "pelvis_feminina": 60000,
}
os.makedirs(OUT, exist_ok=True)
elems = collections.defaultdict(list)
for fname in ["partof_element_parts.txt", "isa_element_parts.txt"]:
    fpath = f"{BP}/{fname}"
    if os.path.exists(fpath):
        for line in open(fpath):
            p=line.rstrip("\n").split("\t")
            if len(p)>=3 and p[0].startswith("FMA"):
                if p[2] not in elems[p[0]]:
                    elems[p[0]].append(p[2])

# Female anatomical FMA -> generated parametric FJ mappings in BP3D pelvic space
FEMALE_FMA_MAP = {
    "FMA17740": ["FJ9001"],           # fundus uteri
    "FMA17739": ["FJ9002"],           # corpus uteri
    "FMA17742": ["FJ9003"],           # cervix uteri
    "FMA19949": ["FJ9004"],           # vagina
    "FMA7209":  ["FJ9005", "FJ9006"], # ovarium (dextrum + sinistrum)
    "FMA18245": ["FJ9007", "FJ9008"], # tuba uterina (dextra + sinistra)
    "FMA18625": ["FJ9009", "FJ9010"], # ligamentum ovarii proprium
    "FMA19681": ["FJ9011", "FJ9012"], # ligamentum teres uteri
    "FMA9905":  ["FJ9013"],           # clitoris
}
for fma_k, fj_list in FEMALE_FMA_MAP.items():
    elems[fma_k] = fj_list

def load(fj):
    m = trimesh.load(f"{BP}/obj/partof_BP3D_4.0_obj_99/{fj}.obj", process=True, force="mesh")
    v = np.asarray(m.vertices, dtype=np.float64)
    v = np.stack([v[:,0], v[:,2], -v[:,1]], axis=1)   # z-up -> y-up, front -> +z
    return v, np.asarray(m.faces, dtype=np.int64)

summary = {}
for key, d in DECKS.items():
    tsets = []
    for t in d["terms"]:
        s=set()
        for c in t[3]: s |= set(elems[c])
        tsets.append(s)
    allel = set()
    for c in d["context"]: allel |= set(elems[c])
    for s in tsets: allel |= s
    excl = set()
    for c in d.get("exclude", []): excl |= set(elems[c])
    allel -= excl
    tsets = [s - excl for s in tsets]
    groups = collections.defaultdict(list)
    for fj in sorted(allel):
        sig = tuple(i for i,s in enumerate(tsets) if fj in s)
        groups[sig].append(fj)
    parts = []
    for sig, fjs in groups.items():
        vs, fs, off = [], [], 0
        for fj in fjs:
            v,f = load(fj); vs.append(v); fs.append(f+off); off += len(v)
        V = np.concatenate(vs); F = np.concatenate(fs)
        parts.append({"sig": list(sig), "V": V, "F": F})
    total = sum(len(p["F"]) for p in parts)
    B = BUDGET.get(key, 60000)
    for p in parts:
        n = len(p["F"]); tgt = max(int(B * n / total), min(n, 400))
        if tgt < n:
            red = 1 - tgt / n
            V2, F2 = fast_simplification.simplify(p["V"].astype(np.float32), p["F"].astype(np.int32), target_reduction=red)
            p["V"], p["F"] = np.asarray(V2, np.float64), np.asarray(F2, np.int64)
    allV = np.concatenate([p["V"] for p in parts])
    lo, hi = allV.min(0), allV.max(0); ctr = (lo+hi)/2; ext = (hi-lo).max()
    # binary: positions uint16 quantized in [-0.5,0.5]^3 * ext space; indices uint16 or uint32 per part
    pos_chunks, idx_chunks, meta = [], [], []
    vofs = 0; iofs_bytes = 0
    for p in parts:
        V = (p["V"] - ctr) / ext                      # within [-0.5,0.5]
        q = np.clip(np.round((V + 0.5) * 65535), 0, 65535).astype("<u2")
        pos_chunks.append(q.tobytes())
        F = p["F"].astype(np.int64)
        wide = len(V) > 65535
        idx = F.astype("<u4" if wide else "<u2").tobytes()
        if len(idx) % 4: idx += b"\0\0"
        idx_chunks.append(idx)
        part_ctr = [float(x) for x in V.mean(0)]
        meta.append({"v": [vofs, len(V)], "i": [iofs_bytes, F.size], "w": int(wide), "t": p["sig"], "c": [round(x, 4) for x in part_ctr]})
        vofs += len(V); iofs_bytes += len(idx)
    posb = b"".join(pos_chunks)
    if len(posb) % 4: posb += b"\0\0"
    blob = posb + b"".join(idx_chunks)
    with open(f"{OUT}/{key}.bin","wb") as fh: fh.write(blob)
    with open(f"{OUT}/{key}.txt","wb") as fh: fh.write(base64.b64encode(blob))
    terms = [{"la": t[0], "de": t[1].replace("–", "-"), "en": t[2], "parts": [i for i,p in enumerate(parts) if ti in p["sig"]]} for ti,t in enumerate(d["terms"])]
    man = {"key": key, "title": d["title"], "de": d["de"], "size": [round(float(x), 5) for x in (hi-lo)/ext], "posBytes": len(posb), "parts": meta, "terms": terms}
    summary[key] = man
    print(key, "parts", len(parts), "verts", vofs, "faces", sum(len(p["F"]) for p in parts), "bytes", len(blob), "b64_kb", len(base64.b64encode(blob))//1024)
json.dump(summary, open(f"{OUT}/decks.json","w"), separators=(",",":"), ensure_ascii=False)
