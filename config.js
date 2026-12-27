// ─────────────────────────────────────────────────────────────
// 냥톡 소개 페이지 설정: 바꿀 값은 이 파일 맨 위 한 곳뿐이에요.
// ─────────────────────────────────────────────────────────────

// 다운로드 주소(모든 [다운로드] 버튼이 이 주소를 써요).
// 정식 릴리스의 버전 없는 설치 파일 직링크예요(항상 최신 정식판).
// 릴리스마다 NyangTalk-Setup.exe(버전 없는 복사본)를 같이 올려야 이 주소가 살아 있어요.
// (설치 파일 이름은 "NyangTalk-Setup-버전.exe"로 공백이 없어요. 구글 드라이브 등 다른 곳으로 옮길 때도 이 한 줄만 바꾸면 돼요.)
const DOWNLOAD_URL = "https://github.com/Duding3/NyangTalk-releases/releases/latest/download/NyangTalk-Setup.exe";

// 첫 화면 버튼 아래에 보이는 표기(새 버전을 올릴 때 같이 바꿔요).
const VERSION_LABEL = "버전 0.1.8";
const SIZE_LABEL = "약 116MB";

// 릴리즈노트(새 버전을 올릴 때 바뀐 점을 2~3줄 적어요). version이 위 VERSION_LABEL과 다르거나 lines가 비어 있으면 상자가 안 보여요.
// 예: { version: "버전 0.1.9", lines: ["새 기능을 한 줄로", "고친 문제를 한 줄로"] }
const RELEASE_NOTES = { version: "", lines: [] };

// 앱 열기 주소. 정식판은 nyangtalk://, 시험판은 nyangtalk-test:// 예요(같은 PC에 둘이 있어도 서로 가로채지 않아요).
const APP_SCHEME = "nyangtalk";
