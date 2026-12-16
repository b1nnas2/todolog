# ✅ TodoLog — 할 일 관리

React로 만든 할 일 관리 SPA입니다. 할 일(제목·우선순위·마감일·메모·완료 여부)을 등록/조회/수정/삭제할 수 있고, 데이터는 Supabase에 저장됩니다. 로그인한 사용자는 본인의 할 일만 볼 수 있습니다.

- 배포 URL: https://b1nnas2.github.io/todolog/
- GitHub: https://github.com/b1nnas2/todolog

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| UI | React 18, JavaScript (JSX) |
| 빌드 | Vite 5 |
| 라우팅 | React Router v6 |
| 백엔드 | Supabase (PostgreSQL + Auth) — `@supabase/supabase-js` v2 |
| 상태 관리 | `useState` / `useEffect` / 커스텀 훅 / Context API |
| 스타일 | 순수 CSS (`src/index.css`) |
| 배포 | GitHub Pages + GitHub Actions (Vercel·Netlify 설정 파일도 포함) |

## 로컬 실행 방법

필요: Node.js 18 이상

```bash
# 1. 의존성 설치
npm install

# 2. 환경변수 파일 만들기 (.env 는 .gitignore 에 포함되어 커밋되지 않음)
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
#    → .env 에 VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY 입력

# 3. 개발 서버 실행 (http://localhost:5173)
npm run dev

# 프로덕션 빌드 / 빌드 결과 미리보기
npm run build
npm run preview
```

### Supabase 준비 (최초 1회)

1. [supabase.com](https://supabase.com) 에서 새 프로젝트 생성
2. **SQL Editor** 에서 [`supabase/schema.sql`](supabase/schema.sql) 내용을 붙여넣고 실행 → `todos` 테이블 + 권한 규칙 생성
3. **Authentication → Sign In / Providers → Email** 에서 *Confirm email* 을 끄면 가입 즉시 로그인됩니다
4. **Project Settings → API** 의 `Project URL`, `anon public` 키를 `.env` 에 입력

### 배포 (GitHub Pages)

`main` 브랜치에 push 하면 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) 이 자동으로 빌드·배포합니다.

1. 저장소 **Settings → Secrets and variables → Actions** 에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 등록
   (키는 코드에 없고, 빌드할 때만 Secrets 에서 주입됩니다)
2. **Settings → Pages → Source** 를 *GitHub Actions* 로 설정
3. `BASE_PATH=/todolog/` 로 빌드하고 라우터 `basename` 도 같은 경로로 맞춥니다
4. `index.html` 을 `404.html` 로 복사해, `/todolog/todos/3` 같은 주소로 새로고침해도 앱이 열립니다

Vercel 로 배포하려면 레포를 Import 하고 Environment Variables 에 위 두 값을 등록하면 됩니다 (`vercel.json` 포함).

> 환경변수가 빠진 채 배포되면 화면 상단에 빨간 경고 배너가 뜨고, 데이터 화면이 에러 상태로 표시됩니다.

## 라우트

| 경로 | 화면 | 비고 |
| --- | --- | --- |
| `/` | 홈 (로그인 시 "다가오는 할 일" 3개) | |
| `/login` | 로그인 / 회원가입 | |
| `/todos` | 할 일 목록 (완료 필터·검색·정렬, 체크박스로 완료 토글) | 🔒 `?status=active\|done` |
| `/todos/new` | 할 일 등록 | 🔒 |
| `/todos/:id` | 할 일 상세 (완료 토글, 수정, 삭제) | 🔒 |
| `/todos/:id/edit` | 할 일 수정 | 🔒 |
| `/profile` | 내 정보 (완료율, 통계) | 🔒 |
| `*` | Not Found | |

🔒 = 로그인 필요 (`ProtectedRoute`). 로그인 후 원래 가려던 페이지로 돌아갑니다.

## 폴더 구조

```
src/
├─ pages/          라우트 단위 화면 (데이터를 가져오고 컴포넌트를 조합)
│  ├─ HomePage, LoginPage, TodoListPage, TodoDetailPage
│  ├─ TodoNewPage, TodoEditPage, ProfilePage, NotFoundPage
├─ components/     재사용 UI 컴포넌트 (props 로만 동작, 데이터 요청 X)
│  ├─ Button, Input, TextArea, Select, Checkbox, Field, Card
│  ├─ Loading, ErrorState, EmptyState, AsyncView
│  ├─ TodoCard, TodoList, TodoForm, FilterBar, PriorityBadge, DueLabel, ProgressBar, Toast
│  └─ Layout, ProtectedRoute
├─ hooks/          커스텀 훅
│  ├─ useAsync     비동기 요청 → { data, loading, error, refetch, setData }
│  ├─ useTodos     목록 조회 + 완료 토글(낙관적 업데이트)
│  ├─ useTodo      상세 조회 (라우트 id 에 따라 재요청)
│  └─ useDebounce  검색어 디바운스
├─ contexts/       전역 상태 (AuthContext: 로그인 사용자, ToastContext: 알림)
└─ lib/            순수 함수/외부 연동 (supabase 클라이언트, todosApi, validateTodo, errors, format)
```

## 설계 설명

### 1. 컴포넌트를 나눈 기준

- **페이지(pages)** = "어떤 데이터를, 언제 가져와서, 성공하면 어디로 이동할지"를 아는 컴포넌트. 라우트 하나당 하나.
- **UI 컴포넌트(components)** = 데이터가 어디서 왔는지 모르고 props 만 보고 그리는 컴포넌트. 그래서 여러 페이지에서 재사용된다.
  - 예) `TodoCard` 는 목록(`TodoList`), 홈의 "다가오는 할 일", 등록 폼의 **미리보기**에서 똑같이 쓰인다.
  - 예) `TodoForm` 은 등록/수정 페이지가 함께 쓰고, 저장 후 동작만 `onSubmit` prop 으로 다르게 준다.
- **반복되는 패턴은 하나로**: 로딩/에러/빈 상태는 `Loading` / `ErrorState` / `EmptyState` 로 만들고, 이를 고르는 로직을 `AsyncView` 하나로 통일했다. 모든 데이터 화면(홈·목록·상세·수정·내 정보)이 `AsyncView` 를 쓴다.

### 2. props vs state, 상태는 어디에?

| 상태 | 위치 | 이유 |
| --- | --- | --- |
| 폼 입력값·필드 에러·제출 중 | `TodoForm` 내부 `useState` | 폼 안에서만 의미가 있음 |
| 목록 필터(전체/할 일/완료) | URL 쿼리 (`useSearchParams`) | 새로고침·뒤로가기·링크 공유 시에도 유지 |
| 검색어·정렬 | `TodoListPage` `useState` | 목록 페이지에서만 사용 |
| 목록/상세 데이터, 로딩, 에러 | 커스텀 훅 `useTodos` / `useTodo` | 요청 로직을 페이지에서 분리 |
| 로그인 사용자 | `AuthContext` | 헤더·보호 라우트 등 여러 곳에서 필요 |
| 알림(토스트) | `ToastContext` | 저장 후 페이지가 바뀌어도 알림이 남아야 함 |

- **하향 흐름**: `TodoListPage` 가 가진 `status/search/sort` 를 `FilterBar` 에 props 로 내려준다.
- **상향 흐름**: `FilterBar`, `TodoCard` 는 상태를 직접 바꾸지 않고 `onStatusChange`, `onToggle` 콜백을 호출해 부모에게 알린다.
- **파생 상태는 저장하지 않는다**: 폼 에러는 `validateTodo(values)` 로 매 렌더 계산하고, 화면에 보이는 목록·탭 개수는 `useMemo` 로 `todos + 필터 + 검색어 + 정렬` 에서 계산한다.

### 3. useEffect 와 데이터 요청

`useAsync(asyncFn)` 안의 `useEffect` 가 실제 요청을 보낸다.

```
상세 페이지 렌더 → useParams() 로 id → useTodo(id) → useCallback 으로 fetcher 생성 ([id] 의존)
             → useAsync 의 useEffect([fetcher, reloadKey]) 실행 → Supabase 요청
             → 성공: setState(success) / 실패: setState(error) → 리렌더링
```

- **언제 실행?** 처음 마운트될 때, 그리고 의존성(`fetcher` = `id` 가 바뀔 때, `reloadKey` = 다시 시도 버튼)이 바뀔 때.
- **cleanup** 에서 `ignore = true` 로 바꿔, 늦게 도착한 이전 응답이 최신 화면을 덮어쓰지 않게 했다.

### 4. 로딩 / 성공 / 실패 / 빈 상태

| 상태 | 화면 |
| --- | --- |
| 로딩 | 스피너 + "불러오는 중입니다…" (`Loading`) |
| 실패 | "요청에 실패했습니다. 다시 시도하세요." + 원인 + **다시 시도** 버튼 (`ErrorState`) |
| 빈 상태 | "표시할 데이터가 없습니다." + 추가 버튼 / 검색 결과 없음 / 없는 id (`EmptyState`) |
| 성공 | 할 일 목록 또는 상세 |
| 폼 제출 중 | 버튼 비활성화 + 스피너 + "저장 중…" |
| 요청 실패 | 폼 상단 빨간 알림, 체크 실패 시 원래대로 되돌리고 에러 토스트 (`lib/errors.js` 가 한국어로 변환) |

### 5. 이벤트 → 상태 → 렌더링 이 연결되는 지점

1. **체크박스 클릭** → `toggleDone` → 목록 state 즉시 변경(낙관적 업데이트) → 취소선·흐려짐 + 탭 개수 변경 + 토스트 / 실패 시 원래대로
2. **필터 탭 클릭** → `setSearchParams` → `status` 변경 → `useMemo` 재계산 → 목록 변경
3. **검색어 입력** → `setSearch` → (디바운스) → 목록 필터링 / "검색 결과 없음"
4. **정렬 변경** → `setSort` → 목록 순서 변경
5. **폼 입력** → `setValues` → 오른쪽 **실시간 미리보기 카드** 변경, 글자 수 카운터 변경
6. **우선순위를 "높음"으로** → 마감일 필드에 필수(*) 표시 + 비어 있으면 에러
7. **저장/삭제 성공** → `showToast` → 우하단 알림 + 페이지 이동
8. **로그인/로그아웃** → `onAuthStateChange` → `user` 변경 → 헤더 메뉴·홈 화면 변경

### 6. "할 일 추가" 기능 하나의 전체 흐름

```
[라우팅]  /todos/new → ProtectedRoute(로그인 확인) → TodoNewPage
[컴포넌트] TodoNewPage 가 TodoForm 에 onSubmit 전달
[상태]    입력 → TodoForm 의 values 갱신 → 검증 에러/미리보기 재계산
[이벤트]  제출 → 검증 실패 시 중단 / 통과 시 submitting=true
          → onSubmit(values) → createTodo() → Supabase insert
[렌더링]  성공: 토스트 + navigate('/todos') → 목록 페이지가 useTodos 로 새로 조회
          실패: TodoForm 이 에러를 받아 상단에 표시, 버튼 다시 활성화
```

## 보너스 구현

- **전역 상태**: `AuthContext`(로그인 사용자), `ToastContext`(알림)
- **성능 최적화**: `React.memo(TodoCard)`, `useMemo`(목록 필터·정렬, 탭 개수, 통계, Context value), `useCallback`(fetcher, onToggle, showToast)
- **인증**: Supabase Auth 이메일/비밀번호 로그인, `ProtectedRoute` 로 할 일 화면 보호, 로그인 후 원래 페이지로 복귀
- **권한**: Supabase RLS, 본인 할 일만 조회/수정/삭제
