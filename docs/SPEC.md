# Harnex — Product Spec (MVP)

> 노트테이커 계의 Cursor. 로컬 퍼스트 AI 노트 앱.

---

## 1. 제품 개요

- **이름**: Harnex
- **컨셉**: AI가 깊게 통합된 로컬 퍼스트 노트 앱
- **포지셔닝**: Cursor가 코드 에디터에 AI를 통합한 것처럼, Harnex는 노트 에디터에 AI를 통합
- **플랫폼**: 데스크탑 (macOS 우선)

---

## 2. 기술 스택

| 레이어 | 기술 | 역할 |
|--------|------|------|
| 프론트엔드 | React + TypeScript | UI 전체 |
| UI 컴포넌트 | Base UI (`@base-ui/react`) + Tailwind CSS | 헤드리스 컴포넌트 + 유틸리티 스타일링 |
| 디자인 스타일 | Radix Themes classic variant 재현 (커스텀) | 엠보싱/입체감 있는 클래식 UI |
| 에디터 | BlockNote | Notion 스타일 블록 에디터 |
| 상태관리 | Zustand | 경량 상태관리 |
| 아이콘 | Lucide React | 아이콘셋 |
| 런타임 | Tauri v2 (Rust) | 데스크탑 앱 프레임워크 |
| AI | OpenCode SDK (`@opencode-ai/sdk`) | 멀티 프로바이더 AI 연동 |
| 저장 | 로컬 파일시스템 (.hn JSON) | 노트 데이터 |

---

## 3. MVP 레이아웃

```
┌──────────────────────────────────────────────────────┐
│  Menu Bar                                            │
├────────────┬───────────────────────┬─────────────────┤
│            │                       │                 │
│  File Tree │   BlockNote Editor    │   AI Chat       │
│            │                       │                 │
│  - 폴더    │   노트 편집 영역       │   대화 히스토리  │
│  - 파일    │                       │                 │
│  - 검색    │                       │   ┌───────────┐ │
│            │                       │   │ 입력창    │ │
│            │                       │   └───────────┘ │
├────────────┴───────────────────────┴─────────────────┤
│  Status Bar                                          │
└──────────────────────────────────────────────────────┘
```

### 3.1 파일 트리 (좌측)

- "Open Folder"로 워크스페이스 폴더 선택 (VS Code 방식)
- 폴더 내 .hn 파일 트리 표시
- 파일/폴더 생성, 삭제, 이름변경
- 파일 클릭 시 에디터에서 열기

### 3.2 에디터 (중앙)

- BlockNote 기반 블록 에디터
- Notion 스타일: 슬래시 커맨드, 블록 드래그, 마크다운 단축키
- 자동 저장 (onChange → .hn 파일에 JSON 쓰기)
- 지원 블록 타입 (BlockNote 기본):
  - Paragraph, Heading (H1-H6)
  - Bullet List, Numbered List, Check List
  - Code Block, Quote, Table
  - Image (assets/ 폴더에 저장)

### 3.3 AI 채팅 패널 (우측)

- 현재 열린 노트를 컨텍스트로 AI와 대화
- AI가 노트 내용을 읽고 답변
- AI가 노트를 직접 수정 가능 (블록 추가/수정/삭제)
- 새 노트 열면 채팅 컨텍스트도 리셋 (또는 유지 옵션)
- 패널 접기/펼치기 토글

---

## 4. 파일 포맷 (.hn)

### 4.1 노트 파일 스키마

```jsonc
{
  // 메타데이터
  "id": "note_a1b2c3d4",
  "title": "미팅 노트",
  "createdAt": "2026-02-25T10:00:00.000Z",
  "updatedAt": "2026-02-25T10:30:00.000Z",

  // BlockNote 블록 배열 (editor.document 그대로)
  "blocks": [
    {
      "id": "blk_x1y2z3",
      "type": "heading",
      "props": { "level": 1, "textColor": "default", "backgroundColor": "default", "textAlignment": "left" },
      "content": [{ "type": "text", "text": "프로젝트 킥오프", "styles": {} }],
      "children": []
    },
    {
      "id": "blk_a4b5c6",
      "type": "checkListItem",
      "props": { "checked": false, "textColor": "default", "backgroundColor": "default", "textAlignment": "left" },
      "content": [{ "type": "text", "text": "디자인 시안 검토", "styles": {} }],
      "children": []
    }
  ]
}
```

### 4.2 파일시스템 구조

```
~/선택한-워크스페이스-폴더/
├── .harnex/                    # 워크스페이스 설정 (숨김 폴더)
│   ├── config.json             # 워크스페이스 설정
│   └── chat-history/           # AI 대화 히스토리
│       ├── note_a1b2c3d4.json  # 노트별 채팅 기록
│       └── note_d4e5f6g7.json
├── assets/                     # 이미지 등 첨부파일
│   ├── img_abc123.png
│   └── img_def456.jpg
├── 프로젝트/                    # 유저가 만든 폴더
│   ├── 킥오프 미팅.hn
│   └── 스프린트 계획.hn
├── 일상 노트.hn
└── 아이디어.hn
```

### 4.3 워크스페이스 설정 (.harnex/config.json)

```jsonc
{
  "version": 1,
  "name": "My Notes",
  "createdAt": "2026-02-25T10:00:00.000Z",

  // OpenCode 연결 설정
  "ai": {
    "provider": "opencode",
    "opencode": {
      "port": 4096,
      "model": "anthropic/claude-sonnet"  // 유저가 선택한 모델
    }
  },

  // 에디터 설정
  "editor": {
    "autoSave": true,
    "autoSaveDelay": 1000,  // ms
    "fontSize": 16,
    "theme": "light"        // light | dark
  }
}
```

### 4.4 AI 채팅 히스토리 (.harnex/chat-history/{noteId}.json)

```jsonc
{
  "noteId": "note_a1b2c3d4",
  "sessions": [
    {
      "id": "chat_s1t2u3",
      "startedAt": "2026-02-25T10:00:00.000Z",
      "messages": [
        {
          "role": "user",
          "content": "이 노트 요약해줘",
          "timestamp": "2026-02-25T10:00:00.000Z"
        },
        {
          "role": "assistant",
          "content": "이 노트는 프로젝트 킥오프 회의에 대한 내용입니다...",
          "timestamp": "2026-02-25T10:00:01.000Z",
          "noteEdits": []  // AI가 노트를 수정한 경우 여기에 기록
        }
      ]
    }
  ]
}
```

---

## 5. AI 기능 (MVP)

### 5.1 기본 동작

1. 유저가 채팅창에 메시지 입력
2. 시스템이 현재 노트의 blocks JSON을 컨텍스트로 첨부
3. OpenCode SDK를 통해 AI에 전달
4. AI 응답을 채팅에 표시
5. AI가 노트 수정을 포함한 경우 → 에디터에 반영

### 5.2 AI가 할 수 있는 것

- **읽기**: 현재 노트 내용을 이해하고 질문에 답변
- **수정**: 특정 블록 수정 (내용 변경, 스타일 변경)
- **추가**: 새 블록 추가 (요약, 목차 생성 등)
- **삭제**: 특정 블록 삭제
- **변환**: 블록 타입 변환 (문단 → 리스트 등)

### 5.3 AI 노트 수정 플로우

```
유저: "이 체크리스트의 첫 번째 항목 완료 처리해줘"

AI 내부:
1. 현재 노트 blocks에서 checkListItem 찾기
2. blocks[n].props.checked = true 로 변경
3. 변경된 blocks를 에디터에 반영
4. 채팅에 "첫 번째 항목을 완료 처리했습니다" 표시

유저가 보는 것:
- 에디터에서 체크박스가 자동으로 체크됨
- 채팅에 AI 응답 표시
```

### 5.4 AI 시스템 프롬프트 (초안)

```
You are Harnex AI, an assistant integrated into a note-taking app.
You have access to the user's current note in BlockNote JSON format.

When the user asks you to modify the note, respond with:
1. A brief explanation of what you changed
2. The modified blocks in JSON format

The note uses BlockNote block schema. Each block has:
- id: unique identifier
- type: paragraph, heading, checkListItem, etc.
- props: block properties
- content: inline content array
- children: nested blocks

Always preserve block IDs when modifying existing blocks.
Create new IDs (format: "blk_" + random) only for new blocks.
```

---

## 6. MVP 기능 범위

### ✅ MVP에 포함

- [ ] 워크스페이스 폴더 열기
- [ ] 파일 트리 (폴더/파일 탐색)
- [ ] 파일/폴더 생성, 삭제, 이름변경
- [ ] BlockNote 에디터로 노트 편집
- [ ] 자동 저장 (.hn JSON)
- [ ] AI 채팅 패널
- [ ] AI가 현재 노트 읽기
- [ ] AI가 노트 직접 수정
- [ ] OpenCode 연결 설정
- [ ] 다크 모드 / 라이트 모드
- [ ] 기본 키보드 단축키

### ❌ MVP 이후

- [ ] Cmd+K 인라인 AI 편집
- [ ] 노트 간 링크 ([[위키링크]])
- [ ] 그래프 뷰
- [ ] 전체 노트 RAG 검색
- [ ] 태그 시스템
- [ ] 마크다운 내보내기
- [ ] 멀티 탭 에디터
- [ ] 버전 히스토리
- [ ] 모바일 앱
- [ ] 협업 (실시간 동시 편집)

---

## 7. 기술 아키텍처

```
┌─ Harnex (Tauri App) ───────────────────────────┐
│                                                 │
│  ┌─ React (WebView) ────────────────────────┐   │
│  │                                          │   │
│  │  FileTree    BlockNote     ChatPanel     │   │
│  │  Component   Editor        Component     │   │
│  │     │           │              │         │   │
│  │     └─── Tauri IPC (invoke) ───┘         │   │
│  │                                          │   │
│  └──────────────────────────────────────────┘   │
│                    │                             │
│  ┌─ Rust Backend ──┴──────────────────────┐     │
│  │                                        │     │
│  │  FileSystem       Config      Search   │     │
│  │  (read/write      (workspace  (future) │     │
│  │   .hn files)       settings)           │     │
│  │                                        │     │
│  └──────────┬─────────────────────────────┘     │
│             │                                    │
│  ┌─ Node.js Sidecar ─────────────────────┐      │
│  │                                       │      │
│  │  @opencode-ai/sdk                     │      │
│  │  - OpenCode 서버 연결                  │      │
│  │  - AI 세션 관리                        │      │
│  │  - 프롬프트 전송/응답 수신             │      │
│  │                                       │      │
│  └───────────────────────────────────────┘      │
│                    │ HTTP                        │
│  ┌─ OpenCode Server (localhost:4096) ────┐      │
│  │  유저가 설정한 AI 프로바이더            │      │
│  │  (Claude, GPT, Gemini, Ollama 등)     │      │
│  └───────────────────────────────────────┘      │
└─────────────────────────────────────────────────┘
```

### 7.1 IPC 통신 구조

```
React → Tauri invoke → Rust (파일 I/O)
React → Tauri invoke → Rust → Node.js sidecar (AI)
```

### 7.2 주요 Tauri 커맨드

| 커맨드 | 역할 |
|--------|------|
| `open_workspace` | 폴더 열기, 파일 트리 반환 |
| `read_note` | .hn 파일 읽기 → JSON 반환 |
| `save_note` | JSON → .hn 파일 쓰기 |
| `create_note` | 새 .hn 파일 생성 |
| `delete_note` | .hn 파일 삭제 |
| `rename_note` | 파일 이름 변경 |
| `create_folder` | 폴더 생성 |
| `send_ai_message` | AI에 메시지 전송 |
| `apply_ai_edit` | AI의 노트 수정 적용 |
| `get_chat_history` | 채팅 히스토리 로드 |

---

## 8. 참고 자료

- **BlockNote**: https://blocknotejs.org
- **OpenCode SDK**: https://opencode.ai/docs/sdk/
- **OpenCode 소스코드**: /Users/cosmos/Documents/opensource/opencode
- **Tauri v2**: https://v2.tauri.app
