// /invite/ 주소로 열린 초대 링크(…/invite#토큰, …/invite#/토큰, …/invite#invite=토큰)를 소개 페이지의 초대장 화면(../#invite=토큰)으로 보내요.
// 토큰은 # 뒤에만 있어서 서버로 가지 않고, 여기서는 모양을 검사하지 않아요(소개 페이지가 앱과 같은 규칙으로 검사해요).
(function () {
  "use strict";
  var raw = window.location.hash.slice(1).replace(/^\/+/, "").replace(/^invite=/, "");
  window.location.replace("../" + (raw ? "#invite=" + raw : ""));
})();
