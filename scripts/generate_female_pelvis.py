import numpy as np
import trimesh
import trimesh.creation as creation

def make_tube(points, radii, sections=20):
    """Generates a smooth closed tubular mesh along 3D control points with variable radius."""
    pts = np.asarray(points, dtype=np.float64)
    rads = np.asarray(radii, dtype=np.float64)
    # Interpolate along spline-like dense segments
    t_orig = np.linspace(0, 1, len(pts))
    n_steps = max(28, len(pts) * 6)
    t_fine = np.linspace(0, 1, n_steps)
    fine_pts = np.column_stack([np.interp(t_fine, t_orig, pts[:, i]) for i in range(3)])
    fine_rads = np.interp(t_fine, t_orig, rads)

    tangents = np.gradient(fine_pts, axis=0)
    tangents /= np.linalg.norm(tangents, axis=1, keepdims=True) + 1e-12

    verts = []
    # Build orthonormal frames
    up = np.array([0.0, 0.0, 1.0])
    if abs(np.dot(tangents[0], up)) > 0.9:
        up = np.array([0.0, 1.0, 0.0])

    angles = np.linspace(0, 2 * np.pi, sections, endpoint=False)
    cos_a, sin_a = np.cos(angles), np.sin(angles)

    for i in range(n_steps):
        t = tangents[i]
        n1 = np.cross(t, up)
        if np.linalg.norm(n1) < 1e-6:
            n1 = np.cross(t, np.array([1.0, 0.0, 0.0]))
        n1 /= np.linalg.norm(n1)
        n2 = np.cross(t, n1)
        up = n2
        r = fine_rads[i]
        ring = fine_pts[i] + r * (np.outer(cos_a, n1) + np.outer(sin_a, n2))
        verts.append(ring)

    verts = np.vstack(verts)
    faces = []
    for i in range(n_steps - 1):
        base0 = i * sections
        base1 = (i + 1) * sections
        for j in range(sections):
            jn = (j + 1) % sections
            faces.append([base0 + j, base1 + j, base1 + jn])
            faces.append([base0 + j, base1 + jn, base0 + jn])

    # End caps
    c0_idx = len(verts)
    verts = np.vstack([verts, fine_pts[0]])
    c1_idx = len(verts)
    verts = np.vstack([verts, fine_pts[-1]])
    for j in range(sections):
        jn = (j + 1) % sections
        faces.append([c0_idx, jn, j])
        faces.append([c1_idx, (n_steps - 1) * sections + j, (n_steps - 1) * sections + jn])

    return trimesh.Trimesh(vertices=verts, faces=np.asarray(faces, dtype=np.int64), process=True)

def make_ellipsoid(center, radii, rot_euler=(0.0, 0.0, 0.0), subdivisions=3):
    m = creation.icosphere(subdivisions=subdivisions, radius=1.0)
    v = np.asarray(m.vertices, dtype=np.float64) * np.asarray(radii, dtype=np.float64)
    rx, ry, rz = rot_euler
    cx, sx = np.cos(rx), np.sin(rx)
    cy, sy = np.cos(ry), np.sin(ry)
    cz, sz = np.cos(rz), np.sin(rz)
    Rx = np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]])
    Ry = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]])
    Rz = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
    R = Rz @ Ry @ Rx
    v = v @ R.T + np.asarray(center, dtype=np.float64)
    return trimesh.Trimesh(vertices=v, faces=m.faces, process=True)

def save_mesh(mesh, fj_id, out_dir):
    mesh.export(f"{out_dir}/{fj_id}.obj")
    print(f"Saved {fj_id}.obj ({len(mesh.vertices)} verts, {len(mesh.faces)} faces)")

def build_female_pelvic_meshes(out_dir):
    # BP3D coordinate system (in mm):
    # X: -right, +left
    # Y: -anterior (front), +posterior (back)
    # Z: +superior (up), -inferior (down)
    # Urinary bladder (FJ3149): ctr [2.2, -86.1, 814.1], Rectum (FJ2571): ctr [1.5, -40.7, 819.3]

    # 1. Fundus uteri (FMA17740 -> FJ9001): dome of the anteverted uterus superior-anterior
    fundus = make_ellipsoid([0.8, -74.0, 848.0], [22.5, 16.5, 13.5], rot_euler=(0.45, 0.0, 0.0))
    save_mesh(fundus, "FJ9001", out_dir)

    # 2. Corpus uteri (FMA17739 -> FJ9002): main pear-shaped body of uterus between bladder and rectum
    corpus_pts = [
        [0.8, -71.0, 843.0],
        [0.8, -66.5, 833.0],
        [0.8, -62.0, 823.0],
        [0.8, -58.5, 814.5],
    ]
    corpus_rads = [20.5, 18.0, 14.5, 11.5]
    corpus = make_tube(corpus_pts, corpus_rads, sections=28)
    # Flatten slightly AP to match uterine anatomy
    v = corpus.vertices.copy()
    v[:, 0] *= 1.15
    corpus.vertices = v
    save_mesh(corpus, "FJ9002", out_dir)

    # 3. Cervix uteri (FMA17742 -> FJ9003): cylindrical lower uterine neck projecting into vagina
    cervix_pts = [
        [0.8, -58.5, 815.0],
        [0.8, -57.0, 805.0],
        [0.8, -56.5, 795.5],
    ]
    cervix_rads = [11.5, 11.0, 10.2]
    cervix = make_tube(cervix_pts, cervix_rads, sections=26)
    save_mesh(cervix, "FJ9003", out_dir)

    # 4. Vagina (FMA19949 -> FJ9004): fibromuscular canal descending anteriorly-inferiorly between urethra and rectum
    vagina_pts = [
        [0.8, -56.0, 798.0],
        [0.8, -61.0, 782.0],
        [0.8, -67.5, 766.0],
        [0.8, -74.0, 750.0],
        [0.8, -80.0, 735.5],
    ]
    vagina_rads = [12.5, 11.5, 10.8, 10.0, 9.2]
    vagina = make_tube(vagina_pts, vagina_rads, sections=26)
    save_mesh(vagina, "FJ9004", out_dir)

    # 5. Ovarium dextrum & sinistrum (FMA7209 -> FJ9005 right, FJ9006 left)
    ovary_r = make_ellipsoid([-42.0, -52.0, 832.0], [10.0, 16.5, 12.0], rot_euler=(0.2, -0.3, 0.25))
    ovary_l = make_ellipsoid([43.5, -52.0, 832.0], [10.0, 16.5, 12.0], rot_euler=(0.2, 0.3, -0.25))
    save_mesh(ovary_r, "FJ9005", out_dir)
    save_mesh(ovary_l, "FJ9006", out_dir)

    # 6. Tuba uterina / Salpinx (FMA18245 -> FJ9007 right, FJ9008 left): arching from uterine cornu over ovary with infundibulum
    tube_r_pts = [
        [-19.0, -70.0, 845.0],
        [-28.0, -66.0, 848.5],
        [-38.0, -59.0, 849.0],
        [-45.5, -52.0, 844.5],
        [-44.5, -48.0, 836.5],
    ]
    tube_l_pts = [
        [20.5, -70.0, 845.0],
        [29.5, -66.0, 848.5],
        [39.5, -59.0, 849.0],
        [47.0, -52.0, 844.5],
        [46.0, -48.0, 836.5],
    ]
    tube_rads = [3.6, 3.8, 4.5, 6.2, 8.2]
    save_mesh(make_tube(tube_r_pts, tube_rads, sections=22), "FJ9007", out_dir)
    save_mesh(make_mesh := make_tube(tube_l_pts, tube_rads, sections=22), "FJ9008", out_dir)

    # 7. Ligamentum ovarii proprium (FMA18625 -> FJ9009 right, FJ9010 left)
    lig_ov_r = make_tube([[-19.5, -67.0, 840.0], [-31.0, -59.0, 836.0], [-40.0, -53.0, 832.5]], [2.4, 2.2, 2.4], sections=16)
    lig_ov_l = make_tube([[21.0, -67.0, 840.0], [32.5, -59.0, 836.0], [41.5, -53.0, 832.5]], [2.4, 2.2, 2.4], sections=16)
    save_mesh(lig_ov_r, "FJ9009", out_dir)
    save_mesh(lig_ov_l, "FJ9010", out_dir)

    # 8. Ligamentum teres uteri / Round ligament of uterus (FMA19681 -> FJ9011 right, FJ9012 left)
    lig_teres_r = make_tube([[-19.0, -72.5, 842.0], [-36.0, -88.0, 828.0], [-48.0, -106.0, 806.0], [-34.0, -122.0, 786.0]], [2.6, 2.5, 2.4, 2.4], sections=16)
    lig_teres_l = make_tube([[20.5, -72.5, 842.0], [37.5, -88.0, 828.0], [49.5, -106.0, 806.0], [35.5, -122.0, 786.0]], [2.6, 2.5, 2.4, 2.4], sections=16)
    save_mesh(lig_teres_r, "FJ9011", out_dir)
    save_mesh(lig_teres_l, "FJ9012", out_dir)

    # 9. Clitoris (Glans + Crura + Bulbi vestibuli, FMA9905 -> FJ9013)
    clit_body = make_tube([[0.8, -112.0, 756.0], [0.8, -104.0, 761.0], [0.8, -96.0, 758.0]], [4.2, 4.6, 4.0], sections=18)
    crus_r = make_tube([[0.8, -104.0, 760.0], [-11.0, -95.0, 750.0], [-22.0, -84.0, 738.0]], [3.8, 3.6, 3.0], sections=16)
    crus_l = make_tube([[0.8, -104.0, 760.0], [12.6, -95.0, 750.0], [23.6, -84.0, 738.0]], [3.8, 3.6, 3.0], sections=16)
    clitoris = trimesh.util.concatenate([clit_body, crus_r, crus_l])
    save_mesh(clitoris, "FJ9013", out_dir)

if __name__ == "__main__":
    import sys
    build_female_pelvic_meshes(sys.argv[1])
