/*
 * シェアッキー（Sharekky）のサポートページ用スクリプト。<head> で defer で読み込む。
 *
 * 1. 紹介の本: 表紙が開き、紙のカールでめくれる。動きの式と長さはアプリのモック
 *    （curlRenderer・本が開く）と design-tokens.json の motion と同じ。
 *    OS の「視差効果を減らす」では、200ms のフェードだけにする。
 * 2. よくある質問の絞り込み。
 *
 * スクリプトが動かないときは、紹介のページが縦に並び、質問もすべて読める。保存も通信もしない。
 */
(function () {
  "use strict";

  var root = document.documentElement;
  var FADE = 200, TURN = 600, OPEN = 1560, CLOSE = 1300, CANCEL = 260;
  var calm = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function inOutCubic(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function turnQuad(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function outCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function tween(ms, step, done) {
    var start = null;
    function frame(now) {
      if (start === null) start = now;
      var t = Math.min(ms, now - start);
      step(t);
      if (t < ms) requestAnimationFrame(frame);
      else done();
    }
    requestAnimationFrame(frame);
  }

  /* ================= 紙のカール ================= */

  function clipPoly(pts, g) {
    var out = [];
    pts.forEach(function (a, i) {
      var b = pts[(i + 1) % pts.length], ga = g(a), gb = g(b);
      if (ga >= 0) out.push(a);
      if ((ga >= 0) !== (gb >= 0)) {
        var t = ga / (ga - gb);
        out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
    });
    return out;
  }

  function fadeRenderer(mover) {
    return {
      set: function (a) { mover.style.opacity = String(1 - clamp(a)); },
      destroy: function () { mover.style.opacity = ""; }
    };
  }

  // a = 0: めくる紙が平らに重なっている / a = 1: めくれて見えなくなった
  function curlRenderer(stage, mover) {
    var W = stage.clientWidth, H = stage.clientHeight, NS = "http://www.w3.org/2000/svg";
    var cs = getComputedStyle(root);
    function color(name) { return cs.getPropertyValue(name).trim(); }
    function el(name, attrs, parent) {
      var n = document.createElementNS(NS, name);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      parent.appendChild(n);
      return n;
    }
    var svg = el("svg", { "class": "curl", width: W, height: H, viewBox: "0 0 " + W + " " + H, "aria-hidden": "true" }, stage);
    var defs = el("defs", {}, svg);
    var gf = el("linearGradient", { id: "curl-f", gradientUnits: "userSpaceOnUse" }, defs);
    [[0, "--paper-shade"], [.07, "--paper-back"], [.55, "--paper"], [1, "--paper-back"]].forEach(function (s) {
      el("stop", { offset: s[0], "stop-color": color(s[1]) }, gf);
    });
    var gs = el("linearGradient", { id: "curl-s", gradientUnits: "userSpaceOnUse" }, defs);
    el("stop", { offset: 0, "stop-color": "#1e1608", "stop-opacity": ".34" }, gs);
    el("stop", { offset: 1, "stop-color": "#1e1608", "stop-opacity": "0" }, gs);
    var fd = el("filter", { id: "curl-d", x: "-30%", y: "-30%", width: "160%", height: "160%" }, defs);
    el("feDropShadow", { dx: 2, dy: 3, stdDeviation: 7, "flood-color": "#1e1608", "flood-opacity": ".3" }, fd);
    var sh = el("polygon", { fill: "url(#curl-s)" }, svg);
    var fl = el("polygon", { fill: "url(#curl-f)", filter: "url(#curl-d)" }, svg);

    var C = { x: 0, y: H }, K = .24;
    var rect = [{ x: 0, y: 0 }, { x: W, y: 0 }, { x: W, y: H }, { x: 0, y: H }];
    function pts(a) { return a.map(function (p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" "); }
    return {
      set: function (a) {
        if (a <= .002) {
          mover.style.clipPath = "";
          sh.setAttribute("points", "");
          fl.setAttribute("points", "");
          return;
        }
        var th = Math.PI * Math.min(a, 1);
        var P = { x: W - W * Math.cos(th), y: H - K * W * Math.sin(th) };
        var nx = C.x - P.x, ny = C.y - P.y, L = Math.hypot(nx, ny) || 1;
        nx /= L; ny /= L;
        var M = { x: (C.x + P.x) / 2, y: (C.y + P.y) / 2 };
        function f(p) { return (p.x - M.x) * nx + (p.y - M.y) * ny; }
        var keep = clipPoly(rect, function (p) { return -f(p); }), rem = clipPoly(rect, f);
        mover.style.clipPath = keep.length > 2
          ? "polygon(" + keep.map(function (p) { return p.x.toFixed(1) + "px " + p.y.toFixed(1) + "px"; }).join(",") + ")"
          : "polygon(0 0,0 0,0 0)";
        var D = 40;
        var flap = rem.map(function (p) {
          var d = f(p);
          if (d > D) D = d;
          return { x: p.x - 2 * d * nx, y: p.y - 2 * d * ny };
        });
        fl.setAttribute("points", pts(flap));
        sh.setAttribute("points", pts(rem));
        gf.setAttribute("x1", M.x); gf.setAttribute("y1", M.y);
        gf.setAttribute("x2", M.x - nx * D); gf.setAttribute("y2", M.y - ny * D);
        var sl = 26 + 50 * Math.min(1, a * 2);
        gs.setAttribute("x1", M.x); gs.setAttribute("y1", M.y);
        gs.setAttribute("x2", M.x + nx * sl); gs.setAttribute("y2", M.y + ny * sl);
      },
      destroy: function () { svg.remove(); mover.style.clipPath = ""; }
    };
  }

  /* ================= 紹介の本 ================= */

  function setupBook() {
    var book = document.querySelector(".book");
    if (!book) return;
    var stage = book.querySelector(".stage");
    var leaves = Array.prototype.slice.call(stage.querySelectorAll(".leaf"));
    var cover = stage.querySelector(".cover-btn");
    var pager = book.querySelector(".pager");
    var prev = pager.querySelector(".prev"), next = pager.querySelector(".next");
    var count = pager.querySelector(".count"), live = book.querySelector(".live");
    var index = Array.prototype.slice.call(book.querySelectorAll(".index button"));
    var at = -1; // -1 は表紙
    var busy = false;

    [cover, pager, book.querySelector(".index"), book.querySelector(".hint")].forEach(function (n) { n.hidden = false; });

    function title(i) { return leaves[i].querySelector("h3").textContent; }
    function update(say) {
      leaves.forEach(function (l, i) { l.classList.toggle("on", i === at); });
      stage.classList.toggle("opened", at >= 0);
      stage.classList.toggle("can", at >= 0);
      cover.hidden = at >= 0;
      // 消える・押せなくなるボタンにフォーカスがあると外れて、矢印キーが効かなくなる。使える方へ移す
      var focused = document.activeElement;
      prev.disabled = at < 0;
      next.disabled = at === leaves.length - 1;
      next.textContent = at < 0 ? next.dataset.open : next.dataset.next;
      if ((focused === cover && cover.hidden) || (focused === prev && prev.disabled)) next.focus({ preventScroll: true });
      else if (focused === next && next.disabled) prev.focus({ preventScroll: true });
      count.textContent = at < 0 ? count.dataset.cover : (at + 1) + " / " + leaves.length;
      index.forEach(function (b, i) {
        if (i === at) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
      if (say) live.textContent = at < 0 ? count.dataset.cover : count.textContent + " " + title(at);
    }

    /* ---- 開く・閉じる ---- */

    function openingLayer(i) {
      var ov = document.createElement("div");
      ov.className = "opening";
      ov.setAttribute("aria-hidden", "true");
      function div(cls, parent) { var d = document.createElement("div"); d.className = cls; parent.appendChild(d); return d; }
      div("ob-stack", ov);
      var parts = {};
      ["today", "r2", "r1", "cover"].forEach(function (k) {
        var leaf = div("ob-leaf", ov);
        var front = div("ob-face front" + (k === "cover" ? "" : " sheet"), leaf);
        var back = div("ob-face back " + (k === "cover" ? "end" : "sheet"), leaf);
        if (k === "cover") front.appendChild(cover.querySelector(".cover").cloneNode(true));
        if (k === "today") {
          parts.shot = leaves[i].cloneNode(true);
          parts.shot.classList.add("shot");
          parts.shot.removeAttribute("id");
          parts.shot.style.width = stage.clientWidth + "px";
          parts.shot.style.height = stage.clientHeight + "px";
          back.appendChild(parts.shot);
        }
        parts[k] = leaf;
      });
      stage.appendChild(ov);
      return { el: ov, parts: parts };
    }

    function rects() {
      var W = stage.clientWidth, H = stage.clientHeight;
      var w = cover.offsetWidth, h = cover.offsetHeight;
      return {
        A: { x: cover.offsetLeft, y: cover.offsetTop, w: w, h: h },
        B: { x: W * .5, y: (H - h) / 2, w: w, h: h },
        C: { x: W, y: 0, w: W, h: H }
      };
    }

    function poseAt(layer, r, t) {
      function mix(a, b, k) { return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) }; }
      var g = t < 400 ? mix(r.A, r.B, inOutCubic(t / 400))
        : t < 660 ? r.B
        : mix(r.B, r.C, inOutCubic(clamp((t - 660) / 800)));
      var s = layer.el.style, p = layer.parts;
      s.width = g.w + "px"; s.height = g.h + "px";
      s.transform = "translate(" + g.x + "px," + g.y + "px)";
      p.shot.style.transform = "scale(" + g.w / r.C.w + ")";
      function turn(leaf, from, ms, z) {
        leaf.style.transform = "rotateY(" + -180 * inOutCubic(clamp((t - from) / ms)) + "deg) translateZ(" + z + "px)";
      }
      turn(p.cover, 230, 640, 4);
      turn(p.r1, 720, 320, 3);
      turn(p.r2, 800, 320, 2);
      turn(p.today, 880, 440, 1);
    }

    function fadeTo(i) {
      stage.style.opacity = "0";
      at = i;
      update(true);
      tween(FADE, function (t) { stage.style.opacity = String(t / FADE); }, function () { stage.style.opacity = ""; busy = false; });
    }

    function openBook(i) {
      if (busy) return;
      busy = true;
      if (calm.matches) { fadeTo(i); return; }
      var r = rects(), layer = openingLayer(i);
      poseAt(layer, r, 0);
      if (document.activeElement === cover) next.focus({ preventScroll: true });
      cover.hidden = true;
      tween(OPEN, function (t) { poseAt(layer, r, t); }, function () {
        at = i; update(true); layer.el.remove(); busy = false;
      });
    }

    function closeBook() {
      if (busy) return;
      busy = true;
      if (calm.matches) { fadeTo(-1); return; }
      var i = at;
      cover.hidden = false; // 位置を測るあいだだけ出す
      var r = rects();
      cover.hidden = true;
      var layer = openingLayer(i);
      poseAt(layer, r, OPEN);
      leaves[i].classList.remove("on");
      stage.classList.remove("opened");
      tween(CLOSE, function (t) { poseAt(layer, r, OPEN * (1 - t / CLOSE)); }, function () {
        at = -1; update(true); layer.el.remove(); busy = false;
      });
    }

    /* ---- めくる ---- */

    function makeTurn(to) {
      var fwd = to > at, cur = leaves[at], target = leaves[to];
      var mover = fwd ? target : cur, under = fwd ? cur : target;
      target.classList.add("on");
      mover.style.zIndex = "5";
      under.style.zIndex = "1";
      var view = calm.matches ? fadeRenderer(mover) : curlRenderer(stage, mover);
      var from = fwd ? 1 : 0, p = 0;
      function set(v) { p = v; view.set(lerp(from, 1 - from, v)); }
      function clean() { view.destroy(); mover.style.zIndex = ""; under.style.zIndex = ""; }
      set(0);
      return {
        set: set,
        progress: function () { return p; },
        run: function (end, ms, ease, done) {
          var start = p, d = calm.matches ? Math.min(ms, FADE) : ms;
          tween(d, function (t) { set(lerp(start, end, ease(t / d))); }, done);
        },
        finish: function () { clean(); at = to; update(true); busy = false; },
        cancel: function () { clean(); target.classList.remove("on"); busy = false; }
      };
    }

    function go(to) {
      if (busy || to === at || to >= leaves.length) return;
      drag = null; // 置いたままの指で、あとから別のめくりが始まらないように
      if (at < 0) { openBook(to); return; }
      if (to < 0) { closeBook(); return; }
      busy = true;
      var s = makeTurn(to);
      s.run(1, TURN, turnQuad, s.finish);
    }

    cover.addEventListener("click", function () { go(0); next.focus({ preventScroll: true }); });
    next.addEventListener("click", function () { go(at + 1); });
    prev.addEventListener("click", function () { go(at - 1); });
    index.forEach(function (b, i) { b.addEventListener("click", function () { go(i); }); });
    book.addEventListener("keydown", function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") { e.preventDefault(); go(at + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(at - 1); }
    });

    /* ---- 指で引く ---- */

    var drag = null;
    stage.addEventListener("pointerdown", function (e) {
      if (busy || at < 0 || e.button > 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), turn: null };
    });
    stage.addEventListener("dragstart", function (e) { e.preventDefault(); }); // マウスで絵の上から引けるように
    window.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.turn) {
        if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { drag = null; return; }
        if (Math.abs(dx) <= 10 || Math.abs(dx) <= Math.abs(dy) * 1.25) return;
        var to = at + (dx < 0 ? 1 : -1);
        if (at < 0 || to < 0 || to >= leaves.length || busy) { drag = null; return; }
        busy = true;
        drag.dir = dx < 0 ? -1 : 1;
        drag.turn = makeTurn(to);
      }
      drag.turn.set(clamp(dx * drag.dir / (stage.clientWidth * .92)));
    });
    function end(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag;
      drag = null;
      if (!d.turn) return;
      var p = d.turn.progress();
      var speed = (e.clientX - d.x) * d.dir / Math.max(1, performance.now() - d.t);
      if (e.type === "pointerup" && (p > .28 || speed > .5)) d.turn.run(1, 200 + 360 * (1 - p), outCubic, d.turn.finish);
      else d.turn.run(0, CANCEL, outCubic, d.turn.cancel);
    }
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);

    update(false);
  }

  /* ================= よくある質問の絞り込み ================= */

  function setupFaq() {
    var input = document.querySelector(".search input");
    if (!input) return;
    var items = Array.prototype.slice.call(document.querySelectorAll("details.qa"));
    var heads = Array.prototype.slice.call(document.querySelectorAll(".qas h3"));
    var none = document.querySelector(".no-hit");
    var texts = items.map(function (d) { return d.textContent.toLowerCase(); });
    var opened = null; // 絞り込む前に開いていた質問
    input.addEventListener("input", function () {
      var words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean), hits = 0;
      if (words.length && !opened) opened = items.map(function (d) { return d.open; });
      items.forEach(function (d, k) {
        var ok = words.every(function (w) { return texts[k].indexOf(w) >= 0; });
        d.hidden = !ok;
        d.open = words.length ? ok : opened ? opened[k] : d.open;
        if (ok) hits++;
      });
      if (!words.length) opened = null;
      heads.forEach(function (h) { h.hidden = words.length > 0; });
      none.classList.toggle("show", hits === 0);
    });
  }

  // アプリから #faq・#contact で開いたとき、本を組み立てて高さが変わったあとの位置へ合わせ直す
  function showTarget() {
    var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (!target) return;
    if (target.tagName === "DETAILS") target.open = true;
    target.scrollIntoView();
  }

  root.classList.add("js");
  setupBook();
  setupFaq();
  window.addEventListener("hashchange", showTarget);
  showTarget();
})();
