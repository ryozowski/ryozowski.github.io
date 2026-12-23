/*
 * トップページ（/ と /en.html）のテーマ切り替え。<head> で同期的に読み込み、描画前に色を決める。
 * 既定はライト。訪問者がダークを選んだときだけ localStorage に残し、ライトに戻すと保存を消す。
 * JavaScript が無い場合はボタンを出さず、ライトのまま。
 */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var KEY = "ryozowski.theme";

  function read() {
    try {
      var v = localStorage.getItem(KEY);
      return v === "dark" ? v : null;
    } catch (e) { return null; }
  }
  function write(v) {
    try {
      if (v) localStorage.setItem(KEY, v);
      else localStorage.removeItem(KEY);
    } catch (e) { /* 保存できない環境でも、このページの表示だけは切り替える */ }
  }
  // ブラウザのアドレスバーの色（<meta name="theme-color">）も、選んだテーマに合わせる。
  var BAR = { dark: "#0b1220", light: "#fff8ee" };
  function apply(v) {
    if (v) root.setAttribute("data-theme", v);
    else root.removeAttribute("data-theme");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = BAR[v || "light"];
  }

  apply(read());

  var LABEL = {
    ja: { light: "テーマ: ライト（押すとダーク）", dark: "テーマ: ダーク（押すとライト）" },
    en: { light: "Theme: light (tap for dark)", dark: "Theme: dark (tap for light)" },
  };
  var lang = (root.lang || "ja").slice(0, 2) === "ja" ? "ja" : "en";

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector(".theme-btn");
    if (!btn) return;
    function sync() {
      var mode = root.getAttribute("data-theme") || "light";
      btn.setAttribute("data-mode", mode);
      btn.setAttribute("aria-label", LABEL[lang][mode]);
      btn.title = LABEL[lang][mode];
    }
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? null : "dark";
      write(next);
      apply(next);
      sync();
    });
    sync();
  });
})();
