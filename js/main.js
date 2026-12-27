// 냥톡 소개 페이지 동작. 서버로 아무것도 보내지 않고(요청·분석·쿠키 없음, 브라우저 저장소에는 라이트·다크 선택 하나만 둬요), 설정은 ../config.js 한 곳에서 읽어요.
// 읽는 설정: DOWNLOAD_URL, VERSION_LABEL, SIZE_LABEL, RELEASE_NOTES, APP_SCHEME (config.js의 전역 const)
(function () {
  "use strict";

  // 초대 토큰 규칙: 앱(packages/core/src/invite-link.ts, 데스크톱 electron/deep-link.mjs)과 같아요. 모양만 확인하고, 유효한지는 앱·서버가 판단해요.
  var TOKEN_PATTERN = /^[A-Za-z0-9_-]{8,128}$/;

  /**
   * 주소의 # 뒤에서 초대 토큰을 읽어요. 받는 모양은 두 가지예요.
   *   index.html#invite=토큰   (직접 만든 링크)
   *   index.html#/토큰         (서버 INVITE_BASE_URL을 "https://주소/invite#"로 두면 만들어지는 모양)
   * 짧은 이름의 쪽 이동(#faq 등)과 구분하려고 맨 토큰(#토큰)은 여기서 받지 않아요. 그 모양은 /invite/ 쪽이 위 형태로 바꿔 보내줘요.
   * 돌려주는 값: { state: "none" | "invalid" | "ok", token }
   */
  function readInvite(hash) {
    if (typeof hash !== "string" || hash.length < 2) return { state: "none", token: "" };
    var raw = hash.slice(1);
    var prefixed = raw.indexOf("invite=") === 0;
    var slashed = raw.charAt(0) === "/";
    if (!prefixed && !slashed) return { state: "none", token: "" };
    try { raw = decodeURIComponent(raw); } catch (error) { return { state: "invalid", token: "" }; }
    var token = prefixed ? raw.slice("invite=".length) : raw.replace(/^\/+/, "");
    return TOKEN_PATTERN.test(token) ? { state: "ok", token: token } : { state: "invalid", token: "" };
  }

  function byId(id) { return document.getElementById(id); }

  // 설정값 채우기: 모든 [다운로드] 버튼 주소와 버전·용량 표기
  var downloadLinks = document.querySelectorAll("[data-download]");
  for (var i = 0; i < downloadLinks.length; i += 1) downloadLinks[i].setAttribute("href", DOWNLOAD_URL);
  var meta = byId("download-meta");
  var notes = byId("notes");
  var hasNotes = !!notes && RELEASE_NOTES.version === VERSION_LABEL && RELEASE_NOTES.lines.length > 0;
  if (hasNotes) {
    notes.querySelector("b").textContent = VERSION_LABEL + "에서 바뀐 점";
    RELEASE_NOTES.lines.forEach(function (line) {
      var item = document.createElement("li");
      item.textContent = line;
      notes.querySelector("ul").appendChild(item);
    });
    notes.hidden = false;
  }
  if (meta) meta.textContent = (hasNotes ? "" : VERSION_LABEL + " · ") + SIZE_LABEL + " · Windows 10/11";

  // 초대장 화면
  var invite = readInvite(window.location.hash);
  var card = byId("invite-card");
  if (invite.state !== "none" && card) {
    document.body.classList.add("invite-mode");
    card.hidden = false;
    var ok = invite.state === "ok";
    byId("invite-ok").hidden = !ok;
    byId("invite-bad").hidden = ok;
    if (ok) {
      byId("invite-open").setAttribute("href", APP_SCHEME + "://invite/" + invite.token);
      byId("invite-code").textContent = invite.token;
      var copyButton = byId("invite-copy");
      var status = byId("invite-copy-status");
      copyButton.addEventListener("click", function () {
        copyText(invite.token).then(function (done) {
          status.textContent = done ? "초대 코드를 복사했어요" : "복사하지 못했어요. 코드를 직접 선택해 복사해 주세요";
        });
      });
    }
  }

  // 스크롤 등장: 화면에 들어온 [data-reveal] 요소에 .in을 붙여요(한 번만). 숨겨 두는 건 boot.js가 붙인 html.reveal일 때뿐이에요.
  var root = document.documentElement;
  if (root.classList.contains("reveal")) {
    var targets = document.querySelectorAll("[data-reveal]");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    for (var t = 0; t < targets.length; t += 1) observer.observe(targets[t]);
    root.classList.add("reveal-ready");
  }

  // 라이트·다크 전환: 처음엔 시스템 설정을 따르고, 버튼을 누르면 고른 모드를 브라우저 저장소에 저장해요(boot.js가 다음 방문 때 먼저 적용해요).
  // 버튼은 위쪽 줄과 첫 화면 안내에 있고, 둘 다 같이 바뀌어요. 라벨은 "누르면 갈 모드"예요.
  var themeButtons = document.querySelectorAll("[data-theme-toggle]");
  var darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function currentTheme() {
    var set = root.getAttribute("data-theme");
    if (set === "light" || set === "dark") return set;
    return darkQuery && darkQuery.matches ? "dark" : "light";
  }
  function paintThemeButtons() {
    var dark = currentTheme() === "dark";
    var label = dark ? "라이트 모드로" : "다크 모드로";
    for (var b = 0; b < themeButtons.length; b += 1) {
      themeButtons[b].setAttribute("aria-label", label);
      var text = themeButtons[b].querySelector("[data-theme-label]");
      if (text) text.textContent = dark ? "라이트로 보기" : "다크로 보기";
    }
    var colors = document.querySelectorAll('meta[name="theme-color"]');
    for (var m = 0; m < colors.length; m += 1) {
      colors[m].removeAttribute("media");
      colors[m].setAttribute("content", dark ? "#1D1B21" : "#F3EEFB");
    }
  }
  for (var tb = 0; tb < themeButtons.length; tb += 1) {
    themeButtons[tb].addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { window.localStorage.setItem("nyangtalk-theme", next); } catch (error) { /* 저장이 안 돼도 이번 방문에는 바뀌어요 */ }
      paintThemeButtons();
    });
  }
  if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener("change", function () { if (!root.getAttribute("data-theme")) paintThemeButtons(); });
  paintThemeButtons();

  // [참고] 대화 상자: 열면 닫기 버튼에 포커스가 가고, 닫으면 열었던 버튼으로 돌아와요(showModal이 해 줘요). Esc는 기본 동작이고, 바깥(어두운 부분)을 누르거나 닫기 버튼을 눌러도 닫혀요.
  var helpDialog = document.getElementById("help-dialog");
  var helpOpeners = document.querySelectorAll("[data-help-open]");
  if (helpDialog && helpOpeners.length) {
    for (var ho = 0; ho < helpOpeners.length; ho += 1) {
      helpOpeners[ho].addEventListener("click", function () {
        if (typeof helpDialog.showModal === "function") { helpDialog.showModal(); helpDialog.scrollTop = 0; } // 닫기 버튼에 포커스가 가며 아래로 밀리므로 맨 위(1단계)부터 보여요
        else helpDialog.setAttribute("open", "");
      });
    }
    helpDialog.addEventListener("click", function (event) {
      var target = event.target;
      if (target === helpDialog || (target && target.closest && target.closest("[data-help-close]"))) {
        if (typeof helpDialog.close === "function") helpDialog.close();
        else helpDialog.removeAttribute("open");
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.className = "offscreen";
    document.body.appendChild(area);
    area.select();
    var done = false;
    try { done = document.execCommand("copy"); } catch (error) { done = false; }
    document.body.removeChild(area);
    return done;
  }
})();
