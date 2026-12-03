/* HALDEN STUDIO — About hero: Copenhagen / Kyoto cutaway diorama.
   Loads AFTER about.js (both deferred) and replaces Halden.initPage3D. */
(function (Halden) {
  "use strict";
  if (typeof THREE === "undefined") return;
  var T = THREE, PI = Math.PI, UP = new T.Vector3(0, 1, 0), AX = new T.Vector3(1, 0, 0);
  function lin(h) { return new T.Color(h).convertSRGBToLinear(); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- procedural PBR textures ---------- */
  function ctex(size, draw, rep, srgb) {
    var c = document.createElement("canvas"); c.width = c.height = size * 2;
    var cg = c.getContext("2d"); cg.scale(2, 2); draw(cg, size);
    var t = new T.CanvasTexture(c);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    if (rep) t.repeat.set(rep, rep);
    if (srgb) t.encoding = T.sRGBEncoding;
    t.anisotropy = 8;
    return t;
  }
  function wood(base, dark, worn, rep) {
    return ctex(512, function (g, s) {
      g.fillStyle = base; g.fillRect(0, 0, s, s);
      for (var y = 0; y < s; y += 2) {
        var v = Math.sin(y * 0.09 + Math.sin(y * 0.013) * 3) * 0.5 + 0.5;
        g.fillStyle = "rgba(" + dark + "," + (0.05 + v * 0.17) + ")"; g.fillRect(0, y, s, 2);
      }
      for (var i = 0; i < 280; i++) { g.fillStyle = "rgba(" + dark + ",.24)"; g.fillRect(rnd(0, s), rnd(0, s), rnd(4, 26), 1); }
      if (worn) for (i = 0; i < 46; i++) {
        g.strokeStyle = i % 2 ? "rgba(235,215,185,.17)" : "rgba(30,20,12,.26)";
        g.beginPath(); var x = rnd(0, s), yy = rnd(0, s);
        g.moveTo(x, yy); g.lineTo(x + rnd(-70, 70), yy + rnd(-7, 7)); g.stroke();
      }
    }, rep || 1, true);
  }
  function rough(lo, hi, streak) {
    return ctex(512, function (g, s) {
      for (var y = 0; y < s; y++) { var v = Math.floor(rnd(lo, hi)); g.fillStyle = "rgb(" + v + "," + v + "," + v + ")"; g.fillRect(0, y, s, 1); }
      for (var i = 0; i < (streak || 0); i++) { g.fillStyle = "rgba(255,255,255,.10)"; g.fillRect(rnd(0, s), rnd(0, s), rnd(20, 120), 1); }
    }, 2, false);
  }
  function iron() {
    return ctex(512, function (g, s) {
      g.fillStyle = "#2f4d3e"; g.fillRect(0, 0, s, s);
      for (var i = 0; i < 2600; i++) { g.fillStyle = i % 4 ? "rgba(12,24,18,.20)" : "rgba(120,150,132,.14)"; g.fillRect(rnd(0, s), rnd(0, s), rnd(1, 3), rnd(1, 3)); }
      for (i = 0; i < 70; i++) { g.fillStyle = "rgba(168,176,170,.30)"; g.fillRect(rnd(0, s), rnd(0, s), rnd(2, 9), 1.2); }
    }, 1, true);
  }
  function clay(base, fleck) {
    return ctex(512, function (g, s) {
      g.fillStyle = base; g.fillRect(0, 0, s, s);
      var gr = g.createLinearGradient(0, 0, 0, s); gr.addColorStop(0.7, "rgba(0,0,0,0)"); gr.addColorStop(1, fleck);
      g.fillStyle = gr; g.fillRect(0, 0, s, s);
      for (var i = 0; i < 1600; i++) { g.fillStyle = i % 3 ? "rgba(242,232,218,.13)" : "rgba(60,46,34,.20)"; g.fillRect(rnd(0, s), rnd(0, s), rnd(1, 3.2), rnd(1, 3.2)); }
    }, 1, true);
  }
  function leather(base) {
    return ctex(256, function (g, s) {
      g.fillStyle = base; g.fillRect(0, 0, s, s);
      for (var i = 0; i < 1800; i++) { g.fillStyle = i % 2 ? "rgba(20,10,4,.18)" : "rgba(210,160,110,.10)"; g.fillRect(rnd(0, s), rnd(0, s), 1.5, 1.5); }
    }, 2, true);
  }
  function stone(rep, base, line) {
    return ctex(512, function (g, s) {
      g.fillStyle = base; g.fillRect(0, 0, s, s);
      for (var y = 0; y < s; y += 2) { var sh = Math.sin(y * 0.03) * 5 + rnd(-2, 2); g.fillStyle = "rgba(" + ((218 + sh) | 0) + "," + ((204 + sh) | 0) + "," + ((186 + sh) | 0) + ",.35)"; g.fillRect(0, y, s, 2); }
      for (var i = 0; i < 420; i++) { g.fillStyle = Math.random() > 0.45 ? "rgba(154,138,118,.12)" : "rgba(244,237,227,.14)"; g.fillRect(rnd(0, s), rnd(0, s), rnd(6, 28), rnd(1, 2.2)); }
      for (i = 0; i < 70; i++) { g.fillStyle = line; g.beginPath(); g.ellipse(rnd(0, s), rnd(0, s), rnd(1, 3), rnd(0.6, 1.4), 0, 0, 7); g.fill(); }
    }, rep, true);
  }
  function plaster() {
    return ctex(512, function (g, s) {
      g.fillStyle = "#c8b29b"; g.fillRect(0, 0, s, s);
      for (var i = 0; i < 320; i++) { g.fillStyle = Math.random() > 0.5 ? "rgba(148,128,108,.07)" : "rgba(246,236,222,.06)"; g.beginPath(); g.arc(rnd(0, s), rnd(0, s), rnd(20, 68), 0, 7); g.fill(); }
    }, 0.2, true);
  }
  function scene2d(w, h, draw) { return ctex(512, draw, 0, true); }

  function std(o) {
    var p = {}; for (var k in o) p[k] = o[k];
    if (p.color !== undefined) p.color = lin(p.color);
    if (p.emissive !== undefined) p.emissive = lin(p.emissive);
    return new T.MeshStandardMaterial(p);
  }

  /* ---------- geometry helpers ---------- */
  function bbox(w, h, d, r, mat) { // beveled box
    r = Math.min(r, w * 0.45, h * 0.45, d * 0.45);
    var sw = w - 2 * r, sh = h - 2 * r, s = new T.Shape();
    s.moveTo(-sw / 2, -sh / 2); s.lineTo(sw / 2, -sh / 2); s.lineTo(sw / 2, sh / 2); s.lineTo(-sw / 2, sh / 2); s.closePath();
    var g = new T.ExtrudeGeometry(s, { depth: Math.max(0.0001, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 1 });
    g.translate(0, 0, -(d - 2 * r) / 2);
    return new T.Mesh(g, mat);
  }
  function put(parent, m, x, y, z) { m.position.set(x, y, z); parent.add(m); return m; }
  function cylX(r, len, mat, seg) { var m = new T.Mesh(new T.CylinderGeometry(r, r, len, seg || 20), mat); m.rotation.z = PI / 2; return m; }
  function lathe(pts, mat, seg, wob) {
    var g = new T.LatheGeometry(pts.map(function (p) { return new T.Vector2(p[0], p[1]); }), seg || 32);
    if (wob) { var a = g.attributes.position; for (var i = 0; i < a.count; i++) { var x = a.getX(i), y = a.getY(i), z = a.getZ(i), an = Math.atan2(z, x), k = 1 + wob * Math.sin(an * 3 + y * 28) + wob * 0.6 * Math.sin(an * 5 - y * 17); a.setX(i, x * k); a.setZ(i, z * k); } g.computeVertexNormals(); }
    return new T.Mesh(g, mat);
  }
  function bolt(parent, mat, x, y, z, axis) {
    var b = new T.Mesh(new T.CylinderGeometry(0.0085, 0.0085, 0.008, 6), mat);
    if (axis === "z") b.rotation.x = PI / 2; else if (axis === "x") b.rotation.z = PI / 2;
    return put(parent, b, x, y, z);
  }
  function setSeg(m, a, b) {
    var d = b.clone().sub(a), L = d.length();
    m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(UP, d.normalize());
    m.scale.set(1, L, 1);
  }
  function cyl(rt, rb, mat) { return new T.Mesh(new T.CylinderGeometry(rt, rb, 1, 12), mat); }

  /* two-bone IK: returns elbow point */
  function solveElbow(s, w, l1, l2, pole) {
    var d = w.clone().sub(s), dist = clamp(d.length(), 0.05, l1 + l2 - 0.002); d.normalize();
    var cosA = clamp((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1), ang = Math.acos(cosA);
    var p = pole.clone().sub(d.clone().multiplyScalar(pole.dot(d))).normalize();
    var e = s.clone().addScaledVector(d, Math.cos(ang) * l1).addScaledVector(p, Math.sin(ang) * l1);
    var reach = s.clone().addScaledVector(d, dist);
    return { elbow: e, wrist: reach };
  }

  /* ---------- artisan builder (natural proportions, finger-level hands, IK arms) ---------- */
  function makeHand(sd, mat) {
    var h = new T.Group(), palm = new T.Mesh(new T.BoxGeometry(0.046, 0.014, 0.05), mat);
    palm.position.z = 0.03; h.add(palm);
    var wr = new T.Mesh(new T.CylinderGeometry(0.017, 0.02, 0.03, 10), mat); wr.rotation.x = PI / 2; wr.position.z = -0.005; h.add(wr);
    h.fingers = [];
    function finger(x, z, l1, l2, ry, thumb) {
      var p = new T.Group(); p.position.set(x, 0, z); p.rotation.y = ry || 0;
      var a = new T.Mesh(new T.CylinderGeometry(thumb ? 0.0065 : 0.0057, 0.005, l1, 6), mat); a.rotation.x = PI / 2; a.position.z = l1 / 2; p.add(a);
      var d = new T.Group(); d.position.z = l1; p.add(d);
      var b = new T.Mesh(new T.CylinderGeometry(0.0048, 0.0042, l2, 6), mat); b.rotation.x = PI / 2; b.position.z = l2 / 2; d.add(b);
      h.add(p); h.fingers.push({ p: p, d: d, thumb: !!thumb });
    }
    [[-0.017, 0.028, 0.022], [-0.006, 0.031, 0.025], [0.006, 0.030, 0.024], [0.017, 0.024, 0.019]].forEach(function (f) { finger(f[0], 0.055, f[1], f[2]); });
    finger(-sd * 0.026, 0.018, 0.025, 0.02, -sd * 0.5, true);
    h.curl = function (a) { h.fingers.forEach(function (f) { f.p.rotation.x = f.thumb ? a * 0.3 : a; f.d.rotation.x = f.thumb ? a * 0.5 : a * 1.1; }); };
    return h;
  }

  function makeArtisan(c) {
    var root = new T.Group();
    var skin = std({ color: c.skin, roughness: 0.6, metalness: 0 });
    var hairM = std({ color: c.hair, roughness: 0.75 });
    var shirt = std({ color: c.shirt, roughness: 0.9, map: c.shirtMap || null });
    var apron = std({ color: c.apron, roughness: c.apronRough, map: c.apronMap || null, side: T.DoubleSide });
    var pants = std({ color: 0x2a2c2e, roughness: 0.86 }), shoe = std({ color: 0x1f1c19, roughness: 0.6 });
    var hipY = c.seated ? 0.43 : 0.46, hipV = new T.Vector3(0, hipY, 0);

    function limb(a, b, r1, r2, m) { var s = cyl(r2, r1, m); setSeg(s, a, b); root.add(s); }
    [-1, 1].forEach(function (sd) {
      if (c.seated) {
        var hip = new T.Vector3(sd * 0.075, 0.42, 0), knee = new T.Vector3(sd * 0.08, 0.345, 0.26), ank = new T.Vector3(sd * 0.08, 0.07, 0.275);
        limb(hip, knee, 0.052, 0.04, pants); limb(knee, ank, 0.04, 0.028, pants);
        var kb = new T.Mesh(new T.SphereGeometry(0.041, 10, 8), pants); kb.position.copy(knee); root.add(kb);
        put(root, new T.Mesh(new T.BoxGeometry(0.06, 0.036, 0.13), shoe), sd * 0.08, 0.025, 0.31);
      } else {
        limb(new T.Vector3(sd * 0.065, 0.46, 0), new T.Vector3(sd * 0.065, 0.04, 0), 0.052, 0.032, pants);
        put(root, new T.Mesh(new T.BoxGeometry(0.066, 0.042, 0.14), shoe), sd * 0.065, 0.021, 0.03);
      }
    });

    var torso = new T.Group(); root.add(torso);
    var tm = lathe([[0.001, 0], [0.108, 0], [0.098, 0.1], [0.116, 0.22], [0.128, 0.29], [0.07, 0.325], [0.045, 0.34], [0.001, 0.34]], shirt, 20);
    tm.scale.set(1.1, 1, 0.72); torso.add(tm);
    var ap = new T.Mesh(new T.CylinderGeometry(0.116, 0.126, 0.3, 20, 1, true, -PI * 0.42, PI * 0.84), apron);
    ap.scale.set(1.1, 1, 0.74); ap.position.set(0, 0.12, 0.004); torso.add(ap);
    var bib = new T.Mesh(new T.BoxGeometry(0.15, 0.17, 0.014), apron); bib.position.set(0, 0.235, 0.088); torso.add(bib);

    var head = new T.Group(); head.position.set(0, 0.345, 0.01); head.scale.setScalar(1.1); torso.add(head);
    var neck = new T.Mesh(new T.CylinderGeometry(0.034, 0.04, 0.06, 12), skin); neck.position.y = 0.02; head.add(neck);
    var cr = new T.Mesh(new T.SphereGeometry(0.068, 20, 16), skin); cr.scale.set(0.88, 1.12, 0.98); cr.position.set(0, 0.1, 0.012); head.add(cr);
    var hair = new T.Mesh(new T.SphereGeometry(0.071, 18, 14, 0, PI * 2, 0, PI * 0.56), hairM); hair.scale.set(0.9, 1.1, 1.02); hair.rotation.x = -0.3; hair.position.set(0, 0.108, 0.004); head.add(hair);
    if (c.bun) put(head, new T.Mesh(new T.SphereGeometry(0.032, 12, 10), hairM), 0, 0.12, -0.07);
    put(head, new T.Mesh(new T.ConeGeometry(0.011, 0.028, 8), skin), 0, 0.093, 0.068).rotation.x = PI / 2 - 0.35;
    [-1, 1].forEach(function (sd) {
      put(head, new T.Mesh(new T.SphereGeometry(0.0075, 8, 6), std({ color: 0x1c1512, roughness: 0.4 })), sd * 0.024, 0.113, 0.062);
      put(head, new T.Mesh(new T.BoxGeometry(0.026, 0.005, 0.008), hairM), sd * 0.024, 0.128, 0.064);
      var ear = put(head, new T.Mesh(new T.SphereGeometry(0.014, 8, 6), skin), sd * 0.062, 0.095, 0.006); ear.scale.set(0.5, 1, 0.8);
    });

    if (c.glasses) { var gm = std({ color: 0x1b1a19, roughness: 0.4, metalness: 0.5 });
      [-1, 1].forEach(function (sd) { var lens = new T.Mesh(new T.TorusGeometry(0.017, 0.0026, 8, 20), gm); lens.position.set(sd * 0.027, 0.108, 0.07); head.add(lens); var tmp = new T.Mesh(new T.CylinderGeometry(0.0018, 0.0018, 0.07, 6), gm); tmp.rotation.x = PI / 2; tmp.position.set(sd * 0.044, 0.108, 0.035); head.add(tmp); });
      var br = new T.Mesh(new T.CylinderGeometry(0.0018, 0.0018, 0.012, 6), gm); br.rotation.z = PI / 2; br.position.set(0, 0.112, 0.071); head.add(br); }
    if (c.band) { var hb = new T.Mesh(new T.TorusGeometry(0.063, 0.011, 8, 28), std({ color: 0x1f2a47, roughness: 0.9 })); hb.scale.set(0.9, 1, 1); hb.rotation.x = PI / 2; hb.position.set(0, 0.138, 0.006); head.add(hb); }
    if (c.belt) { var bt = new T.Mesh(new T.TorusGeometry(0.108, 0.007, 8, 28), std({ color: 0x2a1c12, roughness: 0.6 })); bt.scale.set(1.1, 0.74, 1); bt.rotation.x = PI / 2; bt.position.y = 0.06; torso.add(bt);
      var bk = new T.Mesh(new T.BoxGeometry(0.026, 0.02, 0.006), std({ color: 0xcba35c, roughness: 0.25, metalness: 0.95 })); bk.position.set(0, 0.06, 0.088); torso.add(bk); }
    var arms = [-1, 1].map(function (sd) {
      var A = { sd: sd };
      A.up = cyl(0.026, 0.033, shirt); A.fo = cyl(0.02, 0.025, skin);
      A.el = new T.Mesh(new T.SphereGeometry(0.029, 10, 8), shirt);
      A.hand = makeHand(sd, skin); A.hand.scale.setScalar(1.2); A.hand.rotation.z = c.handRoll ? c.handRoll(sd) : 0;
      A.cuff = cyl(0.034, 0.034, shirt); root.add(A.up, A.fo, A.el, A.cuff, A.hand);
      return A;
    });

    var tmpS = new T.Vector3(), pole = new T.Vector3();
    return {
      cfg: c, root: root, head: head, torso: torso, arms: arms,
      update: function (breath, tgtL, tgtR) {
        torso.position.set(0, hipY + breath, 0); torso.rotation.x = c.lean;
        [tgtL, tgtR].forEach(function (tg, i) {
          var A = arms[i];
          tmpS.set(A.sd * 0.13, 0.30, 0).applyAxisAngle(AX, c.lean).add(torso.position);
          pole.set(A.sd * 0.6, -0.5, -0.35);
          var r = solveElbow(tmpS, tg, c.l1, c.l2, pole);
          setSeg(A.up, tmpS, r.elbow); setSeg(A.fo, r.elbow, r.wrist); var dv = r.wrist.clone().sub(r.elbow).normalize(); setSeg(A.cuff, r.elbow.clone().addScaledVector(dv, -0.012), r.elbow.clone().addScaledVector(dv, 0.042));
          A.el.position.copy(r.elbow); A.hand.position.copy(r.wrist);
        });
      }
    };
  }

  /* ---------- environment (soft-box studio for metal reflections) ---------- */
  function buildEnv(renderer) {
    var pm = new T.PMREMGenerator(renderer); pm.compileEquirectangularShader();
    var es = new T.Scene(); es.background = new T.Color(0x27211c);
    function panel(w, h, hex, mul, pos) {
      var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(hex).multiplyScalar(mul), side: T.DoubleSide }));
      m.position.set(pos[0], pos[1], pos[2]); m.lookAt(0, 0, 0); es.add(m);
    }
    panel(12, 8, 0xfff0db, 4.2, [-4.5, 8, 4]); panel(4.5, 9, 0xffe8cc, 2.8, [8.5, 2.5, 4]);
    panel(6, 8, 0xd6e0ea, 1.5, [-8.5, 2, -2]); panel(8, 4, 0x9d8068, 1.2, [1, 2.5, -8.5]);
    panel(3.5, 10, 0x14110f, 1, [4.5, 1, 7.5]); panel(3.5, 10, 0x14110f, 1, [-5.5, 1, 7]);
    var fl = new T.Mesh(new T.PlaneGeometry(36, 36), new T.MeshBasicMaterial({ color: 0x5c4f42 })); fl.rotation.x = -PI / 2; fl.position.y = -3; es.add(fl);
    var rt = pm.fromScene(es, 0.035); pm.dispose(); return rt.texture;
  }

  function windowTex(kind) {
    return scene2d(512, 512, function (g) {
      var sk = g.createLinearGradient(0, 0, 0, 512);
      if (kind === "cph") { sk.addColorStop(0, "#f2dac0"); sk.addColorStop(1, "#cfa988"); } else { sk.addColorStop(0, "#f5e3c6"); sk.addColorStop(0.5, "#e6c99b"); sk.addColorStop(1, "#7c8456"); }
      g.fillStyle = sk; g.fillRect(0, 0, 512, 512);
      if (kind === "cph") [[0, 120, 215, 145, "#965d46"], [112, 130, 195, 125, "#a86d52"], [235, 140, 225, 158, "#8b543f"], [368, 144, 205, 135, "#9f644a"]].forEach(function (b) {
        g.fillStyle = b[4]; g.fillRect(b[0], b[2], b[1], 512 - b[2]); g.fillStyle = "#463f39"; g.beginPath(); g.moveTo(b[0], b[2]); g.lineTo(b[0] + b[1] / 2, b[3]); g.lineTo(b[0] + b[1], b[2]); g.fill();
        g.fillStyle = "rgba(255,224,178,.5)"; for (var y = b[2] + 32; y < 470; y += 62) for (var x = b[0] + 22; x < b[0] + b[1] - 28; x += 42) g.fillRect(x, y, 22, 34);
      }); else for (var i = 0; i < 180; i++) { g.fillStyle = ["rgba(104,118,66,.45)", "rgba(162,168,92,.4)", "rgba(74,88,48,.4)"][i % 3]; g.beginPath(); g.arc(rnd(0, 512), 160 + rnd(0, 340), rnd(12, 46), 0, 7); g.fill(); }
    });
  }
  function plinthLabel(isDark) {
    var c = document.createElement("canvas"); c.width = 1024; c.height = 96; var g = c.getContext("2d");
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = "500 22px 'IBM Plex Mono', monospace";
    g.fillStyle = isDark ? "rgba(223, 185, 118, 0.94)" : "rgba(52,43,35,.86)";
    g.fillText("C O P E N H A G E N", 255, 48); g.fillText("K Y O T O", 769, 48);
    g.fillStyle = isDark ? "rgba(223, 185, 118, 0.72)" : "rgba(52,43,35,.58)"; g.fillRect(482, 47, 60, 2);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
  }
  function beamConeTex() {
    var c = document.createElement("canvas"); c.width = 128; c.height = 256; var g = c.getContext("2d");
    var img = g.createImageData(128, 256);
    for (var py = 0; py < 256; py++) {
      var vn = Math.min(1, py / (256 * 0.78));
      var a = py >= 256 * 0.78 ? 0 : Math.round(Math.pow(1 - vn, 3.1) * 185);
      for (var px = 0; px < 128; px++) {
        var idx = (py * 128 + px) * 4;
        img.data[idx] = 255; img.data[idx + 1] = 200; img.data[idx + 2] = 114; img.data[idx + 3] = a;
      }
    }
    g.putImageData(img, 0, 0);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t;
  }
  function aoTex() {
    var c = document.createElement("canvas"); c.width = c.height = 256; var g = c.getContext("2d");
    var gr = g.createRadialGradient(128, 128, 16, 128, 128, 122); gr.addColorStop(0, "rgba(18,15,12,.42)"); gr.addColorStop(0.5, "rgba(18,15,12,.16)"); gr.addColorStop(1, "rgba(18,15,12,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return new T.CanvasTexture(c);
  }

  function initAboutHero() {
    var canvas = document.getElementById("aboutHeroCanvas"); if (!canvas) return;
    var stage = canvas.parentElement, renderer;
    var isDarkMode = document.documentElement.getAttribute("data-theme") === "dark";
    try { renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" }); } catch (e) { return; }
    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 2), 2.5));
    renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = isDarkMode ? 1.08 : 1.04;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.physicallyCorrectLights = true;

    var scene = new T.Scene(); scene.environment = buildEnv(renderer);
    var camera = new T.PerspectiveCamera(30, 1, 0.1, 100); camera.position.set(0, 0.34, 8.8); camera.lookAt(0, -0.04, 0);

    var hemi = new T.HemisphereLight(0xf6e6d0, 0x26291f, isDarkMode ? 0.16 : 0.34); scene.add(hemi);
    var key = new T.DirectionalLight(0xffebd0, isDarkMode ? 0.92 : 1.85); key.position.set(-4.2, 6.4, 5.6); key.castShadow = true;
    key.shadow.mapSize.set(4096, 4096); key.shadow.camera.left = -3.4; key.shadow.camera.right = 3.4; key.shadow.camera.top = 2.1; key.shadow.camera.bottom = -1.8; key.shadow.camera.far = 20;
    key.shadow.radius = 1.4; key.shadow.bias = -0.0003; key.shadow.normalBias = 0.015; scene.add(key);
    var fill = new T.DirectionalLight(0xcddae8, isDarkMode ? 0.22 : 0.38); fill.position.set(5.2, 2.6, 4.8); scene.add(fill);
    var rim = new T.DirectionalLight(isDarkMode ? 0xe59956 : 0xd8c2a8, isDarkMode ? 2.15 : 0.6); rim.position.set(0.8, 4.6, -5.6); scene.add(rim);
    var topRim = new T.DirectionalLight(0xe09652, isDarkMode ? 1.45 : 0.0); topRim.position.set(0, 6.2, 2.2); scene.add(topRim);
    var floorSh = new T.Mesh(new T.PlaneGeometry(24, 24), new T.ShadowMaterial({ opacity: isDarkMode ? 0.62 : 0.48 })); floorSh.rotation.x = -PI / 2; floorSh.position.y = -1.365; floorSh.receiveShadow = true; scene.add(floorSh);

    /* ----- materials: one shared set + theme-adaptive outer frame & interior bay walls ----- */
    var travT = stone(0.24, "#dfd2c2", "rgba(120,104,88,.22)"), plT = plaster(), oakT = wood("#7a5b3e", "46,32,20", true, 1), smkT = wood("#4d3827", "28,18,10", false, 1.1);
    var darkShellT = wood("#2b231c", "16,12,9", false, 1.25);
    var steelR = rough(64, 98, 60), brassR = rough(70, 108, 50), ironT = iron(), ao = aoTex();
    var coneT = beamConeTex();
    var labelLightTex = plinthLabel(false), labelDarkTex = plinthLabel(true);
    var M = {
      shell: std({ color: isDarkMode ? 0x3b3127 : 0xdcc7af, map: isDarkMode ? darkShellT : travT, bumpMap: isDarkMode ? darkShellT : travT, bumpScale: isDarkMode ? 0.008 : 0.004, roughness: isDarkMode ? 0.46 : 0.78, metalness: isDarkMode ? 0.20 : 0.02, envMapIntensity: isDarkMode ? 1.55 : 1.0 }),
      plinth: std({ color: isDarkMode ? 0x332a21 : 0xdcc7af, map: isDarkMode ? darkShellT : travT, bumpMap: isDarkMode ? darkShellT : travT, bumpScale: isDarkMode ? 0.008 : 0.004, roughness: isDarkMode ? 0.44 : 0.78, metalness: isDarkMode ? 0.22 : 0.02, envMapIntensity: isDarkMode ? 1.5 : 1.0 }),
      plaster: std({ color: isDarkMode ? 0x26201a : 0xd3c0aa, map: plT, bumpMap: plT, bumpScale: 0.006, roughness: 0.9, metalness: 0.01 }),
      wallLeft: std({ color: isDarkMode ? 0x2f3c2a : 0xd3c0aa, map: plT, bumpMap: plT, bumpScale: 0.005, roughness: 0.92, metalness: 0.01 }),
      wallRight: std({ color: isDarkMode ? 0x4c3724 : 0xd3c0aa, map: plT, bumpMap: plT, bumpScale: 0.005, roughness: 0.92, metalness: 0.01 }),
      trav: std({ color: 0xdcc7af, map: travT, bumpMap: travT, bumpScale: 0.004, roughness: 0.78, metalness: 0.02 }),
      copperTrim: std({ color: 0xd48e52, roughnessMap: brassR, roughness: 0.28, metalness: 0.92, envMapIntensity: 1.85 }),
      oak: std({ color: 0x886848, map: oakT, bumpMap: oakT, bumpScale: 0.014, roughness: 0.7, metalness: 0.02 }),
      smoked: std({ color: 0x553d29, map: smkT, bumpMap: smkT, bumpScale: 0.012, roughness: 0.64, metalness: 0.03 }),
      iron: std({ color: isDarkMode ? 0x528f6c : 0xb9c7be, map: ironT, bumpMap: ironT, bumpScale: 0.006, roughness: isDarkMode ? 0.44 : 0.52, metalness: 0.42 }),
      steel: std({ color: 0xbec3c6, roughnessMap: steelR, bumpMap: steelR, bumpScale: 0.002, roughness: 1, metalness: 0.94, envMapIntensity: 1.5 }),
      darkSteel: std({ color: 0x282927, roughness: 0.45, metalness: 0.78 }),
      brass: std({ color: 0xcba35c, roughnessMap: brassR, bumpMap: brassR, bumpScale: 0.002, roughness: 1, metalness: 0.95, envMapIntensity: 1.6 }),
      clayLight: std({ color: 0xd4c2ac, map: clay("#d5c3ae", "#bca68e"), roughness: 0.84, metalness: 0.02 }),
      clayAsh: std({ color: 0xa2988a, map: clay("#9e9486", "#6b6154"), roughness: 0.76, metalness: 0.04 }),
      clayDark: std({ color: 0x4a3f36, roughness: 0.52, metalness: 0.06 }),
      clayWet: std({ color: 0xa38971, map: clay("#a68c74", "#7d6650"), roughness: 0.22, metalness: 0.04, side: T.DoubleSide }),
      opal: std({ color: 0xf6dfbf, emissive: 0xffb86b, emissiveIntensity: isDarkMode ? 1.15 : 0.68, roughness: 0.36, metalness: 0.02 })
    };
    M.clayLight.side = M.clayAsh.side = T.DoubleSide;
    M.clayLight.bumpMap = M.clayLight.map; M.clayLight.bumpScale = 0.01;

    var root = new T.Group();
    var HS = {};
    var HOT = {
      lathe: { city: "Copenhagen Atelier", title: "Precision Engine Lathe", material: "Enamelled cast iron, ground steel ways, brass dials", role: "Turns billet housings and knurled dial spindles to ±0.02 mm.", craft: "Hand-scraped bed ways keep the cut chatter-free." },
      brass: { city: "Copenhagen Atelier", title: "Brass Bezel Sample", material: "Unlacquered C360 brass, brushed", role: "Frames the wool driver grille and weights the rotary dial.", craft: "Every bezel is caliper-checked before paired assembly." },
      lamp: { city: "Shared Specification", title: "Suspended Opal Pendant", material: "Acid-etched opal glass, turned brass cap", role: "Glare-free 2700 K task light over both benches.", craft: "One luminaire links the machine floor to the pottery bench." },
      wheel: { city: "Kyoto Atelier", title: "Electric Throwing Wheel", material: "Steel wheelhead, cast base, clay-slip tray", role: "Spins damp clay while the potter draws the walls.", craft: "A slow, steady turn lets walls thin evenly by touch." },
      stoneware: { city: "Kyoto Atelier", title: "Wood-Fired Stoneware", material: "Shigaraki clay, natural ash glaze", role: "Acoustically deadened ceramic housings and vessels.", craft: "Iron speckles shift from sandstone to deep umber." }
    };
    function reg(k, anchor, objs) {
      var meshes = [];
      objs.forEach(function (o) { o.traverse(function (m) { if (m.isMesh) meshes.push(m); }); });
      meshes.forEach(function (m) {
        if (m.material && m.material.emissive) { m.material = m.material.clone(); m.userData.be = m.material.emissive.clone(); m.userData.bi = m.material.emissiveIntensity; }
        m.userData.hk = k;
      });
      HS[k] = { anchor: anchor, meshes: meshes };
    }
    function anchor(x, y, z) { var a = new T.Object3D(); a.position.set(x, y, z); root.add(a); return a; }
    var buildItems = [];
    var aoSpotsList = [];
    var lightRefs = [];
    var coneMats = [];
    function trackBuild(obj, start, end, dropY, scaleStart) {
      if (!obj) return obj;
      buildItems.push({ obj: obj, baseY: obj.position.y, start: start, end: end, dropY: dropY !== undefined ? dropY : 0.75, scaleStart: scaleStart !== undefined ? scaleStart : 0.78 });
      return obj;
    }
    function aoSpot(x, z, rx, rz, a) {
      var m = new T.Mesh(new T.PlaneGeometry(rx, rz), new T.MeshBasicMaterial({ map: ao, transparent: true, opacity: a, depthWrite: false }));
      m.rotation.x = -PI / 2; m.position.set(x, -0.976, z); m.userData.noShadow = true; root.add(m);
      aoSpotsList.push({ mat: m.material, targetOpacity: a });
    }

    /* ----- plinth, copper rim collar & twin-arch shell (same architectural silhouette) ----- */
    var pw = 3.12, pd = 1.12, pr = 1.06, ps = new T.Shape();
    ps.moveTo(-pw + pr, -pd); ps.lineTo(pw - pr, -pd); ps.absarc(pw - pr, 0, pd, -PI / 2, PI / 2, false); ps.lineTo(-pw + pr, pd); ps.absarc(-pw + pr, 0, pd, PI / 2, PI * 1.5, false);
    var plinth = trackBuild(new T.Mesh(new T.ExtrudeGeometry(ps, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 4, curveSegments: 36 }), M.plinth), 0.0, 0.28, -0.65, 0.78);
    plinth.rotation.x = -PI / 2; plinth.position.y = -1.32; plinth.userData.baseY = -1.32; buildItems[buildItems.length - 1].baseY = -1.32; root.add(plinth);

    // True hollow outer perimeter copper-brass collar around plinth upper lip (leaves top wood face exposed)
    var pRimOuter = new T.Shape();
    var rOx = pw + 0.042, rOz = pd + 0.042, rOr = pr + 0.042;
    pRimOuter.moveTo(-rOx + rOr, -rOz); pRimOuter.lineTo(rOx - rOr, -rOz); pRimOuter.absarc(rOx - rOr, 0, rOz, -PI / 2, PI / 2, false); pRimOuter.lineTo(-rOx + rOr, rOz); pRimOuter.absarc(-rOx + rOr, 0, rOz, PI / 2, PI * 1.5, false);
    var pRimHole = new T.Path();
    pRimHole.moveTo(-pw + pr, -pd); pRimHole.lineTo(pw - pr, -pd); pRimHole.absarc(pw - pr, 0, pd, -PI / 2, PI / 2, false); pRimHole.lineTo(-pw + pr, pd); pRimHole.absarc(-pw + pr, 0, pd, PI / 2, PI * 1.5, false);
    pRimOuter.holes.push(pRimHole);
    var plinthRim = trackBuild(new T.Mesh(new T.ExtrudeGeometry(pRimOuter, { depth: 0.024, bevelEnabled: false, curveSegments: 36 }), M.copperTrim), 0.01, 0.29, -0.65, 0.78);
    plinthRim.rotation.x = -PI / 2; plinthRim.position.y = -1.005; plinthRim.userData.baseY = -1.005; buildItems[buildItems.length - 1].baseY = -1.005; plinthRim.visible = isDarkMode; root.add(plinthRim);

    var labelMat = new T.MeshBasicMaterial({ map: isDarkMode ? labelDarkTex : labelLightTex, transparent: true, depthWrite: false });
    var label = trackBuild(new T.Mesh(new T.PlaneGeometry(4.1, 0.32), labelMat), 0.04, 0.30, -0.65, 0.8);
    label.position.set(0, -1.16, pd + 0.046); buildItems[buildItems.length - 1].baseY = -1.16; label.userData.noShadow = true; root.add(label);

    var sh = new T.Shape();
    sh.moveTo(-2.9, -0.98); sh.lineTo(-2.9, 0.22); sh.bezierCurveTo(-2.9, 1.56, -1.78, 1.66, -1.04, 1.5); sh.bezierCurveTo(-0.46, 1.38, -0.22, 1.28, 0, 1.28);
    sh.bezierCurveTo(0.22, 1.28, 0.46, 1.38, 1.04, 1.5); sh.bezierCurveTo(1.78, 1.66, 2.9, 1.56, 2.9, 0.22); sh.lineTo(2.9, -0.98); sh.closePath();
    var lh = new T.Path(); lh.moveTo(-2.58, -0.98); lh.lineTo(-2.58, 0.2); lh.bezierCurveTo(-2.58, 1.38, -0.22, 1.38, -0.22, 0.2); lh.lineTo(-0.22, -0.98); lh.closePath(); sh.holes.push(lh);
    var rh = new T.Path(); rh.moveTo(0.22, -0.98); rh.lineTo(0.22, 0.2); rh.bezierCurveTo(0.22, 1.38, 2.58, 1.38, 2.58, 0.2); rh.lineTo(2.58, -0.98); rh.closePath(); sh.holes.push(rh);
    var shell = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: 1.84, bevelEnabled: true, bevelThickness: 0.032, bevelSize: 0.032, bevelSegments: 4, curveSegments: 36 }), M.shell); shell.position.set(0, 0, -0.92); root.add(shell); trackBuild(shell, 0.16, 0.46, 0.92, 0.86);

    // True hollow hairline copper outline ring around front arch perimeter ONLY (never covers dark wood face)
    var archOuter = new T.Shape();
    archOuter.moveTo(-2.94, -0.98); archOuter.lineTo(-2.94, 0.22); archOuter.bezierCurveTo(-2.94, 1.60, -1.79, 1.70, -1.04, 1.54); archOuter.bezierCurveTo(-0.46, 1.42, -0.22, 1.32, 0, 1.32);
    archOuter.bezierCurveTo(0.22, 1.32, 0.46, 1.42, 1.04, 1.54); archOuter.bezierCurveTo(1.79, 1.70, 2.94, 1.60, 2.94, 0.22); archOuter.lineTo(2.94, -0.98); archOuter.closePath();
    var archHollow = new T.Path();
    archHollow.moveTo(-2.89, -0.98); archHollow.lineTo(-2.89, 0.22); archHollow.bezierCurveTo(-2.89, 1.55, -1.77, 1.65, -1.04, 1.49); archHollow.bezierCurveTo(-0.46, 1.37, -0.22, 1.27, 0, 1.27);
    archHollow.bezierCurveTo(0.22, 1.27, 0.46, 1.37, 1.04, 1.49); archHollow.bezierCurveTo(1.77, 1.65, 2.89, 1.55, 2.89, 0.22); archHollow.lineTo(2.89, -0.98); archHollow.closePath();
    archOuter.holes.push(archHollow);
    var archTrim = new T.Mesh(new T.ExtrudeGeometry(archOuter, { depth: 0.025, bevelEnabled: false, curveSegments: 36 }), M.copperTrim);
    archTrim.position.set(0, 0, 0.91); archTrim.visible = isDarkMode; root.add(archTrim); trackBuild(archTrim, 0.16, 0.46, 0.92, 0.86);

    var bw = new T.Shape();
    bw.moveTo(-2.82, -0.98); bw.lineTo(-2.82, 0.22); bw.bezierCurveTo(-2.82, 1.5, -1.72, 1.59, -1.02, 1.44); bw.bezierCurveTo(-0.44, 1.32, -0.22, 1.24, 0, 1.24);
    bw.bezierCurveTo(0.22, 1.24, 0.44, 1.32, 1.02, 1.44); bw.bezierCurveTo(1.72, 1.59, 2.82, 1.5, 2.82, 0.22); bw.lineTo(2.82, -0.98); bw.closePath();
    var back = new T.Mesh(new T.ExtrudeGeometry(bw, { depth: 0.14, bevelEnabled: false, curveSegments: 32 }), M.plaster); back.position.set(0, 0, -0.96); root.add(back); trackBuild(back, 0.18, 0.48, 0.92, 0.88);

    // Separate Interior Bay Liners so Left Room = Copenhagen Olive & Right Room = Kyoto Warm Umber in Dark Mode
    var bwLeft = new T.Shape();
    bwLeft.moveTo(-2.62, -0.98); bwLeft.lineTo(-2.62, 0.20); bwLeft.bezierCurveTo(-2.62, 1.40, -0.18, 1.40, -0.18, 0.20); bwLeft.lineTo(-0.18, -0.98); bwLeft.closePath();
    var backLeft = new T.Mesh(new T.ExtrudeGeometry(bwLeft, { depth: 0.02, bevelEnabled: false, curveSegments: 28 }), M.wallLeft);
    backLeft.position.set(0, 0, -0.825); root.add(backLeft); trackBuild(backLeft, 0.18, 0.48, 0.92, 0.88);

    var bwRight = new T.Shape();
    bwRight.moveTo(0.18, -0.98); bwRight.lineTo(0.18, 0.20); bwRight.bezierCurveTo(0.18, 1.40, 2.62, 1.40, 2.62, 0.20); bwRight.lineTo(2.62, -0.98); bwRight.closePath();
    var backRight = new T.Mesh(new T.ExtrudeGeometry(bwRight, { depth: 0.02, bevelEnabled: false, curveSegments: 28 }), M.wallRight);
    backRight.position.set(0, 0, -0.825); root.add(backRight); trackBuild(backRight, 0.18, 0.48, 0.92, 0.88);

    var divWall = put(root, new T.Mesh(new T.BoxGeometry(0.22, 2.15, 1.66), M.plaster), 0, 0.1, -0.08); trackBuild(divWall, 0.20, 0.48, 0.85, 0.86);
    var conT = ctex(512, function (g, s) { g.fillStyle = "#a9a396"; g.fillRect(0, 0, s, s); for (var i = 0; i < 2600; i++) { g.fillStyle = i % 2 ? "rgba(60,56,50,.12)" : "rgba(240,236,228,.12)"; g.fillRect(rnd(0, s), rnd(0, s), rnd(1, 4), rnd(1, 4)); } g.strokeStyle = "rgba(40,36,32,.4)"; g.lineWidth = 3; g.strokeRect(0, 0, s, s); }, 0, true);
    conT.repeat.set(1.6, 1.2);
    var fwT = wood("#6b4e34", "36,24,14", true, 0); fwT.repeat.set(1.4, 4);
    function floorPlane(x, mat) { var f = new T.Mesh(new T.PlaneGeometry(2.3, 1.72), mat); f.rotation.x = -PI / 2; f.position.set(x, -0.978, 0.06); root.add(f); return f; }
    var cphFloorMat = std({ color: isDarkMode ? 0x525753 : 0xc9c3b6, map: conT, bumpMap: conT, bumpScale: 0.004, roughness: 0.72, metalness: 0.02 });
    var kyoFloorMat = std({ color: isDarkMode ? 0x7b5435 : 0xb09070, map: fwT, bumpMap: fwT, bumpScale: 0.01, roughness: 0.55, metalness: 0.02 });
    trackBuild(floorPlane(-1.4, cphFloorMat), 0.08, 0.34, -0.25, 0.85);
    trackBuild(floorPlane(1.4, kyoFloorMat), 0.10, 0.36, -0.25, 0.85);
    [-1.4, 1.4].forEach(function (x) { var fl2 = new T.PointLight(0xffe6c8, isDarkMode ? 1.55 : 5, 5.5, 1.5); fl2.position.set(x, 0.45, 1.6); root.add(fl2); lightRefs.push({ light: fl2, lightBase: 5, darkBase: 1.55 }); });

    /* ----- pendant lamps + downward amber volumetric cones in Dark Mode ----- */
    function pendant(x) {
      var g = new T.Group();
      put(g, new T.Mesh(new T.CylinderGeometry(0.011, 0.011, 0.46, 8), M.darkSteel), x, 0.95, 0.04);
      put(g, new T.Mesh(new T.CylinderGeometry(0.052, 0.058, 0.11, 20), M.brass), x, 0.77, 0.04);
      put(g, new T.Mesh(new T.SphereGeometry(0.23, 28, 16, 0, PI * 2, 0, PI * 0.52), M.opal), x, 0.54, 0.04);
      var coneMat = new T.MeshBasicMaterial({ map: coneT, transparent: true, opacity: isDarkMode ? 0.36 : 0.0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
      var coneMesh = new T.Mesh(new T.CylinderGeometry(0.20, 0.76, 1.28, 28, 1, true), coneMat);
      coneMesh.position.set(x, -0.10, 0.04);
      coneMesh.userData.noShadow = true;
      g.add(coneMesh); coneMats.push(coneMat);
      var pl = new T.PointLight(0xffc985, isDarkMode ? 3.8 : 2.3, 4.8, 1.45); pl.position.set(x, 0.5, 0.08); g.add(pl); lightRefs.push({ light: pl, lightBase: 2.3, darkBase: 3.8 });
      var sp = new T.SpotLight(0xffcb88, isDarkMode ? 5.6 : 3.3, 4.2, PI * 0.35, 0.65, 1.35); sp.position.set(x, 0.53, 0.04); sp.target.position.set(x, -0.98, 0.04); g.add(sp, sp.target); lightRefs.push({ light: sp, lightBase: 3.3, darkBase: 5.6 });
      return g;
    }
    var pL = pendant(-1.42), pR = pendant(1.42); root.add(pL, pR);
    trackBuild(pL, 0.68, 0.96, 0.65, 0.72);
    trackBuild(pR, 0.72, 1.00, 0.65, 0.72);
    reg("lamp", anchor(-1.42, 0.62, 0.04), [pL, pR]);

    function applyDioramaTheme(dark) {
      isDarkMode = !!dark;
      renderer.toneMappingExposure = dark ? 1.08 : 1.04;
      hemi.intensity = dark ? 0.16 : 0.34;
      key.intensity = dark ? 0.92 : 1.85;
      fill.intensity = dark ? 0.22 : 0.38;
      rim.color.setHex(dark ? 0xe59956 : 0xd8c2a8);
      rim.intensity = dark ? 2.15 : 0.6;
      topRim.intensity = dark ? 1.45 : 0.0;
      floorSh.material.opacity = dark ? 0.62 : 0.48;

      M.shell.color.copy(lin(dark ? 0x3b3127 : 0xdcc7af));
      M.shell.map = M.shell.bumpMap = dark ? darkShellT : travT;
      M.shell.bumpScale = dark ? 0.008 : 0.004;
      M.shell.roughness = dark ? 0.46 : 0.78;
      M.shell.metalness = dark ? 0.20 : 0.02;
      M.shell.envMapIntensity = dark ? 1.55 : 1.0;
      M.shell.needsUpdate = true;

      M.plinth.color.copy(lin(dark ? 0x332a21 : 0xdcc7af));
      M.plinth.map = M.plinth.bumpMap = dark ? darkShellT : travT;
      M.plinth.bumpScale = dark ? 0.008 : 0.004;
      M.plinth.roughness = dark ? 0.44 : 0.78;
      M.plinth.metalness = dark ? 0.22 : 0.02;
      M.plinth.envMapIntensity = dark ? 1.5 : 1.0;
      M.plinth.needsUpdate = true;

      M.plaster.color.copy(lin(dark ? 0x26201a : 0xd3c0aa));
      M.wallLeft.color.copy(lin(dark ? 0x2f3c2a : 0xd3c0aa));
      M.wallRight.color.copy(lin(dark ? 0x4c3724 : 0xd3c0aa));
      M.iron.color.copy(lin(dark ? 0x528f6c : 0xb9c7be));
      M.iron.roughness = dark ? 0.44 : 0.52;
      cphFloorMat.color.copy(lin(dark ? 0x525753 : 0xc9c3b6));
      kyoFloorMat.color.copy(lin(dark ? 0x7b5435 : 0xb09070));

      labelMat.map = dark ? labelDarkTex : labelLightTex;
      labelMat.needsUpdate = true;
      plinthRim.visible = dark;
      archTrim.visible = dark;
      M.opal.emissiveIntensity = dark ? 1.15 : 0.68;
      coneMats.forEach(function (cm) { cm.opacity = dark ? 0.36 : 0.0; });
    }
    var themeObserver = new MutationObserver(function () {
      applyDioramaTheme(document.documentElement.getAttribute("data-theme") === "dark");
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    /* ================= COPENHAGEN ================= */
    var cph = new T.Group(); root.add(cph);
    var win = new T.Group(); win.position.set(-2.42, -0.02, -0.32); win.rotation.y = PI * 0.43;
    put(win, new T.Mesh(new T.PlaneGeometry(0.86, 1.24), new T.MeshBasicMaterial({ map: windowTex("cph") })), 0, 0, -0.018).userData.noShadow = true;
    for (var mx = -0.42; mx <= 0.43; mx += 0.21) put(win, bbox(0.012, 1.26, 0.02, 0.003, M.darkSteel), mx, 0, 0);
    for (var my = -0.6; my <= 0.62; my += 0.21) put(win, bbox(0.86, 0.012, 0.02, 0.003, M.darkSteel), 0, my, 0);
    cph.add(win);
    var sun = new T.SpotLight(0xffe9cf, 2.8, 4.6, PI * 0.28, 0.72, 1.3); sun.position.set(-2.35, 0.45, -0.2); sun.target.position.set(-1.2, -0.7, 0.2); cph.add(sun, sun.target);

    /* heavy forest-green lathe (origin = floor centre, length along X) */
    var L = new T.Group(); L.position.set(-1.05, -0.98, -0.5); L.scale.setScalar(1.12); cph.add(L);
    [-0.5, 0.5].forEach(function (x) {
      put(L, bbox(0.3, 0.035, 0.34, 0.008, M.iron), x, 0.018, 0);
      put(L, bbox(0.24, 0.40, 0.28, 0.014, M.iron), x, 0.23, 0);
      bolt(L, M.steel, x - 0.08, 0.35, 0.141, "z"); bolt(L, M.steel, x + 0.08, 0.35, 0.141, "z");
    });
    put(L, bbox(1.36, 0.03, 0.4, 0.008, M.iron), 0, 0.455, 0);
    put(L, bbox(1.3, 0.09, 0.3, 0.012, M.iron), 0, 0.515, 0);
    [-0.07, 0.07].forEach(function (z) { put(L, bbox(1.26, 0.022, 0.04, 0.004, M.steel), 0, 0.571, z); });
    put(L, cylX(0.011, 1.3, M.steel, 12), 0.02, 0.525, 0.18);
    put(L, bbox(0.36, 0.28, 0.3, 0.02, M.iron), -0.46, 0.71, 0);
    put(L, bbox(0.04, 0.22, 0.26, 0.01, M.iron), -0.66, 0.72, 0);
    for (var bi = 0; bi < 6; bi++) bolt(L, M.steel, -0.46 + (bi % 3 - 1) * 0.11, 0.64 + Math.floor(bi / 3) * 0.14, 0.152, "z");
    [-0.08, 0.04].forEach(function (x, i) { // gear levers
      put(L, cylX(0.006, 0.07, M.steel, 8), -0.50 + x, 0.62, 0.185).rotation.z = PI / 2;
      put(L, new T.Mesh(new T.SphereGeometry(0.014, 12, 10), M.darkSteel), -0.50 + x, 0.62, 0.222);
    });
    var chuck = new T.Group(); chuck.position.set(-0.255, 0.7, 0); L.add(chuck);
    chuck.add(cylX(0.09, 0.085, M.steel, 28));
    var ring = cylX(0.094, 0.012, M.darkSteel, 28); ring.position.x = 0.04; chuck.add(ring);
    for (var j = 0; j < 3; j++) { var a = j * PI * 2 / 3; put(chuck, bbox(0.05, 0.028, 0.03, 0.004, M.darkSteel), 0.06, Math.cos(a) * 0.06, Math.sin(a) * 0.06).rotation.x = -a; }
    put(chuck, cylX(0.04, 0.22, M.brass, 24), 0.19, 0, 0);
    var cs = bbox(0.22, 0.07, 0.3, 0.01, M.iron); put(L, cs, 0.02, 0.605, 0.0);
    put(L, bbox(0.12, 0.03, 0.26, 0.006, M.steel), 0.02, 0.655, 0);
    put(L, bbox(0.12, 0.05, 0.12, 0.008, M.steel), 0.02, 0.695, 0);
    put(L, new T.Mesh(new T.CylinderGeometry(0.026, 0.03, 0.04, 16), M.darkSteel), 0.02, 0.74, 0);
    put(L, bbox(0.1, 0.012, 0.012, 0.003, M.steel), -0.03, 0.7, 0.0).position.x = -0.07;
    put(L, bbox(0.2, 0.15, 0.03, 0.008, M.iron), 0.02, 0.53, 0.17);
    var hw = new T.Group(); hw.position.set(0.02, 0.53, 0.205);
    var hwR = new T.Mesh(new T.TorusGeometry(0.052, 0.008, 10, 28), M.steel); hw.add(hwR);
    for (var sp2 = 0; sp2 < 3; sp2++) { var spk = new T.Mesh(new T.CylinderGeometry(0.0045, 0.0045, 0.104, 8), M.steel); spk.rotation.z = sp2 * PI / 3; hw.add(spk); }
    var dial = new T.Mesh(new T.CylinderGeometry(0.028, 0.028, 0.03, 20), M.brass); dial.rotation.x = PI / 2; hw.add(dial);
    L.add(hw);
    put(L, bbox(0.2, 0.2, 0.24, 0.014, M.iron), 0.5, 0.655, 0);
    put(L, cylX(0.02, 0.14, M.steel, 14), 0.37, 0.7, 0);
    var tw = new T.Mesh(new T.TorusGeometry(0.06, 0.009, 10, 24), M.brass); tw.rotation.y = PI / 2; put(L, tw, 0.64, 0.7, 0);
    reg("lathe", anchor(-1.0, -0.12, -0.3), [L]);

    /* wall tool rack: correctly scaled spanners, screwdrivers, file, calipers */
    var rack = new T.Group(); rack.position.set(-2.0, 0.2, -0.8); cph.add(rack);
    put(rack, bbox(0.56, 0.22, 0.024, 0.005, M.smoked), 0, 0, 0);
    for (var ti = 0; ti < 4; ti++) { var x0 = -0.2 + ti * 0.09; // spanners
      put(rack, bbox(0.012, 0.1 - ti * 0.006, 0.006, 0.002, M.steel), x0, -0.005, 0.02);
      put(rack, new T.Mesh(new T.TorusGeometry(0.012, 0.006, 8, 14, PI * 1.5), M.steel), x0, 0.05 - ti * 0.003, 0.02);
    }
    for (ti = 0; ti < 3; ti++) { var x1 = 0.17 + ti * 0.05; // screwdrivers
      put(rack, new T.Mesh(new T.CylinderGeometry(0.0035, 0.0035, 0.07, 8), M.steel), x1, -0.03, 0.02);
      put(rack, new T.Mesh(new T.CylinderGeometry(0.009, 0.0085, 0.05, 10), M.smoked), x1, 0.03, 0.02);
    }
    for (ti = 0; ti < 3; ti++) bolt(rack, M.steel, -0.26 + ti * 0.52 / 2, 0.095, 0.014, "z");

    /* worn oak bench with vise, billets, stacked brass bezels, loose hand tools */
    var bench = new T.Group(); bench.position.set(-1.95, -0.98, 0.55); cph.add(bench);
    put(bench, bbox(0.96, 0.06, 0.56, 0.008, M.oak), 0, 0.46, 0);
    put(bench, bbox(0.9, 0.05, 0.04, 0.005, M.oak), 0, 0.405, 0.24);
    put(bench, bbox(0.88, 0.025, 0.44, 0.004, M.darkSteel), 0, 0.14, 0);
    [[-0.43, -0.22], [0.43, -0.22], [-0.43, 0.22], [0.43, 0.22]].forEach(function (p) { put(bench, bbox(0.05, 0.43, 0.05, 0.004, M.darkSteel), p[0], 0.215, p[1]); });
    put(bench, bbox(0.07, 0.05, 0.1, 0.006, M.iron), 0.42, 0.515, 0.2); put(bench, bbox(0.012, 0.05, 0.08, 0.003, M.steel), 0.38, 0.52, 0.2);
    [[-0.32, -0.12, 0.05, 0.12], [0.3, -0.1, 0.04, 0.1]].forEach(function (c2) { var b = lathe([[0.001, 0], [c2[2], 0], [c2[2], c2[3]], [c2[2] * 0.7, c2[3]], [c2[2] * 0.7, c2[3] * 0.3], [0.001, c2[3] * 0.3]], M.steel, 28); b.material.side = T.DoubleSide; put(bench, b, c2[0], 0.49, c2[1]); });
    for (var br = 0; br < 3; br++) { var bz = lathe([[0.1, 0], [0.13, 0], [0.13, 0.035], [0.1, 0.035], [0.1, 0]], M.brass, 32); put(bench, bz, -0.1, 0.153 + br * 0.037, 0.0); }
    put(bench, bbox(0.1, 0.012, 0.006, 0.002, M.steel), 0.2, 0.495, 0.18).rotation.y = 0.5; // spanner
    put(bench, new T.Mesh(new T.CylinderGeometry(0.009, 0.009, 0.05, 10), M.smoked), 0.3, 0.502, 0.2).rotation.z = PI / 2; // screwdriver handle
    put(bench, new T.Mesh(new T.CylinderGeometry(0.0035, 0.0035, 0.07, 8), M.steel), 0.355, 0.502, 0.2).rotation.z = PI / 2;

    /* machinist: charcoal shirt, brown leather apron, inspecting a brass bezel with calipers */
    var mach = makeArtisan({ seated: false, skin: 0xd9b89e, hair: 0x3a2c22, shirt: 0x34363a, apron: 0x6b4428, apronRough: 0.78, apronMap: leather("#7a4f30"), glasses: true, belt: true, lean: 0.12, l1: 0.2, l2: 0.19 });
    mach.root.position.set(-2.0, -0.98, 0.08); cph.add(mach.root);
    var ringG = new T.Group(); ringG.position.set(0, 0.51, 0.29);
    var bezel = lathe([[0.03, 0], [0.046, 0], [0.046, 0.012], [0.042, 0.016], [0.042, 0.02], [0.03, 0.02], [0.03, 0]], M.brass, 40); bezel.material.side = T.DoubleSide; ringG.add(bezel);
    ringG.scale.setScalar(1.25); mach.root.add(ringG); reg("brass", ringG, [ringG]);
    var cal = new T.Group();
    cal.add(bbox(0.1, 0.008, 0.004, 0.001, M.steel)); put(cal, bbox(0.004, 0.034, 0.004, 0.001, M.steel), -0.048, -0.019, 0); put(cal, bbox(0.004, 0.034, 0.004, 0.001, M.brass), 0.048, -0.019, 0); put(cal, bbox(0.02, 0.012, 0.008, 0.002, M.steel), 0.048, 0.006, 0);
    cal.position.set(-0.03, -0.016, 0.07); mach.arms[1].hand.add(cal);
    var mL = new T.Vector3(), mR = new T.Vector3();

    /* ================= KYOTO ================= */
    var kyo = new T.Group(); root.add(kyo);
    var shoji = new T.Group(); shoji.position.set(2.42, -0.04, -0.32); shoji.rotation.y = -PI * 0.43;
    put(shoji, new T.Mesh(new T.PlaneGeometry(0.84, 1.18), new T.MeshBasicMaterial({ map: windowTex("kyo") })), 0, 0, -0.018).userData.noShadow = true;
    put(shoji, new T.Mesh(new T.PlaneGeometry(0.82, 0.44), new T.MeshBasicMaterial({ color: lin(0xf6ead6), transparent: true, opacity: 0.78 })), 0, 0.36, -0.008).userData.noShadow = true;
    for (var sx = -0.41; sx <= 0.42; sx += 0.165) put(shoji, bbox(0.012, 1.2, 0.02, 0.003, M.smoked), sx, 0, 0);
    for (var sy = -0.58; sy <= 0.6; sy += 0.2) put(shoji, bbox(0.86, 0.012, 0.02, 0.003, M.smoked), 0, sy, 0);
    kyo.add(shoji);
    var sun2 = new T.SpotLight(0xffe2bd, 2.0, 4.6, PI * 0.28, 0.75, 1.3); sun2.position.set(2.35, 0.45, -0.2); sun2.target.position.set(1.5, -0.7, 0.2); kyo.add(sun2, sun2.target);

    function vessel(r0, r1, r2, h, mat, wob) { return lathe([[0.001, 0], [r0, 0], [r1, h * 0.48], [r2, h * 0.92], [r2 * 0.86, h]], mat, 28, wob); }
    /* well-used shelves with stoneware (glaze varies per piece) */
    var shelf = new T.Group(); shelf.position.set(1.24, -0.98, -0.76); kyo.add(shelf);
    [-0.64, 0.64].forEach(function (x) { put(shelf, bbox(0.04, 1.18, 0.26, 0.006, M.oak), x, 0.59, 0); });
    [0.44, 0.78, 1.12].forEach(function (y) { put(shelf, bbox(1.36, 0.034, 0.28, 0.006, M.oak), y === 0 ? 0 : 0, y, 0); });
    var SW = [], mats = [M.clayLight, M.clayAsh, M.clayLight, M.clayDark];
    [[-0.46, 1.135, 0.06, 0.11, 0.09, 0.19], [-0.2, 1.135, 0.07, 0.1, 0.11, 0.14], [0.08, 1.135, 0.06, 0.12, 0.08, 0.21], [0.4, 1.135, 0.07, 0.1, 0.1, 0.16],
     [-0.42, 0.795, 0.05, 0.09, 0.095, 0.12], [-0.14, 0.795, 0.06, 0.1, 0.09, 0.13], [0.16, 0.795, 0.055, 0.09, 0.09, 0.11], [0.44, 0.795, 0.06, 0.085, 0.075, 0.15]].forEach(function (v, i) {
      var p = vessel(v[2], v[3], v[4], v[5], mats[i % 4].clone(), 0.012); p.material.color.offsetHSL(0, 0, rnd(-0.03, 0.03)); put(shelf, p, v[0], v[1], 0.02); SW.push(p);
    });
    var urn = vessel(0.11, 0.17, 0.08, 0.56, M.clayLight.clone(), 0.01); put(kyo, urn, 0.46, -0.98, -0.34); SW.push(urn);
    reg("stoneware", anchor(1.24, -0.05, -0.68), SW);

    /* real electric throwing wheel: base plate, column, spinning wheelhead, slip tray */
    var W = new T.Group(); W.position.set(1.48, -0.98, 0.24); kyo.add(W);
    put(W, bbox(0.5, 0.04, 0.44, 0.01, M.iron), 0, 0.02, 0);
    put(W, new T.Mesh(new T.CylinderGeometry(0.075, 0.09, 0.4, 24), M.darkSteel), 0, 0.23, 0);
    var tray = lathe([[0.05, 0.43], [0.215, 0.43], [0.23, 0.46], [0.212, 0.462], [0.2, 0.445], [0.05, 0.445]], M.clayDark.clone(), 36); tray.material.side = T.DoubleSide; W.add(tray);
    put(W, bbox(0.05, 0.14, 0.02, 0.004, M.iron), 0.24, 0.12, 0.17); put(W, new T.Mesh(new T.CylinderGeometry(0.02, 0.02, 0.02, 14), M.brass), 0.24, 0.2, 0.17); // speed knob
    var top = new T.Group(); top.position.y = 0.46; W.add(top);
    put(top, new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 0.025, 36), M.steel), 0, 0.0125, 0);
    var wet = vessel(0.072, 0.115, 0.088, 0.17, M.clayWet, 0.006); wet.position.y = 0.025; wet.scale.setScalar(1.25); top.add(wet);
    put(W, new T.Mesh(new T.BoxGeometry(0.05, 0.012, 0.012), M.smoked), -0.2, 0.478, 0.12).rotation.y = 0.5; // wooden rib
    var wb = vessel(0.03, 0.055, 0.05, 0.05, M.clayAsh.clone()); put(W, wb, -0.2, 0.0, 0.3); wb.position.y = 0.04;
    reg("wheel", anchor(1.48, -0.42, 0.28), [W]);

    var stool = new T.Group(); stool.position.set(1.92, -0.98, 0.24); kyo.add(stool);
    put(stool, new T.Mesh(new T.CylinderGeometry(0.145, 0.145, 0.032, 22), M.smoked), 0, 0.384, 0);
    for (var si = 0; si < 4; si++) { var sa = si * PI / 2 + PI / 4; var lg = put(stool, new T.Mesh(new T.CylinderGeometry(0.015, 0.012, 0.37, 8), M.smoked), Math.cos(sa) * 0.085, 0.185, Math.sin(sa) * 0.085); lg.rotation.z = Math.cos(sa) * 0.08; lg.rotation.x = -Math.sin(sa) * 0.08; }
    var potter = makeArtisan({ seated: true, skin: 0xd6b599, hair: 0x1c1613, bun: true, band: true, belt: true, shirt: 0xe6dccb, apron: 0x34322f, apronRough: 0.9, lean: 0.2, l1: 0.21, l2: 0.2, handRoll: function (sd) { return -sd * PI / 2; } });
    potter.root.position.set(1.92, -0.98, 0.24); potter.root.rotation.y = -PI / 2; kyo.add(potter.root);
    var tL = new T.Vector3(), tR = new T.Vector3();

    var kiln = new T.Group(); kiln.position.set(2.24, -0.98, -0.46); kyo.add(kiln);
    put(kiln, new T.Mesh(new T.CylinderGeometry(0.29, 0.33, 0.4, 28), M.trav), 0, 0.2, 0);
    put(kiln, new T.Mesh(new T.SphereGeometry(0.29, 28, 16, 0, PI * 2, 0, PI * 0.5), M.trav), 0, 0.4, 0);
    put(kiln, new T.Mesh(new T.TorusGeometry(0.13, 0.03, 10, 20, PI), M.clayAsh), -0.06, 0.15, 0.3).rotation.y = -0.2;
    var fireMat = new T.MeshBasicMaterial({ color: lin(0xff8e36) }); var fire = put(kiln, new T.Mesh(new T.SphereGeometry(0.08, 14, 12), fireMat), -0.05, 0.12, 0.25); fire.scale.set(1.15, 0.85, 0.75);
    var kLight = new T.PointLight(0xff7b28, 2.6, 2.9, 1.6); kLight.position.set(-0.1, 0.2, 0.4); kiln.add(kLight);

    /* ---- antique detailing ---- */
    var extras = [];
    function textTex(w, h, draw) { var c = document.createElement("canvas"); c.width = w * 2; c.height = h * 2; var tg = c.getContext("2d"); tg.scale(2, 2); draw(tg, w, h); var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; }
    var ironDark = std({ color: 0x2a2724, roughness: 0.5, metalness: 0.7 });
    // brass-framed wall clock (hands move)
    var clk = new T.Group(); clk.position.set(-0.62, 0.42, -0.795); cph.add(clk);
    var faceT = textTex(256, 256, function (g, w) { g.fillStyle = "#efe6d2"; g.fillRect(0, 0, w, w); g.fillStyle = "#2a2420"; g.strokeStyle = "#2a2420"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "bold 24px serif";
      ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"].forEach(function (n, i) { var an = (i + 1) * PI / 6; g.fillText(n, 128 + Math.sin(an) * 90, 128 - Math.cos(an) * 90); }); g.lineWidth = 5; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.stroke(); });
    put(clk, new T.Mesh(new T.CircleGeometry(0.1, 40), new T.MeshStandardMaterial({ map: faceT, roughness: 0.5 })), 0, 0, 0.004);
    put(clk, new T.Mesh(new T.TorusGeometry(0.104, 0.012, 12, 40), M.brass), 0, 0, 0.008);
    var hH = new T.Group(), hM = new T.Group(); clk.add(hH, hM); hH.position.z = 0.012; hM.position.z = 0.016;
    put(hH, bbox(0.008, 0.055, 0.004, 0.001, M.darkSteel), 0, 0.026, 0); put(hM, bbox(0.006, 0.085, 0.004, 0.001, M.darkSteel), 0, 0.04, 0);
    extras.push(function (t) { hM.rotation.z = -t * 0.35; hH.rotation.z = -t * 0.35 / 12; });
    // engraved brass nameplate + chip curls on the lathe
    var plateT = textTex(512, 96, function (g, w, h) { g.fillStyle = "#b8965a"; g.fillRect(0, 0, w, h); g.fillStyle = "#3a2b14"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "bold 34px serif"; g.fillText("HALDEN & CO. · KØBENHAVN", w / 2, h / 2); g.strokeStyle = "#3a2b14"; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, h - 8); });
    put(L, new T.Mesh(new T.PlaneGeometry(0.2, 0.0375), new T.MeshStandardMaterial({ map: plateT, metalness: 0.6, roughness: 0.35 })), -0.46, 0.71, 0.1525);
    for (var ch = 0; ch < 14; ch++) { var cu = new T.Mesh(new T.TorusGeometry(rnd(0.008, 0.014), 0.0025, 6, 12, rnd(3, 6)), M.brass); cu.position.set(rnd(-0.28, 0.05), 0.478, rnd(-0.1, 0.12)); cu.rotation.set(rnd(0, 3), rnd(0, 3), rnd(0, 3)); L.add(cu); }
    // bench: oil can, micrometer, brass weights
    var oil = lathe([[0.001, 0], [0.035, 0], [0.035, 0.05], [0.025, 0.062], [0.001, 0.062]], M.brass, 24); put(bench, oil, 0.12, 0.49, -0.15);
    var spout = put(bench, new T.Mesh(new T.CylinderGeometry(0.0025, 0.0045, 0.07, 8), M.brass), 0.16, 0.57, -0.15); spout.rotation.z = -0.9;
    put(bench, new T.Mesh(new T.TorusGeometry(0.02, 0.003, 8, 14, PI), M.brass), 0.095, 0.545, -0.15);
    var mic = new T.Group(); mic.position.set(-0.28, 0.5, 0.17);
    var frame = new T.Mesh(new T.TorusGeometry(0.03, 0.005, 8, 24, PI * 1.5), M.steel); frame.rotation.z = PI * 0.25; mic.add(frame);
    var thimble = cylX(0.0085, 0.05, M.brass, 14); thimble.position.set(0.045, 0.0, 0); mic.add(thimble); bench.add(mic);
    [0.016, 0.02, 0.025].forEach(function (r, i) { put(bench, new T.Mesh(new T.CylinderGeometry(r, r, 0.014, 18), M.brass), 0.33 + i * 0.001, 0.497 + i * 0.015, -0.18 + i * 0.002); });
    // machinist's tool chest on the floor
    var chest = new T.Group(); chest.position.set(-0.62, -0.98, 0.46); cph.add(chest);
    put(chest, bbox(0.32, 0.2, 0.22, 0.012, M.oak), 0, 0.1, 0);
    [-0.15, 0.15].forEach(function (x) { put(chest, bbox(0.02, 0.2, 0.226, 0.004, M.brass), x, 0.1, 0); });
    put(chest, new T.Mesh(new T.TorusGeometry(0.02, 0.003, 8, 14, PI), M.brass), 0, 0.17, 0.114).rotation.z = PI;
    put(chest, bbox(0.3, 0.004, 0.003, 0.001, M.darkSteel), 0, 0.1, 0.112);
    // Kyoto: low tea table, cast-iron kettle, cups, andon lantern, water bucket, clay blocks
    var tea = new T.Group(); tea.position.set(0.82, -0.98, 0.5); kyo.add(tea);
    put(tea, new T.Mesh(new T.CylinderGeometry(0.26, 0.26, 0.03, 36), M.smoked), 0, 0.3, 0);
    for (var tl = 0; tl < 4; tl++) { var ta = tl * PI / 2 + PI / 4; put(tea, new T.Mesh(new T.CylinderGeometry(0.014, 0.011, 0.29, 8), M.smoked), Math.cos(ta) * 0.18, 0.145, Math.sin(ta) * 0.18); }
    var kettle = lathe([[0.001, 0], [0.05, 0], [0.075, 0.04], [0.07, 0.08], [0.04, 0.095], [0.001, 0.095]], ironDark, 28); put(tea, kettle, -0.04, 0.315, 0);
    put(kettle, new T.Mesh(new T.SphereGeometry(0.013, 10, 8), M.brass), 0, 0.1, 0);
    var ks = put(kettle, new T.Mesh(new T.CylinderGeometry(0.008, 0.014, 0.07, 10), ironDark), 0.085, 0.06, 0); ks.rotation.z = -0.9;
    var kh = put(kettle, new T.Mesh(new T.TorusGeometry(0.06, 0.005, 8, 22, PI), ironDark), 0, 0.075, 0);
    put(tea, bbox(0.2, 0.012, 0.13, 0.003, M.oak), 0.09, 0.321, 0.05);
    [0.04, 0.14].forEach(function (x) { put(tea, vessel(0.02, 0.03, 0.032, 0.045, M.clayAsh.clone()), x, 0.327, 0.05); });
    var andon = new T.Group(); andon.position.set(0.62, -0.98, 0.0); kyo.add(andon);
    var paperM = std({ color: 0xf3e2bd, emissive: 0xffc27a, emissiveIntensity: 0.55, roughness: 0.9 });
    put(andon, bbox(0.14, 0.2, 0.14, 0.006, paperM), 0, 0.13, 0);
    [[-0.07, -0.07], [0.07, -0.07], [-0.07, 0.07], [0.07, 0.07]].forEach(function (c2) { put(andon, bbox(0.012, 0.22, 0.012, 0.002, M.smoked), c2[0], 0.13, c2[1]); });
    put(andon, bbox(0.16, 0.02, 0.16, 0.004, M.smoked), 0, 0.01, 0); put(andon, bbox(0.16, 0.014, 0.16, 0.004, M.smoked), 0, 0.243, 0);
    var oke = new T.Group(); oke.position.set(2.3, -0.98, 0.55); kyo.add(oke);
    var stv = new T.Mesh(new T.CylinderGeometry(0.1, 0.09, 0.17, 24, 1, true), M.oak.clone()); stv.material.side = T.DoubleSide; put(oke, stv, 0, 0.085, 0);
    put(oke, new T.Mesh(new T.CircleGeometry(0.09, 24), M.smoked), 0, 0.01, 0).rotation.x = -PI / 2;
    var water = put(oke, new T.Mesh(new T.CircleGeometry(0.093, 24), new T.MeshStandardMaterial({ color: lin(0x6b8588), roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.9 })), 0, 0.13, 0); water.rotation.x = -PI / 2;
    [0.04, 0.13].forEach(function (y, i) { put(oke, new T.Mesh(new T.TorusGeometry(0.097 - i * 0.008 + (i ? 0.003 : 0), 0.004, 6, 28), M.darkSteel), 0, y, 0).rotation.x = PI / 2; });
    put(oke, new T.Mesh(new T.TorusGeometry(0.1, 0.004, 6, 22, PI), M.darkSteel), 0, 0.17, 0);
    [[0, 0.04, 0], [0.01, 0.12, 0.01]].forEach(function (b2) { put(kyo, bbox(0.16, 0.08, 0.11, 0.012, M.clayWet), 2.4 + b2[2], -0.98 + b2[1], 0.0 - b2[2]); });
    extras.push(function (t) { water.scale.setScalar(1 + Math.sin(t * 1.3) * 0.004); });

    /* contact shadows */
    aoSpot(-1.0, -0.5, 1.9, 0.8, 0.8); aoSpot(-1.95, 0.55, 1.25, 0.8, 0.78); aoSpot(-2.0, 0.1, 0.5, 0.5, 0.7);
    aoSpot(1.48, 0.24, 0.75, 0.75, 0.78); aoSpot(1.92, 0.3, 0.55, 0.55, 0.7); aoSpot(2.24, -0.46, 0.95, 0.95, 0.8); aoSpot(1.24, -0.76, 1.5, 0.5, 0.6); aoSpot(0.46, -0.34, 0.5, 0.5, 0.74); aoSpot(-0.62, 0.46, 0.5, 0.4, 0.7); aoSpot(0.82, 0.5, 0.7, 0.7, 0.7); aoSpot(2.3, 0.55, 0.35, 0.35, 0.7); aoSpot(2.4, 0.0, 0.4, 0.35, 0.7); aoSpot(0.62, 0.0, 0.35, 0.35, 0.7);

    /* register Copenhagen + Kyoto equipment, furniture & artisans into 5-stage build sequence */
    trackBuild(win, 0.28, 0.56, 0.5, 0.85);
    trackBuild(shoji, 0.32, 0.60, 0.5, 0.85);
    trackBuild(L, 0.32, 0.62, 0.82, 0.8);
    trackBuild(rack, 0.38, 0.64, 0.5, 0.84);
    trackBuild(clk, 0.40, 0.66, 0.45, 0.82);
    trackBuild(bench, 0.36, 0.65, 0.78, 0.82);
    trackBuild(chest, 0.44, 0.70, 0.55, 0.78);
    trackBuild(shelf, 0.36, 0.66, 0.85, 0.82);
    trackBuild(kiln, 0.40, 0.70, 0.8, 0.82);
    trackBuild(W, 0.42, 0.72, 0.78, 0.8);
    trackBuild(stool, 0.46, 0.74, 0.62, 0.8);
    trackBuild(mach.root, 0.52, 0.80, 0.82, 0.84);
    trackBuild(potter.root, 0.55, 0.83, 0.82, 0.84);
    trackBuild(urn, 0.54, 0.80, 0.55, 0.72);
    trackBuild(tea, 0.56, 0.84, 0.6, 0.78);
    trackBuild(andon, 0.58, 0.86, 0.55, 0.75);
    trackBuild(oke, 0.60, 0.88, 0.55, 0.75);

    root.traverse(function (o) { if (o.isMesh && !o.userData.noShadow && o.material && o.material.type !== "MeshBasicMaterial") { o.castShadow = true; o.receiveShadow = true; } });
    scene.add(root);

    /* ================= selection, hotspots, detail panel ================= */
    var rotateBtn = document.getElementById("rotateStudioBtn"), replayBtn = document.getElementById("aboutReplayBuild"), buildChip = document.getElementById("aboutBuildStatus"), panel = document.getElementById("atelierDetailPanel");
    var pc = document.getElementById("detailPanelCity"), pt = document.getElementById("detailPanelTitle"), pm = document.getElementById("detailPanelMaterial"), pr2 = document.getElementById("detailPanelRole"), pcr = document.getElementById("detailPanelCraft"), pcl = document.getElementById("detailPanelClose");
    var btns = [].slice.call(document.querySelectorAll(".diorama-hotspot[data-hotspot]")), vec = new T.Vector3(), ray = new T.Raycaster(), ndc = new T.Vector2();
    if (panel) { panel.setAttribute("role", "region"); panel.setAttribute("aria-live", "polite"); }
    var interactive = []; Object.keys(HS).forEach(function (k) { interactive = interactive.concat(HS[k].meshes); });
    var activeKey = null, lastTrigger = null;
    var ctx = { scene: scene, root: root, camera: camera, renderer: renderer, HS: HS, reg: reg, onTick: null,
      refreshInteractive: function () { interactive.length = 0; Object.keys(HS).forEach(function (k) { HS[k].meshes.forEach(function (m) { interactive.push(m); }); }); } };
    if (Halden.onHeroReady) Halden.onHeroReady(ctx); // lets about-hero-glb.js swap in the authored model
    var prevT = 0;

    function easeOutCubic(t) { var u = 1 - clamp(t, 0, 1); return 1 - u * u * u; }
    function segP(p, a, b) { return p <= a ? 0 : p >= b ? 1 : easeOutCubic((p - a) / (b - a)); }

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var build = { requested: false, active: false, progress: reduce ? 1 : 0, duration: 2.55 };

    function updateBuildHud(p) {
      if (!buildChip) return;
      var txt = buildChip.querySelector("span:last-child");
      if (p >= 1) {
        if (txt) txt.textContent = "Twin Atelier · Copenhagen & Kyoto";
        buildChip.style.opacity = "0.78";
        return;
      }
      buildChip.style.opacity = "1";
      if (!txt) return;
      if (p < 0.25) txt.textContent = "Building 01/05 · Travertine Plinth";
      else if (p < 0.48) txt.textContent = "Building 02/05 · Twin Arch Shell";
      else if (p < 0.70) txt.textContent = "Building 03/05 · Lathe & Wheel";
      else if (p < 0.88) txt.textContent = "Building 04/05 · Artisans & Vessels";
      else txt.textContent = "Building 05/05 · Warm Pendant Lights";
    }

    function applyAtelierBuild(p) {
      for (var i = 0; i < buildItems.length; i++) {
        var it = buildItems[i];
        var s = segP(p, it.start, it.end);
        it.obj.position.y = it.baseY + (1 - s) * it.dropY;
        it.obj.scale.setScalar(it.scaleStart + (1 - it.scaleStart) * s);
      }
      var shadowFactor = segP(p, 0.35, 0.88);
      for (var j = 0; j < aoSpotsList.length; j++) {
        aoSpotsList[j].mat.opacity = aoSpotsList[j].targetOpacity * shadowFactor;
      }
      var lightFactor = 0.22 + 0.78 * segP(p, 0.60, 1.0);
      for (var k = 0; k < lightRefs.length; k++) {
        var baseVal = isDarkMode ? lightRefs[k].darkBase : lightRefs[k].lightBase;
        lightRefs[k].light.intensity = baseVal * lightFactor;
      }
      var pinAlpha = segP(p, 0.78, 1.0);
      btns.forEach(function (b) {
        if (pinAlpha >= 0.999) {
          b.style.opacity = "";
          b.style.transform = "";
          b.style.pointerEvents = "auto";
        } else {
          b.style.opacity = String(pinAlpha);
          b.style.transform = "translate(-50%, -50%) scale(" + (0.65 + 0.35 * pinAlpha).toFixed(3) + ")";
          b.style.pointerEvents = pinAlpha > 0.6 ? "auto" : "none";
        }
      });
    }

    var st = { drag: false, auto: false, px: 0, py: 0, dx: 0, dy: 0, moved: 0, yawT: -0.05, pitchT: 0.04, yaw: -0.42, pitch: 0.14, hx: 0, hy: 0 };

    Halden.startAboutBuild = function () {
      if (reduce) { build.progress = 1; build.active = false; updateBuildHud(1); return; }
      build.requested = true;
      build.active = true;
      updateBuildHud(build.progress);
    };
    Halden.replayAboutBuild = function () {
      if (reduce) return;
      build.progress = 0;
      build.active = true;
      st.yaw = -0.42; st.pitch = 0.14; st.yawT = -0.05; st.pitchT = 0.04;
      updateBuildHud(0);
    };
    Halden._aboutStage = {
      getBuildProgress: function () { return build.progress; },
      getBuildStatus: function () { return buildChip ? buildChip.textContent.trim() : ""; }
    };

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        Halden.replayAboutBuild();
        if (Halden.playClick) Halden.playClick();
      });
    }

    function highlight(k) {
      Object.keys(HS).forEach(function (n) { HS[n].meshes.forEach(function (m) {
        if (!m.material || !m.material.emissive || !m.userData.be) return;
        if (n === k) { m.material.emissive.copy(lin(0xc5a46d)); m.material.emissiveIntensity = n === "lamp" ? 0.95 : 0.24; }
        else { m.material.emissive.copy(m.userData.be); m.material.emissiveIntensity = m.userData.bi; }
      }); });
    }
    function closePanel(restore) {
      activeKey = null; highlight(null);
      if (!st.auto) { st.yawT = -0.05; st.pitchT = 0.04; }
      btns.forEach(function (b) { b.classList.remove("is-selected"); b.setAttribute("aria-pressed", "false"); });
      if (panel) panel.setAttribute("hidden", "");
      if (restore && lastTrigger && lastTrigger.focus) lastTrigger.focus();
    }
    function select(k, trigger) {
      var info = HOT[k]; if (!info || !panel) return;
      if (activeKey === k && !panel.hasAttribute("hidden")) { closePanel(false); return; }
      activeKey = k; lastTrigger = trigger || btns.filter(function (b) { return b.getAttribute("data-hotspot") === k; })[0] || null;
      highlight(k);
      if (!st.auto) {
        if (k === "lathe" || k === "brass") { st.yawT = 0.22; st.pitchT = 0.06; }
        else if (k === "wheel" || k === "stoneware") { st.yawT = -0.28; st.pitchT = 0.06; }
        else { st.yawT = -0.04; st.pitchT = 0.03; }
      }
      btns.forEach(function (b) { var on = b.getAttribute("data-hotspot") === k; b.classList.toggle("is-selected", on); b.setAttribute("aria-pressed", String(on)); });
      pc.textContent = info.city; pt.textContent = info.title; pm.textContent = info.material; pr2.textContent = info.role; pcr.textContent = info.craft;
      panel.removeAttribute("hidden");
      if (Halden.playClick) Halden.playClick();
    }
    btns.forEach(function (b) {
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
      b.addEventListener("click", function (e) { e.stopPropagation(); select(b.getAttribute("data-hotspot"), b); }); // Enter/Space fire click natively
    });
    if (pcl) pcl.addEventListener("click", function () { closePanel(true); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel && !panel.hasAttribute("hidden")) closePanel(true); });

    if (rotateBtn) rotateBtn.addEventListener("click", function () {
      st.auto = !st.auto; rotateBtn.classList.toggle("is-rotating", st.auto); rotateBtn.setAttribute("aria-pressed", String(st.auto));
      if (!st.auto) { st.yawT = -0.05; st.pitchT = 0.04; } if (Halden.playClick) Halden.playClick();
    });
    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".diorama-hotspot")) return;
      st.drag = true; st.dx = st.px = e.clientX; st.dy = st.py = e.clientY; st.moved = 0;
      try { stage.setPointerCapture(e.pointerId); } catch (x) {}
    });
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      if (e.pointerType !== "touch") { st.hx = ((e.clientX - r.left) / r.width - 0.5) * 0.12; st.hy = ((e.clientY - r.top) / r.height - 0.5) * 0.05; }
      if (!st.drag) return;
      st.moved = Math.max(st.moved, Math.hypot(e.clientX - st.dx, e.clientY - st.dy));
      if (st.moved > 6 && st.auto) { st.auto = false; if (rotateBtn) { rotateBtn.classList.remove("is-rotating"); rotateBtn.setAttribute("aria-pressed", "false"); } }
      st.yawT += (e.clientX - st.px) * 0.008; st.pitchT = clamp(st.pitchT + (e.clientY - st.py) * 0.0045, -0.18, 0.32);
      st.px = e.clientX; st.py = e.clientY;
    });
    stage.addEventListener("pointerup", function (e) {
      if (!st.drag) return; var tap = st.moved < 6; st.drag = false;
      if (!tap) return; // tap on the model itself (mouse, finger or pen) picks the mesh under it
      var rc = canvas.getBoundingClientRect(); ndc.x = ((e.clientX - rc.left) / rc.width) * 2 - 1; ndc.y = -((e.clientY - rc.top) / rc.height) * 2 + 1;
      ray.setFromCamera(ndc, camera); var hit = ray.intersectObjects(interactive, false)[0];
      if (hit && hit.object.userData.hk) select(hit.object.userData.hk, null);
    });
    stage.addEventListener("pointercancel", function () { st.drag = false; });
    stage.addEventListener("pointerleave", function () { st.hx = 0; st.hy = 0; });

    function resize() {
      var w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.position.z = Math.max(7.9, 13.6 / Math.max(0.75, camera.aspect)); camera.updateProjectionMatrix(); renderer.render(scene, camera);
    }
    resize(); if ("ResizeObserver" in window) new ResizeObserver(resize).observe(stage); else window.addEventListener("resize", resize);
    var visible = true; if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(stage);

    applyAtelierBuild(build.progress);
    updateBuildHud(build.progress);

    var clock = new T.Clock();
    (function tick() {
      requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      var dt = Math.min(clock.getDelta(), 0.05);
      var t = reduce ? 0 : clock.elapsedTime;
      if (build.active && build.progress < 1) {
        build.progress = Math.min(1, build.progress + dt / build.duration);
        applyAtelierBuild(build.progress);
        updateBuildHud(build.progress);
        if (build.progress >= 1) build.active = false;
      }

      if (st.auto && !st.drag) st.yawT += 0.0055;
      st.yaw += (st.yawT + (st.auto ? 0 : st.hx) - st.yaw) * 0.065; st.pitch += (st.pitchT + (st.auto ? 0 : st.hy) - st.pitch) * 0.065;
      root.rotation.y = st.yaw; root.rotation.x = st.pitch;

      var spinSpeed = 0.25 + 0.75 * easeOutCubic(build.progress);
      chuck.rotation.x = t * 9 * spinSpeed; top.rotation.y = t * 0.7 * spinSpeed; // wheelhead + clay vessel turn together
      var lightMul = 0.22 + 0.78 * segP(build.progress, 0.60, 1.0);
      kLight.intensity = (2.0 + Math.sin(t * 6.5) * 0.25 + Math.cos(t * 11.3) * 0.14) * lightMul;
      fireMat.color.copy(lin(0xff8e36)).multiplyScalar(0.92 + Math.sin(t * 6.5) * 0.12);

      var m = t * 2 * PI / 10; // 10 s machinist loop
      var lift = Math.pow(0.5 - 0.5 * Math.cos(m), 2); ringG.position.set(0, 0.51 + 0.09 * lift, 0.29 - 0.04 * lift); ringG.rotation.y = Math.sin(m) * 1.1; ringG.rotation.z = Math.sin(m * 2) * 0.08; mach.cfg.lean = 0.12 + Math.sin(m) * 0.03;
      mL.set(-0.085, 0.55 + 0.09 * lift + Math.sin(m) * 0.01, 0.19 - 0.05 * lift); mR.set(0.03 + Math.sin(m) * 0.025, 0.57 + 0.09 * lift, 0.2 - 0.05 * lift + Math.cos(m) * 0.008);
      mach.update(Math.sin(t * 1.4) * 0.004, mL, mR);
      mach.head.rotation.set(0.5 - 0.25 * lift + Math.sin(m) * 0.1, Math.sin(m) * 0.15, 0);
      mach.arms[0].hand.curl(0.5); mach.arms[1].hand.curl(0.42 + Math.sin(m) * 0.04);

      var p = t * 2 * PI / 8; // 8 s potter loop
      potter.cfg.lean = 0.2 + Math.sin(p) * 0.025; tL.set(-0.075, 0.6 + Math.sin(p) * 0.015, 0.205 + Math.sin(p) * 0.012); tR.set(0.075, 0.6 + Math.sin(p + 1) * 0.015, 0.205 + Math.sin(p + 1) * 0.012);
      potter.update(Math.sin(t * 1.15) * 0.004, tL, tR);
      potter.head.rotation.set(0.45 + Math.sin(p) * 0.06, Math.sin(p) * 0.08, 0);
      potter.arms[0].hand.curl(0.34 + Math.sin(p) * 0.04); potter.arms[1].hand.curl(0.34 + Math.sin(p + 1) * 0.04);

      for (var ei = 0; ei < extras.length; ei++) extras[ei](t);
      if (ctx.onTick) { ctx.onTick(t - prevT, t); } prevT = t;
      renderer.render(scene, camera);
      root.updateMatrixWorld();
      btns.forEach(function (b) {
        var r = HS[b.getAttribute("data-hotspot")]; if (!r) return;
        r.anchor.getWorldPosition(vec).project(camera);
        b.style.left = ((vec.x * 0.5 + 0.5) * 100).toFixed(2) + "%"; b.style.top = ((-vec.y * 0.5 + 0.5) * 100).toFixed(2) + "%";
      });
    })();
  }
  Halden.initPage3D = function () { initAboutHero(); };
})(window.Halden = window.Halden || {});