// 그림과 글을 쉽게 퍼 가지 못하게 오른쪽 클릭 저장, 끌기, 글자 선택, 복사, 저장·소스 보기·인쇄 단축키를 막는다.
// 링크의 오른쪽 클릭 메뉴, 입력 칸, 초대 코드(code)는 쓸 수 있게 남긴다. 네 사이트가 같은 파일을 쓴다(냥톡은 js/guard.js).
{
  const style = document.documentElement.style;
  const allowed = (e, what) => e.target.closest?.(what);
  style.userSelect = style.webkitUserSelect = 'none';
  style.setProperty('-webkit-touch-callout', 'none'); // 아이폰에서 길게 눌러 저장하기
  document.addEventListener('contextmenu', (e) => { if (!allowed(e, 'a, input, textarea, code')) e.preventDefault(); });
  document.addEventListener('dragstart', (e) => e.preventDefault());
  for (const type of ['copy', 'cut']) document.addEventListener(type, (e) => { if (!allowed(e, 'input, textarea, code')) e.preventDefault(); });
  // 한글 입력 중에도 막히게 글자가 아니라 자판 위치로 본다.
  document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && ['KeyS', 'KeyU', 'KeyP'].includes(e.code)) e.preventDefault(); });
  addEventListener('beforeprint', () => { style.visibility = 'hidden'; });
  addEventListener('afterprint', () => { style.visibility = ''; });
}
