"use strict";

/* Scènes 3D filaires — canvas natif, sans dépendance, palette d’origine.
   Chaque élément [data-scene3d] reçoit un canvas décoratif en arrière-plan. */
(function () {
  var targets = document.querySelectorAll("[data-scene3d]");
  if (!targets.length) return;

  var reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var small = matchMedia("(max-width:700px)").matches;
  var fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var scenes = [];
  var raf = 0;
  var ptr = { tx: 0, ty: 0, x: 0, y: 0 };

  if (!reduced && fine) {
    addEventListener(
      "pointermove",
      function (e) {
        ptr.tx = (e.clientX / innerWidth) * 2 - 1;
        ptr.ty = (e.clientY / innerHeight) * 2 - 1;
      },
      { passive: true },
    );
  }

  /* Icosaèdre : 12 sommets, arêtes calculées par distance. */
  var phi = (1 + Math.sqrt(5)) / 2;
  var raw = [
    [-1, phi, 0],
    [1, phi, 0],
    [-1, -phi, 0],
    [1, -phi, 0],
    [0, -1, phi],
    [0, 1, phi],
    [0, -1, -phi],
    [0, 1, -phi],
    [phi, 0, -1],
    [phi, 0, 1],
    [-phi, 0, -1],
    [-phi, 0, 1],
  ];
  var norm = Math.sqrt(1 + phi * phi);
  var verts = raw.map(function (p) {
    return [p[0] / norm, p[1] / norm, p[2] / norm];
  });
  var edges = [];
  for (var i = 0; i < verts.length; i++) {
    for (var j = i + 1; j < verts.length; j++) {
      var dx = verts[i][0] - verts[j][0];
      var dy = verts[i][1] - verts[j][1];
      var dz = verts[i][2] - verts[j][2];
      if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 1.1) edges.push([i, j]);
    }
  }

  function Scene(el) {
    this.el = el;
    this.dark = el.classList.contains("dk") || el.classList.contains("cta");
    this.focus = el.getAttribute("data-focus") || "right";
    this.cv = document.createElement("canvas");
    this.cv.className = "s3d";
    this.cv.setAttribute("aria-hidden", "true");
    el.insertBefore(this.cv, el.firstChild);
    this.ctx = this.cv.getContext("2d");
    this.rot = Math.random() * Math.PI * 2;
    this.speed = 0.11 + Math.random() * 0.06;
    this.visible = false;
    this.points = [];

    var n = small ? 24 : 52;
    for (var k = 0; k < n; k++) {
      var t = Math.acos(1 - (2 * (k + 0.5)) / n);
      var a = Math.PI * (1 + Math.sqrt(5)) * k;
      var r = 1.42 + Math.random() * 0.5;
      this.points.push({
        x: Math.sin(t) * Math.cos(a) * r,
        y: Math.cos(t) * r,
        z: Math.sin(t) * Math.sin(a) * r,
        s: 0.5 + Math.random() * 1.1,
      });
    }

    this.resize();
    var self = this;
    this.io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          self.visible = entry.isIntersecting;
          if (self.visible) {
            if (reduced) self.draw(0);
            else kick();
          }
        });
      },
      { threshold: 0.04 },
    );
    this.io.observe(el);
    if (window.ResizeObserver) {
      this.ro = new ResizeObserver(function () {
        self.resize();
        if (reduced) self.draw(0);
      });
      this.ro.observe(el);
    }
  }

  Scene.prototype.resize = function () {
    var r = this.el.getBoundingClientRect();
    this.w = Math.max(1, this.el.clientWidth || r.width);
    this.h = Math.max(1, this.el.clientHeight || r.height);
    this.cv.width = Math.round(this.w * DPR);
    this.cv.height = Math.round(this.h * DPR);
    this.ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  };

  Scene.prototype.draw = function (time) {
    var c = this.ctx;
    var w = this.w;
    var h = this.h;
    if (w < 24 || h < 24) return;
    c.clearRect(0, 0, w, h);

    var t = time * 0.001;
    ptr.x += (ptr.tx - ptr.x) * 0.045;
    ptr.y += (ptr.ty - ptr.y) * 0.045;

    var ry = this.rot + t * this.speed + ptr.x * 0.42;
    var rx = -0.3 + ptr.y * 0.32 + window.scrollY * 0.00012;
    var ca = Math.cos(ry);
    var sa = Math.sin(ry);
    var cb = Math.cos(rx);
    var sb = Math.sin(rx);

    var isCenter = this.focus === "center";
    var cx =
      w *
      (isCenter
        ? 0.5
        : this.focus === "left"
          ? w > 820
            ? 0.26
            : 0.45
          : w > 820
            ? 0.74
            : 0.55);
    var cy = h * 0.5;
    var R = Math.min(w, h) * (isCenter ? 0.42 : 0.34);

    var lineRGB = this.dark ? "232,185,60" : "15,27,61";
    var nodeRGB = "232,185,60";
    var baseA = this.dark ? 0.3 : 0.2;

    function project(p) {
      var x = p[0] * ca - p[2] * sa;
      var z = p[0] * sa + p[2] * ca;
      var y = p[1] * cb - z * sb;
      var z2 = p[1] * sb + z * cb;
      var k = 3.4 / (3.4 + z2);
      return [cx + x * R * k, cy + y * R * k, z2, k];
    }

    /* Anneaux orbitaux */
    for (var ring = 0; ring < 2; ring++) {
      var tilt = ring ? 0.9 : -0.55;
      c.beginPath();
      for (var seg = 0; seg <= 64; seg++) {
        var ang = (seg / 64) * Math.PI * 2;
        var rr = 1.55 + ring * 0.22;
        var p3 = [
          Math.cos(ang) * rr,
          Math.sin(ang) * rr * Math.sin(tilt),
          Math.sin(ang) * rr * Math.cos(tilt),
        ];
        var pr = project(p3);
        if (seg === 0) c.moveTo(pr[0], pr[1]);
        else c.lineTo(pr[0], pr[1]);
      }
      c.strokeStyle = "rgba(" + lineRGB + "," + (baseA * 0.42).toFixed(3) + ")";
      c.lineWidth = 1;
      c.stroke();
    }

    /* Arêtes de l’icosaèdre */
    var proj = verts.map(project);
    for (var e = 0; e < edges.length; e++) {
      var a1 = proj[edges[e][0]];
      var b1 = proj[edges[e][1]];
      var depth = (a1[2] + b1[2]) / 2;
      var alpha = baseA * (0.55 + 0.45 * (1 - (depth + 1) / 2));
      c.beginPath();
      c.moveTo(a1[0], a1[1]);
      c.lineTo(b1[0], b1[1]);
      c.strokeStyle = "rgba(" + lineRGB + "," + alpha.toFixed(3) + ")";
      c.lineWidth = 1.1;
      c.stroke();
    }

    /* Sommets */
    for (var v = 0; v < proj.length; v++) {
      var pv = proj[v];
      var av = baseA * (0.5 + 0.5 * (1 - (pv[2] + 1) / 2));
      c.beginPath();
      c.arc(pv[0], pv[1], 1.6 * pv[3], 0, Math.PI * 2);
      c.fillStyle = "rgba(" + nodeRGB + "," + (av + 0.16).toFixed(3) + ")";
      c.fill();
    }

    /* Nuage de particules */
    for (var q = 0; q < this.points.length; q++) {
      var pt = this.points[q];
      var pp = project([pt.x, pt.y, pt.z]);
      var ap = baseA * (0.35 + 0.65 * (1 - (pp[2] + 1) / 2));
      c.beginPath();
      c.arc(pp[0], pp[1], pt.s * pp[3], 0, Math.PI * 2);
      c.fillStyle = "rgba(" + nodeRGB + "," + ap.toFixed(3) + ")";
      c.fill();
    }
  };

  function kick() {
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function tick(time) {
    raf = 0;
    var any = false;
    for (var i = 0; i < scenes.length; i++) {
      if (scenes[i].visible) {
        scenes[i].draw(time);
        any = true;
      }
    }
    if (any) raf = requestAnimationFrame(tick);
  }

  targets.forEach(function (el) {
    scenes.push(new Scene(el));
  });

  if (reduced) {
    requestAnimationFrame(function () {
      scenes.forEach(function (s) {
        s.draw(0);
      });
    });
  } else {
    kick();
  }

  var resizeT;
  addEventListener(
    "resize",
    function () {
      clearTimeout(resizeT);
      resizeT = setTimeout(function () {
        scenes.forEach(function (s) {
          s.resize();
          if (reduced) s.draw(0);
        });
      }, 150);
    },
    { passive: true },
  );
})();
