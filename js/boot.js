// 스크롤 등장 효과를 켜는 작은 스크립트(<head>에서 먼저 실행). 켜진 뒤에만 카드가 숨겨지므로, 이 스크립트가 없거나 JS가 꺼져 있으면 내용은 처음부터 다 보여요.
// 움직임 줄이기 설정(prefers-reduced-motion)이면 켜지 않아요. main.js가 2.5초 안에 준비 신호를 못 주면(오류 등) 다시 꺼서 내용이 숨은 채로 남지 않게 해요.
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  root.classList.add("reveal");
  window.setTimeout(function () {
    if (!root.classList.contains("reveal-ready")) root.classList.remove("reveal");
  }, 2500);
})();
