# ⚔️ 군사/안보 유튜브 대본 자동 생성기 (Military Script Generator)

유튜브 영상 링크와 뉴스 기사 링크를 입력받아 AI가 핵심 내용을 추출하고 분석하여, 밀리터리 유튜브 채널에 적합한 흡입력 있는 영상 대본을 자동으로 생성해 주는 풀스택 웹 애플리케이션입니다.

## 🌟 주요 기능 (Features)

- 🔗 **다중 URL 입력 지원**: 여러 개의 유튜브 영상 링크와 뉴스 기사 링크를 동시에 입력할 수 있습니다.
- 📺 **유튜브 자막 자동 추출**: `youtube-transcript-api`를 활용해 영상의 자막 데이터를 자동으로 스크랩합니다.
- 📰 **뉴스 기사 본문 추출**: `newspaper3k`를 통해 웹 기사의 불필요한 태그를 제외한 순수 본문 텍스트만 추출합니다.
- 🤖 **AI 기반 대본 생성**: OpenAI의 최신 GPT 모델을 활용하여, 파편화된 정보를 종합 분석한 뒤 시청자의 눈길을 끄는 '군사 전문 유튜버' 페르소나의 대본(오프닝-본론-결론 구조)을 완성합니다.
- 💻 **직관적인 모던 UI**: 다크 모드 기반의 세련된 React 사용자 인터페이스로 간편한 대본 생성 및 클립보드 복사(Copy)를 지원합니다.

---

## 🛠 기술 스택 (Tech Stack)

### Backend (Python)

- **Framework**: `FastAPI` (빠른 비동기 API 서버)
- **Data Extraction**: `youtube-transcript-api` (유튜브 자막), `newspaper3k` (기사 본문)
- **AI Integration**: `openai` (GPT-4o / GPT-4o-mini)

### Frontend (React)

- **Framework**: `React` (Vite 템플릿 기반)
- **Styling**: Vanilla CSS (CSS Variables, Animations)
- **Network Request**: Native `fetch` API

---

## 🚀 설치 및 실행 방법 (Getting Started)

원활한 로컬 실행을 위해 아래 단계를 진행해주세요.

### 1. 레포지토리 클론 및 폴더 이동

```bash
git clone <해당_레포지토리_주소>
cd youtube-script-generator
```

### 2. 백엔드 설정 (Backend / FastAPI)

Python 3.8 이상이 필요합니다.

```bash
# 백엔드 디렉토리로 이동
cd backend

# 파이썬 가상환경 생성 및 활성화 (Windows)
python -m venv venv
venv\Scripts\activate
# (macOS/Linux의 경우: source venv/bin/activate)

# 의존성 패키지 설치
pip install -r requirements.txt
# (requirements.txt가 없다면 개별 툴 설치: fastapi uvicorn youtube-transcript-api newspaper3k beautifulsoup4 openai pydantic)

# 환경 변수 설정
# backend 폴더 내 .env.example 파일을 .env로 복사 및 이름 변경 후 OpenAI API Key를 입력하세요!
# 예: OPENAI_API_KEY=sk-your-api-key-here

# FastAPI 서버 실행 (기본 포트 8000)
uvicorn main:app --reload
```

### 3. 프론트엔드 설정 (Frontend / React)

Node.js (v16 이상 권장)가 필요합니다.

```bash
# 새 터미널을 열고 프론트엔드 디렉토리로 이동
cd frontend

# 패키지 설치
npm install

# Vite 개발 서버 실행 (기본 포트 5173)
npm run dev
```

---

## 💡 사용 방법 (Usage)

1. 백엔드(8000번 포트)와 프론트엔드(5173번 포트) 서버를 모두 실행합니다.
2. 브라우저에서 `http://localhost:5173` 으로 접속합니다.
3. [URL 입력] 칸에 분석하고자 하는 타겟 유튜브 영상 링크나 뉴스 기사 링크를 붙여넣습니다. (기본적으로 복수 입력이 가능합니다)
4. `✨ 군사안보 대본 자동 생성` 버튼을 클릭합니다. (자료의 양에 따라 수십 초 ~ 1분 이상 소요될 수 있습니다)
5. 화면 아래에 완성된 대본이 출력되면, `📋 클립보드 복사` 버튼을 눌러 스크립트를 가져와 바로 영상 제작에 활용하세요!

---

## ⚠️ 주의 사항 (Caution)

- **저작권**: 타인의 영상을 그대로 긁어와 수익 창출에 활용하는 것은 저작권 침해의 소지가 있습니다. 해당 프로그램은 정보 '요약 및 재구성'의 도구로 활용하시고, 원작자의 권리를 존중해주세요.
- **할루시네이션**: AI 모델 특성상 존재하지 않는 무기 스펙이나 사건을 지어낼 수 있습니다. (할루시네이션 억제 프롬프트가 적용되어 있으나) 최종 대본 사용 전 반드시 팩트 체크를 권장합니다.
- **API 비용**: 입력되는 영상 자막이나 기사 텍스트 길이가 매우 길 경우, OpenAI API 토큰 사용량이 증가하여 비용이 발생할 수 있으므로 주의가 필요합니다.
