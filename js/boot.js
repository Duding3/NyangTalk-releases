// 스크롤 등장 효과를 켜는 작은 스크립트(<head>에서 먼저 실행). 켜진 뒤에만 카드가 숨겨지므로, 이 스크립트가 없거나 JS가 꺼져 있으면 내용은 처음부터 다 보여요.
// 움직임 줄이기 설정(prefers-reduced-motion)이면 켜지 않아요. main.js가 2.5초 안에 준비 신호를 못 주면(오류 등) 다시 꺼서 내용이 숨은 채로 남지 않게 해요.
(function () {
  "use strict";
  var root = document.documentElement;
  // 라이트·다크 고르기: 저장된 선택(localStorage "nyangtalk-theme")이 있으면 화면이 그려지기 전에 data-theme으로 먼저 적용해 깜빡이지 않게 해요.
  // 저장이 없으면 data-theme 없이 시스템 설정(prefers-color-scheme)을 따라요. 저장소를 못 쓰는 환경이면 그냥 시스템을 따라요.
  root.classList.add("js-theme"); // 이 클래스가 있어야 전환 버튼이 보여요(스크립트가 꺼져 있으면 버튼 자체를 숨겨요)
  try {
    var saved = window.localStorage.getItem("nyangtalk-theme");
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (error) { /* 저장소 접근이 막혀 있으면 시스템 설정을 따라요 */ }
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  root.classList.add("reveal");
  window.setTimeout(function () {
    if (!root.classList.contains("reveal-ready")) root.classList.remove("reveal");
  }, 2500);
})();
