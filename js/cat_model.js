/* cat_model.js — Q 版 3D 小猫模型（纯 Three.js 程序化建模，不依赖外部模型文件）
 *
 * 造型参考贴纸风小猫：大脑袋、圆眼睛、粉鼻子、ω 嘴、腮红、短腿白爪、条纹尾巴。
 * 组成：层级骨架（身体/头/双耳/四肢/六节尾巴）+ 顶点色毛色 + 柔和卡通光照 + 贴纸描边，
 *       另附 4 套毛色（三花/狸花/橘猫/奶牛）、4 件配饰、4 个互动道具。
 * 坐标：小猫站在 y=0 的地面上，面朝 +Z（镜头方向），单位约 "1 = 一只猫高"。
 */
const CatModel = (function () {
  const T = THREE;
  let GRAD = null;

  // ---------- small utils ----------
  const lin = h => new T.Color(h).convertSRGBToLinear();
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  const wob = d => 0.085 * Math.sin(d.x * 5.1 + d.y * 3.7 + 1.3) + 0.07 * Math.sin(d.y * 6.3 - d.z * 4.9 + 2.1) + 0.05 * Math.sin(d.z * 7.7 + d.x * 3.1 + 0.4);
  // soft round blob on the unit sphere: 1 inside, 0 outside
  const blob = (d, c, r, w) => {
    const dx = d.x - c[0], dy = d.y - c[1], dz = d.z - c[2];
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) + (w || 0);
    return 1 - smooth(r - 0.085, r + 0.02, dist);
  };
  const tri = (x) => { const f = ((x % 1) + 1) % 1; return 1 - Math.abs(f - 0.5) * 2; }; // 0..1..0 triangle wave
  // 硬边花斑：只留一窄条过渡 + 轻微抖动，边缘干净利落，不会像墨渍一样糊成灰边
  const patch = (d, c, r, w) => {
    const dx = d.x - c[0], dy = d.y - c[1], dz = d.z - c[2];
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) + (w || 0) * 0.20;
    return 1 - smooth(r - 0.020, r + 0.020, dist);
  };

  function gradMap() {
    if (GRAD) return GRAD;
    // 4 soft cel steps: shadow → lit (kept gentle so the kitten looks plush, not hard-edged)
    const data = new Uint8Array([148, 172, 196, 216, 234]);
    const t = new T.DataTexture(data, data.length, 1, T.RedFormat);
    t.minFilter = t.magFilter = T.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true;
    GRAD = t; return t;
  }

  const OUTLINE = '#4B3530';
  function toonV(opts) { return new T.MeshToonMaterial(Object.assign({ color: 0xffffff, vertexColors: true, gradientMap: gradMap() }, opts || {})); }
  function toon(hex, opts) { return new T.MeshToonMaterial(Object.assign({ color: lin(hex), gradientMap: gradMap() }, opts || {})); }
  function flat(hex, opts) { return new T.MeshBasicMaterial(Object.assign({ color: lin(hex) }, opts || {})); }

  function outlineFor(geo, scale) {
    const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: lin(OUTLINE), side: T.BackSide }));
    m.scale.setScalar(scale); m.userData.isOutline = true; return m;
  }
  // group = [toon mesh, back-face outline]
  function part(geo, mat, outlineScale, outlineColor) {
    if (geo && geo.isMesh) { if (!mat) mat = geo.material; geo = geo.geometry; }
    if (!mat) mat = toonV();
    const g = new T.Group();
    g.add(new T.Mesh(geo, mat));
    if (outlineScale) {
      const o = outlineFor(geo, outlineScale);
      if (outlineColor) o.material.color.copy(lin(outlineColor));
      g.add(o);
    }
    return g;
  }

  // ---------- vertex-coloured ellipsoid ----------
  function ellipsoidGeo(rx, ry, rz, ws, hs, paint, shape) {
    const g = new T.SphereGeometry(1, ws || 72, hs || 54);
    g.rotateY(-Math.PI / 2); // move UV seam to the back; front (+Z) is continuous
    const pos = g.attributes.position, n = pos.count;
    const cols = new Float32Array(n * 3);
    const d = new T.Vector3(), c = new T.Color();
    for (let i = 0; i < n; i++) {
      d.set(pos.getX(i), pos.getY(i), pos.getZ(i));
      paint(d, c);
      cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
      const s = shape ? shape(d.x, d.y, d.z) : null;
      const sx = s ? s[0] : 1, sy = s ? s[1] : 1, sz = s ? s[2] : 1;
      pos.setXYZ(i, d.x * rx * sx, d.y * ry * sy, d.z * rz * sz);
    }
    g.setAttribute('color', new T.BufferAttribute(cols, 3));
    g.computeVertexNormals();
    return g;
  }

  // ---------- coat palettes ----------
  const RAW = {
    calico: { base: '#FFF7EC', cream: '#FFFFFF', patch1: '#F3A055', patch2: '#4A3833', stripe: '#D97F33', earA: '#F3A055', earB: '#4A3833',
      tail: ['#F3A055', '#4A3833', '#F3A055', '#4A3833', '#4A3833', '#4A3833'] },
    tabby: { base: '#C9B49B', cream: '#FBF1E3', patch1: '#8B7663', patch2: '#6F5B4B', stripe: '#77624F', earA: '#C9B49B', earB: '#C9B49B', earIn: '#F2B9AC',
      tail: ['#C9B49B', '#77624F', '#C9B49B', '#77624F', '#77624F', '#6F5B4B'] },
    orange: { base: '#F8B267', cream: '#FFF2DE', patch1: '#E58E42', patch2: '#D97A30', stripe: '#DC8438', earA: '#F8B267', earB: '#F8B267', earIn: '#F9BDB0',
      tail: ['#F8B267', '#DC8438', '#F8B267', '#DC8438', '#F8B267', '#D97A30'] },
    // tuxedo = 白底奶牛斑：整体白毛，一侧黑耳+头顶一片不对称黑斑，背上黑斑，尾巴白尾黑尖（参考图右下角那只）
    tuxedo: { base: '#3A3236', cream: '#FFFBF4', patch1: '#3A3236', patch2: '#2B2428', stripe: '#3A3236', earA: '#3A3236', earB: '#FFFBF4', earIn: '#F0A9A6',
      tail: ['#FFFBF4', '#FFFBF4', '#FFFBF4', '#FFFBF4', '#3A3236', '#2B2428'] }
  };
  const PAL = {};
  function pal(breed) {
    if (PAL[breed]) return PAL[breed];
    const r = RAW[breed] || RAW.calico, p = { breed, hex: r };
    ['base', 'cream', 'patch1', 'patch2', 'stripe', 'earA', 'earB', 'earIn', 'tail'].forEach(k => {
      if (Array.isArray(r[k])) p[k] = r[k].map(lin); else p[k] = lin(r[k] || r.base);
    });
    PAL[breed] = p; return p;
  }

  // ---------- coat painters ----------
  function paintHead(d, out, P) {
    const w = wob(d) * 1.3;
    if (P.breed === 'calico') {
      out.copy(P.base);
      out.lerp(P.patch1, blob(d, [0.54, 0.60, 0.36], 0.72, w));
      out.lerp(P.patch2, blob(d, [-0.52, 0.64, 0.20], 0.70, w));
      out.lerp(P.cream, blob(d, [0, -0.32, 0.94], 0.50, w * 0.5));
      return;
    }
    if (P.breed === 'tuxedo') {
      // 奶牛猫（白底 + 硬边黑斑，参考图右下角那只）：白脸白毛，右耳一侧头顶斜盖一片干净的黑斑，
      // 从右耳根扫到右太阳穴、绕到右眼外侧，不压眼睛——大黑眼落在白毛里，又一眼看出是黑白花猫
      out.copy(P.cream);
      out.lerp(P.base, patch(d, [0.58, 0.66, 0.38], 0.62, w));
      out.lerp(P.base, patch(d, [0.88, -0.05, 0.35], 0.34, w));
      return;
    }
    // tabby & orange: base + forehead "M" + cheek stripes + cream muzzle
    out.copy(P.base);
    out.lerp(P.cream, blob(d, [0, -0.46, 0.88], 0.60, w * 0.5));
    let st = 0;
    const front = smooth(0.02, 0.28, d.z);
    st = Math.max(st, (1 - smooth(0.045, 0.10, Math.abs(d.x + w * 0.12))) * smooth(0.18, 0.36, d.y) * front);
    st = Math.max(st, (1 - smooth(0.05, 0.10, Math.abs(d.x - 0.26 + w * 0.15))) * smooth(0.14, 0.32, d.y) * front);
    st = Math.max(st, (1 - smooth(0.05, 0.10, Math.abs(d.x + 0.26 + w * 0.15))) * smooth(0.14, 0.32, d.y) * front);
    st = Math.max(st, (1 - smooth(0.05, 0.11, Math.abs(Math.abs(d.x) - 0.52 + w * 0.15))) * smooth(0.02, 0.22, d.y) * front * 0.95);
    // side cheek stripes (two short strokes per side)
    const side = smooth(0.42, 0.62, Math.abs(d.x)) * smooth(0.05, 0.3, d.z) * smooth(0.15, 0.45, d.y + 0.5);
    st = Math.max(st, (1 - smooth(0.02, 0.055, Math.abs(d.y + 0.02 + w * 0.25))) * side * 0.9);
    st = Math.max(st, (1 - smooth(0.02, 0.055, Math.abs(d.y + 0.24 + w * 0.25))) * side * 0.9);
    // crown stripes (top of head running back)
    st = Math.max(st, (1 - smooth(0.05, 0.10, Math.abs(d.x - 0.1 + w * 0.2))) * smooth(0.45, 0.7, d.y) * 0.9);
    st = Math.max(st, (1 - smooth(0.05, 0.10, Math.abs(d.x + 0.24 + w * 0.2))) * smooth(0.45, 0.7, d.y) * 0.9);
    out.lerp(P.stripe, st * 0.90);
  }

  function paintBody(d, out, P) {
    const w = wob(d) * 1.2;
    if (P.breed === 'calico') {
      out.copy(P.base);
      out.lerp(P.patch1, blob(d, [0.68, 0.12, 0.30], 0.78, w));
      out.lerp(P.patch2, blob(d, [-0.64, 0.06, 0.40], 0.72, w));
      out.lerp(P.patch2, blob(d, [-0.15, 0.62, -0.72], 0.55, w));
      out.lerp(P.cream, blob(d, [0, -0.48, 0.84], 0.72, w * 0.6));
      return;
    }
    if (P.breed === 'tuxedo') {
      // 奶牛猫：白毛打底，左肩一片大黑斑 + 右腰一片黑斑 + 后背一块（和三花猫同款柔和花斑画法，不加孤立圆点）
      out.copy(P.cream);
      out.lerp(P.base, blob(d, [-0.70, 0.24, 0.30], 0.74, w * 0.9));
      out.lerp(P.base, blob(d, [0.76, -0.10, 0.22], 0.62, w * 0.9));
      out.lerp(P.base, blob(d, [0.26, 0.70, -0.60], 0.62, w * 0.9));
      return;
    }
    out.copy(P.base);
    // tabby / orange: ring stripes down the back, cream chest & belly
    const back = smooth(-0.15, 0.25, -d.z + Math.abs(d.x) * 0.25) * smooth(-0.55, -0.2, d.y);
    let st = (1 - smooth(0.30, 0.62, tri(d.z * 2.9 + 0.18 + w * 0.35))) * back;
    out.lerp(P.stripe, st * 0.92);
    out.lerp(P.cream, blob(d, [0, -0.42, 0.84], 0.80, w * 0.7));
  }

  // ---------- small mesh helpers ----------
  function sphereMesh(rx, ry, rz, mat, ws, hs) {
    const g = new T.SphereGeometry(1, ws || 24, hs || 18);
    g.scale(rx, ry, rz); g.computeVertexNormals();
    return new T.Mesh(g, mat);
  }
  function torusArc(radius, tube, arc, mat) {
    return new T.Mesh(new T.TorusGeometry(radius, tube, 8, 20, arc), mat);
  }

  // =====================================================================
  //  build(breed, opts) → { view, rig, squash, body, head, ears, eyes, mouths, ... }
  // =====================================================================
  function build(breed, opts) {
    opts = opts || {};
    const P = pal(breed);
    const S = { eye: '#2A211F', nose: '#E78A90', mouth: '#5A4038', mouthIn: '#7E3F45', tongue: '#F49AA0', blush: '#F7A8A0', white: '#FFFDF8' };

    const view = new T.Group();           // outer wrapper (scaled by the app)
    const rig = new T.Group();            // animation root at ground level (x/y/z + yaw)
    const tilt = new T.Group();           // pitch / roll around a pivot (default ground, raised for flips)
    const squash = new T.Group();         // squash & stretch around the ground
    view.add(rig); rig.add(tilt); tilt.add(squash);

    // ---------------- body ----------------
    const BODY_PIVOT = new T.Vector3(0, 0.315, -0.04);
    const body = new T.Group(); body.position.copy(BODY_PIVOT); squash.add(body);

    // 坐姿小猫的侧影（参照卡通/贴纸坐猫）：底部臀腿最宽、往上腰身收一点、到肩颈明显收细成脖子、头坐在脖子顶上；
    // 胸口在前、臀部在后，侧影是水滴/梨形而不是上下一样粗的椭圆
    function torsoProfileGeo() {
      const g = new T.SphereGeometry(1, 84, 64);
      g.rotateY(-Math.PI / 2); // UV 接缝挪到背面，正面 +Z 连续
      const pos = g.attributes.position, n = pos.count;
      const cols = new Float32Array(n * 3);
      const d = new T.Vector3(), c = new T.Color();
      // [t（-1 底 → +1 颈顶）, 横半轴 rx, 前后半轴 rz, 前后偏移 cz]，单位：躯干局部坐标
      // 平滑的水滴形（贴纸坐猫的剪影）：底部臀腿最宽，往上连续、均匀地收细到脖子，中心线只轻微前倾；
      // 不再单独把胸口鼓出去，避免侧影出现“融化/胸部突然鼓一块”的台阶
      const TB = [
        [-1.00, 0.150, 0.170, 0.000],
        [-0.80, 0.180, 0.205, 0.000],
        [-0.55, 0.195, 0.228, 0.000],
        [-0.30, 0.196, 0.230, 0.000],
        [-0.05, 0.186, 0.218, 0.004],
        [0.20, 0.168, 0.196, 0.010],
        [0.45, 0.146, 0.170, 0.016],
        [0.70, 0.122, 0.142, 0.020],
        [0.88, 0.100, 0.116, 0.022],
        [1.00, 0.072, 0.084, 0.024]
      ];
      function prof(t) {
        t = Math.max(-1, Math.min(1, t));
        for (let i = 0; i < TB.length - 1; i++) {
          const a = TB[i], b = TB[i + 1];
          if (t <= b[0]) {
            const u = (t - a[0]) / (b[0] - a[0]), w = u * u * (3 - 2 * u);
            return [a[1] + (b[1] - a[1]) * w, a[2] + (b[2] - a[2]) * w, a[3] + (b[3] - a[3]) * w];
          }
        }
        const z = TB[TB.length - 1]; return [z[1], z[2], z[3]];
      }
      const HY = 0.217;
      for (let i = 0; i < n; i++) {
        d.set(pos.getX(i), pos.getY(i), pos.getZ(i));
        paintBody(d, c, P);
        cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
        const t = d.y, rho = Math.sqrt(d.x * d.x + d.z * d.z);
        const pf = prof(t), rx = pf[0], rz = pf[1], cz = pf[2];
        let nx = 0, nz = 0;
        if (rho > 1e-6) { nx = (d.x / rho) * rx; nz = (d.z / rho) * rz; }
        pos.setXYZ(i, nx, t * HY, nz + cz);
      }
      g.setAttribute('color', new T.BufferAttribute(cols, 3));
      g.computeVertexNormals();
      return g;
    }
    const torsoGeo = torsoProfileGeo();
    // 躯干描边壳只保留下半身以上的轮廓：剪掉底部一圈，避免在肚皮与腿交界处出现一条横穿的黑线
    function torsoOutlineGeo(geo, cutoffY) {
      const g = geo.clone(), pos = g.attributes.position, idx = g.index.array, keep = [];
      for (let i = 0; i < idx.length; i += 3) {
        const a = idx[i], b = idx[i + 1], c = idx[i + 2];
        const cy = (pos.getY(a) + pos.getY(b) + pos.getY(c)) / 3;
        if (cy > cutoffY) { keep.push(a, b, c); }
      }
      g.setIndex(keep); g.computeVertexNormals(); return g;
    }
    const torsoWrap = new T.Group();
    torsoWrap.add(new T.Mesh(torsoGeo, toonV()));
    torsoWrap.add(outlineFor(torsoOutlineGeo(torsoGeo, -0.150), 1.055));
    torsoWrap.position.set(0, 0.078, 0.052); body.add(torsoWrap);
    // chest fluff tuft（贴在鼓出来的胸口上）
    const tuftMat = toon(P.hex.cream || '#FFF7EC');
    const tuft = part(sphereMesh(0.058, 0.050, 0.034, tuftMat, 18, 14), tuftMat, 1.08);
    tuft.position.set(0, 0.088, 0.242); tuft.rotation.x = -0.22; body.add(tuft);

    // ---------------- head ----------------
    // 头心落在脖子顶正上方（颈顶在躯干局部 y=+0.217 → 身体坐标 y≈0.295, z≈0.088），下巴压进脖子 0.07，头不再是悬空/后仰的球
    const HEAD_PIVOT = new T.Vector3(0, 0.313, 0.087);
    const HR = { rx: 0.272, ry: 0.232, rz: 0.232 };
    const head = new T.Group(); head.position.copy(HEAD_PIVOT); body.add(head);
    const headGeo = ellipsoidGeo(HR.rx, HR.ry, HR.rz, 104, 78, (d, c) => paintHead(d, c, P),
      (x, y) => { const k = 1 + 0.055 * (-y) * (1 - Math.abs(x) * 0.4); return [1, 1, k]; }); // slightly fuller cheeks
    const headMesh = part(headGeo, toonV(), 1.05);
    headMesh.position.set(0, 0.142, 0.02); head.add(headMesh);
    const headC = new T.Vector3(0, 0.142, 0.02); // head centre in head-group space

    // point on the head surface along direction dir, with outward normal
    function onHead(dir) {
      const v = new T.Vector3(dir[0], dir[1], dir[2]).normalize();
      const n = new T.Vector3(v.x / HR.rx, v.y / HR.ry, v.z / HR.rz).normalize();
      const p = new T.Vector3(v.x * HR.rx, v.y * HR.ry, v.z * HR.rz).add(headC);
      return { p, n };
    }
    function faceObj(obj, dir, lift) {
      const s = onHead(dir);
      obj.position.copy(s.p).addScaledVector(s.n, lift || 0);
      obj.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), s.n);
      return obj;
    }

    // ---------------- ears ----------------
    function earGeo() {
      const sh = new T.Shape();
      sh.moveTo(-0.092, 0); sh.quadraticCurveTo(-0.062, 0.125, 0.0, 0.19); sh.quadraticCurveTo(0.062, 0.125, 0.092, 0);
      sh.quadraticCurveTo(0.0, -0.035, -0.092, 0);
      const g = new T.ExtrudeGeometry(sh, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.026, bevelSize: 0.026, bevelSegments: 3, curveSegments: 16 });
      g.translate(0, 0, -0.022); g.computeVertexNormals(); return g;
    }
    function innerEarGeo() {
      const sh = new T.Shape();
      sh.moveTo(-0.052, 0.02); sh.quadraticCurveTo(-0.034, 0.095, 0.0, 0.135); sh.quadraticCurveTo(0.034, 0.095, 0.052, 0.02);
      sh.quadraticCurveTo(0, 0.0, -0.052, 0.02);
      const g = new T.ShapeGeometry(sh, 14); g.computeVertexNormals(); return g;
    }
    function makeEar(hex) {
      const g = new T.Group();
      const outer = part(earGeo(), toon(hex), 1.075);
      g.add(outer);
      const inner = new T.Mesh(innerEarGeo(), flat(P.hex.earIn || '#F9B8AE'));
      inner.position.set(0, 0.03, 0.078); g.add(inner);
      return g;
    }
    const earL = makeEar(P.hex.earA), earR = makeEar(P.hex.earB);
    const earPosL = onHead([0.50, 0.80, 0.06]), earPosR = onHead([-0.50, 0.80, 0.06]);
    earL.position.copy(earPosL.p).add(new T.Vector3(-0.02, -0.055, -0.028));
    earR.position.copy(earPosR.p).add(new T.Vector3(0.02, -0.055, -0.028));
    earL.rotation.set(-0.10, 0.22, -0.34); earR.rotation.set(-0.10, -0.22, 0.34);
    earL.userData.rest = earL.rotation.clone(); earR.userData.rest = earR.rotation.clone();
    head.add(earL); head.add(earR);

    // ---------------- eyes ----------------
    function makeEye(sign) { // sign +1 = +X eye, -1 = -X eye
      const E = new T.Group();
      const open = new T.Group();
      const base = sphereMesh(0.050, 0.068, 0.030, flat(S.eye), 28, 22); open.add(base);
      const h1 = sphereMesh(0.0175, 0.019, 0.012, flat('#FFFFFF'), 16, 12); h1.position.set(-0.013 * sign, 0.025, 0.025); open.add(h1);
      const h2 = sphereMesh(0.008, 0.009, 0.007, flat('#FFFFFF'), 12, 10); h2.position.set(0.017 * sign, -0.024, 0.026); open.add(h2);
      E.add(open);

      const happy = new T.Group();
      const ha = torusArc(0.046, 0.0125, Math.PI, flat(S.eye)); ha.scale.set(1, 0.82, 1); happy.add(ha);
      E.add(happy);

      const closed = new T.Group();
      const ca = torusArc(0.046, 0.0115, Math.PI, flat(S.eye)); ca.rotation.z = Math.PI; ca.scale.set(1, 0.62, 1); closed.add(ca);
      E.add(closed);

      const dizzy = new T.Group();
      // spiral "@"-like eye
      const pts = [];
      for (let i = 0; i <= 36; i++) { const a = i / 36 * Math.PI * 4.1; const r = 0.006 + 0.040 * i / 36; pts.push(new T.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0)); }
      const sp = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 44, 0.0085, 6), flat(S.eye)); sp.position.z = 0.02; dizzy.add(sp);
      E.add(dizzy);

      E.userData = { open, happy, closed, dizzy };
      return E;
    }
    const eyeL = makeEye(1), eyeR = makeEye(-1);
    faceObj(eyeL, [0.40, -0.03, 0.92], -0.004).position.x += 0.002;
    faceObj(eyeR, [-0.40, -0.03, 0.92], -0.004).position.x -= 0.002;
    head.add(eyeL); head.add(eyeR);

    // ---------------- nose / mouths ----------------
    const nose = new T.Group();
    {
      const g = new T.CircleGeometry(0.030, 3); g.rotateZ(-Math.PI / 2); g.scale(1.08, 0.86, 1);
      const m = new T.Mesh(g, flat(S.nose)); nose.add(m);
      nose.position.z = 0.012;
    }
    faceObj(nose, [0, -0.075, 0.997], 0.003);
    head.add(nose);

    function makeMouth() {
      const M = {};
      // ω mouth: two little arcs
      const omega = new T.Group();
      for (const s of [-1, 1]) {
        const a = torusArc(0.026, 0.0072, Math.PI, flat(S.mouth)); a.rotation.z = Math.PI; a.position.set(s * 0.026, 0.005, 0);
        omega.add(a);
      }
      M.omega = omega;
      // open mouths
      function openMouth(rx, ry) {
        const g = new T.Group();
        const el = sphereMesh(rx, ry, 0.018, flat(S.mouthIn), 20, 16); g.add(el);
        const tg = sphereMesh(rx * 0.62, ry * 0.52, 0.014, flat(S.tongue), 18, 14); tg.position.set(0, -ry * 0.42, 0.010); g.add(tg);
        return g;
      }
      M.open = openMouth(0.030, 0.034); M.yawn = openMouth(0.048, 0.060); M.chew = openMouth(0.018, 0.020);
      // blep: ω + tiny tongue poking out
      const blep = new T.Group();
      const om2 = omega.clone(true); blep.add(om2);
      const tg = new T.Group();
      const t1 = sphereMesh(0.021, 0.024, 0.012, flat(S.tongue), 16, 12); tg.add(t1);
      const crease = sphereMesh(0.0035, 0.016, 0.006, flat('#DB7F88'), 8, 8); crease.position.z = 0.011; tg.add(crease);
      tg.position.set(0, -0.018, 0.012); blep.add(tg);
      M.blep = blep;
      // grin: wide happy arc
      const grin = new T.Group();
      const ga = torusArc(0.055, 0.0085, Math.PI, flat(S.mouth)); ga.rotation.z = Math.PI; ga.scale.set(1, 0.72, 1); grin.add(ga);
      M.grin = grin;
      return M;
    }
    const mouths = makeMouth();
    const mouthAnchor = new T.Group(); faceObj(mouthAnchor, [0, -0.185, 0.975], 0.004); head.add(mouthAnchor);
    Object.values(mouths).forEach(m => { m.position.z = 0.006; mouthAnchor.add(m); });

    // ---------------- blush ----------------
    const blushMatL = new T.MeshBasicMaterial({ color: lin(S.blush), transparent: true, opacity: 0.55, depthWrite: false });
    function makeBlush() { const g = new T.CircleGeometry(1, 24); g.scale(0.050, 0.032, 1); const m = new T.Mesh(g, blushMatL.clone()); return m; }
    const blushL = makeBlush(), blushR = makeBlush();
    faceObj(blushL, [0.60, -0.23, 0.77], 0.004); faceObj(blushR, [-0.60, -0.23, 0.77], 0.004);
    head.add(blushL); head.add(blushR);

    // ---------------- whiskers ----------------
    const whiskerMat = new T.MeshBasicMaterial({ color: lin('#6B544C'), transparent: true, opacity: 0.55 });
    function makeWhiskers(sign) {
      const g = new T.Group();
      [[-0.12, 0.0], [0.0, 0.0], [0.12, 0.0]].forEach(([ang], i) => {
        const geo = new T.CylinderGeometry(0.0028, 0.0018, 0.115, 6);
        geo.translate(sign * 0.058, 0, 0);
        const m = new T.Mesh(geo, whiskerMat);
        m.rotation.z = sign * (ang + (i === 0 ? -0.20 : i === 1 ? 0.02 : 0.24));
        g.add(m);
      });
      return g;
    }
    const wkL = makeWhiskers(1), wkR = makeWhiskers(-1);
    faceObj(wkL, [0.90, -0.20, 0.44], 0.004); faceObj(wkR, [-0.90, -0.20, 0.44], 0.004);
    head.add(wkL); head.add(wkR);

    // ---------------- legs ----------------
    // 一体成型的软胶小短腿：从肩部（深深埋进躯干里）一路顺滑收细到圆脚掌，整条腿是一个 Lathe 曲面。
    // 腿上段不描边、颜色与肚皮奶油色一致 → 和身体连成一片，不再是“从身体里突然长出来的一截”。
    // 只有下半截脚掌套一层深色轮廓壳（上端藏在腿肉里），保留贴纸风的脚底描边。
    const legs = {};
    const SOCK_PROF = [
      [0.002, -0.2055], [0.024, -0.204], [0.056, -0.198], [0.078, -0.182], [0.081, -0.162], [0.054, -0.140], [0.032, -0.128], [0.002, -0.124]
    ];
    function latheW(prof, seg) { return new T.LatheGeometry(prof.map(([r, y]) => new T.Vector2(r, y)), seg || 28); }
    function legGeo(front, P) {
      // 从脚底 → 肩顶（y 递增），保证法线朝外
      // 前腿后腿共用同一套轮廓（同样粗细、同样的脚掌），不再一大一小
      const prof = [
        [0.002, -0.198], [0.018, -0.1975], [0.050, -0.1935], [0.067, -0.182], [0.069, -0.162], [0.061, -0.138],
        [0.058, -0.104], [0.060, -0.054], [0.066, -0.006], [0.074, 0.030], [0.078, 0.050], [0.055, 0.066], [0.004, 0.070]
      ];
      const g = latheW(prof, 28); g.computeVertexNormals();
      const pos = g.attributes.position, cols = new Float32Array(pos.count * 3);
      const allCream = front || P.breed === 'tuxedo'; // 前腿纯白；后腿只在非奶牛色时套白袜子（奶牛猫整体白毛，四腿全白）
      const cTop = allCream ? P.cream : P.base, cSock = P.cream, c = new T.Color();
      for (let i = 0; i < pos.count; i++) {
        const t = allCream ? 1 : smooth(-0.186, -0.132, pos.getY(i));
        c.copy(cSock).lerp(cTop, t);
        cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
      }
      g.setAttribute('color', new T.BufferAttribute(cols, 3));
      return g;
    }
    const sockOutlineMat = new T.MeshBasicMaterial({ color: lin(OUTLINE), side: T.BackSide });
    const sockOutlineGeos = [latheW(SOCK_PROF, 22), null];
    function makeLeg(sideSign, front) {
      const g = new T.Group();
      const m = new T.Mesh(legGeo(front, P), toonV()); g.add(m);
      if (!sockOutlineGeos[1]) sockOutlineGeos[1] = latheW(SOCK_PROF, 22);
      g.add(new T.Mesh(sockOutlineGeos[front ? 0 : 1], sockOutlineMat));
      // 两道脚趾缝，让脚掌看着像小猫的爪子
      for (const sx of [-1, 1]) {
        const toe = sphereMesh(0.004, 0.020, 0.026, new T.MeshBasicMaterial({ color: lin('#7A6258'), transparent: true, opacity: 0.32 }), 8, 8);
        toe.position.set(sx * 0.019, -0.183, 0.064); g.add(toe);
      }
      // 圆滚滚的脚掌：向前凸出的小肉垫形状，让腿不再是直筒圆柱
      const pawMat = toon(P.hex.cream || '#FFF7EC');
      const paw = part(sphereMesh(0.064, 0.048, 0.082, pawMat, 18, 14), null, 1.10);
      paw.position.set(0, -0.178, 0.036); g.add(paw);
      const inner = new T.Group(); inner.add(...g.children); g.add(inner); inner.scale.set(1, 1, 1.08);
      return g;
    }
    // 四只脚往肚皮底下收拢；转轴抬进躯干内部（肩/胯位置），前腿再往里收一点，坐下时只露出脚掌
    const frontPos = { x: 0.070, y: -0.085, z: 0.126 }, backPos = { x: 0.090, y: -0.082, z: -0.112 };
    legs.FL = makeLeg(1, true); legs.FL.position.set(frontPos.x, frontPos.y, frontPos.z); body.add(legs.FL);
    legs.FR = makeLeg(-1, true); legs.FR.position.set(-frontPos.x, frontPos.y, frontPos.z); body.add(legs.FR);
    legs.BL = makeLeg(1, false); legs.BL.position.set(backPos.x, backPos.y, backPos.z); body.add(legs.BL);
    legs.BR = makeLeg(-1, false); legs.BR.position.set(-backPos.x, backPos.y, backPos.z); body.add(legs.BR);
    Object.values(legs).forEach(l => { l.userData.rest = l.rotation.clone(); l.userData.restPos = l.position.clone(); });

    // ---------------- tail ----------------
    // 一条连续的渐细长尾巴：从屁股（臀部正中偏左）向后下方垂落，再贴着地面往左后方铺开
    const tailSegs = [];
    const TAIL_N = 8, TAIL_LEN = 0.076, TAIL_R = [0.055, 0.052, 0.049, 0.046, 0.043, 0.040, 0.036, 0.030];
    const tailRoot = new T.Group(); tailRoot.position.set(0.070, -0.045, -0.128);
    tailRoot.rotation.y = -Math.PI / 2 + 0.72; body.add(tailRoot);
    let tailParent = new T.Group(); tailParent.rotation.x = -0.52; tailRoot.add(tailParent);
    for (let i = 0; i < TAIL_N; i++) {
      const j = new T.Group(); j.position.set(0, 0, i === 0 ? 0 : -TAIL_LEN);
      // 每节拉长成胶囊状并与下一节大幅重叠，拼接后是一条光滑的渐细长条
      const m = part(sphereMesh(TAIL_R[i], TAIL_R[i], TAIL_LEN * 0.86, toon(P.hex.tail[Math.min(i, P.hex.tail.length - 1)]), 20, 14), null, 1.085);
      m.position.z = -TAIL_LEN * 0.5; j.add(m);
      tailParent.add(j); tailSegs.push(j); tailParent = j;
    }
    const TAIL_ROOT = { pos: new T.Vector3(0, 0.148, -0.218) };
    tailSegs[0].userData.rootPos = TAIL_ROOT.pos;

    // ---------------- accessories (outfits) ----------------
    const acc = {};
    {
      // ribbon bow: sits by the +X ear
      const bow = new T.Group();
      const lobeG = new T.SphereGeometry(1, 18, 14); lobeG.scale(0.060, 0.044, 0.026);
      for (const s of [-1, 1]) { const l = part(lobeG, toon('#F0817C'), 1.10); l.position.set(s * 0.050, 0, 0); l.rotation.z = s * 0.32; bow.add(l); }
      const knot = part(new T.SphereGeometry(0.026, 16, 12), toon('#F6A6A0'), 1.10); bow.add(knot);
      bow.position.copy(headC).add(new T.Vector3(0.150, 0.170, 0.105)); bow.rotation.set(-0.15, 0.35, -0.52);
      head.add(bow); acc.bow = bow;

      // scarf: around the neck
      const scarf = new T.Group();
      const ring = new T.Mesh(new T.TorusGeometry(0.108, 0.040, 14, 30), toon('#8FBAD9')); ring.rotation.x = Math.PI / 2; ring.scale.set(1, 1, 0.88); scarf.add(ring);
      // dark rim just behind the ring to fake a sticker outline
      const ring2 = new T.Mesh(new T.TorusGeometry(0.108 + 0.040, 0.010, 10, 30), new T.MeshBasicMaterial({ color: lin(OUTLINE), side: T.BackSide })); ring2.rotation.x = Math.PI / 2; ring2.scale.set(1, 1, 0.88); scarf.add(ring2);
      const strip = part(sphereMesh(0.044, 0.078, 0.024, toon('#8FBAD9'), 16, 12), null, 1.10); strip.position.set(0.070, -0.070, 0.104); strip.rotation.z = 0.22; scarf.add(strip);
      scarf.position.set(0, 0.298, 0.080); body.add(scarf); acc.scarf = scarf;

      // crown: on top of the head
      const crown = new T.Group();
      const band = new T.Mesh(new T.CylinderGeometry(0.088, 0.098, 0.058, 22, 1, true), toon('#F5CE6B', { side: T.DoubleSide })); band.position.y = 0.03; crown.add(band);
      const bandO = new T.Mesh(new T.CylinderGeometry(0.088 + 0.009, 0.098 + 0.009, 0.058, 22, 1, true), new T.MeshBasicMaterial({ color: lin(OUTLINE), side: T.BackSide })); bandO.position.y = 0.032; crown.add(bandO);
      const cap = new T.Mesh(new T.CircleGeometry(0.088, 22), toon('#E9B94F')); cap.rotation.x = -Math.PI / 2; cap.position.y = 0.058; crown.add(cap);
      for (let i = 0; i < 5; i++) {
        const a = i / 5 * Math.PI * 2 + 0.3;
        const sp = part(new T.ConeGeometry(0.028, 0.075, 12), toon('#F7D57A'), 1.10);
        sp.position.set(Math.cos(a) * 0.078, 0.088, Math.sin(a) * 0.078); crown.add(sp);
        const gem = new T.Mesh(new T.SphereGeometry(0.016, 12, 10), flat(i % 2 ? '#F49AA0' : '#9AD0E8')); gem.position.set(Math.cos(a) * 0.084, 0.036, Math.sin(a) * 0.084); crown.add(gem);
      }
      crown.position.copy(headC).add(new T.Vector3(0, 0.195, -0.012)); crown.rotation.x = -0.10;
      head.add(crown); acc.crown = crown;

      // round glasses
      const glasses = new T.Group();
      const gm = toon('#5C463E');
      for (const s of [-1, 1]) {
        const r = new T.Mesh(new T.TorusGeometry(0.066, 0.011, 10, 28), gm); r.position.set(s * 0.108, 0, 0); r.rotation.y = s * 0.20; glasses.add(r);
        const lens = new T.Mesh(new T.CircleGeometry(0.060, 24), new T.MeshBasicMaterial({ color: lin('#DDF2FA'), transparent: true, opacity: 0.28, depthWrite: false })); lens.position.set(s * 0.108, 0, -0.004); lens.rotation.y = s * 0.20; glasses.add(lens);
      }
      const bridge = new T.Mesh(new T.CylinderGeometry(0.009, 0.009, 0.052, 8), gm); bridge.rotation.z = Math.PI / 2; glasses.add(bridge);
      glasses.position.copy(headC).add(new T.Vector3(0, 0.012, 0.232)); glasses.rotation.x = 0.03;
      head.add(glasses); acc.glasses = glasses;
    // ---- 更多配饰（颜色变体 + 新造型），id 与 Catalog outfit 对应 ----
      const recolor=(src,hex,parent)=>{ const g=src.clone(true); g.traverse(o=>{ if(o.isMesh && o.material && o.material.isMeshToonMaterial) o.material=o.material.clone(), o.material.color.copy(lin(hex)); else if(o.isMesh && o.material && o.material.isMeshBasicMaterial && o.userData && o.material.side===T.BackSide && !o.material.isMeshToonMaterial && o.geometry){ /* keep outline */ } }); parent.add(g); return g; };
      acc.bow_blue = recolor(acc.bow, '#9FC1D4', head);
      acc.scarf_red = recolor(acc.scarf, '#F3A6A0', body);
      acc.scarf_green = recolor(acc.scarf, '#A9CFA8', body);
      acc.crown_silver = recolor(acc.crown, '#DDE6EE', head);
      const addAcc=(id,grp)=>{ grp.visible=false; acc[id]=grp; };

      { // 派对尖帽
        const g=new T.Group(); const cone=new T.Mesh(new T.ConeGeometry(0.10,0.20,20), toon('#F7D98A')); cone.position.y=0.10;
        const band=new T.Mesh(new T.TorusGeometry(0.10,0.012,8,22), toon('#F3A6A0')); band.rotation.x=Math.PI/2; band.position.y=0.012;
        const pom=new T.Mesh(new T.SphereGeometry(0.035,14,12), toon('#F3A6A0')); pom.position.y=0.215;
        g.add(cone); g.add(band); g.add(pom); g.position.copy(headC).add(new T.Vector3(0.01,0.235,-0.01)); g.rotation.z=-0.12; head.add(g); addAcc('hat_party',g);
      }
      { // 小鸭舌帽
        const g=new T.Group(); const dome=part(sphereMesh(0.205,0.135,0.20,toon('#9FC1D4'),22,16), null, 1.07); dome.position.y=0.05;
        const brim=part(sphereMesh(0.185,0.028,0.115,toon('#8FB4C9'),18,12), null, 1.07); brim.position.set(0,0.012,0.185);
        g.add(dome); g.add(brim); g.position.copy(headC).add(new T.Vector3(0,0.228,0.0)); head.add(g); addAcc('hat_cap',g);
      }
      { // 小草帽
        const g=new T.Group(); const dome=part(sphereMesh(0.155,0.125,0.155,toon('#FBE29B'),20,14), null, 1.07); dome.position.y=0.145;
        const brim=part(new T.Mesh(new T.CylinderGeometry(0.30,0.30,0.028,26), toon('#F7D98A')), null, 1.07); brim.position.y=0.135;
        const rib=new T.Mesh(new T.TorusGeometry(0.148,0.014,8,22), toon('#F3A6A0')); rib.rotation.x=Math.PI/2; rib.position.y=0.155;
        g.add(dome); g.add(brim); g.add(rib); g.position.copy(headC).add(new T.Vector3(0,0.205,0.0)); g.rotation.z=0.06; head.add(g); addAcc('hat_straw',g);
      }
      { // 小花发夹（耳朵旁）
        const g=new T.Group();
        for(let i=0;i<5;i++){ const a=i/5*Math.PI*2; const p=new T.Mesh(new T.SphereGeometry(0.032,12,10), toon('#FBDAD3')); p.scale.set(1,0.5,1); p.position.set(Math.cos(a)*0.045,0,Math.sin(a)*0.045); g.add(p); }
        const c=new T.Mesh(new T.SphereGeometry(0.030,12,10), toon('#F7D98A')); c.scale.set(1,0.6,1); g.add(c);
        g.position.copy(headC).add(new T.Vector3(-0.145,0.255,0.045)); g.rotation.set(-0.5,0.3,0.6); head.add(g); addAcc('flower',g);
      }
      { // 领结
        const g=new T.Group(); for(const s of [-1,1]){ const w=part(sphereMesh(0.062,0.042,0.022,toon('#CDBBE3'),14,10), null, 1.08); w.position.set(s*0.055,0,0); w.rotation.z=s*0.25; g.add(w); }
        const k=part(new T.SphereGeometry(0.026,12,10), toon('#E7D9F5'), 1.08); g.add(k); g.position.copy(headC).add(new T.Vector3(0,-0.105,0.205)); body.add(g); addAcc('bowtie',g);
      }
      { // 小铃铛
        const g=new T.Group(); const band=new T.Mesh(new T.TorusGeometry(0.095,0.014,8,24), toon('#F3A6A0')); band.rotation.x=Math.PI/2; g.add(band);
        const b=part(new T.SphereGeometry(0.034,14,12), toon('#F7D98A'), 1.1); b.position.set(0,-0.035,0.092); g.add(b);
        g.position.copy(headC).add(new T.Vector3(0,-0.045,0.0)); body.add(g); addAcc('bell',g);
      }
      { // 三角巾
        const g=new T.Group(); const c=part(new T.ConeGeometry(0.12,0.14,3), toon('#F7D98A'), 1.07); c.rotation.set(Math.PI,0.0,0); c.scale.set(1.0,1,0.42); c.position.y=-0.02; g.add(c);
        g.position.copy(headC).add(new T.Vector3(0,-0.06,0.15)); body.add(g); addAcc('bandana',g);
      }
      { // 小书包
        const g=new T.Group(); const bag=part(sphereMesh(0.15,0.17,0.085,toon('#BFE0F0'),18,14), null, 1.08); g.add(bag);
        const pocket=part(sphereMesh(0.09,0.075,0.03,toon('#E3F2F8'),14,10), null, 1.07); pocket.position.set(0,-0.04,-0.075); g.add(pocket);
        g.position.set(0,0.12,-0.195); body.add(g); addAcc('backpack',g);
      }
      { // 小翅膀
        const g=new T.Group(); for(const s of [-1,1]){ const w=part(sphereMesh(0.115,0.15,0.022,toon('#FFFDF8'),16,12), null, 1.08); w.position.set(s*0.13,0.03,0); w.rotation.z=s*0.5; g.add(w); }
        g.position.set(0,0.12,-0.20); body.add(g); addAcc('wings',g);
      }
      { // 小披风
        const g=new T.Group(); const cap=part(sphereMesh(0.215,0.27,0.035,toon('#CDBBE3'),20,16), null, 1.07); cap.position.y=-0.06; g.add(cap);
        const collar=new T.Mesh(new T.TorusGeometry(0.095,0.020,8,22), toon('#F7D98A')); collar.rotation.x=Math.PI/2; collar.position.y=0.185; g.add(collar);
        g.position.set(0,0.09,-0.20); body.add(g); addAcc('cape',g);
      }
      { // 小耳机
        const g=new T.Group(); const arc=new T.Mesh(new T.TorusGeometry(0.245,0.020,10,28,Math.PI), toon('#9FC1D4')); arc.position.y=0.02; g.add(arc);
        for(const s of [-1,1]){ const cup=part(sphereMesh(0.045,0.075,0.075,toon('#F3A6A0'),14,12), null, 1.08); cup.position.set(s*0.25,0.02,0); g.add(cup); }
        g.position.copy(headC).add(new T.Vector3(0,0.02,0)); head.add(g); addAcc('headphones',g);
      }
      { // 酷墨镜
        const g=new T.Group(); for(const s of [-1,1]){ const lens=part(sphereMesh(0.062,0.044,0.014,new T.MeshToonMaterial({color:lin('#3A3236')}),14,10), null, 1.08); lens.position.set(s*0.10,0,0); g.add(lens); }
        const br=new T.Mesh(new T.CylinderGeometry(0.008,0.008,0.05,8), toon('#3A3236')); br.rotation.z=Math.PI/2; g.add(br);
        g.position.copy(headC).add(new T.Vector3(0,0.035,0.243)); head.add(g); addAcc('sunglasses',g);
      }
    }
    Object.values(acc).forEach(a => { a.visible = false; });

    // ---------------- props (action gadgets, unlocked from JS) ----------------
    const props = new T.Group(); view.add(props);
    const PR = {};
    {
      // yarn ball
      const y = new T.Group();
      const yg = new T.SphereGeometry(0.095, 36, 28);
      { // striped yarn look via vertex colours
        const pos = yg.attributes.position, cols = new Float32Array(pos.count * 3); const cA = lin('#EE9C92'), cB = lin('#D9786F'), c = new T.Color();
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), z = pos.getZ(i), t = tri((Math.atan2(z, x) / (Math.PI * 2)) * 3 + (pos.getY(i)) * 1.6);
          c.copy(cA).lerp(cB, smooth(0.35, 0.6, t)); cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
        }
        yg.setAttribute('color', new T.BufferAttribute(cols, 3));
      }
      const ym = new T.Mesh(yg, toonV()); y.add(ym); const yo = outlineFor(yg, 1.07); y.add(yo);
      // loose yarn end
      const pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10; pts.push(new T.Vector3(0.08 + a * 0.16, 0.02 - a * 0.02, 0.04 * Math.sin(a * 5))); }
      y.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 16, 0.008, 6), flat('#D9786F')));
      PR.yarn = y;

      // dried fish
      const f = new T.Group();
      const fbody = part(sphereMesh(0.115, 0.048, 0.030, toon('#E8C48E'), 22, 16), null, 1.09); f.add(fbody);
      const ftail = part(new T.ConeGeometry(0.052, 0.085, 12), toon('#D9AE74'), 1.09); ftail.rotation.z = Math.PI / 2; ftail.scale.set(1, 1, 0.35); ftail.position.set(-0.145, 0.006, 0); f.add(ftail);
      const feye = new T.Mesh(new T.SphereGeometry(0.011, 10, 8), flat('#3A2E2A')); feye.position.set(0.072, 0.014, 0.026); f.add(feye);
      const fstripe = sphereMesh(0.006, 0.040, 0.031, flat('#C99B62'), 8, 8); fstripe.position.set(0.02, 0, 0); f.add(fstripe);
      f.rotation.y = 0.35; PR.fish = f;

      // butterfly
      const b = new T.Group();
      const wingG = new T.SphereGeometry(1, 16, 12); wingG.scale(0.078, 0.062, 0.006);
      const wmat = new T.MeshBasicMaterial({ color: lin('#C9B4EE'), transparent: true, opacity: 0.95, side: T.DoubleSide });
      const wl = new T.Mesh(wingG, wmat); wl.position.x = 0.07;
      const wr = new T.Mesh(wingG, wmat); wr.position.x = -0.07;
      const wm2 = new T.MeshBasicMaterial({ color: lin('#F6D67E'), side: T.DoubleSide });
      const wl2 = new T.Mesh((() => { const g = new T.SphereGeometry(1, 14, 10); g.scale(0.042, 0.036, 0.004); return g; })(), wm2); wl2.position.set(0.045, -0.012, 0.004);
      const wr2 = wl2.clone(); wr2.position.x = -0.045;
      const bw = new T.Group(); bw.add(wl); bw.add(wr); bw.add(wl2); bw.add(wr2);
      const bodyG = new T.CapsuleGeometry(0.009, 0.05, 4, 8); const bd = new T.Mesh(bodyG, flat('#5A4038')); bd.rotation.x = Math.PI / 2; bw.add(bd);
      b.add(bw); b.userData = { wl, wr, wl2, wr2 };
      PR.butterfly = b;
    }
    Object.values(PR).forEach(p => { p.visible = false; props.add(p); });

    // ---------------- floating sprite particles (hearts / zzz / notes / stars) ----------------
    const fx = new T.Group(); view.add(fx);
    const FX = { hearts: [], zzz: [], notes: [], stars: [] };
    function spriteTex(kind) {
      const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d');
      c.clearRect(0, 0, 128, 128);
      if (kind === 'heart') {
        c.fillStyle = '#F2798B'; c.strokeStyle = '#FFFFFF'; c.lineWidth = 7; c.lineJoin = 'round';
        c.beginPath(); c.moveTo(64, 108); c.bezierCurveTo(10, 72, 18, 22, 48, 24); c.bezierCurveTo(58, 26, 64, 36, 64, 42); c.bezierCurveTo(64, 36, 70, 26, 80, 24); c.bezierCurveTo(110, 22, 118, 72, 64, 108); c.closePath(); c.stroke(); c.fill();
        c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(46, 46, 9, 6, -0.5, 0, 7); c.fill();
      } else if (kind === 'zzz') {
        c.font = '900 104px "Arial Rounded MT Bold", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.lineWidth = 12; c.strokeStyle = '#FFFFFF'; c.lineJoin = 'round'; c.strokeText('Z', 64, 68); c.fillStyle = '#7FA9D8'; c.fillText('Z', 64, 68);
      } else if (kind === 'note') {
        c.font = '900 100px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.lineWidth = 10; c.strokeStyle = '#FFFFFF'; c.lineJoin = 'round'; c.strokeText('♪', 64, 66); c.fillStyle = '#E8967E'; c.fillText('♪', 64, 66);
      } else if (kind === 'star') {
        c.fillStyle = '#FBD46B'; c.strokeStyle = '#FFFFFF'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath();
        for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 22 : 50; c.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); }
        c.closePath(); c.stroke(); c.fill();
      }
      const t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; return t;
    }
    const texCache = {};
    function sprite(kind, scale) {
      const m = new T.SpriteMaterial({ map: texCache[kind] || (texCache[kind] = spriteTex(kind)), transparent: true, depthWrite: false });
      const s = new T.Sprite(m); s.scale.setScalar(scale || 0.16); fx.add(s); return s;
    }
    for (let i = 0; i < 3; i++) FX.hearts.push(sprite('heart', 0.13));
    for (let i = 0; i < 3; i++) FX.zzz.push(sprite('zzz', 0.13));
    for (let i = 0; i < 3; i++) FX.notes.push(sprite('note', 0.14));
    for (let i = 0; i < 4; i++) FX.stars.push(sprite('star', 0.10));

    // ---------------- ground shadow ----------------
    const shadow = (function () {
      const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d');
      const g = c.createRadialGradient(64, 64, 6, 64, 64, 62); g.addColorStop(0, 'rgba(92,66,52,0.42)'); g.addColorStop(0.55, 'rgba(92,66,52,0.20)'); g.addColorStop(1, 'rgba(92,66,52,0)');
      c.fillStyle = g; c.fillRect(0, 0, 128, 128);
      const t = new T.CanvasTexture(cv);
      const m = new T.Mesh(new T.CircleGeometry(0.40, 32), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; m.position.set(0, 0.003, 0.01); m.scale.set(1.0, 1.25, 1); view.add(m); return m;
    })();

    // ---------------- face controller ----------------
    const face = { expr: '', mouth: '', blinkOff: Math.random() * 5 };
    function setFace(expr, mouth, t, blush) {
      expr = expr || 'normal'; mouth = mouth || 'omega';
      const blink = expr === 'normal' && (((t + face.blinkOff) % 3.9) < 0.13);
      const mode = blink ? 'closed' : expr;
      [eyeL, eyeR].forEach(e => {
        const u = e.userData;
        u.open.visible = mode === 'normal' || mode === 'wide' || mode === 'sad' || mode === 'squint';
        u.happy.visible = mode === 'happy';
        u.closed.visible = mode === 'closed' || mode === 'sleep';
        u.dizzy.visible = mode === 'dizzy';
        if (u.open.visible) {
          const sy = mode === 'squint' ? 0.5 : mode === 'wide' ? 1.12 : mode === 'sad' ? 0.92 : 1;
          const sx = mode === 'wide' ? 1.10 : 1;
          u.open.scale.set(sx, sy, 1);
        }
      });
      Object.keys(mouths).forEach(k => mouths[k].visible = (k === mouth));
    }

    // ---------------- floating effects per frame ----------------
    function updateFx(pose, t, durU) {
      const kinds = { hearts: pose.fx === 'hearts', zzz: pose.fx === 'zzz', notes: pose.fx === 'notes', stars: pose.fx === 'stars' };
      // hearts float up from the head-chest area
      FX.hearts.forEach((s, i) => {
        s.visible = kinds.hearts; if (!s.visible) return;
        const ph = ((t * 0.55 + i * 0.33) % 1); s.position.set(0.20 * Math.sin(i * 2.1 + ph * 2.2) + (i - 1) * 0.17, 0.72 + ph * 0.52, 0.16 + 0.05 * i); s.material.opacity = Math.sin(Math.min(1, ph * 1.15) * Math.PI) * 0.95; s.scale.setScalar(0.10 + 0.07 * Math.sin(ph * Math.PI));
      });
      FX.zzz.forEach((s, i) => {
        s.visible = kinds.zzz; if (!s.visible) return;
        const ph = ((t * 0.34 + i * 0.33) % 1); const side = pose.zzzSide || 1;
        s.position.set(side * (0.24 + ph * 0.22 + 0.04 * Math.sin(ph * 9 + i)), 0.78 + ph * 0.42, 0.16); s.material.opacity = Math.sin(Math.min(1, ph) * Math.PI); s.scale.setScalar(0.07 + 0.10 * ph);
      });
      FX.notes.forEach((s, i) => {
        s.visible = kinds.notes; if (!s.visible) return;
        const ph = ((t * 0.6 + i * 0.33) % 1); s.position.set((i - 1) * 0.24 + 0.08 * Math.sin(ph * 7 + i), 0.70 + ph * 0.5, 0.18); s.material.opacity = Math.sin(ph * Math.PI); s.scale.setScalar(0.09 + 0.07 * Math.sin(ph * Math.PI));
      });
      FX.stars.forEach((s, i) => {
        s.visible = kinds.stars; if (!s.visible) return;
        const a = t * 4.6 + i * Math.PI / 2; s.position.set(Math.cos(a) * 0.27, 0.86 + 0.04 * Math.sin(a * 1.7), 0.10 + Math.sin(a) * 0.165); s.material.opacity = 0.95; s.scale.setScalar(0.085);
      });
    }

    // ---------------- props per frame ----------------
    function updateProps(pose, t, u, catX, catZ) {
      PR.yarn.visible = pose.prop === 'yarn';
      PR.fish.visible = pose.prop === 'fish';
      PR.butterfly.visible = pose.prop === 'butterfly';
      if (pose.prop === 'yarn') {
        const roll = (pose.propP !== undefined ? pose.propP : u); // 0..1 progress along the roll path
        PR.yarn.position.set(-0.42 + roll * 0.86, 0.095, 0.42 - 0.10 * Math.sin(roll * Math.PI));
        PR.yarn.children[0].rotation.z = -PR.yarn.position.x / 0.095;
        PR.yarn.rotation.y = roll * 1.7;
      }
      if (pose.prop === 'fish') {
        PR.fish.position.set(0.02, 0.048, 0.50); PR.fish.rotation.y = 0.5 + 0.15 * Math.sin(t * 2);
        const bite = pose.propBite || 0; PR.fish.scale.setScalar(1 - 0.18 * bite);
      }
      if (pose.prop === 'butterfly') {
        const bt = t * 1.15;
        const bx = 0.34 * Math.sin(bt * 1.6) + 0.12 * Math.sin(bt * 3.1), by = 0.72 + 0.20 * Math.sin(bt * 2.3), bz = 0.42 + 0.12 * Math.cos(bt * 1.9);
        PR.butterfly.position.set(bx, by, bz); PR.butterfly.rotation.y = Math.cos(bt * 1.6) * 0.6;
        const flap = Math.abs(Math.sin(t * 19)) * 1.05 + 0.15;
        const u2 = PR.butterfly.userData; u2.wl.rotation.y = -flap; u2.wr.rotation.y = flap; u2.wl2.rotation.y = -flap; u2.wr2.rotation.y = flap;
      }
    }

    return {
      breed, view, rig, tilt, squash, body, head, ears: { L: earL, R: earR }, eyes: { L: eyeL, R: eyeR }, legs, tail: tailSegs, acc, props: PR, fx: FX, shadow, blush: [blushL, blushR],
      headC, BODY_PIVOT, HEAD_PIVOT, setFace, updateFx, updateProps, face
    };
  }

  return { build, PAL, pal, RAW, lin, ellipsoidGeo };
})();